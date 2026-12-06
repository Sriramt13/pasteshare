import { escapeHtml } from "../utils/escapeHtml.js";

export const errorTemplate = (homeUrl = "/") => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">

  <title>Paste Not Found — PasteShare</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #080c16;
      color: #f8fafc;
      font-family: Inter, system-ui, Arial, sans-serif;
    }

    .container {
      max-width: 520px;
      width: 100%;
      text-align: center;
    }

    .icon {
      width: 88px;
      height: 88px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      background: #8b5cf61a;
      border: 1px solid #8b5cf633;
      border-radius: 24px;
      color: #a78bfa;
    }

    .error-code {
      font-size: 88px;
      font-weight: 800;
      color: #a78bfa;
      margin: 0;
      line-height: 1.2;
    }

    h1 {
      font-size: 28px;
      margin: 16px 0;
    }

    p {
      color: #94a3b8;
      font-size: 15px;
      line-height: 1.8;
    }

    .reasons {
      text-align: left;
      background: #111827;
      border: 1px solid #1e293b;
      padding: 20px 24px;
      border-radius: 14px;
      margin: 28px 0;
    }

    .reasons h3 {
      font-size: 14px;
      margin-top: 0;
    }

    ul {
      padding-left: 20px;
      color: #94a3b8;
      font-size: 14px;
      line-height: 2;
    }

    .button {
      display: inline-block;
      padding: 14px 24px;
      background: #7c3aed;
      border-radius: 10px;
      color: white;
      text-decoration: none;
      font-weight: 600;
      transition: 0.2s;
    }

    .button:hover {
      background: #6d28d9;
    }

    .brand {
      margin-top: 36px;
      font-weight: 700;
      color: #94a3b8;
    }

    .accent {
      color: #a78bfa;
    }
  </style>
</head>

<body>

  <main class="container">

    <div class="icon">
      <svg width="42" height="42" viewBox="0 0 24 24"
           fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v6"/>
        <path d="M12 16h.01"/>
      </svg>
    </div>

    <div class="error-code">404</div>

    <h1>Paste Not Found</h1>

    <p>
      This paste is no longer available or the link
      you entered is invalid.
    </p>

    <div class="reasons">
      <h3>Possible reasons</h3>

      <ul>
        <li>The paste has reached its expiration time.</li>
        <li>The maximum view limit has been reached.</li>
        <li>The paste ID does not exist.</li>
      </ul>
    </div>

    <a href="${escapeHtml(homeUrl)}" class="button">
      Create a New Paste
    </a>

    <div class="brand">
      Paste<span class="accent">Share</span>
    </div>

  </main>

</body>
</html>
  `;
};