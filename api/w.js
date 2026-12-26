// Link previews: /w/<id> returns a tiny page with Open Graph tags, then sends people to the real wallpaper page.
const PROJECT = "wall-vault-a8b86";
const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cap = s => String(s || "").replace(/\b\w/g, c => c.toUpperCase());

module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  const host = req.headers["x-forwarded-host"] || req.headers.host || "";
  const origin = (host ? "https://" + host : "");
  const target = origin + "/?w=" + encodeURIComponent(id);
  let title = "Stillframe", desc = "Free high-resolution wallpapers for phone and desktop.", img = "";
  try {
    if (id) {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/wallpapers/${id}`);
      if (r.ok) {
        const f = (await r.json()).fields || {};
        const v = k => f[k] && (f[k].stringValue || f[k].integerValue || "");
        const name = cap(v("title")) || "Wallpaper", w = v("width"), h = v("height");
        title = name + " wallpaper | Stillframe";
        desc = `Download ${name}${w && h ? " in " + w + "x" + h : ""} for free from Stillframe.`;
        const url = v("url");
        img = url ? url.replace("/image/upload/", "/image/upload/c_limit,w_1200,q_auto,f_jpg/") : "";
      }
    }
  } catch (e) { /* fall back to the plain Stillframe card */ }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:type" content="website"><meta property="og:site_name" content="Stillframe">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${img ? `<meta property="og:image" content="${esc(img)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(img)}">` : `<meta name="twitter:card" content="summary">`}
<meta property="og:url" content="${esc(origin + "/w/" + id)}">
<meta http-equiv="refresh" content="0;url=${esc(target)}"><link rel="canonical" href="${esc(target)}"></head>
<body><p><a href="${esc(target)}">Open this wallpaper on Stillframe</a></p><script>location.replace(${JSON.stringify(target)})</script></body></html>`);
};
