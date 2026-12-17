import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('App keeps each print independent and downloads the edited PNG', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1320, height: 930 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.getByRole('link', { name: 'App', exact: true }).click();
  const main = page.locator('main');
  const canvas = main
    .getByRole('article', { name: 'Print preview' })
    .locator('canvas');
  await expect(page).toHaveURL(/\/app\/$/, { timeout: 15000 });
  await expect(canvas).toBeVisible();
  const pixels = () =>
    canvas.evaluate((node: HTMLCanvasElement) =>
      node.toDataURL().slice(0, 4000),
    );
  const initial = await pixels();
  await main.getByRole('combobox', { name: 'Palette' }).click();
  await page.getByRole('option', { name: 'Juniper' }).click();
  await expect.poll(pixels).not.toBe(initial);
  const height = main.getByRole('slider', { name: 'Mountain height' });
  await height.press('ArrowRight');
  await expect(height).toHaveValue('65');
  await main.getByRole('button', { name: 'North pass' }).click();
  await expect(height).toHaveValue('87');
  await main.getByRole('button', { name: 'Stillwater' }).click();
  await expect(height).toHaveValue('65');
  await main.getByRole('button', { name: 'Enlarge preview' }).click();
  await expect(page.getByRole('dialog').locator('canvas')).toBeVisible();
  await page.keyboard.press('Escape');
  await main.getByRole('button', { name: 'Export' }).click();
  const dialog = page.getByRole('dialog', { name: 'Export print' });
  await dialog.getByLabel('File name').fill('Summit');
  await dialog.getByText('2400 × 1600 px').click();
  const pending = page.waitForEvent('download', { timeout: 5000 });
  await dialog.getByRole('button', { name: 'Download' }).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe('Summit.png');
  const data = await readFile(await file.path());
  expect([data.readUInt32BE(16), data.readUInt32BE(20)]).toEqual([2400, 1600]);
  await main.getByRole('button', { name: 'Reset this print' }).click();
  await expect.poll(pixels).toBe(initial);
});

test('App fits a narrow light workbench', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 840 });
  await page.addInitScript(() => localStorage.setItem('mc-theme', 'light'));
  await page.goto('app/', { waitUntil: 'networkidle' });
  await expect(
    page.getByRole('heading', { name: 'Print studio' }),
  ).toBeVisible();
  const birds = page.getByRole('checkbox', { name: 'Birds' });
  await page.getByText('Birds', { exact: true }).click();
  await expect(birds).not.toBeChecked();
  for (const name of ['Studio', 'Gallery', 'Edition', 'Queue']) {
    await page.getByRole('tab', { name, exact: true }).click();
    expect(
      await page
        .locator('main')
        .evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBe(0);
  }
});

test('Gallery selection carries through to a new edition and the queue', async ({
  page,
}) => {
  await page.goto('app/', { waitUntil: 'networkidle' });
  const tab = (name: string) => page.getByRole('tab', { name, exact: true });
  await tab('Studio').press('ArrowRight');
  await expect(tab('Gallery')).toBeFocused();
  const button = (name: string) =>
    page.getByRole('button', { name, exact: true });
  await button('Favourites').click();
  await button('Show all prints').click();
  await button('Favourite North pass').click();
  await button('Favourites').click();
  await button('New edition').click();
  await expect(page.getByRole('combobox', { name: 'Artwork' })).toContainText(
    'North pass',
  );
  await page.getByRole('spinbutton', { name: 'Copies' }).fill('5');
  await page.getByLabel('Print notes').fill('Pack flat');
  await expect(page.getByText('$40 CAD')).toBeVisible();
  await button('Add to queue').click();
  await expect(page.getByText('Pack flat')).toBeVisible();
  await button('Actions for edition 104').click();
  await page.getByRole('menuitem', { name: 'Mark complete' }).click();
  await expect(page.getByText('13 of 31 prints complete')).toBeVisible();
  await button('Pending only').click();
  await expect(page.getByText('Pack flat')).toBeHidden();
  await tab('Studio').click();
  await expect(page.getByRole('heading', { name: 'North pass' })).toBeVisible();
});

test('Scene tabs keep their selected fill on hover and activation dismisses tooltips', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('app/', { waitUntil: 'networkidle' });
  const studio = page.getByRole('tab', { name: 'Studio' });
  const gallery = page.getByRole('tab', { name: 'Gallery' });
  const fill = await studio.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  await gallery.click();
  await expect(gallery).toHaveCSS('background-color', fill);
  await expect(studio).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const first = await studio.boundingBox();
  expect((await gallery.boundingBox())!.x).toBeGreaterThan(
    first!.x + first!.width,
  );
  const heart = page.getByRole('button', { name: 'Favourite Stillwater' });
  await heart.hover();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await heart.click();
  await expect(heart).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('tooltip')).toBeHidden();
});
