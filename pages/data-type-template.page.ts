import { type Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { DataTypeTemplateData } from '../utils/test-data';

export class DataTypeTemplatePage extends BasePage {
  // Locators for Data Type Template Tab
  private readonly dataTypeSideMenu = 'a.sidebar-link-overlay[href="/gw/partner/data-type"]';
  private readonly editTemplateActionBtn = "//a[@class='btn btn-sm edit-btn']";
  private readonly deleteTemplateActionBtn = "//button[@class='btn']";
  private readonly addNewDataTypeTemplateBtn = "//a[@class='btn btn-primary']";
  private readonly addDataTypeintoTemplateBtn = "//button[@class='btn btn-sm btn-outline-secondary']";
  private readonly searchInput = "//input[@class='p-inputtext p-component search_bar']";
  private readonly templateNameSortBtn = "//p-sorticon[@field='name']";
  private readonly dataTypeCountSortBtn = "//p-sorticon[@field='dataTypeCount']";

  // Locator for Creating New Template
  private readonly TemplateNameField = "//input[@formcontrolname='name']";
  private readonly TemplateDescriptionField = "//textarea[@formcontrolname='description']";
  private readonly templateContinueBtn = "//button[@class='btn btn-primary']";
  private readonly goBackBtn = "//div[@class='return-back']";
  private readonly dataTypeCheckbox = "//div[contains(@class,'p-datatable')]//input[@type='checkbox']";
  private readonly saveTemplateBtn = "//button[@type='submit']";
  
  constructor(page: Page) {
    super(page);
  }

  async clickDataTypeSideMenu(): Promise<void> {
    await this.page.waitForTimeout(4000);
    await this.page.locator(this.dataTypeSideMenu).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeSideMenu).click();
  }

  async clickEditTemplateActionBtn(): Promise<void> {
    await this.page.locator(this.editTemplateActionBtn).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.editTemplateActionBtn).nth(1).click();
  }

  async clickDeleteTemplateActionBtn(): Promise<void> {
    await this.page.locator(this.deleteTemplateActionBtn).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.deleteTemplateActionBtn).nth(1).click();
  }

  async clickAddNewDataTypeTemplateBtn(): Promise<void> {
    await this.page.locator(this.addNewDataTypeTemplateBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.addNewDataTypeTemplateBtn).click();
  } 

  async clickAddDataTypeintoTemplateBtn(): Promise<void> {
    await this.page.locator(this.addDataTypeintoTemplateBtn).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.addDataTypeintoTemplateBtn).nth(1).click();
  }

  async fillSearchInput(dataTypeTemplateSearchBar: string): Promise<void> {
    await this.page.locator(this.searchInput).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.searchInput).fill(dataTypeTemplateSearchBar);
  }

  async clickTemplateNameSortBtn(): Promise<void> {
    await this.page.locator(this.templateNameSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.templateNameSortBtn).click();
  }

  async clickDataTypeCountSortBtn(): Promise<void> {
    await this.page.locator(this.dataTypeCountSortBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCountSortBtn).click();
  }

  async fillValidTemplateNameField(DataTemplateData: ReturnType<typeof DataTypeTemplateData>): Promise<void> {
    await this.page.locator(this.TemplateNameField).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.TemplateNameField).fill(DataTemplateData.templateName);
  }

  async fillValidTemplateDescriptionField(DataTemplateData: ReturnType<typeof DataTypeTemplateData>): Promise<void> {
    await this.page.locator(this.TemplateDescriptionField).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.TemplateDescriptionField).fill(DataTemplateData.templateDescription);
  }

  async clickTemplateContinueBtn(): Promise<void> {
    await this.page.locator(this.templateContinueBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.templateContinueBtn).click();
  }

  async clickGoBackBtn(): Promise<void> {
    await this.page.locator(this.goBackBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.goBackBtn).click();
  }

  async clickAllDataTypeCheckbox(): Promise<void> {
    await this.page.locator(this.dataTypeCheckbox).first().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCheckbox).first().click();
  }

  async clickSomeDataTypeCheckbox(): Promise<void> {
    await this.page.locator(this.dataTypeCheckbox).nth(1).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCheckbox).nth(1).click();
    await this.page.locator(this.dataTypeCheckbox).nth(2).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCheckbox).nth(2).click();
    await this.page.locator(this.dataTypeCheckbox).nth(3).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCheckbox).nth(3).click();
    await this.page.locator(this.dataTypeCheckbox).nth(4).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.dataTypeCheckbox).nth(4).click();
  }

  async clickSaveTemplateBtn(): Promise<void> {
    await this.page.locator(this.saveTemplateBtn).waitFor({ state: 'visible', timeout: 20000 });
    await this.page.locator(this.saveTemplateBtn).click();
  }
}
