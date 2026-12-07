// Interaction checks: desktop dropdown, mobile menu, slider, contact form mailto.
const { chromium } = require('playwright');
const out = process.argv[2] || 'cook/stills/interact';
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await d.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'networkidle' });
  await d.hover('text=SERVICES'); await d.waitForTimeout(400);
  await d.screenshot({ path: `${out}/dropdown.png`, clip: { x: 300, y: 0, width: 900, height: 420 } });
  const vis = await d.isVisible('.has-sub:hover .sub a >> text=Scalp Detox');
  await d.click('.has-sub:hover .sub a >> text=Scalp Detox'); await d.waitForLoadState();
  console.log('dropdown visible', vis, '-> navigated to', d.url());
  // slider
  await d.goto('http://127.0.0.1:8765/total-body-detox.html', { waitUntil: 'networkidle' });
  const first = await d.getAttribute('.slides img:not([hidden])', 'src');
  await d.click('[data-next]'); const second = await d.getAttribute('.slides img:not([hidden])', 'src');
  await d.click('[data-prev]'); await d.click('[data-prev]'); const last = await d.getAttribute('.slides img:not([hidden])', 'src');
  console.log('slider', first, '->', second, '-> prev x2 ->', last);
  // contact mailto
  await d.goto('http://127.0.0.1:8765/contact.html', { waitUntil: 'networkidle' });
  let mailto = null; d.on('request', r => { if (r.url().startsWith('mailto:')) mailto = r.url(); });
  await d.evaluate(() => { window.__href = null; });
  await d.click('.submit'); const invalid = await d.evaluate(() => document.querySelectorAll(':invalid').length);
  await d.fill('#f-first', 'Ana'); await d.fill('#f-last', 'Test'); await d.fill('#f-email', 'ana@example.com'); await d.fill('#f-message', 'Hello');
  const href = await d.evaluate(() => new Promise(res => { const o = Object.getOwnPropertyDescriptor(Location.prototype, 'href'); document.querySelector('.contact-form').addEventListener('submit', () => setTimeout(() => res(document.querySelector('.form-note').textContent), 50)); document.querySelector('.submit').click(); }));
  console.log('empty submit invalid fields', invalid, '| note after valid submit:', href);
  // mobile menu
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto('http://127.0.0.1:8765/index.html', { waitUntil: 'networkidle' });
  await m.click('.menu-toggle'); await m.click('.sub-toggle >> text=SERVICES'); await m.waitForTimeout(300);
  await m.screenshot({ path: `${out}/mobile-menu.png` });
  console.log('mobile menu expanded', await m.getAttribute('.menu-toggle', 'aria-expanded'), await m.isVisible('text=Total Body Detox'));
  await b.close();
})();
