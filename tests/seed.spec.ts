import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // generate code here.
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

    // Navigate to home page to access tab navigation
    await page.goto('https://practicetestautomation.com/');

    // Verify Home tab - use CSS selector for specific link in nav
    await page.locator('nav a[href="https://practicetestautomation.com/"]').first().click();
    await expect(page.getByRole('heading', { name: 'Hello' })).toBeVisible();
    const homeScreenshot = await page.screenshot();
    await test.info().attach('Home Tab', { body: homeScreenshot, contentType: 'image/png' });

    // Verify Practice tab - use nav to target only navigation link
    await page.locator('nav a[href="https://practicetestautomation.com/practice/"]').click();
    await expect(page.getByRole('heading', { name: 'Practice' })).toBeVisible();
    const practiceScreenshot = await page.screenshot();
    await test.info().attach('Practice Tab', { body: practiceScreenshot, contentType: 'image/png' });

    // Verify Courses tab - use nav to target only navigation link
    await page.locator('nav a[href="https://practicetestautomation.com/courses/"]').click();
    await expect(page.getByRole('heading', { name: 'Courses' })).toBeVisible();
    const coursesScreenshot = await page.screenshot();
    await test.info().attach('Courses Tab', { body: coursesScreenshot, contentType: 'image/png' });

    // Verify Blog tab - use nav to target only navigation link
    await page.locator('nav a[href="https://practicetestautomation.com/blog/"]').click();
    await expect(page.locator('body')).toContainText('Unlock Your Future');
    const blogScreenshot = await page.screenshot();
    await test.info().attach('Blog Tab', { body: blogScreenshot, contentType: 'image/png' });

    // Verify Contact tab - use nav to target only navigation link
    await page.locator('nav a[href="https://practicetestautomation.com/contact/"]').click();
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();
    const contactScreenshot = await page.screenshot();
    await test.info().attach('Contact Tab', { body: contactScreenshot, contentType: 'image/png' });
  });
});