import { test as setup } from '@playwright/test';
import { testConfig } from '../pages/config/testConfig.js';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    console.log('Setting up authentication...');

    await page.goto('https://example.audible.com/');
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', { name: 'Sign in' }).click();
    await page.getByRole('textbox', { name: 'Enter mobile number or email' }).fill(testConfig.credentials.email);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(testConfig.credentials.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for login to complete
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);

    console.log('Authentication successful, saving state...');

    // Save signed-in state
    await page.context().storageState({ path: authFile });

    console.log('✓ Authentication state saved!');
});
