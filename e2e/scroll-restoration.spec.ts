import { test, expect } from '@playwright/test';

test('restores scroll position when navigating back to the catalogue', async ({ page }) => {
  await page.goto('/catalogue');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const catalogueScrollY = await page.evaluate(() => window.scrollY);
  expect(catalogueScrollY).toBeGreaterThan(0);

  await page.locator('a[href="/products/p-1"]').first().click();
  await expect(page).toHaveURL(/products\/p-1/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goBack();
  await expect(page).toHaveURL(/catalogue/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});
