import { expect, test } from '@playwright/test';

test('vehicles are heard on the phone and the TV', async ({ browser }) => {
  // Listens to what the page really sends to the speakers.
  const listen = () => {
    const state = { hits: 0, loops: 0, loudest: 0 };
    Object.assign(window, { heard: state });
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      state[this.loop ? 'loops' : 'hits'] += 1;
      const meter = new AnalyserNode(this.context);
      this.connect(meter);
      const wave = new Float32Array(meter.fftSize);
      const timer = setInterval(() => {
        meter.getFloatTimeDomainData(wave);
        state.loudest = Math.max(state.loudest, ...wave.map(Math.abs));
      }, 20);
      this.addEventListener('ended', () => clearInterval(timer));
      return start.apply(this, args);
    };
  };
  const open = async (path: string, width: number, height: number) => {
    const context = await browser.newContext({ viewport: { width, height } });
    await context.addInitScript(listen);
    const page = await context.newPage();
    await page.goto(path);
    return page;
  };
  const heard = (page: Awaited<ReturnType<typeof open>>) => page.evaluate(() => (window as unknown as { heard: { hits: number; loops: number; loudest: number } }).heard);

  const screen = await open('./#/screen', 1280, 720);
  await expect(screen.getByText('Scan with your phone')).toBeVisible({ timeout: 20_000 });
  await screen.keyboard.press('Shift');
  await expect(screen.getByText('Press any key for sound')).toHaveCount(0);
  const code = (await screen.getByLabel('Room code').innerText()).trim();
  const phone = await open(`./#/j/${code}`, 390, 780);
  await expect(phone.getByLabel('Your name')).toBeVisible({ timeout: 25_000 });

  await phone.getByRole('button', { name: 'Chappal' }).click();
  await expect.poll(async () => (await heard(phone)).hits, { timeout: 8000 }).toBeGreaterThan(2);
  await phone.getByRole('button', { name: 'Phool Truck' }).click();
  await expect.poll(async () => (await heard(phone)).loops, { timeout: 8000 }).toBeGreaterThan(0);
  await expect.poll(async () => (await heard(phone)).loudest).toBeGreaterThan(0.1);
  await expect.poll(async () => (await heard(screen)).loops, { timeout: 8000 }).toBeGreaterThan(0);
  await expect.poll(async () => (await heard(screen)).loudest).toBeGreaterThan(0.1);
});
