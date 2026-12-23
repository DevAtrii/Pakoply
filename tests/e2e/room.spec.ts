import { expect, test, type Browser, type Page } from '@playwright/test';

/** Uses the live connection service, so it needs internet and is not part of the deploy check. */

async function openScreen(browser: Browser): Promise<{ page: Page; code: string }> {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  await page.goto('./#/screen');
  await expect(page.getByText('Scan with your phone')).toBeVisible({ timeout: 20_000 });
  return { page, code: (await page.getByLabel('Room code').innerText()).trim() };
}
async function joinPhone(browser: Browser, code: string): Promise<{ page: Page; ms: number }> {
  const context = await browser.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  const began = Date.now();
  await page.goto(`./#/j/${code}`);
  await expect(page.getByLabel('Your name')).toBeVisible({ timeout: 25_000 });
  return { page, ms: Date.now() - began };
}

test('join, host remote, settings and start', async ({ browser }, info) => {
  const { page: screen, code } = await openScreen(browser);
  const host = await joinPhone(browser, code);
  const [two, three] = await Promise.all([joinPhone(browser, code), joinPhone(browser, code)]);
  console.log('seated in ms:', host.ms, two.ms, three.ms);

  await expect(screen.locator('li.here')).toHaveCount(3);
  await expect(screen.locator('li.here').first()).toContainText('HOST');
  await expect(host.page.getByRole('button', { name: 'TV remote' })).toBeVisible();
  await expect(two.page.getByRole('button', { name: 'TV remote' })).toHaveCount(0);
  await expect(screen.locator('li.here').first()).toContainText(/\d+ ms/, { timeout: 10_000 });
  await screen.screenshot({ path: info.outputPath('screen-lobby.png') });
  await two.page.screenshot({ path: info.outputPath('phone-player.png') });

  await host.page.getByRole('button', { name: 'Game', exact: true }).click();
  await host.page.getByRole('switch', { name: 'Trades' }).click();
  await host.page.screenshot({ path: info.outputPath('phone-settings.png') });

  await host.page.getByRole('button', { name: 'TV remote' }).click();
  await host.page.getByRole('button', { name: 'Right' }).tap();
  await expect(screen.locator('[data-nav]:focus')).toHaveCount(1);
  await host.page.screenshot({ path: info.outputPath('phone-remote.png') });
  await screen.getByRole('button', { name: 'Settings' }).focus();
  await host.page.getByRole('button', { name: 'OK', exact: true }).tap();
  await expect(screen.getByRole('switch', { name: 'Trades' })).toHaveAttribute('aria-checked', 'false');
  await screen.screenshot({ path: info.outputPath('screen-settings.png') });
  await host.page.getByRole('button', { name: 'Back' }).tap();

  await expect(host.page.getByRole('button', { name: 'Waiting for players' })).toBeDisabled();
  await two.page.getByRole('button', { name: 'Ready' }).click();
  await three.page.getByRole('button', { name: 'Ready' }).click();
  await host.page.getByRole('button', { name: 'Start game' }).click();
  await expect(screen.getByText('Everyone is connected')).toBeVisible();
  // Board size can still change in the middle of a game, from the phone, the pad and the TV.
  await host.page.getByRole('button', { name: 'Game', exact: true }).click();
  await expect(host.page.getByText('Start cash')).toHaveCount(0);
  await host.page.getByRole('button', { name: 'Board size: more' }).click();
  await expect(screen.getByRole('status')).toHaveText('Board size 110%');
  await host.page.getByRole('button', { name: 'TV remote' }).click();
  await host.page.getByRole('button', { name: 'Zoom out' }).tap();
  await expect(screen.getByRole('status')).toHaveText('Board size 100%');
  await screen.keyboard.press('-');
  await expect(screen.getByRole('status')).toHaveText('Board size 90%');
  await screen.screenshot({ path: info.outputPath('screen-playing.png') });
  // All on one computer, so nobody should be told to change network.
  await screen.waitForTimeout(6500);
  for (const phone of [host, two, three]) await expect(phone.page.getByText('Same Wi-Fi')).toHaveCount(0);
  await expect(three.page.getByText('You are in')).toBeVisible();
});

