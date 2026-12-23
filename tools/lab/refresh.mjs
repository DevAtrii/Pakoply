// How long do phones need to come back after the TV is refreshed? node tools/lab/refresh.mjs [lobby|playing]
import { chromium } from '@playwright/test';

const phase = process.argv[2] ?? 'playing';
const base = process.env.BASE ?? 'http://localhost:5173/';
const browser = await chromium.launch({ channel: 'chrome' });
const open = async (options, name) => {
  const page = await (await browser.newContext(options)).newPage();
  page.on('pageerror', (error) => console.log(name, 'error:', error.message.slice(0, 200)));
  page.on('console', (message) => ['error', 'warning'].includes(message.type()) && console.log(name, message.text().slice(0, 200)));
  return page;
};
const tv = await open({ viewport: { width: 1280, height: 720 } }, 'tv');
await tv.goto(`${base}#/screen`);
await tv.getByText('Scan with your phone').waitFor({ timeout: 20_000 });
const code = (await tv.getByLabel('Room code').innerText()).trim();
const phones = [];
for (const name of ['one', 'two']) {
  const page = await open({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true }, name);
  await page.goto(`${base}#/j/${code}`);
  await page.getByLabel('Your name').waitFor({ timeout: 25_000 });
  phones.push(page);
}
if (phase === 'playing') {
  await phones[1].getByRole('button', { name: 'Ready' }).click();
  await phones[0].getByRole('button', { name: 'Start game' }).click();
  await tv.waitForTimeout(4000);
}
const began = Date.now();
await tv.reload();
console.log('TV loaded after', Date.now() - began);
const back = [0, 0];
let away = [false, false];
while (Date.now() - began < 45_000 && back.includes(0)) {
  for (const [i, page] of phones.entries()) {
    const lost = (await page.getByText(/Reconnecting|Connecting/).count()) > 0;
    if (lost && !away[i]) console.log(`phone ${i + 1} noticed after`, Date.now() - began), (away[i] = true);
    if (!lost && away[i] && !back[i]) console.log(`phone ${i + 1} back after`, (back[i] = Date.now() - began));
  }
  await tv.waitForTimeout(150);
}
console.log('code before', code, 'after', (await tv.locator('body').innerText()).slice(0, 60).replace(/\n/g, ' | '));
await browser.close();
