import { test, expect } from '@playwright/test';

test('business customers can reorder from order history', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await page.goto('/products/p-1');
  await page.getByRole('button', { name: /add .* to order/i }).click();
  await page.goto('/checkout');
  await page.getByRole('button', { name: /continue to payment/i }).click();
  await page.getByRole('button', { name: /review order/i }).click();
  await page.getByRole('button', { name: /confirm order/i }).click();
  await page.goto('/dashboard');

  await page.getByRole('button', { name: 'Reorder' }).click();
  await expect(page).toHaveURL(/cart/);
  await expect(page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /continue to checkout/i })).toBeVisible();
});
