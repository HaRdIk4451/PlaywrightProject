import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { testData } from '../utils/test-data';

export class DataTypePage extends BasePage {
  // Locators for Data Type Tab
  private readonly dataTypeSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/data-type"]';
  private readonly dataTypeTab = "//button[@data-pc-section='root']";
  private readonly searchBar = "//input[@placeholder='Search']";
  private readonly editDataTypeBtn = "//button[@title='Edit']";
  private readonly deleteDataTypeBtn = "//button[@title='Delete']";
  private readonly addDataTypeBtn = "//a[@class='btn btn-primary']";
  private readonly sortButtonRuleName = "//p-sorticon[@field='ruleName']";
  private readonly sortButtonDataIdentifier = "//p-sorticon[@field='ruleType']";
  private readonly sortButtonCategory = "//p-sorticon[@field='category']";
  private readonly sortButtonSubCategory = "//p-sorticon[@field='subCategory']";
  private readonly sortButtonRegion = "//p-sorticon[@field='region']";
  private readonly sortButtonContextLength = "//p-sorticon[@field='contextLength']";
  private readonly sortButtonContextAmount = "//p-sorticon[@field='contextAmount']";
  private readonly paginationDropdown = "//p-select[@styleclass='p-paginator-rpp-dropdown']";
  private readonly paginationDropdownValue = "//li[@role='option']"

  constructor(page: Page) {
    super(page);
  }

  async clickDataTypeSideMenu() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.dataTypeSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeSideMenu).click();
  }

  async clickDataTypeTab() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.dataTypeTab).last().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeTab).last().click();
  }

  async fillSearchInput(dataTypeSearchBar: string) {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.searchBar).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.searchBar).fill(dataTypeSearchBar);
  }

  async clickEditDataTypeBtn() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.editDataTypeBtn).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.editDataTypeBtn).nth(1).click();
  }

  async clickDeleteDataTypeBtn() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.deleteDataTypeBtn).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.deleteDataTypeBtn).nth(1).click();
  }

  async clickAddNewDataTypeBtn() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.addDataTypeBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.addDataTypeBtn).click();
  }

  async clickSortButtonRuleName() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonRuleName).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonRuleName).click();
  }

  async clickSortButtonDataIdentifier() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonDataIdentifier).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonDataIdentifier).click();
  }

  async clickSortButtonCategory() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonCategory).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonCategory).click();
  }

  async clickSortButtonSubCategory() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonSubCategory).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonSubCategory).click();
  }

  async clickSortButtonRegion() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonRegion).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonRegion).click();
  }

  async clickSortButtonContextLength() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonContextLength).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonContextLength).click();
  }

  async clickSortButtonContextAmount() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.sortButtonContextAmount).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.sortButtonContextAmount).click();
  }

  async clickPaginationDropdown10() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.paginationDropdown).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdown).click();
    await this.page.locator(this.paginationDropdownValue).first().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdownValue).first().click();
  }

  async clickPaginationDropdown25() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.paginationDropdown).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdown).click();
    await this.page.locator(this.paginationDropdownValue).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdownValue).nth(1).click();
  }

  async clickPaginationDropdown50() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.paginationDropdown).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdown).click();
    await this.page.locator(this.paginationDropdownValue).nth(2).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdownValue).nth(2).click();
  }

  async clickPaginationDropdown100() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.paginationDropdown).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdown).click();
    await this.page.locator(this.paginationDropdownValue).nth(3).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdownValue).nth(3).click();
  }

  async clickPaginationDropdown200() {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.paginationDropdown).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdown).click();
    await this.page.locator(this.paginationDropdownValue).last().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.paginationDropdownValue).last().click();
  }

}
