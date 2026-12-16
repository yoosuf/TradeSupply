import { test, expect } from '@playwright/test';

test('customers sign in with an email magic link and no password field', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByLabel('Business email')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await expect(page.getByRole('heading', { name: /check your inbox/i })).toBeVisible();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await expect(page).toHaveURL(/dashboard/);
});

test('business registration does not request a password', async ({ page }) => {
  await page.goto('/register');

  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await page.getByLabel('Contact person').fill('Demo Contact');
  await page.getByLabel('Business name').fill('Demo Business');
  await page.getByLabel('Business registration number').fill('BR-2026-0001');
  await page.getByLabel('Business email').fill('new@business.demo');
  await page.getByLabel('Phone number').fill('+94 77 000 0000');
  await page.getByLabel('Business address').fill('Demo address, Colombo');
  await page.getByRole('button', { name: /apply and email me a magic link/i }).click();
  await expect(page.getByRole('heading', { name: /check your email/i })).toBeVisible();
});
