import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { MfaPage } from '../pages/mfa.page';
import { AdminPage } from '../pages/admin.page';
import { MyPartnersPage } from '../pages/my-partners.page';
import { CreateAndUpdatePartnerPage } from '../pages/create-partner.page';
import { PartnerUsersPage } from '../pages/partner-users.page';
import { OrganisationPage } from '../pages/organisation.page';
import { DataTypeTemplatePage } from '../pages/data-type-template.page';
import { DataTypePage } from '../pages/data-type.page';
import { ProtectTemplatesPage } from '../pages/protect-templates.page';

/**
 * Custom fixture type — one entry per page object.
 * The authenticated storageState is applied at the project level
 * in playwright.config.ts, so every `page` here is already logged in.
 */
type PageFixtures = {
  loginPage: LoginPage;
  mfaPage: MfaPage;
  adminPage: AdminPage;
  myPartnersPage: MyPartnersPage;
  createUpdatePartnerPage: CreateAndUpdatePartnerPage;
  partnerUsersPage: PartnerUsersPage;
  organisationPage: OrganisationPage;
  dataTypeTemplatePage: DataTypeTemplatePage;
  dataTypePage: DataTypePage;
  protectTemplatesPage: ProtectTemplatesPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  mfaPage: async ({ page }, use) => {
    await use(new MfaPage(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  myPartnersPage: async ({ page }, use) => {
    await use(new MyPartnersPage(page));
  },
  createUpdatePartnerPage: async ({ page }, use) => {
    await use(new CreateAndUpdatePartnerPage(page));
  },
  partnerUsersPage: async ({ page }, use) => {
    await use(new PartnerUsersPage(page));
  },
  organisationPage: async ({ page }, use) => {
    await use(new OrganisationPage(page));
  },
  dataTypeTemplatePage: async ({ page }, use) => {
    await use(new DataTypeTemplatePage(page));
  },
  dataTypePage: async ({ page }, use) => {
    await use(new DataTypePage(page));
  },
  protectTemplatesPage: async ({ page }, use) => {
    await use(new ProtectTemplatesPage(page));
  },
});

export { expect } from '@playwright/test';
