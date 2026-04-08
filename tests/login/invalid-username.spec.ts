// spec: specs/login-page.plan.md
// scenario: 2.1. Login with invalid username

import { test, expect } from '@playwright/test';

test.describe('Negative Tests - Invalid Credentials', () => {
  test('Login with invalid username', async ({ page }) => {
    // 1. Navigate to the login page
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    
    // Verify the login page is displayed
    const heading = page.getByRole('heading', { name: 'Test login' });
    await expect(heading).toBeVisible();

    // 2. Enter 'invalidUser' in the Username field
    const usernameField = page.getByRole('textbox', { name: 'Username' });
    await usernameField.fill('invalidUser');
    await expect(usernameField).toHaveValue('invalidUser');

    // 3. Enter 'Password123' in the Password field
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    await passwordField.fill('Password123');
    await expect(passwordField).toHaveValue('Password123');

    // 4. Click the Submit button
    const submitButton = page.getByRole('button', { name: 'Submit' });
    await submitButton.click();

    // Verify error message is displayed
    const errorMessage = page.locator('div').filter({ hasText: 'Your username is invalid!' }).first();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Your username is invalid!');
    
    // Verify the user remains on the login page
    await expect(page).toHaveURL(/practice-test-login/);
  });
});
