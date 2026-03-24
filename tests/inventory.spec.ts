import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
});

test('Validar título Products', async ({ page }) => {
  await expect(page.locator('.title')).toHaveText('Products');
});

test('Validar cantidad de productos', async ({ page }) => {
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});
