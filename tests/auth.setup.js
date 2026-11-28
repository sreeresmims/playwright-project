// tests/auth.setup.js
import { test as setup } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate user', async ({ page }) => {
  console.log('🚀 Global Setup: Starting authentication...');
  
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Wait for the URL change to ensure cookies are captured
  await page.waitForURL('https://www.saucedemo.com/inventory.html');

  // Save storage state
  await page.context().storageState({ path: authFile });
  console.log('Global Setup: Authentication state saved successfully!');
});