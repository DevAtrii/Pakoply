import { expect, test, type Browser, type BrowserContext, type Locator, type Page } from '@playwright/test';

/** Every way a phone can reach the TV, one at a time. Uses the live services, so it needs internet. */
type Block = 'peerjs' | 'post' | 'direct';

async function without(context: BrowserContext, blocked: Block[]): Promise<void> {
  if (blocked.includes('peerjs')) await context.routeWebSocket(/peerjs\.com/, (socket) => socket.close());
  if (blocked.includes('peerjs')) await context.route(/peerjs\.com/, (route) => route.abort());
  if (blocked.includes('post')) await context.routeWebSocket(/emqx\.io|hivemq\.com/, (socket) => socket.close());
  // As on a phone network that lets no direct connection through: the two ends never learn a working address.
  if (blocked.includes('direct'))
    await context.addInitScript(() => {
      const Real = window.RTCPeerConnection;
      window.RTCPeerConnection = class extends Real {
        addIceCandidate = () => Promise.resolve();
        setRemoteDescription(description: RTCSessionDescriptionInit) {
          return super.setRemoteDescription({ ...description, sdp: description.sdp?.replace(/^a=candidate.*\r?\n/gm, '') });
        }
      } as typeof RTCPeerConnection;
    });
}
async function open(browser: Browser, url: string, blocked: Block[], phone = true): Promise<Page> {
  const context = await browser.newContext(phone ? { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 } });
  await without(context, blocked);
  const page = await context.newPage();
  await page.goto(url);
  return page;
}

const WAYS: { name: string; blocked: Block[]; within: number }[] = [
  { name: 'directly, when PeerJS is down', blocked: ['peerjs'], within: 15_000 },
  { name: 'through the message service, when nothing direct works', blocked: ['peerjs', 'direct'], within: 25_000 },
  { name: 'with everything working', blocked: [], within: 15_000 },
];
for (const { name, blocked, within } of WAYS)
  test(`pairs ${name}`, async ({ browser }, info) => {
    test.setTimeout(150_000);
    const screen = await open(browser, './#/screen', blocked, false);
    await expect(screen.getByText('Scan with your phone')).toBeVisible({ timeout: 20_000 });
    const code = (await screen.getByLabel('Room code').innerText()).trim();
    const began = Date.now();
    const phones = [await open(browser, `./#/j/${code}`, blocked)];
    await expect(phones[0].getByLabel('Your name')).toBeVisible({ timeout: within });
    phones.push(await open(browser, `./#/j/${code}`, blocked));
    await expect(phones[1].getByLabel('Your name')).toBeVisible({ timeout: within });
    console.log(name, 'two phones in ms:', Date.now() - began);
    await expect(screen.locator('li.here').first()).toContainText(/\d+ ms/, { timeout: 15_000 });

    await phones[1].getByRole('button', { name: 'Ready' }).click();
    await phones[0].getByRole('button', { name: 'Start game' }).click();
    await expect(screen.getByText('Round')).toBeVisible({ timeout: 10_000 });
    // A few real turns: whoever may throw, throws.
    let thrown = 0;
    // The buttons never stand still, which a normal test click would wait for.
    const press = (button: Locator) => button.evaluate((one) => (one as HTMLElement).click(), null, { timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 100 && thrown < 2; i += 1) {
      for (const phone of phones) {
        const dice = phone.getByRole('button', { name: /^Throw the dice/ });
        const next = phone.getByRole('button', { name: /^(Buy|Done|Keep it|Pass|Skip|No)/i }).first();
        if (await dice.isVisible()) {
          await press(dice);
          thrown += 1;
        } else if (await next.isVisible()) await press(next);
      }
      await screen.waitForTimeout(500);
    }
    expect(thrown).toBe(2);
    await screen.screenshot({ path: info.outputPath('screen.png') });

    // A phone that drops out finds its seat again the same way.
    await phones[1].reload();
    await expect(phones[1].getByText('Reconnecting')).toHaveCount(0, { timeout: within });
    await expect(screen.getByText(/^\d+ ms$/)).toHaveCount(2, { timeout: within });
  });

test('says so when there is no such room', async ({ browser }) => {
  const phone = await open(browser, './#/j/QQQQ', []);
  await expect(phone.getByText(/not found|no room|check the code/i).first()).toBeVisible({ timeout: 40_000 });
});
