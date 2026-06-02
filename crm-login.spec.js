const { test, expect } = require('@playwright/test');

test('CRM Login Test', async ({ page }) => {

  await page.goto('https://staggingdigiwiser.website/giarcidia/admin/login');

  // ✅ STEP 1: Select Business (IMPORTANT FIX)
  //await page.locator('select').selectOption({ index: 1 });

  // OR if value is known:
  // await page.locator('select').selectOption('1');

  // ✅ STEP 2: Enter Email
  await page.locator('input[name="login_email"]').fill('admin@gmail.com');

  // ✅ STEP 3: Enter Password
  await page.locator('input[name="login_password"]').fill('password');

  // ✅ STEP 4: Click Login
  await page.locator('button[type="submit"]').click();

  // ✅ ASSERTION: Wait for navigation
  //await page.waitForTimeout(3000);

  // Better assertion than URL
  //await expect(page.getByText('Dashboard')).toBeVisible();

  // wait until dashboard URL appears
    //await page.waitForURL('**/dashboard**', { timeout: 10000 });

// strong assertion
    //await expect(page.locator('h4.page-title', { hasText: 'Dashboard' })).toBeVisible();

});