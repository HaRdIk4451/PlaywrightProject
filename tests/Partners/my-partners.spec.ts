import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('5. Test Case for My Partners', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
  });

  test('1. Verify My Partners page loads successfully', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await expect(page).toHaveURL(/partner/, { timeout: 60000 });
  });

  test('2. Verify Add Partner button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.clickAddPartnerButton();
    await expect(page).toHaveURL(/add/, { timeout: 60000 });
  });

  test('3. Verify Manage Partner button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(4000);
    await myPartnersPage.clickManagePartnerButton();
    await expect(page.locator(':text-is("Partner Details")')).toBeVisible();
  });

  test('4. Verify Existing Partner on Search Bar', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.fillPartnerSearchBar(testData.partnerSearchBar);
    await page.waitForResponse(/msp/);
    const results = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    console.log(results);
    expect(results.length).toBeGreaterThan(0);
    expect(results.every(r => r.toLowerCase().includes(testData.partnerSearchBar))).toBeTruthy();
  });

  test('5. Verify Non Existing Partner on Search Bar', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.fillPartnerSearchBar(testData.nonExistingPartnerSearchBar);
    await page.waitForResponse(/msp/);
    await expect(page.locator("//td[contains(text(),'No Partner found.')]")).toBeVisible();
  });

  test('6. Verify Partner Name Ascending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerNameSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('7. Verify Partner Name Descending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerNameSortButton();
    await page.waitForResponse(/msp/);
    await page.waitForTimeout(500);
    await myPartnersPage.partnerNameSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[1]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('8. Verify Partner User Count Ascending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerUsersCountSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => a - b);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });

  test('9. Verify Partner User Count Descending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerUsersCountSortButton();
    await page.waitForResponse(/msp/);
    await page.waitForTimeout(500);
    await myPartnersPage.partnerUsersCountSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[2]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => b - a);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });

  test('10. Verify Product Access Count Ascending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.productAccessCountSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('11. Verify Product Access Count Descending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.productAccessCountSortButton();
    await page.waitForResponse(/msp/);
    await page.waitForTimeout(500);
    await myPartnersPage.productAccessCountSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('12. Verify Partner Org Count Ascending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.organisationSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => a - b);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });

  test('13. Verify Partner Org Count Descending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.organisationSortButton();
    await page.waitForResponse(/msp/);
    await page.waitForTimeout(500);
    await myPartnersPage.organisationSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[4]").allTextContents();
    const numbers = values.map(v => Number(v.trim()));
    const sorted = [...numbers].sort((a, b) => b - a);
    console.log(values);
    console.log(sorted);
    expect(numbers).toEqual(sorted);
  });

  test('14. Verify Partner Status Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerStatusSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('15. Verify Partner Status Descending Sort Button', async ({ myPartnersPage, page }) => {
    await myPartnersPage.clickMyPartnersSideMenu();
    await page.waitForTimeout(3000);
    await myPartnersPage.partnerStatusSortButton();
    await page.waitForResponse(/msp/);
    await page.waitForTimeout(500);
    await myPartnersPage.partnerStatusSortButton();
    await page.waitForResponse(/msp/);
    const values = await page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });
});
