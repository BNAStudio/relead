import { expect, test } from '@playwright/test';

test('loads the development workspace from a deep link and reflows the main region when toggled', async ({
  page,
}) => {
  await page.goto('/dev/workspace');
  await page.reload();
  await expect(page).toHaveTitle('Overview | ReLead');
  const main = page.getByRole('main', { name: 'Main content' });
  await expect(main.getByRole('heading', { name: 'Overview' })).toBeVisible();

  const getMainWidth = () => main.evaluate((element) => element.getBoundingClientRect().width);
  const expandedWidth = await getMainWidth();
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await expect.poll(getMainWidth).toBeGreaterThan(expandedWidth);

  await page.getByRole('button', { name: 'Expand sidebar' }).click();
  await expect.poll(getMainWidth).toBe(expandedWidth);
});

test('keeps keyboard focus inside the mobile drawer and restores it when dismissed', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/dev/workspace');

  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  const drawer = page.getByRole('dialog', { name: 'Workspace navigation' });
  await expect(drawer).toBeVisible();

  const close = drawer.getByRole('button', { name: 'Close navigation' });
  await close.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(drawer.getByRole('link', { name: 'Overview' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(toggle).toBeFocused();
});
