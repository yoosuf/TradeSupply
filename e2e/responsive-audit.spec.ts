import { test, expect } from '@playwright/test';

const publicRoutes = [
  '/',
  '/catalogue',
  '/products/p-1',
  '/cart',
  '/login',
  '/register',
  '/about',
  '/vision',
  '/contact',
  '/privacy',
  '/terms',
  '/admin',
];

for (const viewport of [
  { width: 320, height: 720 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
]) {
  test(`public routes fit at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);

    for (const route of publicRoutes) {
      await page.goto(route);
      await expect(page.locator('body')).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(
        dimensions.scrollWidth,
        `${route} overflows at ${viewport.width}px: ${JSON.stringify(dimensions)}`,
      ).toBeLessThanOrEqual(dimensions.clientWidth);
    }
  });
}
