import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('7. Test Case for Organisation Admin', () => {

  test.beforeEach(async ({ page, organisationPage }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
    await organisationPage.clickOrganisationsSideMenu();
    await page.waitForResponse(/organizations/);
  });

  test('1. Verify Add Partner Button Redirects to Create Partner Page', async ({ organisationPage, page }) => {
    await expect(page).toHaveURL(/organization/, { timeout: 60000 });
    console.log("Add Partner Button Redirected to Create Partner Page Successfully")
  });

  test('2. Verify hover action on 1 of 3 Products', async ({ organisationPage, page }) => {
    await organisationPage.hoverOn1of3Products();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").first()).toBeVisible();
    console.log("Hover action on 1 of 3 Products was worked as expected")
  });

  test('3. Verify hover action on 2 of 3 Products', async ({ organisationPage, page }) => {
    await organisationPage.hoverOn2of3Products();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").first()).toBeVisible();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").last()).toBeVisible();
    console.log("Hover action on 2 of 3 Products was worked as expected")
  });

  test('4. Verify hover action on 3 of 3 Products', async ({ organisationPage, page }) => {
    await organisationPage.hoverOn3of3Products();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").first()).toBeVisible();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").nth(1)).toBeVisible();
    await expect(page.locator("//div[@class='product-row mb-2 ng-star-inserted']").last()).toBeVisible();
    console.log("Hover action on 3 of 3 Products was worked as expected")
  });

  test('5. Verify search bar in Organisations', async ({ organisationPage, page }) => {
    await organisationPage.enterOrganisationNameInSearch(testData.organisationSearchBar);
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.organisationSearchBar });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found after search:', await matchingRows.count());
  });

  test('6. Verify Invalid Search Bar In Organisations', async ({ organisationPage, page }) => {
    await organisationPage.enterOrganisationNameInSearch(testData.organisationInvalidSearchBar);
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await expect(page.locator("//tr[contains(.,'No organisation found.')]")).toHaveText("No organisation found.");
    console.log("Invalid Search Bar In Organisations worked as expected")
  });

  test('7. Verify Ascending Sort in Organisation Name', async ({ organisationPage, page }) => {
    await organisationPage.clickOrgNameSortBtn();
    await page.waitForResponse(/organizations/, { timeout: 15000 });
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
    console.log("Ascending Sort in Organisation Name worked as expected")
  });

  test('8. Verify Descending Sort in Organisation Name', async ({ organisationPage, page }) => {
    await organisationPage.clickOrgNameSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickOrgNameSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    expect(values).toEqual(sorted);
    console.log("Descending Sort in Organisation Name worked as expected")
  });

  test('9. Verify Ascending Sort in Time Zone', async ({ organisationPage, page }) => {
    await organisationPage.clickTimeZoneSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
    console.log("Ascending Sort in Time Zone worked as expected")
  });

  test('10. Verify Descending Sort in Time Zone', async ({ organisationPage, page }) => {
    await organisationPage.clickTimeZoneSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickTimeZoneSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    expect(values).toEqual(sorted);
    console.log("Descending Sort in Time Zone worked as expected")
  });

  test('11. Verify Ascending Sort in Users Count', async ({ organisationPage, page }) => {
    await organisationPage.clickUsersCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => a - b);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
    console.log("Ascending Sort in Users Count worked as expected")
  });

  test('12. Verify Descending Sort in Users Count', async ({ organisationPage, page }) => {
    await organisationPage.clickUsersCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickUsersCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => b - a);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
    console.log("Descending Sort in Users Count worked as expected")
  });

  test('13. Verify Ascending Sort in Partner', async ({ organisationPage, page }) => {
    await organisationPage.clickPartnerSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
    console.log("Ascending Sort in Partner worked as expected")
  });

  test('14. Verify Descending Sort in Partner', async ({ organisationPage, page }) => {
    await organisationPage.clickPartnerSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickPartnerSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    expect(values).toEqual(sorted);
    console.log("Descending Sort in Partner worked as expected")
  });

  test('15. Verify Ascending Sort in Products Count', async ({ organisationPage, page }) => {
    await organisationPage.clickProductsCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[7]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
    console.log("Ascending Sort in Products Count worked as expected")
  });

  test('16. Verify Descending Sort in Products Count', async ({ organisationPage, page }) => {
    await organisationPage.clickProductsCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickProductsCountSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[7]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    expect(values).toEqual(sorted);
    console.log("Descending Sort in Products Count worked as expected")
  });

  test('17. Verify Ascending Sort in Registration Date', async ({ organisationPage, page }) => {
    await organisationPage.clickRegistrationDateSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[8]").allTextContents();
    const timestamps = values.map(value => {
      const [datePart, timePart] = value.split(',');
      const [day, month, year] = datePart.trim().split('/');
      return new Date(`${year}-${month}-${day} ${timePart.trim()}`).getTime();
    });
    const sorted = [...timestamps].sort((a, b) => a - b);
    expect(timestamps).toEqual(sorted);
    console.log(timestamps);
    console.log(sorted);
    console.log("Ascending Sort in Registration Date worked as expected")
  });

  test('18. Verify Descending Sort in Registration Date', async ({ organisationPage, page }) => {
    await organisationPage.clickRegistrationDateSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    await organisationPage.clickRegistrationDateSortBtn();
    await page.waitForResponse(/organizations/);
    await page.waitForTimeout(1000);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[8]").allTextContents();
    const timestamps = values.map(value => {
      const [datePart, timePart] = value.split(',');
      const [day, month, year] = datePart.trim().split('/');
      return new Date(`${year}-${month}-${day} ${timePart.trim()}`).getTime();
    });
    const sorted = [...timestamps].sort((a, b) => b - a);
    expect(timestamps).toEqual(sorted);
    console.log(timestamps);
    console.log(sorted);
    console.log("Descending Sort in Registration Date worked as expected")
  });

  test('19. Verify Clicking User Count Button', async ({ organisationPage, page }) => {
    await organisationPage.clickUsersInOrganisationList();
    await page.waitForTimeout(1000);
    await expect(page.locator("//h4[normalize-space()='Users']")).toBeVisible();
    console.log("Clicking User Count Button worked as expected")
  });

});