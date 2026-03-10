// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Add to Cart and Quantity Management', () => {
  test('Add single item to cart with default quantity', async ({ page }) => {
    // Navigate to GreenKart app
    await page.goto('http://rahulshettyacademy.com/seleniumPractise');

    // Click ADD TO CART button for Brocolli
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();

    // Verify product is added to cart - Items count increases from 0 to 1
    await expect(page.getByRole('row', { name: 'Items : 1' })).toBeVisible();

    // Verify Price total updates to ₹ 120
    await expect(page.getByRole('row', { name: 'Price : 120' })).toBeVisible();
  });
});
