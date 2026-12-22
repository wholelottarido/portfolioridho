// Captures comparable screenshots and basic page checks for the redesign.
// Usage: node tests/redesign-screens.cjs <baseUrl> <outDir>
// Example: node tests/redesign-screens.cjs http://127.0.0.1:3000 artifacts/redesign/after
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');
const { browserOptions } = require('./browser-options.cjs');

const base = process.argv[2] || 'http://127.0.0.1:3000';
const out = process.argv[3] || 'artifacts/redesign/shots';
const slugs = ['ratu-ai', 'darsi-nurse', 'hipmi-beyond-the-court', 'sapadarsi-sapabidan', 'abadi-jaya-film', 'rent-a-top', 'calmify', 'kaki-lima'];
const widths = [320, 375, 390, 768, 1024, 1440];

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(browserOptions());
  const report = [];
  for (const scheme of ['light', 'dark']) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: scheme });
      const errors = [];
      page.on('pageerror', e => errors.push(String(e)));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const h1 = await page.locator('h1').count();
      if (width === 390 || width === 1440) {
        await page.screenshot({ path: path.join(out, `home-${scheme}-${width}.png`) });
        await page.screenshot({ path: path.join(out, `home-${scheme}-${width}-full.png`), fullPage: true });
      }
      report.push({ page: '/', scheme, width, overflow, h1, errors });
      await page.close();
    }
  }
  for (const slug of slugs) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    // Design case studies embed Figma iframes that never reach network idle.
    const res = await page.goto(`${base}/projects/${slug}`, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(out, `project-${slug}-1440-full.png`), fullPage: true });
    report.push({ page: `/projects/${slug}`, status: res && res.status(), h1: await page.locator('h1').count(), errors });
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  for (const r of report) console.log(JSON.stringify(r));
})().catch(e => { console.error(e); process.exit(1); });
