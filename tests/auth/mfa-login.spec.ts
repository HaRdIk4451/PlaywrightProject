import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { MfaPage } from '../../pages/mfa.page';
import { testData } from '../../utils/test-data';


test.describe('1. Test Case for Login', () => {
  test('1. Verify Valid Login with Valid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.validLogin(testData.email, testData.password);
    await loginPage.clickLoginButton();

    await expect(page).toHaveURL(/authentication/);
  });

  test('2. Verify Invalid Format for Email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.validLogin(testData.invalidEmailFormat, testData.password);

    await expect(page.getByText('Invalid email')).toBeVisible();
  });

  test('3. Verify Valid Login with Invalid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.validLogin(testData.invalidEmail, testData.invalidPassword);
    await loginPage.clickLoginButton();

    await expect(page.locator("div[aria-label='Unauthorized']")).toBeVisible();
  });

  test('4. Verify Valid Login with Valid TOTP', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const mfaPage = new MfaPage(page);
    const totpCode = await mfaPage.generateTotpCode();

    await loginPage.goto();
    await loginPage.validLogin(testData.email, testData.password);
    await loginPage.clickLoginButton();

    console.log('OTP Code: ', totpCode);
    await mfaPage.fillOtp(totpCode);
    await mfaPage.authenticate();
    await page.waitForTimeout(2000);

    await expect(page).toHaveURL(/landing/);
  });

  test('5. Verify Valid Login with Invalid TOTP', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const mfaPage = new MfaPage(page);

    await loginPage.goto();
    await loginPage.validLogin(testData.email, testData.password);
    await loginPage.clickLoginButton();

    console.log('OTP Code: ', testData.invalidTotpCode);
    await mfaPage.fillInvalidOtp(testData.invalidTotpCode);
    await mfaPage.authenticate();

    await expect(page.locator('#toast-container')).toHaveText(
      ' Error  Invalid OTP  Success  Please Check Authenticator For OTP. ',
      { timeout: 60000 }
    );
  });

  test('6. Verify Login when the user is not authorised or not present in DB', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.invalidLogin(testData.unauthorisedEmail, testData.password);
    await loginPage.clickLoginButton();
    await expect(page.locator("div[aria-label='Unauthorized']")).toBeVisible();
  });

  test('7. Verify Eye Button in the Password Shows the password in the plain text', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.invalidLogin(testData.email, testData.password);
    await expect(page.locator('input[type="password"]')).toHaveAttribute('type', 'password');
    await loginPage.clickEyeButton();
    await expect(page.locator('input[type="text"]')).toHaveAttribute('type', 'text');
    await loginPage.clickEyeButton();
    await expect(page.locator('input[type="password"]')).toHaveAttribute('type', 'password');
  });

  test('8. Verify Empty Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page.locator("button[type='submit']")).toBeDisabled();
  });

  test('9. Verify Login with Microsoft Button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.clickLoginWithMicrosoftButton();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(/https:\/\/login\.microsoftonline\.com/)
  });
});

test.describe('2. Test Case for Forgot Password', () => {
  test.describe.configure({ mode: 'serial' });
  test('1. Verify Valid Forgot Password flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.clickForgotPasswordButton();
    await loginPage.fillForgotPasswordEmail(testData.email);
    await loginPage.clickForgotPasswordSendButton();
    await expect(page.locator('h3.auth-title')).toHaveText('Check your email', { timeout: 60000 });
  });

  test('2. Verify Invalid Forgot Password flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.clickForgotPasswordButton();
    await loginPage.fillForgotPasswordEmail(testData.forgotPasswordInvalidEmailInput);
    await loginPage.clickForgotPasswordSendButton();
    await expect(page.locator("//div[@aria-label='Error']")).toHaveText('Error');
  });

  test('3. Verify Back to Login Button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.clickForgotPasswordButton();
    await loginPage.clickForgotPasswordBackToLoginButton();
    await expect(page).toHaveURL(/login/);
  });
});
