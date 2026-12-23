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
  await host.page.getByRole('tab', { name: 'Rules' }).click();
  await host.page.getByRole('switch', { name: 'Trades' }).click();
  await host.page.screenshot({ path: info.outputPath('phone-settings.png') });

  await host.page.getByRole('button', { name: 'TV remote' }).click();
  await host.page.getByRole('button', { name: 'Right' }).tap();
  await expect(screen.locator('[data-nav]:focus')).toHaveCount(1);
  await host.page.screenshot({ path: info.outputPath('phone-remote.png') });
  await screen.getByRole('button', { name: 'Settings' }).focus();
  await host.page.getByRole('button', { name: 'OK', exact: true }).tap();
  await screen.getByRole('tab', { name: 'Rules' }).click();
  await expect(screen.getByRole('switch', { name: 'Trades' })).toHaveAttribute('aria-checked', 'false');
  await screen.screenshot({ path: info.outputPath('screen-settings.png') });
  await host.page.getByRole('button', { name: 'Back' }).tap();

  await expect(host.page.getByRole('button', { name: 'Waiting for players' })).toBeDisabled();
  await two.page.getByRole('button', { name: 'Ready' }).click();
  await three.page.getByRole('button', { name: 'Ready' }).click();
  await host.page.getByRole('button', { name: 'Start game' }).click();
  await expect(screen.locator('canvas').first()).toBeVisible();
  await expect(screen.getByText('Round')).toBeVisible();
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
  await expect(three.page.getByRole('button', { name: 'Board', exact: true })).toBeVisible();
});

test('the host moves the TV board with fingers, and others cannot', async ({ browser }, info) => {
  const { page: screen, code } = await openScreen(browser);
  const { page: phone } = await joinPhone(browser, code);
  const { page: two } = await joinPhone(browser, code);
  await two.getByRole('button', { name: 'Ready' }).click();
  await phone.getByRole('button', { name: 'Start game' }).click();
  await expect(screen.getByText('Round')).toBeVisible();
  await phone.getByRole('button', { name: 'TV remote' }).click();
  await expect(two.getByRole('button', { name: 'TV remote' })).toHaveCount(0);

  const pad = phone.getByRole('img', { name: 'Drag to move the TV board, pinch to zoom' });
  await expect(pad).toBeVisible();
  const box = (await pad.boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const fingers = await phone.context().newCDPSession(phone);
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', ...points: [number, number][]) =>
    fingers.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([px, py], id) => ({ x: px, y: py, id })) });
  const away = screen.getByRole('button', { name: 'Whole board' });
  const back = phone.getByRole('button', { name: 'Whole board' });
  await expect(away).toHaveCount(0);

  // One finger moves it.
  await touch('touchStart', [x, y]);
  for (let i = 1; i <= 8; i += 1) await touch('touchMove', [x + i * 9, y + i * 3]);
  await touch('touchEnd');
  await expect(away).toBeVisible();
  await phone.screenshot({ path: info.outputPath('phone-touch.png') });
  await back.tap();
  await expect(away).toHaveCount(0);

  // Two fingers zoom, and it stays that way after the camera would have gone home.
  await touch('touchStart', [x - 20, y], [x + 20, y]);
  for (let i = 1; i <= 10; i += 1) await touch('touchMove', [x - 20 - i * 8, y], [x + 20 + i * 8, y]);
  await touch('touchEnd');
  await expect(away).toBeVisible();
  await screen.waitForTimeout(11_000);
  await expect(away).toBeVisible();
  await screen.screenshot({ path: info.outputPath('screen-zoomed.png') });

  // A double tap shows everything again.
  for (let i = 0; i < 2; i += 1) {
    await touch('touchStart', [x, y]);
    await touch('touchEnd');
  }
  await expect(away).toHaveCount(0);

  // The TV itself listens to a mouse and its wheel.
  await screen.mouse.move(640, 300);
  await screen.mouse.wheel(0, -300);
  await expect(away).toBeVisible();
  await away.click();
  await expect(away).toHaveCount(0);
  await phone.getByRole('button', { name: 'Arrows' }).click();
  await phone.getByRole('button', { name: 'Left' }).tap();
  await expect(away).toBeVisible();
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
  await expect(display).toHaveText('Board');
  for (const tab of ['Rules', 'Sound', 'Easy to see']) {
    await phone.getByRole('button', { name: 'Right' }).tap();
    await expect(display).toHaveText(tab);
  }
  await phone.getByRole('button', { name: 'OK', exact: true }).tap();
  await phone.getByRole('button', { name: 'Down' }).tap();
  await expect(display).toHaveText('Text size: more');
  for (const control of ['Text size: less', 'Road size: more', 'Road size: less', 'Board size: more']) {
    await phone.getByRole('button', { name: 'Left' }).tap();
    await expect(display).toHaveText(control);
  }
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

