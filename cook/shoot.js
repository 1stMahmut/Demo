// Usage: node cook/shoot.js <round e.g. r01> [baseUrl]
// Full-page stills of every page at 1440x900 (desktop, matches refs) and 390x844 (mobile).
const { chromium } = require('playwright');
const fs = require('fs');
const round = process.argv[2] || 'r01';
const base = process.argv[3] || 'http://127.0.0.1:8765/';
const pages = ['index','about','total-body-detox','scalp-detox','breathwork','energy-treatments','retreats','previous-retreats','upcoming-retreats','mukti-yoga','contact'];
(async () => {
  const dir = `cook/stills/${round}`; fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  for (const [tag, vp] of [['S', { width: 1440, height: 900 }], ['M', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    await Promise.all(pages.map(async (p, i) => {
      const pg = await ctx.newPage();
      const errs = [];
      pg.on('pageerror', e => errs.push(e.message));
      pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      await pg.goto(base + p + '.html', { waitUntil: 'networkidle' });
      await pg.evaluate(() => document.fonts.ready);
      const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
      const name = `${tag}${String(i + 1).padStart(2, '0')}`;
      await pg.screenshot({ path: `${dir}/${name}.png`, fullPage: true });
      if (errs.length || sw > vp.width) console.log(name, p, 'scrollWidth', sw, errs);
      await pg.close();
    }));
    await ctx.close();
  }
  await b.close();
  console.log('stills in', dir);
})();
