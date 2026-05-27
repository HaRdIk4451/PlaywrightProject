import { test, expect } from '../../fixtures/base.fixture';
import { ENV } from '../../config/env';
import { ROUTES } from '../../constants/routes';
import { testData } from '../../utils/test-data';

test.describe('4. Test Case for Admin Creation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${ENV.BASE_URL}${ROUTES.LANDING}`);
  });

  test('1. Verify Creating Admin with Blank fields', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.clickCreateAdminBtn();
    await expect(page.locator('span.text-danger.ng-star-inserted').first()).toHaveText('Name is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').nth(1)).toHaveText('Email is required');
    await expect(page.locator('span.text-danger.ng-star-inserted').last()).toHaveText('Country Code is required');
    console.log("Blank fields error message was shown as expected")
  });

  test('2. Verify Creating Admin with Valid fields', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.fillAdminNameField(testData.adminNameField);
    await adminPage.fillAdminEmailField(testData.adminEmailField);
    await adminPage.clickAdminCountryCodeDropdown();
    await adminPage.fillAdminCountryCodeSearchBar(testData.adminCountryCodeSearchBar);
    await adminPage.selectAdminCountryCode();
    await adminPage.fillAdminPhoneNumberField(testData.adminPhoneNumberField);
    await adminPage.clickCreateAdminBtn();
    await expect(page.locator('#toast-container')).toHaveText(' Success  Admin created successfully ');
    console.log("Admin User was Created Successfully")
  });

  test('3. Verify creating Admin with Existing Email', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.fillAdminNameField(testData.adminNameField);
    await adminPage.fillAdminEmailField(testData.existingAdminEmail);
    await adminPage.clickAdminCountryCodeDropdown();
    await adminPage.fillAdminCountryCodeSearchBar(testData.adminCountryCodeSearchBar);
    await adminPage.selectAdminCountryCode();
    await adminPage.fillAdminPhoneNumberField(testData.adminPhoneNumberField);
    await adminPage.clickCreateAdminBtn();
    await expect(page.locator('span.text-danger.ng-star-inserted')).toHaveText('The email has already been taken.');
    console.log("Existing Email error message was shown as expected")
  });

  test('4. Verify creating Admin with Invalid Email Format', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.fillAdminNameField(testData.adminNameField);
    await adminPage.fillAdminEmailField(testData.adminInvalidEmailFormat);
    await adminPage.clickAdminCountryCodeDropdown();
    await adminPage.fillAdminCountryCodeSearchBar(testData.adminCountryCodeSearchBar);
    await adminPage.selectAdminCountryCode();
    await adminPage.fillAdminPhoneNumberField(testData.adminPhoneNumberField);
    await expect(page.locator('span.text-danger.ng-star-inserted').nth(1)).toHaveText('Invalid format');
    console.log("Invalid Email Format error message was shown as expected")
  });

  test('5. Verify creating Admin with 15 digit phone number', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.fillAdminNameField(testData.adminNameField);
    await adminPage.fillAdminEmailField(testData.adminEmailField);
    await adminPage.clickAdminCountryCodeDropdown();
    await adminPage.fillAdminCountryCodeSearchBar(testData.adminCountryCodeSearchBar);
    await adminPage.selectAdminCountryCode();
    await adminPage.fillAdminPhoneNumberField('1234567890123456789');
    await adminPage.clickCreateAdminBtn();
    await expect(page.locator('span.text-danger.ng-star-inserted').last()).toHaveText('Invalid format');
    console.log("Invalid Phone Number error message was shown as expected")
  });

  test('6. Verify creating Admin with Special charactors in name field', async ({ adminPage, page }) => {
    await adminPage.clickAdminSideMenu();
    await adminPage.clickAddAdminUserButton();
    await adminPage.fillAdminNameField('ℳᾍ€₯ᾅ£€ℳ₯ᾅ');
    await adminPage.fillAdminEmailField(testData.adminEmailField);
    await adminPage.clickAdminCountryCodeDropdown();
    await adminPage.fillAdminCountryCodeSearchBar(testData.adminCountryCodeSearchBar);
    await adminPage.selectAdminCountryCode();
    await expect(page.locator('span.text-danger.ng-star-inserted')).toHaveText('Invalid format');
    console.log("Invalid format in name field error message was shown as expected")
  });
});
