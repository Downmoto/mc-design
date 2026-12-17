import { test, expect } from '@playwright/test';

for (const theme of ['dark', 'light']) {
  test(`${theme} catalogue`, async ({ page }) => {
    await page.addInitScript(
      (value) => localStorage.setItem('mc-theme', value),
      theme,
    );
    await page.goto('./', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-mc-theme', theme);
    await expect(page.locator('.mc-logo')).toHaveAttribute(
      'data-appearance',
      theme === 'dark' ? 'inverse' : 'default',
    );
    // Pack the existing catalogue previews together. Keep component styles intact.
    await page.addStyleTag({
      content: `
      main {padding:12px!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .catalogue-section,.component-list,.catalogue-item{display:contents!important}
      main .page-heading,.catalogue-item__body,.catalogue-section>h2,.workbench-sidebar,.workbench-sidebar-trigger{display:none!important}
      .catalogue-item__preview{min-height:114px!important;padding:8px!important}
    `,
    });
    const main = page.locator('main');
    await page.evaluate(() => document.fonts.ready);
    await expect(main).toHaveScreenshot(`catalogue-${theme}.png`);
    const table = main.locator('.mc-table');
    const background = (selector: string) =>
      table
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await background('thead th')).not.toBe(await background('tbody th'));
    const picker = page.locator('.site-header input[type=color]');
    await picker.fill('#8064ed');
    await expect(page.locator('.site-header input[type=text]')).toHaveValue(
      '#8064ed',
    );
    await expect(
      main
        .locator('.mc-action-group .mc-button[data-appearance=secondary]')
        .first(),
    ).toHaveCSS(
      'color',
      theme === 'light' ? 'rgb(33, 37, 41)' : 'rgb(248, 249, 250)',
    );
    const checkbox = main.getByRole('checkbox', { name: 'Include metadata' });
    await main.getByText('Include metadata').click();
    await expect(checkbox).not.toBeChecked();
    await page.mouse.move(0, 0);
    await expect(
      main.getByRole('button', { name: 'Save changes', exact: true }),
    ).toHaveCSS('background-color', 'rgb(128, 100, 237)');
    await expect(main).toHaveScreenshot(`accented-${theme}.png`);
  });
}

test('mobile accent editor and preview', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 840 });
  await page.goto('components/accent/', { waitUntil: 'networkidle' });
  await page.locator('.site-header input[type=text]').fill('#e98945');
  await page.locator('main input[type=color]').fill('#efb5c5');
  await page.locator('main h1').click();
  await expect(
    page.locator('main .mc-button[data-appearance=primary]').first(),
  ).toHaveCSS('background-color', 'rgb(239, 181, 197)');
  await expect(page).toHaveScreenshot('accent-mobile.png');
});

test('system theme tracks changes without overriding explicit artwork', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.addInitScript(() => localStorage.setItem('mc-theme', 'system'));
  await page.goto('components/logo/', { waitUntil: 'networkidle' });
  const logo = page.locator('main .mc-logo');
  await expect(logo).toHaveAttribute('data-appearance', 'inverse');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(logo).toHaveAttribute('data-appearance', 'default');
  await page.getByRole('combobox', { name: 'Appearance' }).click();
  await page.getByRole('option', { name: 'Inverse' }).click();
  await expect(logo).toHaveAttribute('data-appearance', 'inverse');
});

test('Overview previews fit and component links reset the content pane', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1361, height: 978 });
  await page.goto('./', { waitUntil: 'networkidle' });
  const main = page.getByRole('main');
  const sidebar = main.locator('.sidebar-preview');
  await sidebar.scrollIntoViewIfNeeded();
  expect(
    await sidebar.evaluate(
      (el) =>
        el.querySelector('aside')!.getBoundingClientRect().right <=
        el.parentElement!.getBoundingClientRect().right,
    ),
  ).toBe(true);
  const select = main.getByRole('combobox', { name: 'Theme' });
  await select.click();
  const list = main.getByRole('listbox', { name: 'Theme' });
  await expect(list).toBeVisible();
  expect(
    await list.evaluate((el) => getComputedStyle(el).backgroundColor),
  ).not.toEqual(
    await select.evaluate((el) => getComputedStyle(el).backgroundColor),
  );
  await page.keyboard.press('Escape');
  const pane = page.locator('.workbench-content');
  expect(await pane.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await main.getByRole('link', { name: 'View select', exact: true }).click();
  await expect(page).toHaveURL(/components\/select\/$/);
  await expect.poll(() => pane.evaluate((el) => el.scrollTop)).toBe(0);
  await page.setViewportSize({ width: 320, height: 840 });
  await page.goto('./', { waitUntil: 'networkidle' });
  await sidebar.getByRole('button', { name: 'Expand navigation' }).click();
  const preview = page.getByRole('dialog', { name: 'Preview navigation' });
  await expect(preview).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(preview).toBeHidden();
});

test('Hover feedback belongs to controls while labels remain clickable', async ({
  page,
}) => {
  await page.goto('./', { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'main * {transition: none !important}' });
  const main = page.getByRole('main');
  await main.getByText('Include metadata').click();
  await main.getByText('Enable notifications').click();
  for (const [field, label, control] of [
    ['text-input', 'label', 'control'],
    ['text-area', 'label', 'control'],
    ['numeric-input', 'label', 'control-shell'],
    ['select', 'label', 'control'],
    ['checkbox', 'label', 'box'],
    ['switch', 'label', 'track'],
    ['radio-group', 'option-label', 'circle'],
  ]) {
    const target = main.locator('.mc-' + field + '__' + control).last();
    const caption = main.locator('.mc-' + field + '__' + label).last();
    await page.mouse.move(0, 0);
    const rest = await target.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    await caption.hover();
    await expect(target).toHaveCSS('background-color', rest);
    await target.hover();
    await expect(target).not.toHaveCSS('background-color', rest);
  }
  const slider = main.getByRole('slider', { name: 'Opacity' });
  await slider.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const restingSlider = await slider.screenshot();
  await main.locator('.mc-slider__label').hover();
  expect((await slider.screenshot()).equals(restingSlider)).toBe(true);

  await main.getByText('Email address').click();
  await expect(
    main.getByRole('textbox', { name: 'Email address' }),
  ).toBeFocused();
});
