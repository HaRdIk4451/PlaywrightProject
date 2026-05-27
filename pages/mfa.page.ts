import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { generateTotpCode } from '../utils/totp.util';
import { testData } from '../utils/test-data';

export class MfaPage extends BasePage {
  // Locators
  private readonly otpBoxes = 'input.p-inputotp-input';
  private readonly authenticateButton = 'button:has-text("Authenticate")';

  constructor(page: Page) {
    super(page);
  }

  async generateTotpCode(): Promise<string> {
    return generateTotpCode(testData.totpSecret);
  }

  async fillOtp(code: string): Promise<void> {
    const otpBoxes = this.page.locator(this.otpBoxes);
    // await expect(otpBoxes).toHaveCount(6, { timeout: 60000 });

    const digits = code.split('');
    for (let i = 0; i < 6; i++) {
      await otpBoxes.nth(i).fill(digits[i]);
    }
  }

  async fillInvalidOtp(invalidTotpCode: string): Promise<void> {
    const otpBoxes = this.page.locator(this.otpBoxes);
    await expect(otpBoxes).toHaveCount(6, { timeout: 60000 });

    const digits = invalidTotpCode.split('');
    for (let i = 0; i < 6; i++) {
      await otpBoxes.nth(i).fill(digits[i]);
    }
  }

  async authenticate(): Promise<void> {
    await this.page.locator(this.authenticateButton).click();
  }
}
