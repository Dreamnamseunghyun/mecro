"""브라우저 단일 클라이언트로 전 플로우 수행 — Python은 타이밍만.

구조:
  - Python: 서버시간 동기화 + 정각 대기
  - Browser(CDP): sports 페이지 로드 → 예매하기 버튼 클릭 → 대기열 → BookMain

Python은 HTTP 요청을 하나도 하지 않으므로 Python↔Chrome 쿠키/지문 괴리가 없음.
Chrome 로그인 세션이 살아있어야 함 (login_cdp.py 프로파일).

사전 준비:
  /Applications/Google\\ Chrome.app/Contents/MacOS/Google\\ Chrome \\
    --remote-debugging-port=9222 \\
    --user-data-dir="$HOME/chrome-ticket-profile"
"""

from __future__ import annotations

import sys

from playwright.sync_api import sync_playwright

from booking_api import GAME_KW_NC_0422
from time_sync import parse_target, sync_server_time, wait_until

CDP_ENDPOINT = "http://127.0.0.1:9222"


def main() -> int:
    when = sys.argv[1] if len(sys.argv) > 1 else "now"

    game = GAME_KW_NC_0422
    goods_code = game["goodsCode"]
    sports_code = game.get("sportsCode", "07001")
    team_code = game.get("teamCode", "PB003")
    sports_url = (
        f"https://ticket.interpark.com/Contents/Sports/GoodsInfo"
        f"?SportsCode={sports_code}&TeamCode={team_code}"
    )
    button_sel = f"a[onclick*=\"SportsBooking('True'\"][onclick*=\"'{goods_code}'\"]"

    print(f"[GAME] {game['label']}")
    print(f"[URL ] {sports_url}")

    with sync_playwright() as p:
        try:
            browser = p.chromium.connect_over_cdp(CDP_ENDPOINT, timeout=5000)
        except Exception as e:
            print(f"[ERR] Chrome CDP 연결 실패: {e}\n"
                  f"먼저 Chrome을 --remote-debugging-port=9222 로 띄우세요.")
            return 1

        ctx = browser.contexts[0] if browser.contexts else browser.new_context()

        ctx.add_init_script(
            """
            window._alerts = [];
            const _a = window.alert;
            window.alert = function(m){ window._alerts.push(String(m)); console.log('[alert]', m); };
            window.close = function(){ console.log('[window.close blocked]'); };
            """
        )

        page = None
        for existing in ctx.pages:
            if "ticket.interpark.com" in existing.url:
                page = existing
                break
        if page is None:
            page = ctx.new_page()

        attach_listeners(page, "MAIN")

        print(f"\n[LOAD] sports 페이지 진입")
        page.goto(sports_url, wait_until="networkidle", timeout=30000)

        # 로그인 완료(reissuetoken) 반영될 때까지 'True' 버튼 최대 30초 대기
        onclick = _wait_login_button(page, goods_code, button_sel, timeout_s=30)
        if onclick is None:
            # 재시도: 한 번 리로드 (reissuetoken이 쿠키 갱신한 후 SSR 다시)
            print("[RETRY] 리로드 후 재확인")
            page.reload(wait_until="networkidle", timeout=30000)
            onclick = _wait_login_button(page, goods_code, button_sel, timeout_s=20)

        if onclick is None:
            print("[ERR] 로그인 상태로 렌더되지 않음. 먼저:")
            print("  1) Chrome 탭에서 수동으로 로그인 확인")
            print("  2) 또는 python python/login_cdp.py 로 세션 갱신")
            _hold()
            return 1

        print(f"[BTN ] {onclick}")

        if when.lower() != "now":
            target = parse_target(when)
            off = sync_server_time()
            print(f"\n[WAIT] {target.isoformat()} 까지 (offset={off}ms)")
            wait_until(target, off, preempt_s=1.2)

        print(f"\n[FIRE] 예매하기 클릭")
        try:
            with page.expect_popup(timeout=60000) as popup_info:
                page.click(button_sel)
            popup = popup_info.value
        except Exception as e:
            print(f"[ERR] popup 미발생: {e}")
            print(f"     현재 URL = {page.url}")
            _hold()
            return 1

        attach_listeners(popup, "POPUP")
        print(f"[POP ] 최초 URL = {popup.url}")

        try:
            popup.wait_for_url("**/BookMain.asp**", timeout=60000)
            print(f"[POP ] 최종 URL = {popup.url}")
            print(f"[POP ] ✓ 좌석 페이지 진입!")
        except Exception:
            print(f"[POP ] BookMain 미도달. 현재 URL = {popup.url}")
            try:
                alerts = popup.evaluate("() => window._alerts || []")
                if alerts:
                    print(f"[POP ] alerts: {alerts}")
            except Exception:
                pass

        _hold()
    return 0


def attach_listeners(pg, tag: str) -> None:
    pg.on("dialog", lambda d: (print(f"[{tag} DIALOG:{d.type}] {d.message}"), d.accept()))
    pg.on("console", lambda m: print(f"[{tag} CONSOLE:{m.type}] {m.text[:200]}"))
    pg.on("pageerror", lambda e: print(f"[{tag} PAGEERROR] {e}"))
    pg.on("close", lambda: print(f"[{tag} closed]"))

    def on_response(res):
        url = res.url
        if any(k in url for k in ("interpark.com", "yanolja.com")) and \
           not any(k in url for k in (".js", ".css", ".png", ".jpg", ".svg", ".woff", ".gif", "/ccm/", "analytics", "capig", "nclog")):
            try:
                print(f"[{tag} NET] {res.status} {res.request.method} {url[:180]}")
            except Exception:
                pass
    pg.on("response", on_response)


def _wait_login_button(page, goods_code: str, selector: str, timeout_s: int = 30) -> str | None:
    """'True'(로그인) 버튼이 나타날 때까지 최대 timeout_s초 대기.

    리스트가 'False'로 렌더됐다 reissuetoken 후 'True'로 갱신되는 경우를 커버.
    """
    import time
    start = time.time()
    while time.time() - start < timeout_s:
        try:
            el = page.query_selector(selector)
            if el:
                oc = el.get_attribute("onclick") or ""
                if f"'{goods_code}'" in oc:
                    return oc
        except Exception:
            pass
        time.sleep(1)
    return None


def _hold() -> None:
    print("\n[HOLD] Enter 누르면 종료 (Chrome 탭은 유지):")
    try:
        input()
    except (EOFError, KeyboardInterrupt):
        pass


if __name__ == "__main__":
    sys.exit(main())
