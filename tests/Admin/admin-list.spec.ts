import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('3. Test Case for Admin List', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
  });

  test('1. Verify Admin List', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await expect(page).toHaveURL(/admin-users/, { timeout: 60000 });
    console.log("Admin List Page Opened Successfully")
  });

  test('2. Verify Update Details button', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.clickActionsDropdownButton();
    await adminPage.clickUpdateDetailsButton();
    await expect(page.locator("div[data-pc-section='header']")).toHaveText('Update Details');
    console.log("Update Details button is Clickable and Redirected to Update Details Page")
  });

  test('3. Verify Delete button', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.clickActionsDropdownButton();
    await adminPage.clickDeleteUserButton();
    await expect(page.locator('.p-dialog-header').filter({ hasText: 'Delete Admin User?' })).toBeVisible();
    console.log("Delete button is Clickable and Shows Confirmation Dialog")
  });

  test('4. Verify Reset Password button', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.clickActionsDropdownButton();
    await adminPage.clickResetPasswordButton();
    await expect(page.locator('.p-dialog-header').filter({ hasText: 'Reset Password' })).toBeVisible();
    console.log("Reset Password button is Clickable and Shows Confirmation Dialog")
  });

  test('5. Verify Existing Admin Search Bar', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.fillExistingAdminSearchBar(testData.existingAdminSearchBar);
    await page.waitForResponse(/admin-users/);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.searchUserInList });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
  });

  test('6. Verify Non Existing Admin Search Bar', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.fillNonExistingAdminSearchBar(testData.nonExistingAdminSearchBar);
    await page.waitForResponse(/admin-users/);
    await expect(page.locator("//td[contains(.,'No admin users found.')]")).toBeVisible();
    console.log("Non Existing Admin Search Bar was shown as expected")
  });

  test('7. Verify User Name Ascending Sort Button', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    const values = await page.locator('//tbody/tr/td[1]//span').allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
    console.log("User Name Ascending Sort Button was worked as expected")
  });

  test('8. Verify User Name Descending Sort Button', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    await page.waitForTimeout(5000);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    await page.waitForTimeout(5000);
    const values = await page.locator('//tbody/tr/td[1]//span').allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
    console.log("User Name Descending Sort Button was worked as expected")
  });

  test('9. Verify User Name Sort after Search for Assending', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.fillExistingAdminSearchBar(testData.existingAdminSearchBar);
    await page.waitForResponse(/admin-users/);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.searchUserInList });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    const values = await page.locator('//tbody/tr/td[1]//span').allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
    console.log("User Name Sort after Search for Assending was worked as expected")
  });

  test('10. Verify User Name Sort after Search for Descending', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await page.waitForTimeout(3000);
    await adminPage.fillExistingAdminSearchBar(testData.existingAdminSearchBar);
    await page.waitForResponse(/admin-users/);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    await page.waitForTimeout(500);
    await adminPage.clickUserNameSortButton();
    await page.waitForResponse(/admin-users/);
    await page.waitForTimeout(5000);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.searchUserInList });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
    const values = await page.locator('//tbody/tr/td[1]//span').allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
    console.log("User Name Sort after Search for Descending was worked as expected")
  });
});
