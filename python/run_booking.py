"""4.22 키움 vs NC 예매 자동화 — 정각 실행 진입점.

⚠️ 주의: 실제 좌석 선택·결제는 하지 않습니다. BookMain 페이지 HTML까지만 로드하고
   결과 정보(쿠키, 최종 URL)를 파일로 남겨서 브라우저로 이어받을 수 있게 합니다.

사용법:
  # 즉시 실행 (테스트)
  python3 python/run_booking.py now

  # 15:00:00(오늘 또는 내일) 정각에 실행
  python3 python/run_booking.py 15:00:00

  # 특정 일시 (서버 시간 기준)
  python3 python/run_booking.py "2026-04-22 15:00:00"

사전 요구:
  python/cookies.json 이 유효한 로그인 세션이어야 함 (login_cdp.py로 생성)
"""

from __future__ import annotations

import json
import sys
from datetime import datetime
from pathlib import Path

from booking_api import GAME_KW_NC_0422
from booking_flow import run_flow, session_from_cookies_json
from time_sync import parse_target, sync_server_time, wait_until

COOKIE_PATH = Path(__file__).parent / "cookies.json"
RESULT_DIR = Path(__file__).parent / "results"


def save_result(result: dict) -> Path:
    RESULT_DIR.mkdir(exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    p = RESULT_DIR / f"booking_{ts}.json"
    html_path = RESULT_DIR / f"booking_{ts}.html"
    html_path.write_text(result.pop("bookMainHtml", ""), encoding="utf-8", errors="replace")
    result["bookMainHtmlPath"] = str(html_path)
    p.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    return p


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    when = sys.argv[1]

    if not COOKIE_PATH.exists():
        print(f"[ERR] {COOKIE_PATH} 없음. 먼저 login_cdp.py로 로그인하세요.")
        return 1

    print(f"[INIT] 쿠키 로드: {COOKIE_PATH}")
    session = session_from_cookies_json(COOKIE_PATH)

    game = GAME_KW_NC_0422
    print(f"[GAME] {game['label']}")
    print(f"       goodsCode={game['goodsCode']} playDate={game['playDate']} playSeq={game['playSeq']}")

    if when.lower() != "now":
        target = parse_target(when)
        off = sync_server_time()
        print(f"[WAIT] 정각 {target.isoformat()} 까지 대기 (offset={off}ms)")
        wait_until(target, off, preempt_s=1.2)
    else:
        print("[WAIT] 즉시 실행")

    try:
        result = run_flow(session, game, poll_interval_s=2.0)
    except Exception as e:
        print(f"\n[ERR] 플로우 실패: {type(e).__name__}: {e}")
        return 1

    p = save_result(result)
    print(f"\n[✓] 결과 저장: {p}")
    print(f"    BookMain URL: {result['bookMainUrl']}")
    print(f"    HTML 파일   : {result['bookMainHtmlPath']}")
    print("\n👉 브라우저에서 이어받으려면 cookies.json의 쿠키를 주입한 상태로")
    print("   BookMain URL 을 열면 좌석 선택 단계로 진입합니다.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
