function escapeHtml(value) {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(/[&<>"']/g, char => replacements[char]);
}

export async function onRequest({ request, params }) {
  const url = new URL(request.url);
  const referralId = escapeHtml(params.id || "");
  const referrer = escapeHtml(
    url.searchParams.get("name") || "A JELIMp member"
  );

  const title = `${referrer} invited you to join JELIMp`;
  const description =
    "Join JELIMp — Connecting Businesses and People. " +
    "Join a community connecting enterprises, individuals and markets.";

    const logo =
    "https://jelimp-product-pages-new.pages.dev/JELIMp_Official_Logo.png";
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${logo}">
  <meta property="og:image:alt" content="Official JELIMp logo">
  <meta property="og:url" content="${url.href}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${logo}">
</head>
<body style="font-family:Arial,sans-serif;text-align:center;padding:35px;background:#fff;">
  <img src="${logo}" alt="JELIMp Logo" style="width:180px;max-width:80%;height:auto;">
  <h1>Welcome to JELIMp</h1>
  <h2>${referrer} invited you to join!</h2>
  <p>Connecting Businesses and People</p>
  <p>Joining Enterprises, Linking Individuals, Markets &amp; People.</p>
  <p>Referral ID: ${referralId}</p>
  <a href="/" style="display:inline-block;background:#0755b8;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;">Visit JELIMp</a>
</body>
</html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "public, max-age=60"
    }
  });
}
