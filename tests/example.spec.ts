import { test, expect } from '@playwright/test';

// 🔁 Se ejecuta antes de cada test
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
});

test('Validar login exitoso', async ({ page }) => {
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('Validar cantidad de productos', async ({ page }) => {
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});
test('Agregar producto al carrito', async ({ page }) => {
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});
