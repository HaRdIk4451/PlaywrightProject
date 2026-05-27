# Playwright PartnerPortal

Automated end-to-end test suite for the **PartnerPortal** application, built with [Playwright](https://playwright.dev/) and TypeScript. The project follows the **Page Object Model (POM)** pattern for clean, maintainable, and scalable test automation.

---

## Prerequisites

| Requirement | Version |
|---|---|
| [Node.js](https://nodejs.org/) | v18 or higher |
| npm | Bundled with Node.js |
| Google Chrome | Latest stable |

---

## Setup

### 1. Install Dependencies

```sh
npm install
```

### 2. Install Playwright Browsers

```sh
npx playwright install
```

### 3. Configure Credentials & Environment

| File | Purpose |
|---|---|
| `utils/test-data.ts` | Static credentials (email, password, TOTP secret), search terms, and Faker-generated data factories (`AddPartnerProfileData`, `ContactInfoData`) |
| `config/env.ts` | Base URL and environment variables |

> **Note:** Update `utils/test-data.ts` with valid credentials before running any tests.

---

## Running the Tests

### Run all tests

```sh
npx playwright test
```

### Run all tests with Allure report (clean + run + serve)

```sh
npm run test:allure
```

### Run tests for a specific feature

```sh
# Auth / MFA login tests
npx playwright test tests/auth/mfa-login.spec.ts

# Partner management tests (list, search, view)
npx playwright test tests/Partners/my-partners.spec.ts

# Partner create / update tests
npx playwright test tests/Partners/create-partner.spec.ts

# Partner Users tests
npx playwright test tests/PartnerUsers/partner-users-create.spec.ts

# Admin tests
npx playwright test tests/Admin/admin-create.spec.ts
npx playwright test tests/Admin/admin-list.spec.ts

# Organisation tests (Admin view)
npx playwright test tests/Organisation/organisation-admin.spec.ts

# Organisation tests (Partner view)
npx playwright test tests/Organisation/organisation-partner.spec.ts
```

### Run tests for a specific project

```sh
# Main app tests (authenticated Chrome session)
npx playwright test --project=chrome

# Auth tests only (unauthenticated)
npx playwright test --project=auth-tests
```

### Run tests in headed mode (visible browser)

```sh
npx playwright test --headed
```

### Debug a specific test

```sh
npx playwright test --debug tests/Partners/my-partners.spec.ts
```

### View the Playwright HTML report

```sh
npx playwright show-report
```

### Serve the Allure report

```sh
allure serve allure-results
```

---

## npm Scripts

| Script | Description |
|---|---|
| `npm run clean:allure` | Deletes `allure-results` and `allure-report` directories |
| `npm run test:allure` | Cleans allure data, runs all tests, then opens the Allure report |

---

## Project Structure

```text
├── config/                          # Environment and global configuration
│   └── env.ts                       # Base URL and env vars
├── constants/                       # Application constants
│   └── routes.ts                    # Route definitions
├── fixtures/                        # Custom Playwright fixtures
│   └── base.fixture.ts              # Composes all page objects for test reuse
├── pages/                           # Page Object Models (POM)
│   ├── base.page.ts                 # Shared base class
│   ├── login.page.ts                # Login page interactions
│   ├── mfa.page.ts                  # MFA / TOTP page interactions
│   ├── admin.page.ts                # Admin management page
│   ├── create-partner.page.ts       # Partner create & update flows
│   ├── my-partners.page.ts          # Partner list, search, and view
│   ├── organisation.page.ts         # Organisation list, search, sort, and actions
│   └── partner-users.page.ts        # Partner users management
├── tests/                           # Test specifications grouped by feature
│   ├── auth/
│   │   └── mfa-login.spec.ts        # Login and MFA authentication tests
│   ├── Admin/
│   │   ├── admin-create.spec.ts     # Admin user creation tests
│   │   └── admin-list.spec.ts       # Admin user list tests
│   ├── Organisation/
│   │   ├── organisation-admin.spec.ts   # Organisation tests (Admin perspective)
│   │   └── organisation-partner.spec.ts # Organisation tests (Partner perspective)
│   ├── PartnerUsers/
│   │   └── partner-users-create.spec.ts # Partner user creation tests
│   └── Partners/
│       ├── create-partner.spec.ts   # Partner creation and update tests
│       └── my-partners.spec.ts      # Partner list, search, and view tests
├── utils/                           # Shared helpers and test data
│   ├── test-data.ts                 # Typed credentials & Faker data factories
│   └── totp.util.ts                 # TOTP code generation helper (otplib)
├── auth.setup.ts                    # Global auth setup — creates storageState
├── playwright.config.ts             # Playwright configuration
└── package.json                     # Dependencies and npm scripts
```

---

## Playwright Projects (playwright.config.ts)

| Project | Description | Auth |
|---|---|---|
| `setup` | Runs `auth.setup.ts` once to log in and save browser session | None |
| `auth-tests` | Runs unauthenticated auth tests (login, MFA flows) | None |
| `chrome` | Runs all main application tests using saved authenticated session | `playwright/.auth/user.json` |

> Cross-browser projects (Chromium, Firefox, WebKit) are pre-configured and can be enabled by uncommenting the relevant sections in `playwright.config.ts`.

---

## Test Suite Overview

| Suite | File(s) | # Tests (approx.) |
|---|---|---|
| Auth / MFA Login | `tests/auth/mfa-login.spec.ts` | ~5 |
| Admin – Create | `tests/Admin/admin-create.spec.ts` | ~5 |
| Admin – List | `tests/Admin/admin-list.spec.ts` | ~8 |
| Organisation – Admin | `tests/Organisation/organisation-admin.spec.ts` | 18 |
| Organisation – Partner | `tests/Organisation/organisation-partner.spec.ts` | 18 |
| Partner Users – Create | `tests/PartnerUsers/partner-users-create.spec.ts` | ~5 |
| Partners – My Partners | `tests/Partners/my-partners.spec.ts` | ~10 |
| Partners – Create/Update | `tests/Partners/create-partner.spec.ts` | ~8 |

---

## Technologies Used

| Library | Version | Purpose |
|---|---|---|
| [@playwright/test](https://playwright.dev/) | ^1.60.0 | Core E2E testing framework |
| [TypeScript](https://www.typescriptlang.org/) | via @types/node | Type-safe test development |
| [@faker-js/faker](https://fakerjs.dev/) | ^10.3.0 | Generating dynamic test data |
| [otplib](https://github.com/yeojz/otplib) | ^13.3.0 | TOTP (MFA code) generation |
| [dotenv](https://github.com/motdotla/dotenv) | ^17.3.1 | Environment variable management |
| [allure-playwright](https://allurereport.org/) | ^3.8.0 | Rich HTML test reporting |
| [allure-commandline](https://allurereport.org/) | ^2.41.0 | Allure CLI for serving reports |

---

## Design Patterns

- **Page Object Model (POM):** All UI interactions are encapsulated in `pages/` classes. Test files only contain behaviour-level assertions — no raw locators.
- **Custom Fixtures:** `fixtures/base.fixture.ts` extends Playwright's base `test` with all page objects, providing them as named parameters to every spec file.
- **Global Auth Setup:** `auth.setup.ts` performs a single login before the test run and saves the browser storage state to `playwright/.auth/user.json`. All main app tests reuse this session, avoiding repeated logins.
- **Typed Test Data:** `utils/test-data.ts` uses `as const` for static credentials and Faker factory functions for dynamic data generation (partner profiles, contact info, etc.).
- **TOTP Utility:** `utils/totp.util.ts` generates time-based one-time passwords using `otplib`, enabling fully automated MFA login flows.

---

## Reporting

This project uses **Allure** for rich test reporting with step-level details, screenshots on failure, and video traces.

```sh
# Run tests and open Allure report in one command
npm run test:allure

# Or manually:
npx playwright test
allure serve allure-results
```

Screenshots and video recordings are captured automatically on test failure (`playwright.config.ts`):
- **Screenshots:** `only-on-failure`
- **Video:** `retain-on-failure`
- **Traces:** `on-first-retry`

---

## CI Behaviour

When the `CI` environment variable is set, the configuration automatically:
- Sets `workers: 1` for sequential, stable execution
- Sets `retries: 2` to handle transient failures
- Forbids `test.only` to prevent accidental focused runs
