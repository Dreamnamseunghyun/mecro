"""인터파크 티켓 하이브리드 로그인.

흐름:
  1) Playwright(recaptcha_harvester)로 reCAPTCHA 토큰 + Cloudflare 쿠키 수확 (1회)
  2) httpx로 POST /api/login/email → trackCode 추출
  3) httpx로 GET nol-sso.interpark.com/sso/v1/login/web?trackCode=... (follow redirects)
     → .interpark.com 도메인 쿠키 세팅 완료
  4) cookies.json 저장 + 검증 호출 (4.22 경기 SportsBookingInfo)

환경변수:
  INTERPARK_ID, INTERPARK_PW  (필수)
  HEADLESS=0                  (옵션, Playwright 창 띄워서 확인용)
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

import httpx

from recaptcha_harvester import harvest

COOKIE_PATH = Path(__file__).parent / "cookies.json"

YANOLJA_LOGIN = "https://accounts.yanolja.com/api/login/email"
SSO_LOGIN_WEB = "https://nol-sso.interpark.com/sso/v1/login/web"

REFERER_SIGNIN = (
    "https://accounts.yanolja.com/signin/email"
    "?clientId=ticket-pc&postProc=FULLSCREEN"
    "&origin=https%3A%2F%2Fnol.interpark.com%2Fticket"
    "&service=interpark-ticket"
    "&redirect=https%3A%2F%2Faccounts.interpark.com%2Flogin%2Fsuccess%2Fnol"
    "%3FpostProc%3DFULLSCREEN%26origin%3Dhttps%253A%252F%252Fnol.interpark.com%252Fticket"
)
REDIRECT_AFTER_LOGIN = (
    "https://accounts.interpark.com/login/success/nol"
    "?postProc=FULLSCREEN&origin=https%3A%2F%2Fnol.interpark.com%2Fticket"
)
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/147.0.0.0 Safari/537.36"
)


def _copy_cookies(client: httpx.Client, pw_cookies: list[dict]) -> None:
    for c in pw_cookies:
        client.cookies.set(
            name=c["name"],
            value=c["value"],
            domain=c["domain"],
            path=c.get("path", "/"),
        )


def _save_cookies(client: httpx.Client) -> list[dict]:
    out = []
    for c in client.cookies.jar:
        out.append(
            {
                "name": c.name,
                "value": c.value,
                "domain": c.domain,
                "path": c.path,
            }
        )
    COOKIE_PATH.write_text(
        json.dumps({"cookies": out}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return out


def login(email: str, password: str, headless: bool = True) -> httpx.Client:
    print("[1/3] Playwright로 reCAPTCHA 토큰 수확")
    h = harvest(headless=headless)
    token = h["token"]
    device_id = h["device_id"] or ""
    print(f"      sitekey : {h['sitekey']}")
    print(f"      deviceId: {device_id}")
    print(f"      cookies : {len(h['cookies'])}개 (cf_clearance 등)")
    print(f"      token   : {token[:50]}... ({len(token)}B)")

    client = httpx.Client(
        follow_redirects=True,
        timeout=15.0,
        headers={
            "User-Agent": UA,
            "Accept-Language": "ko,en-US;q=0.9,en;q=0.8",
            "sec-ch-ua": '"Google Chrome";v="147", "Not.A/Brand";v="8", "Chromium";v="147"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": '"macOS"',
        },
    )
    _copy_cookies(client, h["cookies"])

    print("\n[2/3] POST accounts.yanolja.com/api/login/email")
    payload = {
        "email": email,
        "password": password,
        "service": "interpark-ticket",
        "redirectUrl": REDIRECT_AFTER_LOGIN,
        "token": token,
    }
    r = client.post(
        YANOLJA_LOGIN,
        json=payload,
        headers={
            "accept": "application/json, text/plain, */*",
            "content-type": "application/json",
            "origin": "https://accounts.yanolja.com",
            "referer": REFERER_SIGNIN,
            "nol-device-id": device_id,
            "nol-platform": "Web",
            "nol-service": "interpark-ticket",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
        },
    )
    print(f"      → HTTP {r.status_code}")
    if r.status_code != 200:
        raise RuntimeError(f"로그인 실패: {r.status_code}\n{r.text[:500]}")

    data = r.json()
    if data.get("result") != "SUCCESS":
        raise RuntimeError(f"로그인 실패: {data}")

    redirect_url = data["redirectUrl"]
    track_code = redirect_url.split("trackCode=")[1].split("&")[0]
    print(f"      accessTokenExpireSecond: {data.get('accessTokenExpireSecond')}")
    print(f"      trackCode             : {track_code}")

    print("\n[3/3] GET nol-sso.interpark.com/sso/v1/login/web?trackCode=...")
    r = client.get(
        SSO_LOGIN_WEB,
        params={"trackCode": track_code},
        headers={
            "accept": "text/html,application/xhtml+xml,application/xml;q=0.9",
            "sec-fetch-dest": "document",
            "sec-fetch-mode": "navigate",
            "sec-fetch-site": "cross-site",
            "upgrade-insecure-requests": "1",
            "referer": REFERER_SIGNIN,
        },
    )
    print(f"      → HTTP {r.status_code}")
    print(f"      final URL: {r.url}")

    interpark_cookies = [c for c in client.cookies.jar if "interpark.com" in c.domain]
    print(f"\n      interpark.com 쿠키 {len(interpark_cookies)}개:")
    for c in interpark_cookies:
        print(f"        • {c.name:30s} domain={c.domain}")

    saved = _save_cookies(client)
    print(f"\n[✓] {len(saved)}개 쿠키 → {COOKIE_PATH}")
    return client


def verify_booking_api(client: httpx.Client) -> None:
    """로그인 세션으로 4.22 경기 SportsBookingInfo 호출 (예매하기 버튼 재현)."""
    import requests

    from booking_api import GAME_KW_NC_0422, call_booking_info, print_result

    print("\n========== 검증: SportsBookingInfo (4.22 키움 vs NC) ==========")
    s = requests.Session()
    for c in client.cookies.jar:
        s.cookies.set(c.name, c.value, domain=c.domain, path=c.path)
    res = call_booking_info(s, GAME_KW_NC_0422)
    print_result(res)


def main() -> int:
    email = os.getenv("INTERPARK_ID")
    password = os.getenv("INTERPARK_PW")
    if not email or not password:
        print("[ERR] 환경변수 INTERPARK_ID, INTERPARK_PW 가 필요합니다.")
        print('예) INTERPARK_ID="..." INTERPARK_PW="..." python3 python/login_http.py')
        return 1

    headless = os.getenv("HEADLESS", "1") != "0"

    try:
        client = login(email, password, headless=headless)
    except Exception as e:
        print(f"\n[ERR] {e}")
        return 1

    try:
        verify_booking_api(client)
    finally:
        client.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
