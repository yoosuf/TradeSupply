import { test, expect } from '@playwright/test';

test('checkout remains usable on a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await page.goto('/products/p-1');
  await page.getByRole('button', { name: /add .* to order/i }).click();
  await page.goto('/checkout');

  const assertFits = async () => {
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  };

  await assertFits();
  await page.getByRole('button', { name: /transport to me/i }).click();
  await page.getByLabel('Delivery address').fill('Demo delivery address, Colombo');
  await page.getByRole('button', { name: /continue to payment/i }).click();
  await page.getByRole('button', { name: /card payment/i }).click();
  await page.getByRole('button', { name: /review order/i }).click();
  await expect(page.getByRole('heading', { name: /review and confirm/i })).toBeVisible();
  await assertFits();
});
