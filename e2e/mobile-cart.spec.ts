import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('guest cart remains visible on mobile with a sign-in gate', async ({ page }) => {
  await page.goto('/cart');

  await expect(page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /sign in to view your order/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /sign in to continue/i })).toBeVisible();
});

test('logged-in cart stacks cleanly on mobile', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await page.goto('/products/p-1');
  await page.getByRole('button', { name: /add .* to order/i }).click();
  await page.goto('/cart');

  await expect(page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: /order summary/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /continue to checkout/i })).toBeVisible();
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
