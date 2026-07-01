#!/usr/bin/env node
/**
 * One-time helper to obtain a Google Calendar refresh token.
 *
 *   1. In Google Cloud Console, enable the "Google Calendar API".
 *   2. Create an OAuth 2.0 Client ID (Application type: "Web application").
 *   3. Add this Authorized redirect URI:  http://localhost:5555/oauth2callback
 *   4. Run:  GOOGLE_CLIENT_ID=... GOOGLE_CLIENT_SECRET=... node scripts/get-refresh-token.mjs
 *      (or put them in .env.local first and use: node --env-file=.env.local scripts/get-refresh-token.mjs)
 *   5. Approve in the browser. The refresh token prints to your terminal -
 *      paste it into .env.local as GOOGLE_REFRESH_TOKEN.
 */
import http from "node:http";
import { google } from "googleapis";

const PORT = 5555;
const REDIRECT_URI = `http://localhost:${PORT}/oauth2callback`;
const SCOPES = ["https://www.googleapis.com/auth/calendar"];

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (!clientId || !clientSecret) {
  console.error(
    "\n  Missing GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET.\n" +
      "  Set them in your environment or .env.local and try again.\n",
  );
  process.exit(1);
}

const oauth2 = new google.auth.OAuth2(clientId, clientSecret, REDIRECT_URI);

const authUrl = oauth2.generateAuthUrl({
  access_type: "offline",
  prompt: "consent", // force a refresh_token every time
  scope: SCOPES,
});

const server = http.createServer(async (req, res) => {
  if (!req.url?.startsWith("/oauth2callback")) {
    res.writeHead(404).end();
    return;
  }
  const url = new URL(req.url, REDIRECT_URI);
  const code = url.searchParams.get("code");
  if (!code) {
    res.writeHead(400).end("Missing authorization code.");
    return;
  }
  try {
    const { tokens } = await oauth2.getToken(code);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      "<h2 style='font-family:sans-serif'>All set ✓</h2><p style='font-family:sans-serif'>You can close this tab and return to your terminal.</p>",
    );
    console.log("\n  ✓ Success! Add this to .env.local:\n");
    console.log(`  GOOGLE_REFRESH_TOKEN="${tokens.refresh_token}"\n`);
    if (!tokens.refresh_token) {
      console.log(
        "  (No refresh token returned - remove this app's access at\n" +
          "   https://myaccount.google.com/permissions and run again.)\n",
      );
    }
  } catch (err) {
    console.error("  Token exchange failed:", err);
    res.writeHead(500).end("Token exchange failed. Check the terminal.");
  } finally {
    server.close();
  }
});

server.listen(PORT, () => {
  console.log("\n  Open this URL in your browser to authorize:\n");
  console.log("  " + authUrl + "\n");
});
