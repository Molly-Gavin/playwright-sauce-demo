// Load the two tools Playwright gives us:
// "test" defines a test, and "expect" checks that something is true
const { test, expect } = require('@playwright/test');

// Test 1: a valid user can log in
test('valid user can log in', async ({ page }) => {
  // Open the Sauce Demo login page
  await page.goto('https://www.saucedemo.com/');

  // Type the username into the username box
  // (#user-name is the id of that box on the page)
  await page.fill('#user-name', 'standard_user');

  // Type the password into the password box
  await page.fill('#password', 'secret_sauce');

  // Click the Login button
  await page.click('#login-button');

  // Check that the browser moved to the products page
  await expect(page).toHaveURL(/inventory\.html/);

  // Check that the page heading says "Products"
  await expect(page.locator('.title')).toHaveText('Products');
});

// Test 2: a locked out user cannot log in and sees an error message
test('locked out user sees an error', async ({ page }) => {
  // Open the Sauce Demo login page
  await page.goto('https://www.saucedemo.com/');

  // Type the username of the locked out test user
  await page.fill('#user-name', 'locked_out_user');

  // Type the same password
  await page.fill('#password', 'secret_sauce');

  // Click the Login button
  await page.click('#login-button');

  // Check that an error message appears with the expected text
  // ([data-test="error"] is how the page labels its error box)
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );

  // Check that the user stayed on the login page and did not get in
  await expect(page).not.toHaveURL(/inventory\.html/);
});