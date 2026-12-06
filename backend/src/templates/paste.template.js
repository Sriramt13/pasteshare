import { escapeHtml } from "../utils/escapeHtml.js";

export const pasteTemplate = (paste, homeUrl = "/") => {
    const content = escapeHtml(paste.content);

    const remainingViews =
        paste.remaining_views === null
            ? "Unlimited"
            : paste.remaining_views;

    const expiresAt =
        paste.expires_at === null
            ? "Never"
            : new Date(paste.expires_at).toISOString();

    const lines = paste.content.split("\n").length;
    const characters = paste.content.length;

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">

  <title>Shared Paste — PasteShare</title>

  <style>
    * {
      box-sizing: border-box;
    }

    :root {
      color-scheme: dark;
    }

    body {
      margin: 0;
      background: #080c16;
      color: #f8fafc;
      font-family: Inter, system-ui, Arial, sans-serif;
      min-height: 100vh;
    }

    header {
      border-bottom: 1px solid #1e293b;
    }

    nav {
      max-width: 1152px;
      margin: auto;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 22px;
      font-weight: 700;
      color: white;
      text-decoration: none;
    }

    .logo {
      background: #7c3aed;
      padding: 10px;
      border-radius: 12px;
      display: flex;
    }

    .accent {
      color: #a78bfa;
    }

    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 18px;
      border-radius: 9px;
      border: 1px solid #334155;
      background: transparent;
      color: #e2e8f0;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: 0.2s;
    }

    .button:hover {
      border-color: #8b5cf6;
      background: #1e1b4b;
    }

    .primary {
      background: #7c3aed;
      border-color: #7c3aed;
      color: white;
    }

    .primary:hover {
      background: #6d28d9;
    }

    main {
      max-width: 1024px;
      margin: auto;
      padding: 48px 24px;
    }

    .badge {
      display: inline-block;
      background: #8b5cf61a;
      border: 1px solid #8b5cf633;
      color: #c4b5fd;
      padding: 7px 14px;
      border-radius: 30px;
      font-size: 12px;
      font-weight: 600;
    }

    h1 {
      font-size: clamp(32px, 5vw, 44px);
      margin: 18px 0 12px;
      letter-spacing: -1.5px;
    }

    .description {
      color: #94a3b8;
      line-height: 1.7;
    }

    .metadata {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
      margin: 32px 0;
    }

    .meta-card {
      background: #111827;
      border: 1px solid #1e293b;
      border-radius: 14px;
      padding: 24px;
      min-width: 0;
    }

    .meta-label {
      color: #94a3b8;
      font-size: 14px;
      margin-bottom: 12px;
    }

    .meta-value {
      font-size: 21px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .paste-card {
      background: #111827;
      border: 1px solid #1e293b;
      border-radius: 16px;
      overflow: hidden;
    }

    .paste-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 20px;
      border-bottom: 1px solid #1e293b;
    }

    .paste-header h2 {
      margin: 0;
      font-size: 17px;
    }

    pre {
      margin: 0;
      padding: 26px;
      background: #090e1a;
      min-height: 220px;
      color: #e2e8f0;
      font-family: Consolas, Monaco, monospace;
      font-size: 14px;
      line-height: 1.9;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      tab-size: 4;
    }

    .paste-footer {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 16px 20px;
      border-top: 1px solid #1e293b;
      color: #94a3b8;
      font-size: 12px;
    }

    .notice {
      margin-top: 24px;
      padding: 16px;
      border: 1px solid #1e293b;
      border-radius: 10px;
      color: #94a3b8;
      font-size: 13px;
      line-height: 1.7;
    }

    #copy-status {
      color: #34d399;
      font-size: 13px;
      margin-top: 12px;
      min-height: 20px;
    }

    footer {
      border-top: 1px solid #1e293b;
      padding: 24px;
      text-align: center;
      color: #64748b;
      font-size: 13px;
    }

    @media (max-width: 600px) {
      main {
        padding: 32px 16px;
      }

      nav {
        padding: 16px;
      }

      .metadata {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .brand {
        font-size: 18px;
      }

      .button {
        padding: 10px 12px;
      }

      pre {
        padding: 18px;
      }

      .paste-header {
        padding: 16px;
      }
    }
  </style>
</head>

<body>

  <header>
    <nav>
      <a class="brand" href="${escapeHtml(homeUrl)}">
        <span class="logo">
          <svg width="22" height="22" viewBox="0 0 24 24"
               fill="none" stroke="white" stroke-width="2">
            <rect x="5" y="4" width="14" height="17" rx="2"/>
            <rect x="9" y="2" width="6" height="5" rx="1"
                  fill="#7c3aed"/>
          </svg>
        </span>

        <span>Paste<span class="accent">Share</span></span>
      </a>

      <a href="${escapeHtml(homeUrl)}" class="button">
        + New Paste
      </a>
    </nav>
  </header>

  <main>

    <span class="badge">SHARED CONTENT</span>

    <h1>Shared <span class="accent">Paste</span></h1>

    <p class="description">
      View and copy the shared content below.
    </p>

    <section class="metadata">

      <div class="meta-card">
        <div class="meta-label">Remaining Views</div>
        <div class="meta-value">${remainingViews}</div>
      </div>

      <div class="meta-card">
        <div class="meta-label">Expiration Time</div>
        <div class="meta-value">${expiresAt}</div>
      </div>

    </section>

    <section class="paste-card">

      <div class="paste-header">
        <h2>Paste Content</h2>

        <button class="button primary" id="copy-button">
          Copy Text
        </button>
      </div>

      <pre id="paste-content"><span>${content}</span></pre>

      <div class="paste-footer">
        <span>Plain Text</span>
        <span>${lines} ${lines === 1 ? "line" : "lines"}</span>
        <span>${characters} characters</span>
      </div>

    </section>

    <div id="copy-status" role="status"></div>

    <div class="notice">
      This paste is displayed as plain text.
      Refreshing this page consumes another view
      if a view limit has been configured.
    </div>

  </main>

  <footer>
    &copy; ${new Date().getFullYear()} PasteShare.
    Built for effortless sharing.
  </footer>

  <script>
    const copyButton = document.getElementById("copy-button");
    const copyStatus = document.getElementById("copy-status");

    copyButton.addEventListener("click", async () => {
      const content =
        document.getElementById("paste-content").textContent;

      try {
        await navigator.clipboard.writeText(content);

        copyButton.textContent = "Copied!";
        copyStatus.textContent = "Text copied to clipboard.";

        setTimeout(() => {
          copyButton.textContent = "Copy Text";
          copyStatus.textContent = "";
        }, 2000);

      } catch {
        copyStatus.textContent =
          "Unable to copy automatically. Please copy manually.";
      }
    });
  </script>

</body>
</html>
  `;
};