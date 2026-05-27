import { type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class AdminPage extends BasePage {
  // Locators
  private readonly adminSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/admin-users"]';
  private readonly actionsDropdownBtn = 'button.dropdown-toggle.btn.btn-sm.btn-outline-secondary.d-flex.align-items-center.gap-2';
  private readonly updateDetailsBtn = "//div[@class='dropdown-menu show']//button[1]";
  private readonly deleteUserBtn = "//div[@class='dropdown-menu show']//button[2]";
  private readonly resetPswdBtn = "//div[@class='dropdown-menu show']//button[3]";
  private readonly searchBar = 'input.p-inputtext.p-component.search_bar';
  private readonly userNameSortBtn = "//p-sorticon[@field='name']";
  private readonly statusSortBtn = "//p-sorticon[@field='status']";

  private readonly addAdminUserBtn = 'button.p-ripple.p-button.p-component';
  private readonly createAdminBtn = "//button[@type='submit']";
  private readonly adminNameField = "#contant_person_name";
  private readonly adminemailField = "#contant_person_email";
  private readonly admincontryCodeDropdown = "//p-select[@formcontrolname='phone_country_id']";
  private readonly adminphoneNumberField = "//input[@id='phone_number']";
  private readonly adminCountryCodeSearchBar = "//input[@role='searchbox']";
  private readonly adminCountryCodeClick = "//li[@role='option']"; 
  
  
  constructor(page: Page) {
    super(page);
  }

  async clickAdminSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.adminSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.adminSideMenu).click();
  }

  async clickActionsDropdownButton(): Promise<void> {
    await this.page.locator(this.actionsDropdownBtn).first().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.actionsDropdownBtn).first().click();
  }

  async clickUpdateDetailsButton(): Promise<void> {
    await this.page.locator(this.updateDetailsBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.updateDetailsBtn).click();
  }

  async clickDeleteUserButton(): Promise<void> {
    await this.page.locator(this.deleteUserBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.deleteUserBtn).click();
  }

  async clickResetPasswordButton(): Promise<void> {
    await this.page.locator(this.resetPswdBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.resetPswdBtn).click();
  }

  async clickAddAdminUserButton(): Promise<void> {
    await this.page.locator(this.addAdminUserBtn).first().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.addAdminUserBtn).first().click();
  }

  async fillExistingAdminSearchBar(existingAdminSearchBar: string): Promise<void> {
    await this.page.locator(this.searchBar).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.searchBar).fill(existingAdminSearchBar);
  }

  async fillNonExistingAdminSearchBar(nonExistingAdminSearchBar: string): Promise<void> {
    await this.page.locator(this.searchBar).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.searchBar).fill(nonExistingAdminSearchBar);
  }

  async clickUserNameSortButton(): Promise<void> {
    await this.page.locator(this.userNameSortBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.userNameSortBtn).click();
  }

  async clickStatusSortButton(): Promise<void> {
    await this.page.locator(this.statusSortBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.statusSortBtn).click();
  }

  async fillAdminNameField(adminNameField: string): Promise<void> {
    await this.page.locator(this.adminNameField).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.adminNameField).fill(adminNameField);
  }

  async fillAdminEmailField(adminEmailField: string): Promise<void> {
    await this.page.locator(this.adminemailField).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.adminemailField).fill(adminEmailField);
  }

  async fillAdminPhoneNumberField(adminPhoneNumberField: string): Promise<void> {
    await this.page.locator(this.adminphoneNumberField).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.adminphoneNumberField).fill(adminPhoneNumberField);
  }

  async clickAdminCountryCodeDropdown(): Promise<void> {
    await this.page.locator(this.admincontryCodeDropdown).first().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.admincontryCodeDropdown).first().click();
  }

  async fillAdminCountryCodeSearchBar(adminCountryCodeSearchBar: string): Promise<void> {
    await this.page.locator(this.adminCountryCodeSearchBar).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.adminCountryCodeSearchBar).fill(adminCountryCodeSearchBar);
  }

  async selectAdminCountryCode(): Promise<void> {
    await this.page.locator(this.adminCountryCodeClick).first().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.adminCountryCodeClick).first().click();
  }

  async clickCreateAdminBtn(): Promise<void> {
    await this.page.locator(this.createAdminBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.createAdminBtn).click();
  }
}
