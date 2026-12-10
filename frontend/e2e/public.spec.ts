import { expect, test } from '@playwright/test';

test('recovers from an unknown deep link and renders the public home', async ({ page }) => {
  await page.goto('/unknown/nested/page');
  await expect(page).toHaveTitle('Page not found | ReLead');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Return home' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/');
  await expect(page).toHaveTitle('Welcome to ReLead');
  await expect(page.getByRole('banner')).toContainText('ReLead');
  await expect(
    page.getByRole('main').getByRole('heading', { name: 'Welcome to ReLead' }),
  ).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Workspace' })).toHaveCount(0);
});
