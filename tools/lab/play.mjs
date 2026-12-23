// Plays a real game on this computer: one TV and some phones.
// node tools/lab/play.mjs <out folder> [phones] [seconds of play] [board] [shape]
// BASE=http://localhost:4179/ tests another server. REFRESH=1 reloads the TV in the middle.
import { chromium } from '@playwright/test';

const [out, phones = '2', seconds = '20', board = 'random', shape = 'winding'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
const watch = (page, name) => {
  page.on('pageerror', (error) => console.log(name, 'page error:', error.message.slice(0, 300)));
  page.on('console', (message) => message.type() === 'error' && console.log(name, 'console:', message.text().slice(0, 300)));
  return page;
};
const tv = watch(await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage(), 'tv');
const base = process.env.BASE ?? 'http://localhost:5173/';
await tv.goto(`${base}#/screen`);
await tv.getByText('Scan with your phone').waitFor({ timeout: 20_000 });
const code = (await tv.getByLabel('Room code').innerText()).trim();
const hands = [];
for (let i = 0; i < Number(phones); i += 1) {
  const page = watch(await (await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage(), `phone${i + 1}`);
  await page.goto(`${base}#/j/${code}`);
  await page.getByLabel('Your name').waitFor({ timeout: 25_000 });
  hands.push(page);
}
const [host] = hands;
await host.getByRole('button', { name: 'Game', exact: true }).click();
if (shape === 'rectangle') await host.getByRole('button', { name: 'Rectangle' }).click();
for (let i = 0; board !== 'random' && i < 16 && (await host.getByText(board, { exact: true }).count()) === 0; i += 1) await host.getByRole('button', { name: 'Board: more' }).click();
await host.screenshot({ path: `${out}/host-settings.png` });
await tv.screenshot({ path: `${out}/tv-lobby.png` });
for (const page of hands.slice(1)) await page.getByRole('button', { name: 'Ready' }).click();
await host.getByRole('button', { name: 'Start game' }).click();
await tv.waitForTimeout(3500);
await tv.screenshot({ path: `${out}/tv-start.png` });
await host.getByRole('button', { name: 'Me', exact: true }).click();

// The first of these that can be pressed is pressed, so the game keeps moving.
const MOVES = ['button[aria-label^="Paper"]', 'button[aria-label="Throw the dice"]', 'button.slab:has-text("Buy")', 'button.slab:has-text("Sell")', 'button.slab:has-text("Done")', 'button.slab:has-text("Skip")'];
const done = {};
async function press(page) {
  for (const move of MOVES) {
    const button = page.locator(move).and(page.locator(':enabled')).last();
    if (!(await button.isVisible().catch(() => false))) continue;
    await button.click({ timeout: 900, force: true, delay: 120 }).then(() => (done[move] = (done[move] ?? 0) + 1), () => {});
    return;
  }
}
const began = Date.now();
const until = began + Number(seconds) * 1000;
let shots = 0;
let refreshed = !process.env.REFRESH;
while (Date.now() < until) {
  await Promise.all(hands.map(press));
  await tv.waitForTimeout(350);
  if (Date.now() - began > (shots * Number(seconds) * 1000) / 8) {
    await Promise.all([tv.screenshot({ path: `${out}/tv-${shots}.png` }), hands[shots % hands.length].screenshot({ path: `${out}/phone-${shots}.png` })]);
    shots += 1;
  }
  if (!refreshed && Date.now() - began > Number(seconds) * 500) {
    refreshed = true;
    const from = Date.now();
    await tv.reload();
    await Promise.all(hands.map(async (page, i) => {
      await page.waitForTimeout(1500);
      await page.locator('header .ping, header').first().waitFor();
      for (let wait = 0; wait < 60 && (await page.getByText('Reconnecting').count()); wait += 1) await page.waitForTimeout(500);
      console.log(`phone${i + 1} back after`, Date.now() - from, 'ms');
    }));
  }
}
console.log('pressed:', JSON.stringify(done));
await host.setViewportSize({ width: 780, height: 360 });
await host.waitForTimeout(400);
await host.screenshot({ path: `${out}/host-wide.png` });
await host.setViewportSize({ width: 390, height: 780 });
await host.getByRole('button', { name: 'Game', exact: true }).click();
await host.getByRole('slider', { name: 'Music volume' }).fill('25');
await host.getByRole('button', { name: 'Voice speed: more' }).click();
await host.waitForTimeout(600);
await host.screenshot({ path: `${out}/host-live.png` });
console.log('settings on phone:', await host.getByRole('slider', { name: 'Music volume' }).inputValue(), await host.locator('.dial b').allInnerTexts());
await tv.screenshot({ path: `${out}/tv-end.png` });
await browser.close();
