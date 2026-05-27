import { type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { MfaPage } from './mfa.page';
import { ENV } from '../config/env';
import { ROUTES } from '../constants/routes';
import { testData } from '../utils/test-data';

export class LoginPage extends BasePage {
  // Locators
  private readonly emailInput = '//input[@id="email"]';
  private readonly passwordInput = '//input[@id="password"]';
  private readonly eyeButton = '//button[@class="login_eye_btn"]';
  private readonly loginButton = '//button[@class="btn btn-primary w-100 mt-5"]';
  private readonly loginWithMicrosoftButton = "button.btn.btn-outline-primary.w-100.mt-3.d-flex.align-items-center.justify-content-center";
  private readonly forgotPasswordBtn = '//a[normalize-space()="Forgot password?"]';
  private readonly forgotPasswordEmailInput = '//input[@id="email"]';
  private readonly forgotPasswordSendBtn = '//button[normalize-space()="Reset"]';
  private readonly forgotPasswordBackToLogin = '//a[normalize-space()="Login"]';

  private readonly url = `${ENV.BASE_URL}${ROUTES.LOGIN}`;

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async validLogin(email: string, password: string): Promise<void> {
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.emailInput).fill(email);
    await this.page.locator(this.passwordInput).fill(password);
  }

  async invalidLogin(invalidEmail: string, invalidPassword: string): Promise<void> { 
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.emailInput).fill(invalidEmail);
    await this.page.locator(this.passwordInput).fill(invalidPassword);
  }

  async clickEyeButton(): Promise<void> {
    await this.page.locator(this.eyeButton).click();
  }

  async clickLoginButton(): Promise<void> {
    await this.page.locator(this.loginButton).click();
  }

  async clickLoginWithMicrosoftButton(): Promise<void> {
    await this.page.locator(this.loginWithMicrosoftButton).click();
  }

  async loginWithValidTotp(): Promise<void> {
    await this.goto();
    await this.validLogin(testData.email, testData.password);
    await this.clickLoginButton();

    const mfaPage = new MfaPage(this.page);
    const totpCode = await mfaPage.generateTotpCode();
    await mfaPage.fillOtp(totpCode);
    await mfaPage.authenticate();
  }

  async clickForgotPasswordButton(): Promise<void> {
    await this.page.locator(this.forgotPasswordBtn).click();
  }

  async fillForgotPasswordEmail(email: string): Promise<void> {
    await this.page.locator(this.forgotPasswordEmailInput).fill(email);
  }

  async clickForgotPasswordSendButton(): Promise<void> {
    await this.page.locator(this.forgotPasswordSendBtn).click();
  }

  async clickForgotPasswordBackToLoginButton(): Promise<void> {
    await this.page.locator(this.forgotPasswordBackToLogin).click();
  }
}
