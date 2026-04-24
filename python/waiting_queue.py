"""대기열 API 래퍼.

플로우:
  1) SportsBookingInfo 응답의 redirectUrl에서 `key` 쿼리 파라미터 추출
  2) POST ent-waiting-api.interpark.com/waiting/api/line-up  body={"key": "..."}
     → { goodsCode, waitingId, sessionId, oneStopUrl, isDone, isAlmost,
         remainAwaiter, bizCode, ... }
  3) isDone=False면 GET /waiting/api/rank?waitingId=... 폴링
  4) isDone=True 되면 sessionId + oneStopUrl 확보
  5) oneStopUrl(= WaitingServiceSession.asp ...)로 GET → 본 예매 세션 시작
"""

from __future__ import annotations

import time
from typing import Any, Callable
from urllib.parse import parse_qs, urlparse

import requests

LINEUP_URL = "https://ent-waiting-api.interpark.com/waiting/api/line-up"
RANK_URL = "https://ent-waiting-api.interpark.com/waiting/api/rank"
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
)


def extract_key(redirect_url: str) -> str:
    """SportsBookingInfo.redirectUrl → key 쿼리 값 추출 (URL-decoded)."""
    q = parse_qs(urlparse(redirect_url).query)
    if "key" not in q:
        raise ValueError(f"redirectUrl에 key 없음: {redirect_url[:200]}")
    return q["key"][0]


def enter_queue(session: requests.Session, key: str) -> dict[str, Any]:
    """POST /waiting/api/line-up → 대기 슬롯 발급."""
    r = session.post(
        LINEUP_URL,
        json={"key": key},
        headers={
            "Content-Type": "application/json",
            "Accept": "*/*",
            "Origin": "https://tickets.interpark.com",
            "Referer": "https://tickets.interpark.com/",
            "User-Agent": UA,
        },
        timeout=10,
    )
    r.raise_for_status()
    data = r.json()
    _log_state("[queue]", data)
    return data


def is_cleared(data: dict[str, Any]) -> bool:
    """대기열 통과했는지. isDone 이거나 sessionId+oneStopUrl 다 있으면 통과."""
    if data.get("isDone"):
        return True
    if data.get("sessionId") and data.get("oneStopUrl"):
        return True
    return False


def fetch_rank(session: requests.Session, waiting_id: str) -> dict[str, Any]:
    r = session.get(
        RANK_URL,
        params={"waitingId": waiting_id},
        headers={
            "Accept": "*/*",
            "Origin": "https://tickets.interpark.com",
            "Referer": "https://tickets.interpark.com/",
            "User-Agent": UA,
        },
        timeout=10,
    )
    r.raise_for_status()
    return r.json()


def poll_until_done(
    session: requests.Session,
    waiting_id: str,
    interval_s: float = 2.0,
    max_wait_s: float = 3600,
    on_tick: Callable[[dict[str, Any]], None] | None = None,
) -> dict[str, Any]:
    """통과할 때까지 rank 조회. 최종 응답 반환.

    통과 판단: isDone=True  OR  sessionId+oneStopUrl 둘 다 있음.
    403/429 발생 시 이미 통과한 상태면 최근 성공 응답 반환, 아니면 예외.
    """
    start = time.time()
    last_ok: dict[str, Any] | None = None
    while True:
        try:
            last = fetch_rank(session, waiting_id)
        except requests.HTTPError as e:
            code = e.response.status_code if e.response is not None else None
            if code in (403, 429) and last_ok and is_cleared(last_ok):
                print(f"[rank] HTTP {code} 이후 폴링 중단 (이미 통과 상태)")
                return last_ok
            raise
        last_ok = last
        _log_state("[rank]", last)
        if on_tick:
            on_tick(last)
        if is_cleared(last):
            return last
        if time.time() - start > max_wait_s:
            raise TimeoutError(f"대기열 {max_wait_s}초 초과")
        time.sleep(interval_s)


def pass_waiting(session: requests.Session, one_stop_url: str) -> requests.Response:
    """oneStopUrl(=WaitingServiceSession.asp) 호출해서 본 예매 세션 수립."""
    r = session.get(
        one_stop_url,
        headers={
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9",
            "User-Agent": UA,
            "Referer": "https://tickets.interpark.com/",
        },
        timeout=10,
        allow_redirects=True,
    )
    # euc-kr 페이지이므로 인코딩 명시
    if r.encoding is None or r.encoding.lower() == "iso-8859-1":
        r.encoding = "euc-kr"
    print(f"[pass ] HTTP {r.status_code}  url={r.url[:180]}  body={len(r.text)}B")
    return r


def parse_autosubmit_form(html: str) -> tuple[str, dict[str, str]]:
    """<form action=... method=post>+hidden inputs 파싱 → (action_url, fields_dict)."""
    import re
    from html import unescape
    m = re.search(r'<form[^>]*action=["\']([^"\']+)["\']', html, re.IGNORECASE)
    if not m:
        raise ValueError("폼 action 찾지 못함")
    action = unescape(m.group(1))
    fields: dict[str, str] = {}
    for m in re.finditer(
        r'<input[^>]*name=["\']([^"\']+)["\'][^>]*value=["\']([^"\']*)["\']',
        html, re.IGNORECASE,
    ):
        fields[m.group(1)] = unescape(m.group(2))
    return action, fields


def submit_book_main(
    session: requests.Session, action_url: str, fields: dict[str, str], referer: str
) -> requests.Response:
    """파싱한 form을 실제 BookMain.asp로 POST."""
    r = session.post(
        action_url,
        data=fields,
        headers={
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9",
            "Content-Type": "application/x-www-form-urlencoded",
            "Origin": "https://poticket.interpark.com",
            "Referer": referer,
            "User-Agent": UA,
            "Upgrade-Insecure-Requests": "1",
        },
        timeout=10,
        allow_redirects=True,
    )
    if r.encoding is None or r.encoding.lower() == "iso-8859-1":
        r.encoding = "euc-kr"
    print(f"[book ] HTTP {r.status_code}  url={r.url[:180]}  body={len(r.text)}B")
    return r


def _log_state(prefix: str, data: dict[str, Any]) -> None:
    import json as _json
    fields = ["waitingId", "remainAwaiter", "isAlmost", "isDone", "sessionId", "bizCode", "oneStopUrl"]
    shown = {k: data.get(k) for k in fields if k in data}
    if shown:
        msg = "  ".join(f"{k}={_short(v)}" for k, v in shown.items())
    else:
        msg = f"(non-standard) {_short(_json.dumps(data, ensure_ascii=False), 200)}"
    print(f"{prefix} {msg}")


def _short(v: Any, n: int = 60) -> str:
    s = str(v)
    return s if len(s) <= n else s[:n] + "..."
