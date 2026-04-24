"""reCAPTCHA Enterprise 토큰 수확 (Playwright 사용).

/api/login/email의 `token` 필드는 reCAPTCHA Enterprise v3 토큰으로
브라우저의 grecaptcha.enterprise.execute()로만 생성 가능.
생성 후 ~2분 내 사용해야 함.
"""

from __future__ import annotations

from typing import Any

from playwright.sync_api import sync_playwright

SIGNIN_URL = (
    "https://accounts.yanolja.com/signin/email"
    "?clientId=ticket-pc&postProc=FULLSCREEN"
    "&origin=https%3A%2F%2Fnol.interpark.com%2Fticket"
    "&service=interpark-ticket"
    "&redirect=https%3A%2F%2Faccounts.interpark.com%2Flogin%2Fsuccess%2Fnol"
    "%3FpostProc%3DFULLSCREEN%26origin%3Dhttps%253A%252F%252Fnol.interpark.com%252Fticket"
)
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/147.0.0.0 Safari/537.36"
)


def harvest(headless: bool = True, timeout_ms: int = 30000) -> dict[str, Any]:
    """로그인 페이지를 열어 reCAPTCHA 토큰 + Cloudflare/세션 쿠키 회수.

    반환: {token, sitekey, cookies, device_id}
    """
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=headless)
        try:
            ctx = browser.new_context(
                user_agent=UA,
                locale="ko-KR",
                viewport={"width": 1280, "height": 800},
            )
            page = ctx.new_page()
            page.goto(SIGNIN_URL, wait_until="domcontentloaded", timeout=timeout_ms)

            page.wait_for_function(
                "() => window.grecaptcha && typeof window.grecaptcha.enterprise?.execute === 'function'",
                timeout=timeout_ms,
            )

            sitekey = page.evaluate(
                """() => {
                    const s = document.querySelector('script[src*="recaptcha/enterprise.js"]');
                    if (!s) return null;
                    const m = s.src.match(/[?&]render=([^&]+)/);
                    return m ? m[1] : null;
                }"""
            )
            if not sitekey:
                raise RuntimeError("reCAPTCHA sitekey를 페이지에서 찾지 못했습니다.")

            token = page.evaluate(
                "(sk) => grecaptcha.enterprise.execute(sk, {action: 'login'})",
                sitekey,
            )
            if not token:
                raise RuntimeError("reCAPTCHA 토큰 생성 실패")

            cookies = ctx.cookies()
            device_id = next(
                (c["value"] for c in cookies if c["name"] == "nol_device_id"),
                None,
            )
            return {
                "token": token,
                "sitekey": sitekey,
                "cookies": cookies,
                "device_id": device_id,
            }
        finally:
            browser.close()


if __name__ == "__main__":
    r = harvest(headless=False)
    print(f"sitekey  : {r['sitekey']}")
    print(f"deviceId : {r['device_id']}")
    print(f"cookies  : {len(r['cookies'])}")
    print(f"token    : {r['token'][:80]}... ({len(r['token'])}B)")
