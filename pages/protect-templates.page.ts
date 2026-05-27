import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ProtectTemplatesPage extends BasePage {
  // Locators for User Policies List
  private readonly protectSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/policy-protect"]';
  private readonly searchInputField = "//input[@class='p-inputtext p-component search_bar']";
  private readonly editUserPolicyActionBtn = "//a[@ptooltip='Edit']";
  private readonly deleteUserPolicyActionBtn = "//button[@ptooltip='Delete']";
  private readonly addUserPolicyBtn = "//a[@href='/gw/protect/user-policies/add']";

  // Locators for User Policies Create
  
  constructor(page: Page) {
    super(page);
  }

  async clickProtectSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.protectSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.protectSideMenu).click();
  }

  async clickAddUserPolicyBtn(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.addUserPolicyBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.addUserPolicyBtn).click();
  }

  async searchInput(protectUserPolicySearchBar: string): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.searchInputField).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.searchInputField).fill(protectUserPolicySearchBar);
  }

  async clickEditUserPolicyActionBtn(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.editUserPolicyActionBtn).last().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.editUserPolicyActionBtn).last().click();
  }

  async clickDeleteUserPolicyActionBtn(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.deleteUserPolicyActionBtn).last().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.deleteUserPolicyActionBtn).last().click();
  }

}
