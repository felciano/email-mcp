// Publisher-provided OAuth credentials (PKCE public clients).
// These are intentionally shipped in source — safe for desktop/CLI apps.
// Same pattern as GitHub CLI, VS Code, Firebase CLI, etc.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

let GMAIL_CLIENT_ID =
  '1062266096576-lu2ukplhc3lcm0bvheml5i18urptdp4t.apps.googleusercontent.com';
let GMAIL_CLIENT_SECRET = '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';
export const OUTLOOK_CLIENT_ID = '76d32225-ef10-4b49-951c-c80ae906595d';

// Allow user-provided Google OAuth credentials to override defaults.
// Place a google-credentials.json file in ~/.email-mcp/ with an
// "installed" key containing client_id and client_secret.
try {
  const credPath = path.join(os.homedir(), '.email-mcp', 'google-credentials.json');
  if (fs.existsSync(credPath)) {
    const creds = JSON.parse(fs.readFileSync(credPath, 'utf8'));
    if (creds.installed) {
      GMAIL_CLIENT_ID = creds.installed.client_id || GMAIL_CLIENT_ID;
      GMAIL_CLIENT_SECRET = creds.installed.client_secret || GMAIL_CLIENT_SECRET;
    }
  }
} catch (_e) {}

export { GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET };
