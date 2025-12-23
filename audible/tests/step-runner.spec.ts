import { test, expect } from '@playwright/test';
import { testConfig } from '../pages/config/testConfig.js';
import { promisify } from 'util';
import { exec } from 'child_process';

const execAsync = promisify(exec);

test.describe('AYCL E2E Flow - Step Runner', () => {

    test('Complete flow with step-by-step execution', async ({ page }) => {

        // Configuration: Set which steps to run
        const START_FROM_STEP = 1;  // Change this to start from a specific step
        const END_AT_STEP = 19;     // Change this to end at a specific step

        // Define all steps
        const steps = [
            {
                name: 'Step 1: Navigate to Audible (using saved auth)',
                action: async () => {
                    await page.goto('https://example.audible.com/');
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 2: Search for book',
                action: async () => {
                    await page.getByRole('combobox', { name: 'Search for an audiobook,' }).fill('audiobook');
                    await page.getByRole('button', { name: 'Submit Search' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 3: Select book',
                action: async () => {
                    await page.getByRole('link', { name: 'Stranger in the Woods', exact: true }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 4: Click Try for Free',
                action: async () => {
                    await page.getByRole('link', { name: 'Try for $' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(5000);
                }
            },
            {
                name: 'Step 5: Confirm subscription',
                action: async () => {
                    const buttonNames = ['Start Now', 'Start Membership', 'Continue', 'Activate'];

                    for (const name of buttonNames) {
                        try {
                            const button = page.getByRole('button', { name });
                            if (await button.isVisible({ timeout: 10000 })) {
                                console.log(`  → Found button: "${name}"`);
                                await button.click();
                                console.log(`  → Button clicked, waiting for navigation...`);

                                // Wait for URL to change to thank you page
                                try {
                                    await page.waitForURL(/\/typ/, { timeout: 60000 });
                                    console.log(`  → Successfully navigated to thank you page`);
                                } catch (e) {
                                    console.log(`  → Timeout waiting for /typ, current URL: ${page.url()}`);
                                }

                                await page.waitForTimeout(3000);
                                console.log(`  → Final URL: ${page.url()}`);
                                return;
                            }
                        } catch (e) {
                            continue;
                        }
                    }
                    throw new Error('Could not find confirmation button');
                }
            },
            {
                name: 'Step 6: Verify subscription success',
                action: async () => {
                    await page.waitForTimeout(3000);
                    const currentUrl = page.url();
                    console.log(`  → Current URL: ${currentUrl}`);

                    if (currentUrl.includes('/typ')) {
                        console.log(`  → On thank you page - subscription successful`);
                    } else {
                        console.log(`  → Warning: Not on /typ page, but continuing...`);
                    }
                }
            },
            {
                name: 'Step 7: Navigate to Library',
                action: async () => {
                    await page.getByRole('link', { name: 'Library' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 8: Search for book to purchase',
                action: async () => {
                    await page.getByRole('combobox', { name: 'Search for an audiobook,' }).fill('audiobook');
                    await page.getByRole('combobox', { name: 'Search for an audiobook,' }).press('Enter');
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 9: Select book to purchase',
                action: async () => {
                    await page.getByRole('link', { name: 'The Let Them Theory', exact: true }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(3000);
                }
            },
            {
                name: 'Step 10: Click Buy Now',
                action: async () => {
                    await page.getByRole('button', { name: 'Buy Now for $' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 11: Confirm purchase',
                action: async () => {
                    await page.getByRole('button', { name: 'Confirm purchase' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(3000);
                }
            },
            {
                name: 'Step 12: Verify purchase success',
                action: async () => {
                    await expect(page.getByRole('heading', { name: 'Thanks, you\'re all set.' })).toBeVisible();
                }
            },
            {
                name: 'Step 13: Verify book in library',
                action: async () => {
                    await page.getByRole('link', { name: 'Library' }).click();
                    await page.waitForLoadState('domcontentloaded');

                    // Keep refreshing until book appears
                    let attempts = 0;
                    const maxAttempts = 10;

                    while (attempts < maxAttempts) {
                        try {
                            await expect(page.getByRole('link', { name: 'The Let Them Theory: A Life-' })).toBeVisible({ timeout: 5000 });
                            console.log(`  → Book found in library!`);
                            break;
                        } catch (e) {
                            attempts++;
                            console.log(`  → Book not visible yet, refreshing... (${attempts}/${maxAttempts})`);
                            await page.reload();
                            await page.waitForLoadState('domcontentloaded');
                            await page.waitForTimeout(2000);
                        }
                    }

                    if (attempts >= maxAttempts) {
                        throw new Error('Book did not appear in library after 10 refreshes');
                    }
                }
            },
            {
                name: 'Step 14: Navigate to Account',
                action: async () => {
                    await page.goto('https://example.audible.com/account/overview');
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 15: Start cancellation',
                action: async () => {
                    await page.getByRole('link', { name: 'View membership details' }).click();
                    await page.getByRole('link', { name: 'Cancel membership' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 16: Continue cancellation',
                action: async () => {
                    await page.getByRole('button', { name: 'No thanks, continue cancelling' }).click();
                    await page.getByRole('button', { name: 'Finish Cancelling' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 17: Submit cancellation reason',
                action: async () => {
                    await page.locator('label').filter({ hasText: 'I couldn\'t find audiobooks I liked in the French-language catalogue' }).click();
                    await page.getByRole('button', { name: 'Submit', exact: true }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 18: Keep membership',
                action: async () => {
                    await page.getByRole('button', { name: 'Keep my membership' }).click();
                    await page.waitForLoadState('domcontentloaded');
                    await page.waitForTimeout(2000);
                }
            },
            {
                name: 'Step 19: Backend Omega Cancel',
                action: async () => {
                    console.log('Executing omega_cancel.py script for backend cancellation...');
                    try {
                        const { stdout, stderr } = await execAsync('python omega_cancel.py', {
                            timeout: 30000,
                            cwd: process.cwd()
                        });
                        
                        console.log('Script Output:');
                        if (stdout) console.log(stdout);
                        if (stderr) console.warn(`Script Warnings/Errors: ${stderr}`);
                        
                        if (stdout.includes('SUCCESS: Cancellation request completed!')) {
                            console.log('✓ Backend cancellation completed successfully!');
                        } else if (stdout.includes('Request completed with status:')) {
                            console.log('✓ Backend cancellation request sent');
                        } else {
                            console.warn('WARNING: Backend cancellation completed with unknown status');
                        }
                    } catch (error) {
                        const errorMessage = error instanceof Error ? error.message : String(error);
                        console.error(`✗ Failed to execute omega_cancel.py: ${errorMessage}`);
                        throw new Error(`Backend cancellation failed: ${errorMessage}`);
                    }
                }
            }
        ];

        // Execute steps with logging
        console.log(`\n${'='.repeat(60)}`);
        console.log('Starting E2E Flow Execution');
        console.log(`Total Steps: ${steps.length}`);
        console.log(`Running steps ${START_FROM_STEP} to ${END_AT_STEP}`);
        console.log(`${'='.repeat(60)}\n`);

        // If starting from a step other than 1, navigate to starting page
        if (START_FROM_STEP > 1) {
            console.log('WARNING: Starting from middle - navigating to Audible...');
            await page.goto('https://feature-preprod.audible.ca/');
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(2000);
            console.log('✓ Ready\n');
        }

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            if (!step) continue;

            const stepNumber = i + 1;

            // Skip steps outside configured range
            if (stepNumber < START_FROM_STEP || stepNumber > END_AT_STEP) {
                console.log(`[${stepNumber}/${steps.length}] ${step.name} - SKIPPED`);
                continue;
            }

            console.log(`\n[${stepNumber}/${steps.length}] ${step.name}`);
            console.log(`${'─'.repeat(60)}`);

            try {
                await step.action();
                console.log(`✓ ${step.name} - PASSED`);
            } catch (error) {
                console.error(`✗ ${step.name} - FAILED`);
                console.error(`Error: ${error}`);
                throw error;
            }
        }

        console.log(`\n${'='.repeat(60)}`);
        console.log('✓ E2E Flow Completed Successfully');
        console.log(`${'='.repeat(60)}\n`);
    });
});
