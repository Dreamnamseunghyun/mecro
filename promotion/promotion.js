let off = 0;

async function st() {
  const r = await fetch("https://api-ticketfront.interpark.com/v1/getServerTime?type=1&ts="+Date.now(), {
    cache: "no-store"
  });
  const t = Number((await r.text()).trim());
  off = t - Date.now();
}

async function req() {
  const r = await fetch("https://api-ticketfront.interpark.com/v1/goods/25013127/waiting?channelCode=sp&preSales=N&playDate=20251021&playSeq=001", {
    credentials: "include",
    cache: "no-store"
  });
  const j = await r.json();
  if (j?.data) window.open(j.data, "popup", "width=900,height=682");
}

(async () => {
  for (let i=0;i<3;i++){ await st(); await new Promise(r=>setTimeout(r,80)); }

  const now = Date.now()+off;
  const target = new Date(now); target.setHours(15,0,0,0);
  let T = target.getTime(); if (now > T) T += 86400000;

  const wait = T - (Date.now()+off) - 1200;
  if (wait > 0) await new Promise(r=>setTimeout(r, wait));
  await st();

  while ((Date.now()+off) < T) {}
  await req();
})();