test('host phone runs the TV like a console', async ({ browser }, info) => {
  const { page: screen, code } = await openScreen(browser);
  const { page: phone } = await joinPhone(browser, code);
  await phone.getByRole('button', { name: 'TV remote' }).click();
  const display = phone.getByLabel('On the TV');

  // Browsers want a touch on the TV itself. Test tools count as one for 5 s, so leave the TV alone first.
  await phone.waitForTimeout(6000);
  await phone.getByRole('button', { name: 'TV full screen' }).tap();
  await expect(display).toHaveText('Now press any key on the TV');
  await phone.screenshot({ path: info.outputPath('phone-console.png') });
  await screen.keyboard.press('Space');
  await expect(phone.getByRole('button', { name: 'TV exit full' })).toBeVisible();
  expect(await screen.evaluate(() => document.fullscreenElement !== null)).toBe(true);
  await phone.getByRole('button', { name: 'TV exit full' }).tap();
  await expect(phone.getByRole('button', { name: 'TV full screen' })).toBeVisible();
  expect(await screen.evaluate(() => document.fullscreenElement)).toBeNull();

  await phone.getByRole('button', { name: 'TV settings' }).tap();
  await expect(display).toHaveText('Board size: less');
  await phone.getByRole('button', { name: 'Right' }).tap();
  await expect(display).toHaveText('Board size: more');
  await phone.getByRole('button', { name: 'OK', exact: true }).tap();
  await expect(screen.getByRole('status')).toHaveText('Board size 110%');
  await phone.getByRole('button', { name: 'TV mute' }).tap();
  await expect(screen.getByRole('status')).toHaveText('Muted');
  await phone.getByRole('button', { name: 'TV unmute' }).tap();
  await expect(screen.getByRole('status')).toHaveText('Volume 80%');

  await phone.setViewportSize({ width: 780, height: 390 });
  await phone.screenshot({ path: info.outputPath('phone-console-sideways.png') });
  await phone.getByRole('button', { name: 'TV reload' }).tap();
  await expect(phone.getByText('Reconnecting')).toBeVisible({ timeout: 15_000 });
  await expect(phone.getByText('Reconnecting')).toHaveCount(0, { timeout: 30_000 });
});

test('removed players can come back, blocked ones cannot', async ({ browser }) => {
  const { page: screen, code } = await openScreen(browser);
  const { page: host } = await joinPhone(browser, code);
  // Not in fake-phone mode, because the test browser freezes when that goes full screen.
  const guest = await (await browser.newContext({ viewport: { width: 390, height: 780 } })).newPage();
  await guest.goto(`./#/j/${code}`);
  await expect(guest.getByLabel('Your name')).toBeVisible({ timeout: 25_000 });
  await guest.getByRole('button', { name: 'Full screen' }).click();
  await expect(guest.getByRole('button', { name: 'Exit full screen' })).toBeVisible();
  await guest.getByRole('button', { name: 'Exit full screen' }).click();
  await expect(guest.getByRole('button', { name: 'Full screen', exact: true })).toBeVisible();

  await host.getByRole('button', { name: 'Game', exact: true }).click();
  await host.getByRole('button', { name: /^Remove / }).click();
  await expect(guest.getByText('You can join again.')).toBeVisible();
  await expect(screen.locator('li.here')).toHaveCount(1);
  await guest.getByRole('button', { name: 'Join again' }).click();
  await expect(guest.getByLabel('Your name')).toBeVisible({ timeout: 25_000 });
  await expect(screen.locator('li.here')).toHaveCount(2);

  await host.getByRole('button', { name: /^Block / }).click();
  await expect(guest.getByText('The host blocked you')).toBeVisible();
  await expect(guest.getByRole('button', { name: 'Join again' })).toHaveCount(0);
  await guest.reload();
  await expect(guest.getByText('The host blocked you')).toBeVisible({ timeout: 25_000 });
  await host.getByRole('button', { name: /^Unblock / }).click();
  await guest.reload();
  await expect(guest.getByLabel('Your name')).toBeVisible({ timeout: 25_000 });
});

test('phone and screen refresh keep every seat', async ({ browser }) => {
  const { page: screen, code } = await openScreen(browser);
  const host = await joinPhone(browser, code);
  const two = await joinPhone(browser, code);
  const name = await two.page.getByLabel('Your name').inputValue();

  await two.page.reload();
  await expect(two.page.getByLabel('Your name')).toHaveValue(name, { timeout: 25_000 });
  await expect(screen.locator('li.here')).toHaveCount(2);

  const began = Date.now();
  await screen.reload();
  await expect(screen.getByLabel('Room code')).toHaveText(code);
  await expect(screen.locator('li.here:not(.gone)')).toHaveCount(2, { timeout: 40_000 });
  console.log('everyone back after a screen refresh in ms:', Date.now() - began);
  await expect(screen.locator('li.here').first()).toContainText('HOST');

  await two.page.close();
  await expect(screen.locator('li.gone')).toHaveCount(1, { timeout: 15_000 });
  await host.page.close();
});
