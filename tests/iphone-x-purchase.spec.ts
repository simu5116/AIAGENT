import { test, expect } from '@playwright/test';

// Test: Login, add iPhone X to cart, checkout, and confirm

test('Login and purchase iPhone X', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in login credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.click('#signInBtn');

  // Wait for navigation to shop page
  await page.waitForURL('**/shop');

  // Find iPhone X card and add to cart
  const productCards = page.locator('.card.h-100');
  const count = await productCards.count();
  let found = false;
  for (let i = 0; i < count; i++) {
    const title = await productCards.nth(i).locator('h4 a').textContent();
    if (title && title.includes('iphone X')) {
      await productCards.nth(i).locator('button').click();
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();

  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');

  // Confirm iPhone X is in cart
  const cartItems = page.locator('h4.media-heading');
  const cartCount = await cartItems.count();
  let inCart = false;
  for (let i = 0; i < cartCount; i++) {
    const cartTitle = await cartItems.nth(i).textContent();
    if (cartTitle && cartTitle.includes('iphone X')) {
      inCart = true;
      break;
    }
  }
  expect(inCart).toBeTruthy();

  // Checkout
  await page.click('button.btn.btn-success');
  await page.fill('#country', 'India');
  await page.waitForSelector('.suggestions');
  await page.click('.suggestions ul li a');
  await page.check('label[for="checkbox2"]');
  await page.click('input[type="submit"]');

  // Confirm success message
  const successMsg = await page.locator('.alert-success').textContent();
  expect(successMsg).toContain('Success');
});
