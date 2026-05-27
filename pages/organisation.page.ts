import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class OrganisationPage extends BasePage {
  private readonly organisationsSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/organization"]';
  private readonly transferOrganisationsButton = "//button[@data-pc-name='button'][.='Transfer Organisation']";
  private readonly checkbox = 'input[type="checkbox"]';
  private readonly actionsDropdownBtn = '(//button[@aria-expanded="false"])';
  private readonly selectViewOrganisationDropdownBtn = "//div[@class='dropdown-menu show']//button[1]";
  private readonly manageProductsDropdownBtn = "//div[@class='dropdown-menu show']//button[2]";
  private readonly clickUserInOrganisationList = "//tbody/tr/td[4]//button";
  private readonly select1of1Products = "//tbody/tr/td//div[@class='total-product-div'][span[normalize-space()='1'] and contains(., 'of 3 Products')]";
  private readonly select2of3Products = "//tbody/tr/td//div[@class='total-product-div'][span[normalize-space()='2'] and contains(., 'of 3 Products')]"
  private readonly select3of3Products = "//tbody/tr/td//div[@class='total-product-div'][span[normalize-space()='3'] and contains(., 'of 3 Products')]"
  private readonly searchBar = "input.p-inputtext.p-component.search_bar";
  private readonly orgNameSortBtn = "//p-sorticon[@field='name']";
  private readonly timeZoneSortBtn = "//p-sorticon[@field='timezone']";
  private readonly usersCountSortBtn = "//p-sorticon[@field='total_users']";
  private readonly partnerSortBtn = "//p-sorticon[@field='partner_name']";
  private readonly productsCountSortBtn = "//p-sorticon[@field='product_count']";
  private readonly registrationDateSortBtn = "//p-sorticon[@field='created_at']";

  // //Organisation Partner List
  // private readonly addOrganisationBtn = "//button[@class='p-ripple p-button p-component']";
  // private readonly M365IntegrationBtn = "tbody.p-datatable-tbody tr:has(td .badge.active) button:has-text('M365 Integration')";
  // private readonly SMTPConfigurationBtn = "tbody.p-datatable-tbody tr:has(td .badge.active) button:has-text('SMTP Configuration')";
  // private readonly manageTemplateBtn = "tbody.p-datatable-tbody tr:has(td .badge.active) button:has-text('Manage Template')";
  // private readonly manageOrganisationBtn = "//div[@class='dropdown-menu show']//button[1]";
  // private readonly manageProductsBtn = "//div[@class='dropdown-menu show']//button[2]";
  // private readonly deactiveOrganisationBtn = "//div[@class='dropdown-menu show']//button[3]";
  // private readonly manageUsersBtn = "//div[@class='dropdown-menu show']//button[4]";


  constructor(page: Page) {
    super(page);
  }

  async clickOrganisationsSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.organisationsSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.organisationsSideMenu).click();
  }

  async clickUsersInOrganisationList(): Promise<void> {
    await this.page.locator(this.clickUserInOrganisationList).first().click();
  }

  async clickActionsDropdown() {
    await this.page.locator(this.actionsDropdownBtn).first().click();
  }

  async selectViewOrganisationDropdown() {
    await this.page.locator(this.selectViewOrganisationDropdownBtn).click();
  }

  async clickMangeProductsDropdown() {
    await this.page.locator(this.manageProductsDropdownBtn).click();
  }

  async clickTransferOrganisationsButton() {
    await this.page.locator(this.transferOrganisationsButton).click();
  }

  async selectAllOrganisationsCheckbox() {
    await this.page.locator(this.checkbox).first().click();
  }

  async clickOneOrganisationCheckbox() {
    await this.page.locator(this.checkbox).first().click();
  }

  async hoverOn1of3Products() {
    await this.page.locator(this.select1of1Products).first().hover();
  }

  async hoverOn2of3Products() {
    await this.page.locator(this.select2of3Products).first().hover();
  }

  async hoverOn3of3Products() {
    await this.page.locator(this.select3of3Products).first().hover();
  }

  async enterOrganisationNameInSearch(organisationSearchBar: string) {
    await this.page.locator(this.searchBar).fill(organisationSearchBar);
  }

  async clickOrgNameSortBtn() {
    await this.page.locator(this.orgNameSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.orgNameSortBtn).click();
  }

  async clickTimeZoneSortBtn() {
    await this.page.locator(this.timeZoneSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.timeZoneSortBtn).click();
  }

  async clickUsersCountSortBtn() {
    await this.page.locator(this.usersCountSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.usersCountSortBtn).click();
  }

  async clickPartnerSortBtn() {
    await this.page.locator(this.partnerSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.partnerSortBtn).click();
  }

  async clickProductsCountSortBtn() {
    await this.page.locator(this.productsCountSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.productsCountSortBtn).click();
  }

  async clickRegistrationDateSortBtn() {
    await this.page.locator(this.registrationDateSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.registrationDateSortBtn).click();
  }

}
