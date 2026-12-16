import { test, expect } from '@playwright/test';

test('authenticated mobile navigation exposes order and sign-out actions', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/login');
  await page.getByLabel('Business email').fill('demo@tradesupply.demo');
  await page.getByRole('button', { name: /send magic link/i }).click();
  await page.getByRole('button', { name: /open simulated magic link/i }).click();
  await page.getByRole('button', { name: /toggle menu/i }).click();

  const navigation = page.locator('nav');
  await expect(navigation.getByRole('link', { name: 'New order' })).toBeVisible();
  await expect(navigation.getByRole('button', { name: 'Sign out' })).toBeVisible();

  await navigation.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL(/login/);
});
