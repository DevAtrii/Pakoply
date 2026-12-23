// Takes pictures of a local page: node tools/lab/shot.mjs <path> <out.png> [width] [height] [wait ms] [javascript to run first]
import { chromium } from '@playwright/test';

const [path, out, width = '1280', height = '720', wait = '1500', script] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) } });
page.on('pageerror', (error) => console.log('page error:', error.message));
page.on('console', (message) => message.type() === 'error' && console.log('console error:', message.text()));
await page.goto(`http://localhost:5173/${path}`);
await page.waitForTimeout(Number(wait));
if (script) {
  console.log(JSON.stringify(await page.evaluate(script)));
  await page.waitForTimeout(700);
}
await page.screenshot({ path: out });
await browser.close();
