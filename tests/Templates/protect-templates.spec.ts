import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.beforeEach(async ({ page }) => {
  await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
});
test.describe('10. Test Case for PROTECT User Policies', () => {
  
  test('1. Verify PROTECT User Policies Opens Successfully', async ({ protectTemplatesPage, page }) => {
    await protectTemplatesPage.clickProtectSideMenu();
    await expect(page).toHaveURL(/protect/, { timeout: 60000 });
  });

  test('2. Verify PROTECT User Policies Search Functionality', async ({ protectTemplatesPage, page }) => {
    await protectTemplatesPage.clickProtectSideMenu();
    await protectTemplatesPage.searchInput(testData.protectUserPolicySearchBar);
    await page.waitForResponse(/user-policies/);
    const matchingRows = page.locator("//tbody[contains(@class,'p-datatable-tbody')]//tr").filter({ hasText: testData.protectUserPolicySearchBar });
    await expect(matchingRows.first()).toBeVisible();
    console.log('Matching rows found:', await matchingRows.count());
  });

  test('3. Verify PROTECT User Policies Edit Functionality', async ({ protectTemplatesPage, page }) => {
    await protectTemplatesPage.clickProtectSideMenu();
    await protectTemplatesPage.clickEditUserPolicyActionBtn();
    await expect(page).toHaveURL(/update/, { timeout: 60000 });
  });

  test('4. Verify PROTECT User Policies Delete Functionality', async ({ protectTemplatesPage, page }) => {
    await protectTemplatesPage.clickProtectSideMenu();
    await protectTemplatesPage.clickDeleteUserPolicyActionBtn();
    await page.waitForTimeout(2000);
    await expect(page.locator("//div[@role='alertdialog']")).toBeVisible();
  });

});

