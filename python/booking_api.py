"""공용: 예매하기 클릭(=SportsBookingInfo) 재현 로직.

핵심 발견: `signature`는 서버가 **로그인된 상태에서 GoodsInfoList를 호출할 때**
SportsBooking('...', '<signature>', ...) 형태로 HTML에 직접 박아서 내려준다.
타임스탬프(.YYYYMMDDHHMMSS)가 포함되어 수명이 있으므로
호출 직전에 새로 받아야 한다.
"""

import re
from urllib.parse import quote

import requests

BASE = "https://ticket.interpark.com"
REFERER = f"{BASE}/Contents/Sports/GoodsInfo?SportsCode=07001&TeamCode=PB003"
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/124.0 Safari/537.36"
)

GAME_KW_NC_0422 = {
    "label": "2026-04-22 (수) 18:30 키움 vs NC @ 고척스카이돔",
    "goodsCode": "26004239",
    "playDate":  "20260422",
    "playSeq":   "001",
    "sportsCode": "07001",
    "teamCode":   "PB003",
}

_SPORTS_BOOKING_RE = re.compile(
    r"SportsBooking\("
    r"'(?P<isLogIn>[^']*)',"
    r"'(?P<ciAuth>[^']*)',"
    r"'(?P<goodsCode>[^']*)',"
    r"'(?P<playDate>[^']*)',"
    r"'(?P<playSeq>[^']*)',"
    r"'(?P<signature>[^']*)',"
    r"'(?P<certifyYN>[^']*)',"
    r"'(?P<preBookingYN>[^']*)'\)"
)


def fetch_goods_signatures(
    session: requests.Session,
    sports_code: str = "07001",
    team_code: str = "PB003",
) -> list[dict]:
    """로그인 세션으로 GoodsInfoList 호출 → signature 포함 경기 목록 반환."""
    r = session.post(
        f"{BASE}/Contents/Sports/GoodsInfoList",
        data={
            "SportsCode": sports_code,
            "TeamCode":   team_code,
            "Page":       "0",
            "PageSize":   "6",
        },
        headers={
            "X-Requested-With": "XMLHttpRequest",
            "Referer": REFERER,
            "User-Agent": UA,
            "Accept": "*/*",
        },
        timeout=10,
    )
    r.raise_for_status()
    games = []
    for m in _SPORTS_BOOKING_RE.finditer(r.text):
        games.append(m.groupdict())
    return games


def find_signature_for(games: list[dict], goods_code: str) -> str | None:
    for g in games:
        if g["goodsCode"] == goods_code:
            return g["signature"]
    return None


def call_booking_info(
    session: requests.Session,
    game: dict,
    signature: str | None = None,
) -> requests.Response:
    """SportsBookingInfo GET (= 예매하기 버튼 클릭)."""
    sig = signature if signature is not None else game.get("signature", "")
    url = f"{BASE}/Contents/Sports/SportsBookingInfo"
    params = {
        "goodsCode": game["goodsCode"],
        "signature": quote(sig),
        "playDate":  game["playDate"],
        "playSeq":   game["playSeq"],
    }
    headers = {
        "X-Requested-With": "XMLHttpRequest",
        "Referer": REFERER,
        "User-Agent": UA,
        "Accept": "application/json, text/javascript, */*; q=0.01",
    }
    return session.get(url, params=params, headers=headers, timeout=10)


def click_booking_button(
    session: requests.Session,
    game: dict,
) -> requests.Response:
    """실제 '예매하기' 버튼 클릭 전 과정 재현: GoodsInfoList → signature 추출 → SportsBookingInfo."""
    games = fetch_goods_signatures(
        session,
        sports_code=game.get("sportsCode", "07001"),
        team_code=game.get("teamCode", "PB003"),
    )
    print(f"[GAMES] GoodsInfoList → {len(games)}경기")
    for g in games:
        mark = "  ← target" if g["goodsCode"] == game["goodsCode"] else ""
        sig = g["signature"]
        sig_short = (sig[:40] + "...") if sig else "(empty)"
        print(f"   {g['goodsCode']}  {g['playDate']}  login={g['isLogIn']}  sig={sig_short}{mark}")

    sig = find_signature_for(games, game["goodsCode"])
    if sig is None:
        raise RuntimeError(f"goodsCode={game['goodsCode']} 경기가 목록에 없음")
    if not sig:
        raise RuntimeError("signature가 비어있음 → 로그인 세션 문제 의심")

    print(f"\n[SIG  ] {sig}")
    return call_booking_info(session, game, signature=sig)


def print_result(res: requests.Response) -> dict | None:
    print(f"[HTTP ] {res.status_code} {res.reason}")
    print(f"[URL  ] {res.url}")
    print(f"[TYPE ] {res.headers.get('Content-Type')}")
    print("[BODY ]")
    print(res.text[:1500])
    try:
        data = res.json()
    except ValueError:
        print("\n[JSON ] (JSON 아님)")
        return None
    print("\n[JSON ]")
    for k, v in data.items():
        print(f"  {k}: {v}")
    if redirect := data.get("redirectUrl"):
        print(f"\n[OK] 예매창 URL 획득 → {redirect}")
    elif msg := data.get("message"):
        print(f"\n[MSG] {msg}")
    return data
