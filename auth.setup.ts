import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.loginWithValidTotp();

  // Wait until the page has fully loaded after login
  await expect(page).toHaveURL(/landing/, { timeout: 60000 });

  // Save the authenticated browser state to a file
  await page.context().storageState({ path: authFile });
});
