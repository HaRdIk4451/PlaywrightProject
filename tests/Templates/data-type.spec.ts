import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.beforeEach(async ({ page }) => {
  await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
});
test.describe('8. Test Case for Data Type Templates', () => {

  test('1. Verify Data Type Template Opens Successfully', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await expect(page).toHaveURL(`${ENV.BASE_URL}/gw/partner/data-type?view_by=data-type`)
  });

  test('2. Verify Data Type Template Search Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.fillSearchInput(testData.dataTypeSearchBar);
    await page.waitForResponse(/main-data-types/);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.dataTypeSearchBar });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
  });

  test('3. Verify Data Type Template Non Existing Search Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.fillSearchInput(testData.dataTypeInvalidSearchBar);
    await page.waitForResponse(/main-data-types/);
    await expect(page.locator("//td[normalize-space()='No data type found.']")).toBeVisible();
  });

  test('4. Verify Ascending Data Type Sort By Rule Name Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonRuleName();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return -1;
      if (b === 'N/A') return 1;
      return a.localeCompare(b);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('5. Verify Decending Data Type Sort By Rule Name Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonRuleName();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonRuleName();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return 1;
      if (b === 'N/A') return -1;
      return b.localeCompare(a);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('6. Verify Ascending Data Type Sort By Data Identifier Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonDataIdentifier();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return -1;
      if (b === 'N/A') return 1;
      return a.localeCompare(b);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('7. Verify Decending Data Type Sort By Data Identifier Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonDataIdentifier();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonDataIdentifier();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return 1;
      if (b === 'N/A') return -1;
      return b.localeCompare(a);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('8. Verify Ascending Data Type Sort By Category Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return -1;
      if (b === 'N/A') return 1;
      return a.localeCompare(b);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('9. Verify Decending Data Type Sort By Category Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return 1;
      if (b === 'N/A') return -1;
      return b.localeCompare(a);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('10. Verify Ascending Data Type Sort By Sub-Category Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonSubCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return -1;
      if (b === 'N/A') return 1;
      return a.localeCompare(b);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('11. Verify Decending Data Type Sort By Sub-Category Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonSubCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonSubCategory();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => {
      if (a === 'N/A' && b === 'N/A') return 0;
      if (a === 'N/A') return 1;
      if (b === 'N/A') return -1;
      return b.localeCompare(a);
    });
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('12. Verify Ascending Data Type Sort By Data Region Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonRegion();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' }));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('13. Verify Decending Data Type Sort By Data Region Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonRegion();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonRegion();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) =>
      b.localeCompare(a, undefined, { sensitivity: 'base' }));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('14. Verify Ascending Data Type Sort By Context Length Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonContextLength();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[6]").allTextContents();
     const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => Number(a) - Number(b));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('15. Verify Decending Data Type Sort By Context Length Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonContextLength();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonContextLength();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[6]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => Number(b) - Number(a));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('16. Verify Ascending Data Type Sort By Context Amount Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonContextAmount();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[7]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => Number(a) - Number(b));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('17. Verify Decending Data Type Sort By Context Amount Button Functionality', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await dataTypePage.clickSortButtonContextAmount();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    await dataTypePage.clickSortButtonContextAmount();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[7]").allTextContents();
    const cleanedValues = values.map(v => v.trim());
    const sorted = [...cleanedValues].sort((a, b) => Number(b) - Number(a));
    console.log(cleanedValues);
    console.log(sorted);
    expect(cleanedValues).toEqual(sorted);
  });

  test('18. Verify Data Type Pagination Dropdown for 10 Rows Per Page', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown10();
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr");
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    expect(await matchingRows.count()).toBeLessThanOrEqual(10);
  });

  test('19. Verify Data Type Pagination Dropdown for 25 Rows Per Page', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown25();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr");
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    expect(await matchingRows.count()).toBeLessThanOrEqual(25);
  });

  test('20. Verify Data Type Pagination Dropdown for 50 Rows Per Page', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown50();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr");
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    expect(await matchingRows.count()).toBeLessThanOrEqual(50);
  });

  test('21. Verify Data Type Pagination Dropdown for 100 Rows Per Page', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown100();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr");
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    expect(await matchingRows.count()).toBeLessThanOrEqual(100);
  });

  test('22. Verify Data Type Pagination Dropdown for 200 Rows Per Page', async ({ dataTypePage, page }) => {
    await dataTypePage.clickDataTypeSideMenu();
    await dataTypePage.clickDataTypeTab();
    await dataTypePage.clickPaginationDropdown200();
    await page.waitForResponse(/main-data-types/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr");
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    expect(await matchingRows.count()).toBeLessThanOrEqual(200);
  });

});

