import { expect, test } from '@playwright/test';

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`public home and workspace fit a ${width}px viewport without horizontal scrolling`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 667 });

    for (const [path, heading] of [
      ['/', 'Welcome to ReLead'],
      ['/dev/workspace', 'Overview'],
    ] as const) {
      await page.goto(path);
      const main = page.getByRole('main');
      await expect(main.getByRole('heading', { name: heading, level: 1 })).toBeVisible();

      await expect
        .poll(() =>
          main.evaluate((element) =>
            Math.max(
              document.documentElement.scrollWidth - document.documentElement.clientWidth,
              element.scrollWidth - element.clientWidth,
            ),
          ),
        )
        .toBeLessThanOrEqual(1);
    }
  });
}
