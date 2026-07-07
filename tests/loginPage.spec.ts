import { test, expect } from '@playwright/test';

test('login page shows success message after valid login', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded', timeout: 30000 });

  await page.getByRole('textbox', { name: 'username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: /login/i }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  await expect(page.getByText('You logged into a secure area!')).toBeVisible();
});
