import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('8. Test Case for Creating Partner Users', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
  });

  test('1. Verify Mandatory fields validation for Creating Partner', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await partnerUsersPage.clickAddPartnerUserButton();
    await partnerUsersPage.clickCreateBtn();
    await expect(page.locator('span.text-danger.ng-star-inserted').first()).toHaveText('Partner is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').nth(1)).toHaveText('Name is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').nth(2)).toHaveText('Email is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').nth(3)).toHaveText('Country Code is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').last()).toHaveText('Partner Role is required');
  });

  test('2. Verify creating Partner User with Valid fields', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await partnerUsersPage.clickAddPartnerUserButton();
    await page.waitForTimeout(500);
    await partnerUsersPage.clickPartnerDropdown();
    await partnerUsersPage.fillPartnerSearchBar(testData.partnerUsersSearchBar);
    await page.waitForTimeout(500);
    await partnerUsersPage.clickPartnerClickOption();
    await partnerUsersPage.fillPartnerNameField(testData.partnerUsersNameField);
    await partnerUsersPage.fillPartnerEmailField(testData.partnerUsersEmailField);
    await partnerUsersPage.clickPartnerCountryCodeDropdown();
    await partnerUsersPage.fillPartnerCountryCodeSearchBar(testData.partnerUsersCountryCodeSearchBar);
    await partnerUsersPage.selectPartnerCountryCode();
    await partnerUsersPage.fillPartnerPhoneNumberField(testData.partnerUsersPhoneNumberField);
    await partnerUsersPage.fillPartnerDesignationField(testData.partnerUsersDesignation);
    await partnerUsersPage.clickPartnerRoleDropdown();
    await partnerUsersPage.selectPartnerRoleUser();
    await partnerUsersPage.clickCreateBtn();
    await expect(page.locator('#toast-container')).toHaveText(' Success  User created successfully ');
  });

  test('3. Verify creating Partner User with Invalid Input in All Fields', async ({ partnerUsersPage, page }) => {
    await partnerUsersPage.clickPartnerUsersSideMenu();
    await partnerUsersPage.clickAddPartnerUserButton();
    await page.waitForTimeout(500);
    await partnerUsersPage.clickPartnerDropdown();
    await partnerUsersPage.fillPartnerSearchBar(testData.partnerUsersSearchBar);
    await page.waitForTimeout(500);
    await partnerUsersPage.clickPartnerClickOption();
    await partnerUsersPage.fillPartnerNameField(testData.invalidPartnerUsersNameField);
    await partnerUsersPage.fillPartnerEmailField(testData.invalidEmailFormat);
    await partnerUsersPage.clickPartnerCountryCodeDropdown();
    await partnerUsersPage.fillPartnerCountryCodeSearchBar(testData.partnerUsersCountryCodeSearchBar);
    await partnerUsersPage.selectPartnerCountryCode();
    await partnerUsersPage.fillPartnerPhoneNumberField(testData.invalidPartnerUsersPhoneNumberField);
    await partnerUsersPage.fillPartnerDesignationField(testData.partnerUsersDesignation);
    await partnerUsersPage.clickPartnerRoleDropdown();
    await partnerUsersPage.selectPartnerRoleUser();
    await partnerUsersPage.clickCreateBtn();
    await expect(page.locator("//span[@class='text-danger ng-star-inserted']").first()).toHaveText('Invalid format');
    await expect(page.locator("//span[@class='text-danger ng-star-inserted']").nth(1)).toHaveText('Invalid format');
    await expect(page.locator("//span[@class='text-danger ng-star-inserted']").nth(2)).toHaveText('Invalid phone number');
  });
});
