import { test, expect } from '@playwright/test';
test('guests can browse but cannot see prices', async ({ page }) => {
  await page.goto('/catalogue');
  await expect(page.getByRole('heading', { name: /built for your next order/i })).toBeVisible();
  await expect(page.getByText('Sign in to view price').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText('LKR');
  await page.locator('a[href="/products/p-1"]').first().click();
  await expect(page.getByRole('heading', { name: /business pricing is private/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /sign in to view prices/i })).toBeVisible();
});
test('logged-in customer can add and reach checkout', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await page.goto('/catalogue');
  await page.locator('a[href="/products/p-1"]').first().click();
  await expect(page.getByText(/your unit price/i)).toBeVisible();
  await page.getByRole('button', { name: /add .* to order/i }).click();
  await page.getByRole('link', { name: /cart/i }).click();
  await expect(page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
  await page.getByRole('link', { name: /continue to checkout/i }).click();
  await expect(page).toHaveURL(/checkout/);
});
test('demo login reaches dashboard', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: /good morning/i })).toBeVisible();
});
