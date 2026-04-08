// spec: specs/login-page.plan.md
// scenario: 3.1. Submit with empty username field

import { test, expect } from '@playwright/test';

test.describe('Edge Cases - Empty Fields', () => {
  test('Submit with empty username field', async ({ page }) => {
    // 1. Navigate to the login page
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    
    // Verify the login page is displayed
    const heading = page.getByRole('heading', { name: 'Test login' });
    await expect(heading).toBeVisible();

    // 2. Leave the Username field empty and enter 'Password123' in the Password field
    const usernameField = page.getByRole('textbox', { name: 'Username' });
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    
    // Verify Username field is empty
    await expect(usernameField).toHaveValue('');
    
    // Enter password
    await passwordField.fill('Password123');
    await expect(passwordField).toHaveValue('Password123');

    // 3. Click the Submit button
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
