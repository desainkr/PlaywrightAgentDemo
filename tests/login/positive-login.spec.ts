// spec: specs/login-page.plan.md
// scenario: 1.1. Successful login with valid credentials

import { test, expect } from '@playwright/test';

test.describe('Happy Path Tests', () => {
  test('Successful login with valid credentials', async ({ page }) => {
    // 1. Navigate to the login page
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    
    // Verify the login form is visible
    const usernameField = page.getByRole('textbox', { name: 'Username' });
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    const submitButton = page.getByRole('button', { name: 'Submit' });
    
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(submitButton).toBeVisible();

    // 2. Enter 'student' in the Username field
    await usernameField.fill('student');
    await expect(usernameField).toHaveValue('student');

    // 3. Enter 'Password123' in the Password field
    await passwordField.fill('Password123');

    // 4. Click the Submit button
    await submitButton.click();
    
    // Verify the page navigates to the success page
    await expect(page).toHaveURL(/logged-in-successfully/);
    
    // Verify success message is displayed
    await expect(page.locator('strong')).toContainText('Congratulations');
    
    // Verify 'Log out' button is visible
    const logoutLink = page.getByRole('link', { name: 'Log out' });
    await expect(logoutLink).toBeVisible();
  });
});
