import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { DataTypeTemplateData, testData } from '../../utils/test-data';

test.beforeEach(async ({ page }) => {
  await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
});
test.describe('8. Test Case for Data Type Templates', () => {
  
  test('1. Verify Data Type Template Opens Successfully', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await expect(page).toHaveURL(/data-type/, { timeout: 60000 });
  });

  test('2. Verify Data Type Template tab is Defaultly Selected', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await expect(page.locator('//p-button[@class="me-2 active"]//button[@type="button"]')).toBeVisible({ timeout: 60000 });
  });

  test('3. Verify Edit Template Action Button is Clickable and Redirected to Edit Page', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickEditTemplateActionBtn();
    await expect(page.locator("//h5[text()='Datatype Templates']")).toBeVisible({ timeout: 60000 });
  });

  test('4. Verify Delete Template Action Button is Clickable and Shows Confirmation Dialog', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickDeleteTemplateActionBtn();
    await expect(page.locator("//div[@role='alertdialog']")).toBeVisible({ timeout: 60000 });
  });
  
  test('5. Verify Add New Data Type Template Button is Clickable and Redirected to Add New Template Page', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickAddNewDataTypeTemplateBtn();
    await expect(page.locator("//h5[normalize-space()='Add New Template']")).toBeVisible({ timeout: 60000 });
  });

  test('6. Verify Existing Template on Search Bar', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000);
    await dataTypeTemplatePage.fillSearchInput(testData.dataTypeTemplateSearchBar);
    await page.waitForResponse(/data-type-template/);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.dataTypeTemplateSearchBar });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
  });

  test('7. Verify Non Existing Template on Search Bar', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000);
    await dataTypeTemplatePage.fillSearchInput(testData.dataTypeTemplateInvalidSearchBar);
    await page.waitForResponse(/data-type-template/);
    await expect(page.locator("//td[contains(.,'No data type templates found.')]")).toBeVisible();
  });

  test('8. Verify Template Name Ascending Sort Button', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000);
    await dataTypeTemplatePage.clickTemplateNameSortBtn();
    await page.waitForResponse(/data-type-template/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('9. Verify Template Name Descending Sort Button', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000);
    await dataTypeTemplatePage.clickTemplateNameSortBtn();
    await page.waitForResponse(/data-type-template/);
    await page.waitForTimeout(1000);
    await dataTypeTemplatePage.clickTemplateNameSortBtn();
    await page.waitForResponse(/data-type-template/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('10. Verify Template Data Type Count Ascending Sort Button', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000);
    await dataTypeTemplatePage.clickDataTypeCountSortBtn();
    await page.waitForResponse(/data-type-template/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => a - b);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });

  test('11. Verify Template Data Type Count Descending Sort Button', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await page.waitForTimeout(3000); 
    await dataTypeTemplatePage.clickDataTypeCountSortBtn(); 
    await page.waitForResponse(/data-type-template/);
    await page.waitForTimeout(1000);
    await dataTypeTemplatePage.clickDataTypeCountSortBtn();
    await page.waitForResponse(/data-type-template/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => b - a);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });
});
test.describe('9. Test Case for Data Type Template Creation', () => {
  test('12. Verify Template Creation with Valid Data', async ({ dataTypeTemplatePage, page }) => {
    const dataTemplateData = DataTypeTemplateData();
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickAddNewDataTypeTemplateBtn();
    await dataTypeTemplatePage.fillValidTemplateNameField(dataTemplateData);
    await dataTypeTemplatePage.fillValidTemplateDescriptionField(dataTemplateData);
    await dataTypeTemplatePage.clickTemplateContinueBtn();
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickSomeDataTypeCheckbox();
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickSaveTemplateBtn();
    await expect(page.locator("#toast-container")).toHaveText("Success Data type template stored successfully");
  });

  test('13. Verify Template Creation with Blank Data', async ({ dataTypeTemplatePage, page }) => {
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickAddNewDataTypeTemplateBtn();
    await expect(page.locator("//button[@class='btn btn-primary']")).toBeDisabled();
  });

  test('14. Verify Selecting All Data Types ', async ({ dataTypeTemplatePage, page }) => {
    const dataTemplateData = DataTypeTemplateData();
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickAddNewDataTypeTemplateBtn();
    await dataTypeTemplatePage.fillValidTemplateNameField(dataTemplateData);
    await dataTypeTemplatePage.fillValidTemplateDescriptionField(dataTemplateData);
    await dataTypeTemplatePage.clickTemplateContinueBtn()
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickAllDataTypeCheckbox();
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickSaveTemplateBtn();
    await expect(page.locator("#toast-container")).toHaveText("Success Data type template stored successfully");
  });

  test('15. Verify Unselecting All Data Types ', async ({ dataTypeTemplatePage, page }) => {
    const dataTemplateData = DataTypeTemplateData();
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickAddNewDataTypeTemplateBtn();
    await dataTypeTemplatePage.fillValidTemplateNameField(dataTemplateData);
    await dataTypeTemplatePage.fillValidTemplateDescriptionField(dataTemplateData);
    await dataTypeTemplatePage.clickTemplateContinueBtn()
    await page.waitForTimeout(2000);
    await expect(page.locator("//button[@type='submit']")).toBeDisabled();
  })

  test('16. Verify Editing Existing Template', async ({ dataTypeTemplatePage, page }) => {
    const dataTemplateData = DataTypeTemplateData();
    await dataTypeTemplatePage.clickDataTypeSideMenu();
    await dataTypeTemplatePage.clickEditTemplateActionBtn();
    await dataTypeTemplatePage.fillValidTemplateNameField(dataTemplateData);
    await dataTypeTemplatePage.fillValidTemplateDescriptionField(dataTemplateData);
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickTemplateContinueBtn();
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickSomeDataTypeCheckbox();
    await page.waitForTimeout(2000);
    await dataTypeTemplatePage.clickSaveTemplateBtn();
    await expect(page.locator("#toast-container")).toHaveText("Success Data type template updated successfully");
  })

});

