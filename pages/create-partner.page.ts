import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { AddPartnerProfileData, ContactInfoData } from '../utils/test-data';

export class CreateAndUpdatePartnerPage extends BasePage {
  // Locators for Partner Details Tab
  private readonly myPartnersSideMenu = 'a.sidebar-link-overlay[href="/gw/partner"]';
  private readonly addPartnerBtn = 'button.p-ripple.p-button.p-component';
  private readonly tabCard = 'div.tab-card';
  private readonly partnerNameInput = '#partner_name';
  private readonly partnerTypeDropdown = 'div.p-multiselect-dropdown';
  private readonly partnerTypeDropdownOptions = 'p-checkbox:visible';
  private readonly partnerCountryDropdown = "//p-dropdown[@formcontrolname='country']//span[@role='combobox']";
  private readonly partnerCountryDropdownSearch = 'input.p-inputtext.p-component.p-select-filter';
  private readonly partnerCountryDropdownOptions = 'li[role="option"]';
  private readonly partnerCityInput = '#city';
  private readonly partnerAddressInput = '#address';
  private readonly partnerWebsiteInput = '#website';
  private readonly partnerPhoneInput = 'input[placeholder="Contact number"]';
  private readonly partnerCountryCodeDropdown = '[styleclass="country-dropdown"]';
  private readonly partnerCountryCodeDropdownSearch = 'input[role="searchbox"]';
  private readonly partnerCountryCodeDropdownOptions = 'li[role="option"]';
  private readonly fileInput = 'input[type="file"]';
  private readonly nextButton = 'button.p-ripple.p-button.p-component:has-text("Next")';

  // Locators for Contact Details Tab
  private readonly contactNameInput = '#contact_person_name';
  private readonly contactEmailInput = '#contant_person_email';
  private readonly contactCountryCodeDropdown = 'p-select:has-text("Code")';
  private readonly contactCountryCodeDropdownSearch = 'input[role="searchbox"]';
  private readonly contactCountryCodeDropdownOptions = 'li[role="option"]';
  private readonly contactPhoneInput = '#phone_number';
  private readonly contactDesignationInput = '#designation';
  private readonly contactDepartmentDropdown = "div.ng-select-container";
  private readonly contactDepartmentClick = 'div.ng-option.ng-star-inserted';
  private readonly contactAddButton = 'button.add-next-btn';
  private readonly primaryContactCheckbox = 'span.p-toggleswitch-slider';
  private readonly contactNextButton = 'button.p-ripple.p-button.p-component:has-text("Next")';

  //Locators for Select Products Tab
  private readonly selectProductsCheckbox = 'input.product-checkbox';
  private readonly selectProductsNextBtn = 'button.p-ripple.p-button.p-component:has-text("Next")';

  //Locators for Review and Activate Tab
  private readonly reviewAndActivateBackBtn = 'button.btn.btn-secondary';
  private readonly reviewAndActivateNextBtn = "//button[@data-pc-name='button']";
  private readonly reviewAndActivatePartnerProfileEditBtn = 'button.btn.btn-sm.btn-link';
  private readonly reviewAndActivateContactInfoEditBtn = 'button.btn.btn-sm.btn-link';
  private readonly reviewAndActivateSelectProductsEditBtn = 'button.btn.btn-sm.btn-link';

  constructor(page: Page) {
    super(page);
  }

