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

  const rawReferralId = String(params.id || "").trim();
  const referralId = escapeHtml(rawReferralId);

  const rawReferrer =
    url.searchParams.get("name") || "A JELIMp member";

  const referrer = escapeHtml(rawReferrer);

  // These links match the referral-link format already recognised by App.js.
  const encodedReferralId = encodeURIComponent(rawReferralId);

  const registerUrl =
    `jelimp://invite/${encodedReferralId}?mode=register`;

  const loginUrl =
    `jelimp://invite/${encodedReferralId}?mode=login`;

  const title = `${referrer} invited you to join JELIMp`;

  const description =
    "Join JELIMp — Connecting Businesses and People. " +
    "Join a community connecting enterprises, individuals and markets.";

  const logo =
    "https://jelimp-product-pages-new.pages.dev/stream-340521089.jpeg";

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
  <meta property="og:url" content="${escapeHtml(url.href)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${logo}">

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      text-align: center;
      padding: 30px 18px;
      margin: 0;
      background: #f4f8ff;
      color: #17365D;
    }

    .container {
      max-width: 440px;
      margin: 20px auto;
      padding: 28px 22px;
      background: #ffffff;
      border-radius: 18px;
      box-shadow: 0 5px 22px rgba(0, 40, 100, 0.10);
    }

    .logo {
      width: 180px;
      max-width: 80%;
      height: auto;
      margin-bottom: 12px;
    }

    h1 {
      color: #0755b8;
      font-size: 27px;
      margin: 10px 0;
    }

    h2 {
      font-size: 19px;
      margin: 18px 0 10px;
    }

    p {
      line-height: 1.6;
      font-size: 15px;
    }

    .referral {
      background: #edf4ff;
      border: 1px solid #cbdcf7;
      border-radius: 10px;
      padding: 13px;
      margin: 20px 0;
      font-weight: bold;
      color: #0755b8;
    }

    .button {
      display: block;
      width: 100%;
      padding: 15px 18px;
      margin: 12px 0;
      border-radius: 10px;
      text-decoration: none;
      font-size: 16px;
      font-weight: bold;
    }

    .register {
      background: #0755b8;
      color: #ffffff;
    }

    .login {
      background: #ffffff;
      color: #0755b8;
      border: 2px solid #0755b8;
    }

    .note {
      font-size: 12px;
      color: #64748b;
      margin-top: 20px;
    }
  </style>
</head>

<body>
  <main class="container">

    <img
      src="${logo}"
      alt="JELIMp Logo"
      class="logo"
    >

    <h1>Welcome to JELIMp</h1>

    <h2>${referrer} invited you to join!</h2>

    <p>
      Connecting Businesses and People
    </p>

    <p>
      Joining Enterprises, Linking Individuals, Markets &amp; People.
    </p>

    <div class="referral">
      Referral ID: ${referralId}
    </div>

    <p>
      Choose an option to continue to JELIMp.
    </p>

    <a
      class="button register"
      href="${registerUrl}"
    >
      Create Account
    </a>

    <a
      class="button login"
      href="${loginUrl}"
    >
      Login
    </a>

    <p class="note">
      To continue inside the JELIMp app, it must be installed on your device.
    </p>

  </main>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "public, max-age=60"
    }
  });
}
