"""전체 예매 플로우 오케스트레이터.

STEP 1) fetch signature
STEP 2) click 예매하기 (SportsBookingInfo) → waiting redirectUrl
STEP 3) enter queue (line-up)
STEP 4) poll rank until isDone
STEP 5) pass waiting (oneStopUrl = WaitingServiceSession.asp)
STEP 6) open BookMain (예매창 HTML 로드) ← 여기서 멈춤

⚠️ 좌석 자동 선택·결제는 의도적으로 하지 않습니다.
   BookMain HTML + 쿠키만 확보하고, 실제 좌석 고르는 것은 사람이 브라우저에서 이어서.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import requests

from booking_api import click_booking_button, fetch_goods_signatures, find_signature_for, call_booking_info
from waiting_queue import (
    enter_queue,
    extract_key,
    is_cleared,
    parse_autosubmit_form,
    pass_waiting,
    poll_until_done,
    submit_book_main,
)


def session_from_cookies_json(path: Path) -> requests.Session:
    data = json.loads(path.read_text(encoding="utf-8"))
    cookies = data["cookies"] if isinstance(data, dict) and "cookies" in data else data
    s = requests.Session()
    for c in cookies:
        s.cookies.set(
            c["name"], c["value"],
            domain=c.get("domain", ".interpark.com").lstrip("."),
            path=c.get("path", "/"),
        )
    return s


def run_flow(session: requests.Session, game: dict[str, str], poll_interval_s: float = 2.0) -> dict[str, Any]:
    """정각 이후 호출되는 전체 플로우. 각 단계 실패 시 예외."""
    print("\n[STEP 1] GoodsInfoList → signature 추출")
    games = fetch_goods_signatures(
        session,
        sports_code=game.get("sportsCode", "07001"),
        team_code=game.get("teamCode", "PB003"),
    )
    sig = find_signature_for(games, game["goodsCode"])
    if not sig:
        raise RuntimeError(f"signature 없음 (goodsCode={game['goodsCode']}, 로그인/목록 확인)")
    print(f"          signature = {sig}")

    print("\n[STEP 2] SportsBookingInfo (= 예매하기 클릭)")
    r = call_booking_info(session, game, signature=sig)
    print(f"          HTTP {r.status_code}  {r.headers.get('Content-Type','')}")
    data = r.json()
    redirect_url = data.get("redirectUrl")
    if not redirect_url:
        raise RuntimeError(f"redirectUrl 없음: {data}")
    print(f"          redirectUrl = {redirect_url[:120]}...")

    print("\n[STEP 3] POST /waiting/api/line-up")
    key = extract_key(redirect_url)
    print(f"          key ({len(key)}B) 추출 완료")
    lineup = enter_queue(session, key)

    waiting_id = lineup["waitingId"]
    if is_cleared(lineup):
        final = lineup
        print("\n[STEP 4] line-up 응답에 이미 sessionId 포함 → 폴링 생략")
    else:
        print("\n[STEP 4] rank 폴링")
        final = poll_until_done(session, waiting_id, interval_s=poll_interval_s)

    session_id = final.get("sessionId")
    one_stop_url = final.get("oneStopUrl")
    if not one_stop_url:
        raise RuntimeError(f"oneStopUrl 없음: {final}")

    print("\n[STEP 5] WaitingServiceSession.asp (대기열 통과)")
    pass_res = pass_waiting(session, one_stop_url)

    print("\n[STEP 6] auto-submit form 파싱 → BookMain.asp POST")
    action_url, fields = parse_autosubmit_form(pass_res.text)
    print(f"          action = {action_url}")
    print(f"          fields = { {k: v for k, v in fields.items() if k != 'SessionId'} }")
    book_res = submit_book_main(session, action_url, fields, referer=pass_res.url)
    print(f"          최종 URL  = {book_res.url}")
    print(f"          HTML 크기 = {len(book_res.text)}B")

    return {
        "game": game,
        "signature": sig,
        "waitingId": waiting_id,
        "sessionId": session_id,
        "oneStopUrl": one_stop_url,
        "waitingServiceHtml": pass_res.text,
        "bookMainAction": action_url,
        "bookMainFields": fields,
        "bookMainUrl": book_res.url,
        "bookMainHtml": book_res.text,
        "lineupResponse": lineup,
        "finalRankResponse": final,
    }
