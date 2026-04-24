"""
쿠키 주입 테스트.

사용법:
  1) 브라우저에서 ticket.interpark.com 로그인
  2) DevTools → Application → Cookies → ticket.interpark.com 전체 복사
     또는 Network 탭에서 아무 요청의 Request Headers → `cookie: ...` 한 줄 복사
  3) 아래 중 하나로 실행:

     # (a) cookie 헤더 한 줄 통째로
     export INTERPARK_COOKIE='ASP.NET_SessionId=xxx; ACT_MEMBER=...; ...'
     python3 python/cookie_injection_test.py

     # (b) Playwright 로그인으로 저장해둔 cookies.json 사용
     python3 python/cookie_injection_test.py --from-file python/cookies.json
"""

import argparse
import json
import os
import sys
from pathlib import Path

import requests

from booking_api import GAME_KW_NC_0422, click_booking_button, print_result


def session_from_cookie_header(cookie_header: str) -> requests.Session:
    s = requests.Session()
    for part in cookie_header.split(";"):
        part = part.strip()
        if not part or "=" not in part:
            continue
        name, value = part.split("=", 1)
        s.cookies.set(name.strip(), value.strip(), domain=".interpark.com")
    return s


def session_from_playwright_json(path: Path) -> requests.Session:
    data = json.loads(path.read_text(encoding="utf-8"))
    cookies = data["cookies"] if isinstance(data, dict) and "cookies" in data else data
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
    ap = argparse.ArgumentParser()
    ap.add_argument("--from-file", type=Path, help="Playwright storage_state JSON 경로")
    args = ap.parse_args()

    if args.from_file:
        if not args.from_file.exists():
            print(f"[ERR] 쿠키 파일 없음: {args.from_file}")
            return 1
        session = session_from_playwright_json(args.from_file)
        print(f"[COOKIE] {args.from_file} 에서 {len(session.cookies)}개 로드")
    else:
        cookie_header = os.getenv("INTERPARK_COOKIE")
        if not cookie_header:
            print("[ERR] INTERPARK_COOKIE 환경변수 또는 --from-file 필요")
            print(__doc__)
            return 1
        session = session_from_cookie_header(cookie_header)
        print(f"[COOKIE] 헤더에서 {len(session.cookies)}개 로드")

    game = GAME_KW_NC_0422
    print(f"[TARGET] {game['label']}")
    print(f"[PARAMS] goodsCode={game['goodsCode']} "
          f"playDate={game['playDate']} playSeq={game['playSeq']}\n")

    res = click_booking_button(session, game)
    print_result(res)
    return 0


if __name__ == "__main__":
    sys.exit(main())
