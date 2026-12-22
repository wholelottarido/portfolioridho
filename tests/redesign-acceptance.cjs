// Functional acceptance checks for the redesign (REQUIREMENTS.md §8).
// Usage: node tests/redesign-acceptance.cjs [baseUrl]
const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const { browserOptions } = require('./browser-options.cjs');

const base = process.argv[2] || 'http://127.0.0.1:3000';
const slugs = ['ratu-ai', 'darsi-nurse', 'hipmi-beyond-the-court', 'sapadarsi-sapabidan', 'abadi-jaya-film', 'rent-a-top', 'calmify', 'kaki-lima'];
const results = [];
async function check(name, fn) {
  try { await fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message.split('\n')[0]]); }
}
const visibleRows = page => page.locator('#projects li[data-category]:visible').count();

(async () => {
  const browser = await chromium.launch(browserOptions());
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base + '/', { waitUntil: 'networkidle' });

  await check('home: one h1 with name, role and Resume link', async () => {
    assert.equal(await page.locator('h1').count(), 1);
    assert.match(await page.locator('h1').innerText(), /Ridho Muhammad Dafi/);
    assert.ok(await page.getByText('Fullstack & AI Developer').first().isVisible());
    assert.equal(await page.locator('#home a[href="/cv.pdf"]').count(), 1);
  });

  await check('anchors preserved', async () => {
    for (const id of ['home', 'projects', 'about', 'experience', 'skills', 'education', 'contact']) {
      assert.equal(await page.locator(`#${id}`).count(), 1, `#${id}`);
    }
  });

  await check('eight projects, no duplicate rows, each links to its case study', async () => {
    assert.equal(await page.locator('#projects li[data-category]').count(), 8);
    for (const slug of slugs) assert.equal(await page.locator(`#projects a[href="/projects/${slug}"]`).count(), 1, slug);
  });

  await check('filter: categories, All restores, live count', async () => {
    const radio = name => page.getByRole('radio', { name });
    // Glass is on by default and mounts after load + idle; wait for it so the swap cannot race the clicks.
    if (process.env.EXPECT_GLASS !== '0') await page.locator('#projects [data-glass-host]:has([role="radio"])').first().waitFor({ timeout: 20000 });
    await radio('AI & Automation').click();
    assert.equal(await visibleRows(page), 3);
    await radio('Web').click();
    assert.equal(await visibleRows(page), 3);
    await radio('Design').click();
    assert.equal(await visibleRows(page), 2);
    assert.match(await page.locator('#projects [aria-live]').innerText(), /2 projects shown/);
    await radio('All').click();
    assert.equal(await visibleRows(page), 8);
  });

  await check('filter: keyboard arrows move selection and focus', async () => {
    await page.getByRole('radio', { name: 'All' }).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('radio', { name: 'AI & Automation' }).getAttribute('aria-checked'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'AI & Automation');
    assert.equal(await visibleRows(page), 3);
    // Arrow keys wrap (WAI-ARIA radio group); Home/End are not provided by UI SDK's segmented control.
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.getByRole('radio', { name: 'Design' }).getAttribute('aria-checked'), 'true');
    await page.keyboard.press('ArrowRight');
    assert.equal(await visibleRows(page), 8);
    assert.equal(await page.locator('#projects [role="radio"][tabindex="0"]').count(), 1, 'single tab stop');
  });

  await check('tech stack: every CV skill named, one tab stop, arrows move, label shows on focus', async () => {
    const cells = page.locator('#skills [data-tech]');
    assert.equal(await cells.count(), 35);
    assert.equal(await page.locator('#skills [data-tech][tabindex="0"]').count(), 1, 'single tab stop');
    await cells.first().focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.evaluate(() => document.activeElement?.querySelector('.sr-only')?.textContent), 'JavaScript');
    await page.keyboard.press('ArrowDown');
    const below = await page.evaluate(() => document.activeElement?.closest('ul')?.getAttribute('aria-label'));
    assert.equal(below, 'Artificial Intelligence & Machine Learning');
    await page.waitForTimeout(250);
    const tip = await page.evaluate(() => getComputedStyle(document.activeElement.querySelector('.tech-tip')).opacity);
    assert.equal(tip, '1');
  });

  await check('search: finds a project by name and Enter opens its case study', async () => {
    const field = page.getByRole('combobox', { name: 'Search projects, experience and skills' });
    await field.waitFor({ timeout: 20000 });
    await field.fill('calm');
    await page.getByRole('option', { name: /Calmify/ }).first().waitFor({ timeout: 5000 });
    await page.keyboard.press('Enter');
    await page.waitForURL('**/projects/calmify');
    await page.goto(base + '/', { waitUntil: 'networkidle' });
  });

  await check('theme: toggle cycles and persists across reload', async () => {
    const toggle = page.getByRole('button', { name: /^Theme:/ });
    await toggle.click(); // system -> light
    await toggle.click(); // light -> dark
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('dark')), true);
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('dark')), true);
    assert.equal(await page.evaluate(() => localStorage.getItem('theme')), 'dark');
    await page.getByRole('button', { name: /^Theme:/ }).click(); // dark -> system
    assert.equal(await page.evaluate(() => localStorage.getItem('theme')), null);
  });

  await check('CV responds 200 as PDF', async () => {
    const res = await page.request.get(base + '/cv.pdf');
    assert.equal(res.status(), 200);
    assert.match(res.headers()['content-type'] || '', /pdf/);
  });

  await check('skip link is the first focusable element and targets main', async () => {
    const fresh = await context.newPage();
    await fresh.goto(base + '/', { waitUntil: 'networkidle' });
    await fresh.keyboard.press('Tab');
    const first = await fresh.evaluate(() => document.activeElement?.getAttribute('href'));
    await fresh.close();
    assert.equal(first, '#main-content');
    assert.equal(await page.locator('main#main-content').count(), 1);
  });

  await check('mobile menu: opens, Escape closes and returns focus', async () => {
    const mobile = await context.newPage();
    await mobile.setViewportSize({ width: 375, height: 800 });
    await mobile.goto(base + '/', { waitUntil: 'networkidle' });
    const button = mobile.getByRole('button', { name: 'Open menu' });
    await button.click();
    assert.ok(await mobile.locator('#mobile-nav').isVisible());
    await mobile.keyboard.press('Escape');
    assert.equal(await mobile.locator('#mobile-nav').isVisible(), false);
    assert.equal(await mobile.evaluate(() => document.activeElement?.getAttribute('aria-controls')), 'mobile-nav');
    await mobile.close();
  });

  await check('case studies: h1, back link, external links safe, back navigation', async () => {
    for (const slug of slugs) {
      const res = await page.goto(`${base}/projects/${slug}`, { waitUntil: 'load' });
      assert.equal(res.status(), 200, slug);
      assert.equal(await page.locator('h1').count(), 1, slug);
      assert.equal(await page.locator('nav[aria-label="Breadcrumb"] a[href="/#projects"]').count(), 1, slug);
      const unsafe = await page.locator('a[target="_blank"]:not([rel*="noopener"])').count();
      assert.equal(unsafe, 0, `${slug} unsafe target=_blank`);
    }
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    await page.locator('#projects a[href="/projects/calmify"]').click();
    await page.waitForURL('**/projects/calmify');
    await page.goBack();
    await page.waitForURL(u => !u.pathname.startsWith('/projects'));
  });

  await check('no JavaScript: all projects visible', async () => {
    const noJs = await browser.newContext({ javaScriptEnabled: false });
    const p = await noJs.newPage();
    await p.goto(base + '/');
    assert.equal(await p.locator('#projects li[data-category]:visible').count(), 8);
    await noJs.close();
  });

  await check('reduced motion: content and controls unchanged', async () => {
    const reduced = await browser.newContext({ reducedMotion: 'reduce' });
    const p = await reduced.newPage();
    await p.goto(base + '/', { waitUntil: 'networkidle' });
    await p.getByRole('radio', { name: 'Web' }).click();
    assert.equal(await visibleRows(p), 3);
    await reduced.close();
  });

  await check('no console or page errors on home', async () => {
    assert.deepEqual(errors.filter(e => !/favicon/.test(e)), []);
  });

  await browser.close();
  for (const r of results) console.log(r.join('  '));
  const failed = results.filter(r => r[0] === 'FAIL').length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
