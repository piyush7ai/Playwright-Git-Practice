import { test, expect } from '@playwright/test';

test('Verify login page', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example/);
});
test('Verify page URL', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveURL('https://example.com/');
});

test('Verify checkout page', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveURL(/example.com/);
});