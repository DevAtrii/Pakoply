// Photographs every board in both shapes for the board selector. The dev server must be running.
// node tools/lab/board-pictures.mjs [ids,comma]   writes public/boards/<board>-<shape>.webp
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const ALL = ['lahore-gali', 'lahore-nehar', 'lahore-foodstreet', 'karachi-sahil', 'karachi-adda', 'karachi-barish', 'faisalabad-ghanta', 'faisalabad-mill', 'faisalabad-kapra', 'multan-mitti', 'multan-bagh', 'multan-qila', 'islamabad-margalla', 'islamabad-sector', 'islamabad-dam'];
const ids = process.argv[2]?.split(',') ?? ALL;
const base = process.env.BASE ?? 'http://localhost:5173';
const out = new URL('../../public/boards/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const raw = mkdtempSync(join(tmpdir(), 'boards-'));
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] });
const work = ids.flatMap((id) => ['winding', 'rectangle'].map((shape) => [id, shape]));
let failed = 0;
await Promise.all([0, 1, 2].map(async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  for (let next = work.shift(); next; next = work.shift()) {
    const [id, shape] = next;
    const name = `${id}-${shape}`;
    await page.goto(`${base}/tools/lab/board.html?board=${id}&shape=${shape}&bare&players=2&insets=12,12,12,12`);
    const ready = await page.waitForFunction(() => window.board?.stats?.calls > 20, null, { timeout: 10000 }).then(() => true, () => false);
    if (!ready) { failed++; console.error('not ready:', name); continue; }
    await page.waitForTimeout(1800);
    await page.screenshot({ path: join(raw, `${name}.png`) });
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(raw, `${name}.png`), '-vf', 'scale=640:360:flags=lanczos', '-c:v', 'libwebp', '-quality', '68', '-compression_level', '6', join(out, `${name}.webp`)]);
  }
}));
await browser.close();
rmSync(raw, { recursive: true });
process.exit(failed ? 1 : 0);
