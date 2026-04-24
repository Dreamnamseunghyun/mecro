"""사용자 실제 Chrome에 CDP로 붙어서 수동 로그인 → 쿠키 회수.

Playwright가 띄운 Chromium은 navigator.webdriver 등으로 봇 감지되어
reCAPTCHA Enterprise 토큰을 못 받습니다. 그래서 '진짜' Chrome을
사용자가 띄우고, 여기는 CDP로 붙어서 쿠키만 빼 옵니다.

=== 사용 순서 ===
1) 이 Chrome을 먼저 실행 (기존 Chrome과 별도 프로파일 권장)

   /Applications/Google\\ Chrome.app/Contents/MacOS/Google\\ Chrome \\
     --remote-debugging-port=9222 \\
     --user-data-dir="$HOME/chrome-ticket-profile"

2) 열린 Chrome에서 https://ticket.interpark.com → 로그인 (수동, reCAPTCHA 직접 통과)

3) 로그인 후 이 스크립트 실행:
     python3 python/login_cdp.py

   → python/cookies.json 저장 + SportsBookingInfo 검증 호출
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CDP_ENDPOINT = "http://127.0.0.1:9222"
COOKIE_PATH = Path(__file__).parent / "cookies.json"
INTERESTING = ("interpark.com", "yanolja.com")

CHROME_CMD = (
    "/Applications/Google\\ Chrome.app/Contents/MacOS/Google\\ Chrome "
    "--remote-debugging-port=9222 "
    '--user-data-dir="$HOME/chrome-ticket-profile"'
)


def main() -> int:
    with sync_playwright() as p:
        try:
            browser = p.chromium.connect_over_cdp(CDP_ENDPOINT, timeout=5000)
        except Exception as e:
            print("[ERR] CDP 연결 실패. 먼저 Chrome을 아래 명령으로 띄워주세요:\n")
            print(f"   {CHROME_CMD}\n")
            print(f"원인: {e}")
            return 1

        contexts = browser.contexts or [browser.new_context()]
        total_pages = sum(len(c.pages) for c in contexts)
        print(f"[OK] CDP 연결됨. contexts={len(contexts)}, pages={total_pages}")

        interpark_pages = []
        for c in contexts:
            for pg in c.pages:
                print(f"     • {pg.url[:120]}")
                if any(k in pg.url for k in INTERESTING):
                    interpark_pages.append(pg)

        if not interpark_pages:
            print("\n⚠️  interpark.com / yanolja.com 열려있는 탭이 없습니다.")
            print("    Chrome에서 ticket.interpark.com 접속 후 로그인하세요.")

        input("\n>>> Chrome에서 로그인 완료 후 Enter: ")

        all_cookies: list[dict] = []
        seen = set()
        for c in browser.contexts:
            for ck in c.cookies():
                key = (ck["name"], ck["domain"], ck.get("path", "/"))
                if key in seen:
                    continue
                seen.add(key)
                all_cookies.append(ck)

        relevant = [c for c in all_cookies if any(k in c["domain"] for k in INTERESTING)]
        print(f"\n[COOKIES] 관련 도메인 {len(relevant)}개 / 전체 {len(all_cookies)}개")

        by_domain: dict[str, list[str]] = {}
        for c in relevant:
            by_domain.setdefault(c["domain"], []).append(c["name"])
        for dom in sorted(by_domain):
            names = ", ".join(sorted(by_domain[dom]))
            print(f"     {dom}: {names}")

        # 핵심 쿠키 존재 확인
        have = {c["name"] for c in relevant}
        required = {"id_token", "interparkstamp", "interparkSNO"}
        missing = required - have
        if missing:
            print(f"\n⚠️  필수 쿠키 누락: {missing}")
            print("    로그인이 완전히 끝났는지 확인하세요.")
        else:
            print("\n[✓] 핵심 interpark 쿠키 확인됨")

        out = {"cookies": relevant}
        COOKIE_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"[✓] {COOKIE_PATH}")

        browser.close()

    print("\n========== 검증: SportsBookingInfo (4.22 키움 vs NC) ==========")
    import subprocess

    subprocess.run(
        [
            sys.executable,
            str(Path(__file__).parent / "cookie_injection_test.py"),
            "--from-file",
            str(COOKIE_PATH),
        ],
        check=False,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
