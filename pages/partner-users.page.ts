import { type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class PartnerUsersPage extends BasePage {
  // Locators
  private readonly partnerUsersSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/users"]';
  private readonly addPartnerUserBtn = 'button.p-ripple.p-button.p-component';
  private readonly addPartnerUserDropdown = "//span[@aria-label='Select Partner']";
  private readonly addPartnerUserSearchBar = 'input[role="searchbox"]';
  private readonly addPartnerUserClickOption = "//li[@role='option']";
  private readonly nameField = '#contact_person_name';
  private readonly emailField = '#contant_person_email';
  private readonly addPartnerUserCountryCodeDropdown = '//p-select[@formcontrolname="phone_country_id"]';
  private readonly addPartnerUserCountryCodeSearchBar = 'input[role="searchbox"]';
  private readonly addPartnerUserCountryCodeClickOption = "//li[@role='option']";
  private readonly phoneNumberField = '#phone_number';
  private readonly designationField = '#designation';
  private readonly addPartnerUserRoleDropdown = '//p-dropdown[@formcontrolname="role"]';
  private readonly selectPartnerRoleAsUser = "//li[@aria-label='Partner User']";
  private readonly searchPartnerRoleAsUser = "//li[@aria-label='Partner Admin']";
  private readonly createUserBtn = 'button[type="submit"]';

  // locators for Partner Uer List
  private readonly userActionBtn = "//tbody/tr[.//span[contains(@class,'active-badge') and contains(normalize-space(),'Active')]]//button[.//span[normalize-space()='Actions']]";
  private readonly updateDetailsBtn = "//div[@class='dropdown-menu show']//span[contains(text(),'Update Details')]";
  private readonly sendInvitationBtn = "//div[@class='dropdown-menu show']//span[contains(text(),'Send Invitation')]";
  private readonly userDeactivateBtn = "//div[@class='dropdown-menu show']//span[contains(text(),'Deactivate User')]";
  private readonly userDeactivateConfirmBtn = '//button[@class="p-ripple p-button p-component p-button-danger p-confirmdialog-accept-button"]';
  private readonly resetPasswordBtn = "//div[@class='dropdown-menu show']//span[contains(text(),'Reset Password')]";
  private readonly searchUserInList = '//input[@class="p-inputtext p-component search_bar"]';
  private readonly usernameSortButton = '//p-sorticon[@field="name"]';
  private readonly partnerNameSortButton = '//p-sorticon[@field="partner"]';
  private readonly degignationSortButton = '//p-sorticon[@field="designation"]';
  private readonly roleSortButton = '//p-sorticon[@field="role"]'; 
  private readonly statusSortButton = '//p-sorticon[@field="status"]';

  constructor(page: Page) {
    super(page);
  }

  async clickPartnerUsersSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.partnerUsersSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.partnerUsersSideMenu).click();
  }

  async clickAddPartnerUserButton(): Promise<void> {
    await this.page.locator(this.addPartnerUserBtn).hover();
    await this.page.waitForTimeout(3000);
    await this.page.locator(this.addPartnerUserBtn).click();
  }

  async clickUserActionBtn(): Promise<void> {
    await this.page.locator(this.userActionBtn).nth(1).hover();
    await this.page.waitForTimeout(3000);
    await this.page.locator(this.userActionBtn).nth(1).click();
  }

  async clickUserDeactivateButton(): Promise<void> {
    await this.page.locator(this.userDeactivateBtn).click();
  }

  async clickUserDeactivateConfirmButton(): Promise<void> {
    await this.page.locator(this.userDeactivateConfirmBtn).click();
  }

  async clickResetPasswordButton(): Promise<void> {
    await this.page.locator(this.resetPasswordBtn).click();
  }

  async clickSendInvitationButton(): Promise<void> {
    await this.page.locator(this.sendInvitationBtn).click();
  }

  async clickUpdateDetailsButton(): Promise<void> {
    await this.page.locator(this.updateDetailsBtn).click();
  }

  async clickUsernameSortButton(): Promise<void> {
    await this.page.locator(this.usernameSortButton).click();
  }

  async clickPartnerNameSortButton(): Promise<void> {
    await this.page.locator(this.partnerNameSortButton).click();
  }

  async clickDegignationSortButton(): Promise<void> {
    await this.page.locator(this.degignationSortButton).click();
  }

  async clickRoleSortButton(): Promise<void> {
    await this.page.locator(this.roleSortButton).click();
  }

  async clickStatusSortButton(): Promise<void> {
    await this.page.locator(this.statusSortButton).click();
  }

  async fillSearchUserInList(searchUserInList: string): Promise<void> {
    await this.page.locator(this.searchUserInList).fill(searchUserInList);
  }

  // Create user related functions
  async clickPartnerDropdown(): Promise<void> {
    await this.page.waitForTimeout(1000);
    await this.page.locator(this.addPartnerUserDropdown).click();
  }

  async fillPartnerSearchBar(partnerUsersSearchBar: string): Promise<void> {
    await this.page.locator(this.addPartnerUserSearchBar).fill(partnerUsersSearchBar);
  }

  async clickPartnerClickOption(): Promise<void> {
    await this.page.locator(this.addPartnerUserClickOption).first().click();
  }

  async fillPartnerNameField(name: string): Promise<void> {
    await this.page.locator(this.nameField).fill(name);
  }

  async fillPartnerEmailField(email: string): Promise<void> {
    await this.page.locator(this.emailField).fill(email);
  }

  async clickPartnerCountryCodeDropdown(): Promise<void> {
    await this.page.locator(this.addPartnerUserCountryCodeDropdown).click();
  }

  async fillPartnerCountryCodeSearchBar(countryCodeSearchBar: string): Promise<void> {
    await this.page.locator(this.addPartnerUserCountryCodeSearchBar).fill(countryCodeSearchBar);
  }

  async selectPartnerCountryCode(): Promise<void> {
    await this.page.locator(this.addPartnerUserCountryCodeClickOption).first().click();
  }

  async fillPartnerPhoneNumberField(phoneNumber: string): Promise<void> {
    await this.page.locator(this.phoneNumberField).fill(phoneNumber);
  }

  async fillPartnerDesignationField(partnerUsersDesignation: string): Promise<void> {
    await this.page.locator(this.designationField).fill(partnerUsersDesignation);
  }

  async clickPartnerRoleDropdown(): Promise<void> {
    await this.page.locator(this.addPartnerUserRoleDropdown).click();
  }

  async selectPartnerRoleUser(): Promise<void> {
    await this.page.locator(this.selectPartnerRoleAsUser).click();
  }

  async selectPartnerRoleAdmin(): Promise<void> {
    await this.page.locator(this.searchPartnerRoleAsUser).click();
  }

  async clickCreateBtn(): Promise<void> {
    await this.page.locator(this.createUserBtn).click();
  }
}
