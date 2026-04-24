"""
4.22(수) 키움 vs NC @ 고척 — 예매하기 버튼 클릭 재현 테스트.

브라우저에서 SportsBooking('False','N','26004239','20260422','001','','N','N')를
실행할 때 내부적으로 GET /Contents/Sports/SportsBookingInfo 가 호출된다.
이 스크립트는 그 요청을 그대로 재현해 응답을 확인한다.
"""

from urllib.parse import quote

import requests

BASE = "https://ticket.interpark.com"
REFERER = f"{BASE}/Contents/Sports/GoodsInfo?SportsCode=07001&TeamCode=PB003"

GAME = {
    "label": "2026-04-22 (수) 18:30 키움 히어로즈 vs NC 다이노스 @ 고척스카이돔",
    "goodsCode": "26004239",
    "playDate":  "20260422",
    "playSeq":   "001",
    "signature": "",
}


def click_booking(game: dict) -> requests.Response:
    url = f"{BASE}/Contents/Sports/SportsBookingInfo"
    params = {
        "goodsCode": game["goodsCode"],
        "signature": quote(game["signature"]),
        "playDate":  game["playDate"],
        "playSeq":   game["playSeq"],
    }
    headers = {
        "X-Requested-With": "XMLHttpRequest",
        "Referer": REFERER,
        "User-Agent": (
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/124.0 Safari/537.36"
        ),
        "Accept": "application/json, text/javascript, */*; q=0.01",
    }
    return requests.get(url, params=params, headers=headers, timeout=10)


def main() -> None:
    print(f"[TARGET] {GAME['label']}")
    print(f"[PARAMS] goodsCode={GAME['goodsCode']} "
          f"playDate={GAME['playDate']} playSeq={GAME['playSeq']}")
    print()

    res = click_booking(GAME)

    print(f"[HTTP ] {res.status_code} {res.reason}")
    print(f"[URL  ] {res.url}")
    print(f"[TYPE ] {res.headers.get('Content-Type')}")
    print("[BODY ]")
    print(res.text[:1500])

    try:
        data = res.json()
    except ValueError:
        print("\n[JSON ] (JSON 아님)")
        return

    print("\n[JSON ]")
    for k, v in data.items():
        print(f"  {k}: {v}")

    if redirect := data.get("redirectUrl"):
        print(f"\n[OK] 예매창 URL 획득 → {redirect}")
    elif msg := data.get("message"):
        print(f"\n[MSG] {msg}")


if __name__ == "__main__":
    main()
