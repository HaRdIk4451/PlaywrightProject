import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('7. Test Case for Partner Users List', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
  });

  test('1. Verify Partner Users page loads successfully', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await expect(page).toHaveURL(/partner/, { timeout: 60000 });
  });

  test('2. Verify Add Partner User side panel opens successfully', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickAddPartnerUserButton();
    await expect(page.locator(':text-is("Add Partner User")')).toHaveText('Add Partner User');
  });

  test('3. Verify User Deactivate button', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUserActionBtn();
    await page.waitForTimeout(4000);
    await partnerUsersPage.clickUserDeactivateButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUserDeactivateConfirmButton();
     await expect(page.locator("//div[@id='toast-container']")).toHaveText('Success User deactivated successfully');
  });

  test('4. Verify Search User In Partner User List', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.fillSearchUserInList(testData.searchUserInList);
    await page.waitForResponse(/partner-users/);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.searchUserInList });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
  });

  test('5. Verify Username Ascending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUsernameSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[1]//span").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
  });

  test('6. Verify Username Descending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUsernameSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUsernameSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[1]//span").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    expect(values).toEqual(sorted);
  });

  test('7. Verify Partner Name Ascending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickPartnerNameSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[2]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    expect(values).toEqual(sorted);
  });

  test('8. Verify Partner Name Descending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickPartnerNameSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickPartnerNameSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[2]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('9. Verify Designation Ascending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickDegignationSortButton();
    await page.waitForResponse(/partner-users/);
    await page.waitForTimeout(3000);
    const values = await page.locator("//tbody/tr/td[3]").allTextContents();
     const sorted = [...values].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('10. Verify Descending Designation Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickDegignationSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickDegignationSortButton();
    await page.waitForResponse(/partner-users/);
    await page.waitForTimeout(3000);
    const values = await page.locator("//tbody/tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => b.toLowerCase().localeCompare(a.toLowerCase()));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('10. Verify Descending Designation Sorting', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickDegignationSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickDegignationSortButton();
    await page.waitForResponse(/partner-users/);
    await page.waitForTimeout(3000);
    const values = await page.locator("//tbody/tr/td[3]").allTextContents();
    const sorted = [...values].sort((a, b) => b.toLowerCase().localeCompare(a.toLowerCase()));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('11. Verify Ascending Role Sorting', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickRoleSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[4]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('12. Verify Descending Role Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickRoleSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickRoleSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[4]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a, undefined, { sensitivity: 'base' }));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('13. Verify Status Ascending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickStatusSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => a.localeCompare(b));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('14. Verify Status Descending Sort', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickStatusSortButton();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickStatusSortButton();
    await page.waitForResponse(/partner-users/);
    const values = await page.locator("//tbody/tr/td[5]").allTextContents();
    const sorted = [...values].sort((a, b) => b.localeCompare(a));
    console.log(values);
    console.log(sorted);
    expect(values).toEqual(sorted);
  });

  test('15. Verify Send Invitation Button', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUserActionBtn();
    await page.waitForTimeout(4000);
    await partnerUsersPage.clickSendInvitationButton();
    await page.waitForTimeout(3000);
    await expect(page.locator('#toast-container')).toHaveText('Success User Invitation sent successfully');
  });

  test('16. Verify Reset Password Button', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUserActionBtn();
    await page.waitForTimeout(4000);
    await partnerUsersPage.clickResetPasswordButton();
    await page.waitForTimeout(3000);
    await expect(page.locator('.p-dialog-header')).toHaveText('Reset Password');
  });

  test('17. Verify Update Details Button', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await page.waitForTimeout(3000);
    await partnerUsersPage.clickUserActionBtn();
    await page.waitForTimeout(4000);
    await partnerUsersPage.clickUpdateDetailsButton();
    await page.waitForTimeout(3000);
    await expect(page.locator('.p-drawer-title')).toHaveText('Update Details');
  });
});