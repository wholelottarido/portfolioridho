// Verifies the Liquid Glass filter in two browsers: WebGL enabled and WebGL disabled.
// Records whether a WebGL2 context was really created, checks the controls work in both,
// and saves screenshots of the filter for visual comparison.
// Usage: node tests/glass-check.cjs <baseUrl> <outDir>
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const { browserOptions } = require('./browser-options.cjs');

const base = process.argv[2] || 'http://127.0.0.1:3000';
const out = process.argv[3] || 'artifacts/redesign/glass';

// Count WebGL2 contexts the page creates, before any page script runs.
const probe = () => {
  window.__webgl2 = 0;
  try { window.__webgl2Supported = !!document.createElement('canvas').getContext('webgl2'); } catch { window.__webgl2Supported = false; }
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = original.call(this, type, ...rest);
    if (type === 'webgl2' && ctx && this.width > 1) window.__webgl2 += 1;
    return ctx;
  };
};

async function run(label, extraArgs, scheme) {
  const opts = browserOptions();
  opts.args = [...opts.args.filter(a => !(extraArgs.length && a === '--enable-webgl')), ...extraArgs];
  const browser = await chromium.launch(opts);
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: scheme });
  await context.addInitScript(probe);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base + '/#projects', { waitUntil: 'networkidle' });
  // Glass mounts after load + idle and replaces the CSS control; wait so the swap cannot race the test.
  await page.locator('#projects [data-glass-host]:has([role="radio"])').first().waitFor({ timeout: 20000 });
  const group = page.getByRole('radiogroup', { name: 'Filter projects by category' });
  await group.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const shot = (name) => group.screenshot({ path: path.join(out, `${label}-${scheme}-${name}.png`) });
  await shot('all');

  await page.getByRole('radio', { name: 'Design' }).click();
  await page.waitForTimeout(120);
  await shot('travel');
  await page.waitForTimeout(900);
  await shot('design');
  const designRows = await page.locator('#projects li[data-category]:visible').count();

  const webgl2 = await page.evaluate(() => window.__webgl2);
  const canvases = await page.evaluate(() => document.querySelectorAll('canvas').length);
  const supported = await page.evaluate(() => window.__webgl2Supported);
  await browser.close();
  return { label, scheme, webgl2Contexts: webgl2, canvases, webgl2Supported: supported, designRows, errors };
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const rows = [];
  for (const scheme of ['light', 'dark']) {
    rows.push(await run('webgl', [], scheme));
    rows.push(await run('nowebgl', ['--disable-webgl', '--disable-webgl2'], scheme));
  }
  for (const r of rows) console.log(JSON.stringify(r));
  for (const r of rows) {
    assert.equal(r.designRows, 2, `${r.label}/${r.scheme}: filter must work`);
    assert.deepEqual(r.errors, [], `${r.label}/${r.scheme}: no errors`);
  }
  const on = rows.filter(r => r.label === 'webgl');
  const off = rows.filter(r => r.label === 'nowebgl');
  console.log(`WebGL run: webgl2 supported=${on.every(r => r.webgl2Supported)}, contexts created=${on.map(r => r.webgl2Contexts)}`);
  console.log(`No-WebGL run: webgl2 supported=${off.some(r => r.webgl2Supported)}, contexts created=${off.map(r => r.webgl2Contexts)}`);
})().catch(e => { console.error(e.message); process.exit(1); });
