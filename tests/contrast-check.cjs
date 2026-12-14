// Measures WCAG contrast of key text against its actual composited background, both themes.
// Usage: node tests/contrast-check.cjs <baseUrl>
const { chromium } = require('@playwright/test');
const { browserOptions } = require('./browser-options.cjs');
const base = process.argv[2] || 'http://127.0.0.1:3000';

(async () => {
  const browser = await chromium.launch(browserOptions());
  let failures = 0;
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({ colorScheme: scheme, viewport: { width: 1280, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const rows = await page.evaluate(() => {
      // Normalise any CSS colour (Tailwind v4 emits oklch) to sRGB by painting it on a canvas.
      const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
      const parse = c => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data; return { r, g, b, a: a / 255 }; };
      const over = (top, bottom) => ({ r: top.r * top.a + bottom.r * (1 - top.a), g: top.g * top.a + bottom.g * (1 - top.a), b: top.b * top.a + bottom.b * (1 - top.a), a: 1 });
      const lum = ({ r, g, b }) => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
      const background = el => {
        const stack = [];
        for (let n = el; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c.a > 0) stack.push(c); if (c.a === 1) break; }
        // A selected glass tab paints its pill on a sibling highlight span under the label.
        const pill = el.querySelector('[data-glass-highlight]');
        if (pill) stack.unshift(parse(getComputedStyle(pill).backgroundColor));
        return stack.reverse().reduce((acc, c) => over(c, acc), { r: 255, g: 255, b: 255, a: 1 });
      };
      const ratio = el => { const fg = over(parse(getComputedStyle(el).color), background(el)); const [a, b] = [lum(fg), lum(background(el))].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05); };
      const targets = {
        'body text': '#about p',
        'muted text': '#projects li p.text-muted-foreground',
        'meta (mono)': '#projects .meta',
        'filter: unselected': '#projects [role="radio"][aria-checked="false"]',
        'filter: selected': '#projects [role="radio"][aria-checked="true"]',
        'nav link': 'header nav a',
        'resume button': '#home a[download]'
      };
      return Object.entries(targets).map(([name, sel]) => { const el = document.querySelector(sel); return [name, el ? +ratio(el).toFixed(2) : null]; });
    });
    for (const [name, value] of rows) {
      const ok = value !== null && value >= 4.5;
      if (!ok) failures++;
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${scheme.padEnd(5)}  ${name.padEnd(20)} ${value}:1`);
    }
    await page.close();
  }
  await browser.close();
  process.exit(failures ? 1 : 0);
})();