  async clickMyPartnersSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.myPartnersSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.myPartnersSideMenu).click();
  }

  async clickAddPartnerButton(): Promise<void> {
    await this.page.locator(this.addPartnerBtn).waitFor({ state: 'visible', timeout: 40000 });
    await this.page.locator(this.addPartnerBtn).click();
  }

  //For Partner Details Tab
  async clickPartnerProfileTab(): Promise<void> {
    await this.page.locator(this.tabCard).getByText('Step 1').waitFor({ state: 'visible' });
    await this.page.locator(this.tabCard).getByText('Step 1').click();
  }

  async clickContactInfoTab(): Promise<void> {
    await this.page.locator(this.tabCard).getByText('Step 2').waitFor({ state: 'visible' });
    await this.page.locator(this.tabCard).getByText('Step 2').click();
  }

  async clickSelectProductsTab(): Promise<void> {
    await this.page.locator(this.tabCard).getByText('Step 3').waitFor({ state: 'visible' });
    await this.page.locator(this.tabCard).getByText('Step 3').click();
  }

  async clickReviewAndActivateTab(): Promise<void> {
    await this.page.locator(this.tabCard).getByText('Step 4').click();
  }

  async partnerName(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerNameInput).fill(partnerProfileData.partnerName);
  }

  async partnerType(): Promise<void> {
    await this.page.waitForTimeout(8000);
    await this.page.locator(this.partnerTypeDropdown).click();
    await this.page.waitForTimeout(8000);
    await this.page.locator(this.partnerTypeDropdownOptions).first().click();
    await this.page.locator(this.partnerTypeDropdown).click();
  }

  async partnerCountry(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerCountryDropdown).click();
    await this.page.locator(this.partnerCountryDropdownSearch).fill(partnerProfileData.country);
    console.log(partnerProfileData.country);
    const option = this.page.locator(this.partnerCountryDropdownOptions).filter({ hasText: partnerProfileData.country });
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
  }

  async partnerCity(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerCityInput).fill(partnerProfileData.city);
    console.log(partnerProfileData.city);
  }

  async partnerAddress(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerAddressInput).fill(partnerProfileData.address);
    console.log(partnerProfileData.address);
  }

  async partnerWebsite(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerWebsiteInput).fill(partnerProfileData.website);
    console.log(partnerProfileData.website);
  }

  async partnerCountryCode(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerCountryCodeDropdown).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.partnerCountryCodeDropdown).click();
    await this.page.locator(this.partnerCountryCodeDropdownSearch).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.partnerCountryCodeDropdownSearch).fill(partnerProfileData.countryCode);
    console.log(partnerProfileData.countryCode);
    await this.page.waitForTimeout(5000);
    await this.page.locator(this.partnerCountryCodeDropdownOptions).click();
    await this.page.locator(this.partnerCountryCodeDropdown).click();
  }

  async partnerPhone(partnerProfileData: ReturnType<typeof AddPartnerProfileData>): Promise<void> {
    await this.page.locator(this.partnerPhoneInput).waitFor({ state: 'visible', timeout: 4000 });
    await this.page.locator(this.partnerPhoneInput).fill(partnerProfileData.phone);
    console.log(partnerProfileData.phone);
  }

  async partnerLogo(): Promise<void> {
    await this.page.locator(this.fileInput).setInputFiles('test-data/pictures/1.jpeg');
  }

  async clickNextButton(): Promise<void> {
    await this.page.locator(this.nextButton).click();
  }

  async fillPartnerProfile(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    const data = AddPartnerProfileData(); // generate once, reuse for all fields
    await createAndUpdatePartnerPage.clickAddPartnerButton();
    await createAndUpdatePartnerPage.partnerName(data);
    await createAndUpdatePartnerPage.partnerType();
    await createAndUpdatePartnerPage.partnerCountry(data);
    await createAndUpdatePartnerPage.partnerCity(data);
    await createAndUpdatePartnerPage.partnerAddress(data);
    await createAndUpdatePartnerPage.partnerWebsite(data);
    await createAndUpdatePartnerPage.partnerCountryCode(data);
    await createAndUpdatePartnerPage.partnerPhone(data);
    await createAndUpdatePartnerPage.partnerLogo();
    await createAndUpdatePartnerPage.clickNextButton();
  }

  //For Contact Details Tab
  async contactName(contactInfoData: ReturnType<typeof ContactInfoData>): Promise<void> {
    await this.page.waitForTimeout(6000);
    await this.page.locator(this.contactNameInput).fill(contactInfoData.name);
    console.log(contactInfoData.name);
  }

  async contactEmail(contactInfoData: ReturnType<typeof ContactInfoData>): Promise<void> {
    await this.page.locator(this.contactEmailInput).fill(contactInfoData.email);
    console.log(contactInfoData.email);
  }

  async contactCountryCode(contactInfoData: ReturnType<typeof ContactInfoData>): Promise<void> {
    await this.page.locator(this.contactCountryCodeDropdown).click();
    await this.page.locator(this.contactCountryCodeDropdownSearch).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.contactCountryCodeDropdownSearch).fill(contactInfoData.countryCode);
    console.log(contactInfoData.countryCode);
    await this.page.waitForTimeout(5000);
    await this.page.locator(this.contactCountryCodeDropdownOptions).first().click();
  }

  async contactPhone(contactInfoData: ReturnType<typeof ContactInfoData>): Promise<void> {
    await this.page.locator(this.contactPhoneInput).fill(contactInfoData.phone);
  }

  async contactDesignation(contactInfoData: ReturnType<typeof ContactInfoData>): Promise<void> {
    await this.page.locator(this.contactDesignationInput).fill(contactInfoData.designation);
  }

  async contactDepartment(): Promise<void> {
    await this.page.waitForTimeout(6000);
    await this.page.locator(this.contactDepartmentDropdown).click();
    await this.page.locator(this.contactDepartmentClick).first().click();
  }

  async contactTabAddButton(): Promise<void> {
    await this.page.locator(this.contactAddButton).click();
  }

  async primaryContact(): Promise<void> {
    await this.page.locator(this.primaryContactCheckbox).first().click();
  }

  async contactTabNextButton(): Promise<void> {
    await this.page.locator(this.contactNextButton).click();
  }

  async fillPartnerAndContactInfo(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    const contact = ContactInfoData(); // generate once, reuse for all fields
    await createAndUpdatePartnerPage.fillPartnerProfile(createAndUpdatePartnerPage);
    await createAndUpdatePartnerPage.contactName(contact);
    await createAndUpdatePartnerPage.contactEmail(contact);
    await createAndUpdatePartnerPage.contactCountryCode(contact);
    await createAndUpdatePartnerPage.contactPhone(contact);
    await createAndUpdatePartnerPage.contactDesignation(contact);
    await createAndUpdatePartnerPage.contactDepartment();
    await createAndUpdatePartnerPage.primaryContact();
    await createAndUpdatePartnerPage.contactTabAddButton();
    await createAndUpdatePartnerPage.contactTabNextButton();
  }

  //For Select Products Tab
  async selectProductPROTECT(): Promise<void> {
    await this.page.locator(this.selectProductsCheckbox).first().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.selectProductsCheckbox).first().click();
  }

  async selectProductDISCOVER(): Promise<void> {
    await this.page.locator(this.selectProductsCheckbox).nth(1).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.selectProductsCheckbox).nth(1).click();
  }

  async selectProductINSIGHT(): Promise<void> {
    await this.page.locator(this.selectProductsCheckbox).nth(2).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.selectProductsCheckbox).nth(2).click();
  }

  async selectProductsNextButton(): Promise<void> {
    await this.page.locator(this.selectProductsNextBtn).waitFor({ state: 'visible', timeout: 5000 });
    await this.page.locator(this.selectProductsNextBtn).click();
  }

  async fillProductsWithDiscover(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductDISCOVER();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithProtect(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductPROTECT();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithInsight(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductINSIGHT();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithDiscoverAndProtect(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductPROTECT();
    await createAndUpdatePartnerPage.selectProductDISCOVER();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithProtectAndInsight(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductPROTECT();
    await createAndUpdatePartnerPage.selectProductINSIGHT();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithDiscoverAndInsight(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductDISCOVER();
    await createAndUpdatePartnerPage.selectProductINSIGHT();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  async fillProductsWithAllProducts(createAndUpdatePartnerPage: CreateAndUpdatePartnerPage) {
    await createAndUpdatePartnerPage.selectProductPROTECT();
    await createAndUpdatePartnerPage.selectProductDISCOVER();
    await createAndUpdatePartnerPage.selectProductINSIGHT();
    await createAndUpdatePartnerPage.selectProductsNextButton();
  }

  //For Review and Activate Tab
  async reviewAndActivateBack(): Promise<void> {
    await this.page.locator(this.reviewAndActivateBackBtn).click();
  }

  async reviewAndActivateNext(): Promise<void> {
    await this.page.locator(this.reviewAndActivateNextBtn).click();
  }

  async reviewAndActivatePartnerProfileEdit(): Promise<void> {
    await this.page.locator(this.reviewAndActivatePartnerProfileEditBtn).first().click();
  }

  async reviewAndActivateContactInfoEdit(): Promise<void> {
    await this.page.locator(this.reviewAndActivateContactInfoEditBtn).nth(1).click();
  }

  async reviewAndActivateSelectProductsEdit(): Promise<void> {
    await this.page.locator(this.reviewAndActivateSelectProductsEditBtn).last().click();
  }

}
