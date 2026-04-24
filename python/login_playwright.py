"""
Playwright 로그인 자동화 → 쿠키 저장 → 예매 버튼 클릭 테스트.

인터파크 로그인은 accounts.yanolja.com SSO로 위임되어 있고
reCAPTCHA / 기기 인증이 붙는 경우가 있어 '완전 자동'은 불안정.
따라서 이 스크립트는:

  1) Chromium을 띄워서 로그인 페이지로 이동 (headless=False)
  2) INTERPARK_ID / INTERPARK_PW 환경변수가 있으면 자동 입력까지 시도
  3) 나머지(캡차·2FA·로그인 버튼)는 사용자가 브라우저에서 완료
  4) 터미널에서 Enter → 쿠키를 python/cookies.json 으로 저장
  5) 저장된 세션으로 SportsBookingInfo 호출 (= 4.22 경기 예매하기 클릭)

사용법:
  python3 python/login_playwright.py
  INTERPARK_ID=... INTERPARK_PW=... python3 python/login_playwright.py
"""

import json
import os
import sys
from pathlib import Path

import requests
from playwright.sync_api import Playwright, sync_playwright

from booking_api import BASE, GAME_KW_NC_0422, call_booking_info, print_result

COOKIE_PATH = Path(__file__).parent / "cookies.json"
LOGIN_GATE = f"{BASE}/Gate/TPLogin.asp"
HOME = f"{BASE}/"


def try_autofill(page, user_id: str, user_pw: str) -> None:
    """야놀자 SSO 로그인 폼 자동 입력. 실패해도 조용히 넘어감."""
    try:
        page.wait_for_selector('input[type="text"], input[name*="id" i], input[name*="email" i]',
                               timeout=8000)
        id_box = page.locator(
            'input[name*="id" i], input[name*="email" i], input[type="text"]'
        ).first
        pw_box = page.locator('input[type="password"]').first
        id_box.fill(user_id)
        pw_box.fill(user_pw)
        print("[AUTO ] ID/PW 입력 완료. 브라우저에서 로그인 버튼을 눌러 주세요.")
    except Exception as e:
        print(f"[AUTO ] 자동 입력 실패(수동으로 진행): {e}")


def run(pw: Playwright) -> dict:
    browser = pw.chromium.launch(headless=False)
    context = browser.new_context(
        user_agent=(
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/124.0 Safari/537.36"
        )
    )
    page = context.new_page()

    print(f"[OPEN ] {LOGIN_GATE}")
    page.goto(LOGIN_GATE, wait_until="domcontentloaded")

    user_id = os.getenv("INTERPARK_ID")
    user_pw = os.getenv("INTERPARK_PW")
    if user_id and user_pw:
        try_autofill(page, user_id, user_pw)
    else:
        print("[MANUAL] 환경변수 없음 → 브라우저에서 직접 로그인해 주세요.")

    input("\n>>> 브라우저에서 로그인이 끝나면 여기에서 Enter: ")

    print(f"[NAV  ] {HOME} 로 이동해 세션 쿠키 확보")
    page.goto(HOME, wait_until="domcontentloaded")

    storage = context.storage_state()
    COOKIE_PATH.write_text(json.dumps(storage, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[SAVE ] 쿠키 {len(storage.get('cookies', []))}개 → {COOKIE_PATH}")

    cookies = storage["cookies"]
    browser.close()
    return cookies


def cookies_to_session(cookies: list[dict]) -> requests.Session:
    s = requests.Session()
    for c in cookies:
        s.cookies.set(
            c["name"],
            c["value"],
            domain=c.get("domain", ".interpark.com"),
            path=c.get("path", "/"),
        )
    return s


def main() -> int:
    with sync_playwright() as pw:
        cookies = run(pw)

    print("\n========== SportsBookingInfo 호출 ==========")
    game = GAME_KW_NC_0422
    print(f"[TARGET] {game['label']}\n")

    session = cookies_to_session(cookies)
    res = call_booking_info(session, game)
    print_result(res)
    return 0


if __name__ == "__main__":
    sys.exit(main())
