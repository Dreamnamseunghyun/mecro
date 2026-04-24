"""인터파크 서버 시간 동기화 + 정각 대기 (promotion.js 포팅).

사용:
    off = sync_server_time()                     # 로컬↔서버 오프셋 계산
    wait_until("2026-04-22 15:00:00", off, 1.2)  # 정각 1.2초 전까지 대기 후 busy-wait
"""

from __future__ import annotations

import time
from datetime import datetime, timedelta

import requests

SERVER_TIME_URL = "https://api-ticketfront.interpark.com/v1/getServerTime"


def fetch_server_ms() -> int:
    """서버의 현재 epoch ms 반환."""
    r = requests.get(
        SERVER_TIME_URL,
        params={"type": "1", "ts": int(time.time() * 1000)},
        headers={"Cache-Control": "no-store"},
        timeout=5,
    )
    r.raise_for_status()
    return int(r.text.strip())


def sync_server_time(samples: int = 3, pause_s: float = 0.08) -> int:
    """여러 샘플 평균으로 오프셋 계산 (ms). offset = server_ms - local_ms."""
    offs = []
    for _ in range(samples):
        local = int(time.time() * 1000)
        server = fetch_server_ms()
        offs.append(server - local)
        time.sleep(pause_s)
    off = sum(offs) // len(offs)
    print(f"[time_sync] offset={off}ms (samples={offs})")
    return off


def server_now_ms(off_ms: int) -> int:
    return int(time.time() * 1000) + off_ms


def wait_until(
    target: datetime,
    off_ms: int,
    preempt_s: float = 1.2,
    resync_before_preempt: bool = True,
) -> None:
    """target 시각(로컬 naive datetime, 서버 기준)까지 대기.

    preempt_s초 전에 일어나서 resync 후 busy-wait → 정밀 타이밍.
    """
    target_ms = int(target.timestamp() * 1000)
    print(f"[time_sync] target = {target.isoformat()}  (server ms {target_ms})")

    while True:
        now_ms = server_now_ms(off_ms)
        remain = target_ms - now_ms
        if remain <= int(preempt_s * 1000):
            break
        sleep_s = (remain - int(preempt_s * 1000)) / 1000.0
        # 30초 이상이면 chunk 단위로 sleep (안정성)
        chunk = min(sleep_s, 30.0)
        time.sleep(chunk)

    if resync_before_preempt:
        off_ms = sync_server_time(samples=2, pause_s=0.05)

    print(f"[time_sync] busy-wait until target (preempt={preempt_s}s)")
    # busy-wait for final precision
    while server_now_ms(off_ms) < target_ms:
        pass
    print(f"[time_sync] FIRED at local={datetime.now().isoformat()}  "
          f"server={datetime.fromtimestamp(server_now_ms(off_ms)/1000).isoformat()}")


def parse_target(s: str) -> datetime:
    """15:00:00, 2026-04-22 15:00:00, 2026-04-22T15:00:00 모두 수용. 오늘 기준."""
    s = s.strip()
    fmts = ["%Y-%m-%d %H:%M:%S", "%Y-%m-%dT%H:%M:%S", "%H:%M:%S", "%H:%M"]
    for f in fmts:
        try:
            dt = datetime.strptime(s, f)
            if f in ("%H:%M:%S", "%H:%M"):
                today = datetime.now()
                dt = dt.replace(year=today.year, month=today.month, day=today.day)
                if dt <= datetime.now():
                    dt += timedelta(days=1)
            return dt
        except ValueError:
            continue
    raise ValueError(f"시각 파싱 실패: {s}")


if __name__ == "__main__":
    import sys
    off = sync_server_time()
    if len(sys.argv) > 1:
        t = parse_target(sys.argv[1])
        wait_until(t, off, preempt_s=1.2)
