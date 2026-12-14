const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');
// Use Playwright's browser by default; allow an existing local Chromium installation.
function browserOptions() {
  let executablePath = process.env.BROWSER_PATH;
  if (!executablePath && !fs.existsSync(chromium.executablePath()) && process.env.LOCALAPPDATA) {
    const cache = path.join(process.env.LOCALAPPDATA, 'ms-playwright');
    if (fs.existsSync(cache)) {
      executablePath = fs.readdirSync(cache).filter(name => /^chromium-\d+$/.test(name)).sort().reverse()
        .map(name => path.join(cache, name, 'chrome-win64', 'chrome.exe')).find(file => fs.existsSync(file));
    }
  }
  return { headless: true, executablePath, args: ['--enable-webgl', '--ignore-gpu-blocklist'] };
}
module.exports = { browserOptions };
