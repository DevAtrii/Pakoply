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
  // All on one computer, so nobody should be told to change network.
  await screen.waitForTimeout(6500);
  for (const phone of [host, two, three]) await expect(phone.page.getByText('Same Wi-Fi')).toHaveCount(0);
  await expect(three.page.getByText('You are in')).toBeVisible();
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