test('a new room starts empty, and the host goes along', async ({ browser }, info) => {
  const { page: screen, code } = await openScreen(browser);
  const host = await joinPhone(browser, code);
  const two = await joinPhone(browser, code);
  await expect(screen.locator('li.here')).toHaveCount(2);

  await host.page.getByRole('button', { name: 'Game', exact: true }).click();
  await host.page.getByRole('button', { name: 'New room' }).click();
  await host.page.screenshot({ path: info.outputPath('phone-new-room.png') });
  await host.page.getByRole('button', { name: 'Delete, open new room' }).click();
  await expect(two.page.getByText('This room is closed')).toBeVisible();
  await expect(screen.getByLabel('Room code')).not.toHaveText(code);
  const next = (await screen.getByLabel('Room code').innerText()).trim();
  await expect(host.page).toHaveURL(new RegExp(`#/j/${next}$`));
  await expect(host.page.getByRole('button', { name: 'TV remote' })).toBeVisible({ timeout: 40_000 });
  await expect(screen.locator('li.here')).toHaveCount(1);
  await expect(screen.locator('li.here')).toContainText('HOST');

  // On the TV itself. With people in the room it asks first, and nobody goes along.
  await screen.getByRole('button', { name: 'New room' }).click();
  await screen.getByRole('button', { name: 'Sure? Everyone leaves' }).click();
  await expect(host.page.getByText('This room is closed')).toBeVisible();
  await expect(screen.getByLabel('Room code')).not.toHaveText(next);
  await expect(screen.locator('li.here')).toHaveCount(0);
  await expect(screen.getByText('Scan with your phone')).toBeVisible({ timeout: 30_000 });
  await joinPhone(browser, (await screen.getByLabel('Room code').innerText()).trim());
  await expect(screen.locator('li.here')).toContainText('HOST');
  await screen.screenshot({ path: info.outputPath('screen-new-room.png') });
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

test('a TV refresh in the middle of a game brings everyone back', async ({ browser }) => {
  const { page: screen, code } = await openScreen(browser);
  const host = await joinPhone(browser, code);
  const two = await joinPhone(browser, code);
  await two.page.getByRole('button', { name: 'Ready' }).click();
  await host.page.getByRole('button', { name: 'Start game' }).click();
  await expect(screen.getByText('Round')).toBeVisible();

  await screen.reload();
  await expect(screen.getByText('Round')).toBeVisible();
  // Each player card shows a live ping again, which only a connected phone can give.
  await expect(screen.getByText(/^\d+ ms$/)).toHaveCount(2, { timeout: 15_000 });
  for (const phone of [host, two]) await expect(phone.page.getByText('Reconnecting')).toHaveCount(0);
});

test('leave a game, come back, change phones, and end it for everyone', async ({ browser }) => {
  const { page: screen, code } = await openScreen(browser);
  await screen.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await screen.getByRole('button', { name: 'Copy link' }).click();
  await expect(screen.getByText('Link copied')).toBeVisible();
  expect(await screen.evaluate(() => navigator.clipboard.readText())).toContain(`#/j/${code}`);

  const { page: host } = await joinPhone(browser, code);
  const { page: two } = await joinPhone(browser, code);
  const name = await two.getByLabel('Your name').inputValue();
  await expect(two.getByRole('button', { name: 'Invite friends' })).toBeVisible();
  await two.getByRole('button', { name: 'Ready' }).click();
  await host.getByRole('button', { name: 'Start game' }).click();
  await expect(screen.getByText('Round')).toBeVisible();

  const leave = async (phone: Page) => {
    await phone.getByRole('button', { name: 'Leave', exact: true }).click();
    await expect(phone.getByRole('button', { name: 'End game for everyone' })).toHaveCount(0);
    await phone.getByRole('dialog').getByRole('button', { name: 'Leave', exact: true }).click();
    await expect(phone.getByRole('button', { name: `Rejoin ${code}` })).toBeVisible();
  };
  await leave(two);
  await expect(screen.getByRole('status')).toHaveText(`${name} left. Scan to come back`);
  await two.getByRole('button', { name: `Rejoin ${code}` }).click();
  await expect(two.getByRole('button', { name: 'My hand' })).toBeVisible({ timeout: 25_000 });
  await expect(two.getByText('Game is on')).toHaveCount(0);

  // Another phone may take the empty seat. The first one then waits for the next game.
  await leave(two);
  const three = await (await browser.newContext({ viewport: { width: 390, height: 780 } })).newPage();
  await three.goto(`./#/j/${code}`);
  await expect(three.getByText('Game is on')).toBeVisible({ timeout: 25_000 });
  await three.getByRole('button', { name: `${name} That's me` }).click();
  await expect(three.getByRole('button', { name: 'My hand' })).toBeVisible();
  await two.getByRole('button', { name: `Rejoin ${code}` }).click();
  await expect(two.getByText('Game is on')).toBeVisible({ timeout: 25_000 });

  // The TV has the same way out. One press only asks.
  await screen.keyboard.press('Escape');
  await screen.getByRole('button', { name: 'End game' }).click();
  await expect(screen.getByRole('button', { name: 'Sure? End for everyone' })).toBeVisible();
  await screen.keyboard.press('Escape');
  await host.getByRole('button', { name: 'Leave', exact: true }).click();
  await host.getByRole('button', { name: 'End game for everyone' }).click();
  await expect(screen.getByText('Scan with your phone')).toBeVisible();
  await expect(screen.locator('li.here')).toHaveCount(3);
});
