// Usage: node demo/shoot.mjs OUT_DIR  (headless Chromium via playwright-core)
import { chromium } from 'playwright-core';
import { readdirSync } from 'node:fs';
import { homedir } from 'node:os';

const base = `${homedir()}/.cache/ms-playwright`;
const shell = readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const executablePath = `${base}/${shell}/chrome-headless-shell-linux64/chrome-headless-shell`;
const out = process.argv[2];
const page0 = new URL('./index.html', import.meta.url).href;
// librustzcash encoding.rs strings (all-zero receivers) and an official rev 2 vector with expiry.
const COMBINE = 't1Hsc1LR8yKnbbe3twRp88p6vFfC5t7DLbs\nzs1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpq6d8g';
const TYPO = 't1Hsc1LR8yKnbbe3twRp88p6vFfC5t7DLbs\nzs1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpq6d8h';

const browser = await chromium.launch({ executablePath });
const errors = [];
async function shot(name, { dark = false, width = 820, act }) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  await page.goto(page0 + (dark ? '#dark' : ''));
  if (act) await act(page);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await page.close();
}
const example = (p) => p.getByText('Try an example').click();
await shot('empty-light', {});
await shot('strip-transparent-dark', { dark: true, act: example });
await shot('strip-transparent-light', { act: example });
await shot('keep-transparent-light', {
  act: async (p) => {
    await example(p);
    await p.waitForTimeout(400);
    await p.getByText('Transparent (P2PKH)').click();
  },
});
await shot('combine-dark', { dark: true, act: (p) => p.fill('#ua-input', COMBINE) });
await shot('typo-dark', { dark: true, act: (p) => p.fill('#ua-input', TYPO) });
await shot('mobile-dark', { dark: true, width: 390, act: example });
await browser.close();
console.log(errors.length ? errors.join('\n') : 'no page errors');
