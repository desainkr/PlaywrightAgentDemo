# Practice Test Automation Login Page Test Plan

## Application Overview

This is a test plan for the Practice Test Automation login page (https://practicetestautomation.com/practice-test-login/). The login page is a simple form with Username and Password fields used for practicing test automation. Valid credentials are Username: "student" and Password: "Password123". The test plan covers positive login scenarios, negative tests for invalid credentials, edge cases, and validation behavior.

## Test Scenarios

### 1. Happy Path Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with valid credentials

**File:** `tests/login/positive-login.spec.ts`

**Steps:**
  1. Navigate to the login page at https://practicetestautomation.com/practice-test-login/
    - expect: The page loads successfully
    - expect: The login form is visible with Username and Password fields
    - expect: The Submit button is visible and clickable
  2. Enter 'student' in the Username field
    - expect: The text 'student' appears in the Username field
  3. Enter 'Password123' in the Password field
    - expect: The password is entered securely (displayed as dots/asterisks)
  4. Click the Submit button
    - expect: The page navigates to the success page
    - expect: The URL contains 'logged-in-successfully'
    - expect: A success message containing 'Congratulations' or 'successfully logged in' is displayed
    - expect: A 'Log out' button is visible on the success page

### 2. Negative Tests - Invalid Credentials

**Seed:** `tests/seed.spec.ts`

#### 2.1. Login with invalid username

**File:** `tests/login/invalid-username.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'invalidUser' in the Username field
    - expect: The username is entered correctly
  3. Enter 'Password123' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed
    - expect: The error message contains 'Your username is invalid!'
    - expect: The user remains on the login page
    - expect: The form fields are not cleared

#### 2.2. Login with invalid password

**File:** `tests/login/invalid-password.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'student' in the Username field
    - expect: The username is entered
  3. Enter 'wrongPassword' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed
    - expect: The error message contains 'Your password is invalid!'
    - expect: The user remains on the login page
    - expect: The username field still contains the entered username

#### 2.3. Login with both username and password incorrect

**File:** `tests/login/both-invalid.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'wrongUser' in the Username field
    - expect: The username is entered
  3. Enter 'wrongPassword' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed
    - expect: The error message indicates the username or password is invalid
    - expect: The user remains on the login page

### 3. Edge Cases - Empty Fields

**Seed:** `tests/seed.spec.ts`

#### 3.1. Submit with empty username field

**File:** `tests/login/empty-username.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Leave the Username field empty and enter 'Password123' in the Password field
    - expect: The Username field is empty
    - expect: The Password field contains the password
  3. Click the Submit button
    - expect: Either an error message is displayed or the page validation prevents submission
    - expect: The user remains on the login page
    - expect: An appropriate error message or validation indicator appears

#### 3.2. Submit with empty password field

**File:** `tests/login/empty-password.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'student' in the Username field and leave the Password field empty
    - expect: The Username field contains 'student'
    - expect: The Password field is empty
  3. Click the Submit button
    - expect: Either an error message is displayed or the page validation prevents submission
    - expect: The user remains on the login page
    - expect: An appropriate error message or validation indicator appears

#### 3.3. Submit with both fields empty

**File:** `tests/login/both-empty.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Leave both Username and Password fields empty
    - expect: Both fields are empty
  3. Click the Submit button
    - expect: Either an error message is displayed or validation prevents submission
    - expect: The user remains on the login page
    - expect: An appropriate error message appears

### 4. Edge Cases - Special Characters and Long Input

**Seed:** `tests/seed.spec.ts`

#### 4.1. Login with special characters in username

**File:** `tests/login/special-chars-username.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'student@#$%' in the Username field
    - expect: The special characters are entered in the field
  3. Enter 'Password123' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed indicating invalid username
    - expect: The application handles special characters without breaking

#### 4.2. Login with very long username

**File:** `tests/login/long-username.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter a very long string (50+ characters) in the Username field
    - expect: The field accepts the long input
    - expect: No application crash or error occurs
  3. Enter 'Password123' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed or submission is handled gracefully
    - expect: No application errors occur

#### 4.3. Login attempt with SQL injection payload

**File:** `tests/login/sql-injection.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'student' OR '1'='1' in the Username field
    - expect: The text is entered without any application errors
  3. Enter 'Password123' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: The application rejects the login attempt
    - expect: The SQL injection payload does not bypass authentication
    - expect: An error message is displayed
    - expect: The user remains on the login page

### 5. UI/UX and Validation Tests

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify page elements visibility and functionality

**File:** `tests/login/ui-elements.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The page title is 'Test login'
    - expect: The Username label and input field are visible
    - expect: The Password label and input field are visible
    - expect: The Submit button is visible and enabled
  2. Observe the page layout
    - expect: The form elements are properly aligned
    - expect: The form is centered or properly positioned
    - expect: The page contains instruction text explaining the purpose of the login page
    - expect: Valid credentials (student/Password123) are displayed on the page

#### 5.2. Test password field masking

**File:** `tests/login/password-masking.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Click on the Password field
    - expect: The Password field is focused
  3. Type 'Password123' in the Password field
    - expect: The entered text is masked/hidden (displayed as dots or asterisks, not plain text)
    - expect: The password is not visible in plain text on the screen

#### 5.3. Test case sensitivity of credentials

**File:** `tests/login/case-sensitivity.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'Student' (with capital S) in the Username field
    - expect: The text is entered
  3. Enter 'password123' (lowercase) in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: An error message is displayed
    - expect: The credentials are case-sensitive and 'Student' does not match 'student'

#### 5.4. Test whitespace handling in credentials

**File:** `tests/login/whitespace.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter ' student ' (with leading and trailing spaces) in the Username field
    - expect: The spaces are entered
  3. Enter 'Password123' in the Password field
    - expect: The password is entered
  4. Click the Submit button
    - expect: The login fails with an error message
    - expect: Whitespace in credentials is significant

### 6. Form Behavior Tests

**Seed:** `tests/seed.spec.ts`

#### 6.1. Submit button functionality

**File:** `tests/login/submit-button.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The Submit button is visible
  2. Observe the Submit button state
    - expect: The button is enabled by default
    - expect: The button has appropriate styling/color
  3. Click the Submit button without entering any credentials
    - expect: The form submission is either blocked or an error is shown
    - expect: The application handles empty form submission gracefully

#### 6.2. Test keyboard navigation (Tab key)

**File:** `tests/login/keyboard-navigation.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Press Tab key to navigate through form elements
    - expect: Focus moves to the Username field
    - expect: Focus then moves to the Password field
    - expect: Focus then moves to the Submit button
    - expect: Form elements are keyboard accessible in logical order

#### 6.3. Test Enter key submission from password field

**File:** `tests/login/enter-key-submission.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'student' in the Username field and 'Password123' in the Password field
    - expect: Both fields are filled with correct credentials
  3. Press the Enter key while the Password field is focused
    - expect: The form is submitted (same as clicking Submit button)
    - expect: The page navigates to the success page with URL containing 'logged-in-successfully'

### 7. Error Message Tests

**Seed:** `tests/seed.spec.ts`

#### 7.1. Error message display and formatting

**File:** `tests/login/error-message.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Enter 'wrongUser' in the Username field and 'Password123' in the Password field
    - expect: The form is filled with invalid credentials
  3. Click the Submit button
    - expect: An error message is displayed
    - expect: The error message is prominently visible
    - expect: The error message text is clear and user-friendly
    - expect: The error message indicates which field is invalid (username or password)

#### 7.2. Multiple failed login attempts

**File:** `tests/login/multiple-failures.spec.ts`

**Steps:**
  1. Navigate to the login page
    - expect: The login page is displayed
  2. Attempt login with invalid credentials and click Submit
    - expect: Error message is displayed
  3. Without refreshing, attempt login again with different invalid credentials
    - expect: The error message updates for the new attempt
    - expect: The form remains functional
  4. Attempt the correct login (student/Password123) after failures
    - expect: The successful login still works after previous failures
    - expect: No account lockout occurs after multiple failed attempts
