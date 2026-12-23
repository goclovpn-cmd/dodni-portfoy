// DODNI Portföy - BIST fiyat servisi (Vercel Serverless)
// GET /api/fiyat?hisseler=ASELS,THYAO  ->  {"ASELS": 359, "THYAO": 339}
const HOSTLAR = ["query1.finance.yahoo.com", "query2.finance.yahoo.com"];

async function zamanAsimliFetch(url, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

async function tekHisse(h) {
  for (const host of HOSTLAR) {
    try {
      const r = await zamanAsimliFetch(`https://${host}/v8/finance/chart/${encodeURIComponent(h)}.IS?interval=1d&range=5d`, 8000);
      if (!r.ok) continue;
      const data = await r.json();
      const meta = data?.chart?.result?.[0]?.meta;
      const price = meta?.regularMarketPrice ?? meta?.chartPreviousClose;
      if (typeof price === "number" && isFinite(price) && price > 0) return Math.round(price * 100) / 100;
    } catch (e) {}
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(204).end();

  const ham = String((req.query && req.query.hisseler) || "");
  const liste = [...new Set(
    ham.split(",").map(h => h.trim().toUpperCase()).filter(h => /^[A-Z0-9]{1,12}$/.test(h))
  )].slice(0, 50);
  if (!liste.length) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Hisse parametresi gerekli" });
  }

  const sonuc = {};
  const paketBoyutu = 5;
  for (let i = 0; i < liste.length; i += paketBoyutu) {
    const paket = liste.slice(i, i + paketBoyutu);
    await Promise.all(paket.map(async h => {
      const f = await tekHisse(h);
      if (f !== null) sonuc[h] = f;
    }));
  }

  const bulunan = Object.keys(sonuc).length;
  if (bulunan === 0) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Fiyat verisi alınamadı" });
  }
  // Yalnızca eksiksiz sonuç önbelleğe alınır; kısmi sonuç önbellekte kalıp yeniden denemeleri bozmasın
  res.setHeader("Cache-Control", bulunan === liste.length ? "s-maxage=60, stale-while-revalidate=30" : "no-store");
  return res.status(200).json(sonuc);
}
