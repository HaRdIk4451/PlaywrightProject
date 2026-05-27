import { test, expect } from '../../fixtures/base.fixture';
import { AddPartnerProfileData, ContactInfoData } from '../../utils/test-data';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';

test.describe('6. Test Case for Creating Partner', () => {

  test.beforeEach(async ({ page, createUpdatePartnerPage }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
    await createUpdatePartnerPage.clickMyPartnersSideMenu();
  });

  test('1. Verify Add Partner Button Redirects to Create Partner Page', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.clickAddPartnerButton();
    await expect(page).toHaveURL(/add/, { timeout: 60000 });
    console.log("Add Partner Button Redirects to Create Partner Page")
  });

  test('2. Verify Navigating to Other tabs without filling required fields', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.clickAddPartnerButton();
    await createUpdatePartnerPage.clickContactInfoTab();
    await expect(page.locator('div.toast-top-right.toast-container')).toContainText('Please fill all required fields');
    await createUpdatePartnerPage.clickSelectProductsTab();
    await expect(page.locator('div.toast-top-right.toast-container')).toContainText('Please fill all required fields');
    await createUpdatePartnerPage.clickReviewAndActivateTab();
    await expect(page.locator('div.toast-top-right.toast-container')).toContainText('Please fill all required fields');
    console.log("Navigating to Other tabs without filling required fields")
  });

  test('3. Verify Adding Partner with Valid Data', async ({ createUpdatePartnerPage, page }) => {
    const partnerData = AddPartnerProfileData();
    await createUpdatePartnerPage.clickAddPartnerButton();
    await createUpdatePartnerPage.partnerName(partnerData);
    await createUpdatePartnerPage.partnerType();
    await createUpdatePartnerPage.partnerCountry(partnerData);
    await createUpdatePartnerPage.partnerCity(partnerData);
    await createUpdatePartnerPage.partnerAddress(partnerData);
    await createUpdatePartnerPage.partnerWebsite(partnerData);
    await createUpdatePartnerPage.partnerCountryCode(partnerData);
    await createUpdatePartnerPage.partnerPhone(partnerData);
    await createUpdatePartnerPage.partnerLogo();
    await createUpdatePartnerPage.clickNextButton();
    await page.locator("div[class='mb-3'] h5").waitFor({ state: 'visible', timeout: 60000 });
    await expect(page.locator("div[class='mb-3'] h5")).toContainText('Contact');
    console.log("Adding Partner with Valid Data")
  });

  test('4. Verify Adding Contact Details with Valid Data', async ({ createUpdatePartnerPage, page }) => {
    const contactData = ContactInfoData();
    await createUpdatePartnerPage.fillPartnerProfile(createUpdatePartnerPage);
    await createUpdatePartnerPage.contactName(contactData);
    await createUpdatePartnerPage.contactEmail(contactData);
    await createUpdatePartnerPage.contactCountryCode(contactData);
    await createUpdatePartnerPage.contactPhone(contactData);
    await createUpdatePartnerPage.contactDesignation(contactData);
    await createUpdatePartnerPage.contactDepartment();
    await createUpdatePartnerPage.primaryContact();
    await createUpdatePartnerPage.contactTabAddButton();
    await createUpdatePartnerPage.contactTabNextButton();
    await expect(page.locator('span.badge-active')).toContainText('Step 3');
    console.log("Adding Contact Details with Valid Data")
  });

  test('5. Verify Adding Multiple Contact Details Using For Loop', async ({ createUpdatePartnerPage, page }) => {
    const multipleContacts = Array.from({ length: 3 }, () => ContactInfoData());
    await createUpdatePartnerPage.fillPartnerProfile(createUpdatePartnerPage);
    for (const contact of multipleContacts) {
      await createUpdatePartnerPage.contactName(contact);
      await createUpdatePartnerPage.contactEmail(contact);
      await createUpdatePartnerPage.contactCountryCode(contact);
      await createUpdatePartnerPage.contactPhone(contact);
      await createUpdatePartnerPage.contactDesignation(contact);
      await createUpdatePartnerPage.contactDepartment();
      await createUpdatePartnerPage.contactTabAddButton();
    }
    const finalContact = ContactInfoData();
    await createUpdatePartnerPage.contactName(finalContact);
    await createUpdatePartnerPage.contactEmail(finalContact);
    await createUpdatePartnerPage.contactCountryCode(finalContact);
    await createUpdatePartnerPage.contactPhone(finalContact);
    await createUpdatePartnerPage.contactDesignation(finalContact);
    await createUpdatePartnerPage.contactDepartment();
    await createUpdatePartnerPage.primaryContact();
    await createUpdatePartnerPage.contactTabAddButton();
    await createUpdatePartnerPage.contactTabNextButton();
    await expect(page.locator('span.badge-active')).toContainText('Step 3');
    console.log("Adding Multiple Contact Details Using For Loop")
  });

  test('6. Verify Selecting Discover in Products', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithDiscover(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    console.log("Adding All Tabs with Selecting Discover")
  });

  test('7. Verify Selecting Protect in Products', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithProtect(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    console.log("Adding All Tabs with Selecting Protect")
  });

  test('8. Verify Selecting Insight in Products', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithInsight(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    console.log("Adding All Tabs with Selecting Insight")
  });

  test('9. Verify Selecting Product with Both Discover and Protect', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithDiscoverAndProtect(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').first()).toContainText('PROTECT');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').last()).toContainText('DISCOVER');
    console.log("Adding All Tabs with Selecting Both Discover and Protect")
  });

  test('10. Verify Selecting Product with Both Discover and Insight', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithDiscoverAndInsight(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').first()).toContainText('DISCOVER');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').last()).toContainText('INSIGHT');
    console.log("Adding All Tabs with Selecting Both Discover and Insight")
  })

  test('11. Verify Selecting Product with Both Protect and Insight', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithProtectAndInsight(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').first()).toContainText('PROTECT');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').last()).toContainText('INSIGHT');
    console.log("Adding All Tabs with Selecting Both Protect and Insight")
  })

  test('12. Verify Selecting Product with All Discover, Protect and Insight', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithAllProducts(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').first()).toContainText('PROTECT');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').nth(1)).toContainText('DISCOVER');
    await expect(page.locator('div.product-summary-item.mb-3.pb-3.ng-star-inserted').last()).toContainText('INSIGHT');
    console.log("Adding All Tabs with Selecting All Discover, Protect and Insight")
  })

  test('13. Verify Review and Activate Tab', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithAllProducts(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await createUpdatePartnerPage.reviewAndActivateNext();
    await expect(page.locator('#toast-container')).toHaveText('Success Partner created successfully');
  });

  test('14. Verify Review where Edit Button Redirects to Respective Tabs', async ({ createUpdatePartnerPage, page }) => {
    await createUpdatePartnerPage.fillPartnerAndContactInfo(createUpdatePartnerPage);
    await createUpdatePartnerPage.fillProductsWithAllProducts(createUpdatePartnerPage);
    await expect(page.locator('span.badge-active')).toContainText('Step 4');
    await createUpdatePartnerPage.reviewAndActivatePartnerProfileEdit();
    await expect(page.locator('span.badge-active')).toContainText('Step 1');
    await page.locator('span:has-text("Step 4")').click();
    await createUpdatePartnerPage.reviewAndActivateContactInfoEdit();
    await expect(page.locator('span.badge-active')).toContainText('Step 2');
    await page.locator('span:has-text("Step 4")').click();
    await createUpdatePartnerPage.reviewAndActivateSelectProductsEdit();
    await expect(page.locator('span.badge-active')).toContainText('Step 3');
    await page.locator('span:has-text("Step 4")').click();
  });
});