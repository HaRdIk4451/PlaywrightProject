import { type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class MyPartnersPage extends BasePage {
  // Locators
  private readonly myPartnersSideMenu = 'a.sidebar-link-overlay[href="/gw/partner"]';
  private readonly addPartnerBtn = 'button.p-ripple.p-button.p-component';
  private readonly managePartnerBtn = 'button:has-text("Manage Partner")';
  private readonly actionsDropdownBtnIfActive = "//tr[.//td[contains(.,'0')] and .//td[contains(.,'Active')]]//button[.//span[contains(.,'Actions')]]";
  private readonly actionsDropdownBtnIfDisabled = "//tr[.//td[contains(.,'0')] and .//td[contains(.,'Disabled')]]//button[.//span[contains(.,'Actions')]]";
  private readonly actionsDropdownBtnwithOrganizations = "//tr[.//td[contains(.,'Active')]]//button[.//span[text()='Actions']]";
  private readonly searchBar = "//input[contains(@class,'p-inputtext p-component search_bar')]"
  private readonly partnerNameSort = "//p-sorticon[@field='mspName']"
  private readonly partnerUsersCountSort = "//p-sorticon[@field='mspUsersCount']"
  private readonly productAccessCountSort = "//p-sorticon[@field='productsCount']"
  private readonly organisationSort = "//p-sorticon[@field='orgCount']"
  private readonly partnerStatusSort = "//p-sorticon[@field='status']"
  private readonly deactivatePartnerBtn = 'button:has-text("Delete Partner")';
  private readonly restorePartnerBtn = 'button:has-text("Restore Partner")';
  private readonly deactivateConfirmBtn = '.p-ripple.p-button.p-component.p-button-danger.p-confirmdialog-accept-button';

  constructor(page: Page) {
    super(page);
  }

  async clickMyPartnersSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.myPartnersSideMenu).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.myPartnersSideMenu).click();
  }

  async clickAddPartnerButton(): Promise<void> {
    await this.page.locator(this.addPartnerBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.addPartnerBtn).click();
  }

  async clickManagePartnerButton(): Promise<void> {
    await this.page.locator(this.managePartnerBtn).first().click();
  }

  async clickActionsDropdownButton(): Promise<void> {
    await this.page.locator(this.actionsDropdownBtnIfActive).first().click();
  }

  async clickActionsDropdownButtonwithOrganizations(): Promise<void> {
    await this.page.locator(this.organisationSort).click();
    await this.page.locator(this.actionsDropdownBtnwithOrganizations).first().click();
  }

  async actionsDropdownBtnForDisabled(): Promise<void> {
    await this.page.locator(this.actionsDropdownBtnIfDisabled).first().click();
  }

  async clickDeactivatePartnerButton(): Promise<void> {
    await this.page.locator(this.deactivatePartnerBtn).last().click();
  }

  async clickRestorePartnerButton(): Promise<void> {
    await this.page.locator(this.restorePartnerBtn).last().click();
  }

  async clickDeactivateConfirmButton(): Promise<void> {
    await this.page.locator(this.deactivateConfirmBtn).click();
  }

  async fillPartnerSearchBar(partnerSearchBar: string): Promise<void> {
    await this.page.locator(this.searchBar).fill(partnerSearchBar);
  }

  async partnerNameSortButton(): Promise<void> {
    await this.page.locator(this.partnerNameSort).click();
  }

  async partnerUsersCountSortButton(): Promise<void> {
    await this.page.locator(this.partnerUsersCountSort).click();
  }

  async productAccessCountSortButton(): Promise<void> {
    await this.page.locator(this.productAccessCountSort).click();
  }

  async organisationSortButton(): Promise<void> {
    await this.page.locator(this.organisationSort).click();
  }

  async partnerStatusSortButton(): Promise<void> {
    await this.page.locator(this.partnerStatusSort).click();
  }
}
