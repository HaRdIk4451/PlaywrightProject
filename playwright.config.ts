import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Global timeout per test
  timeout: 200000,

  // Run tests in parallel where possible
  fullyParallel: true,

  // Fail CI if test.only exists
  forbidOnly: !!process.env.CI,

  // Retry only in CI
  retries: process.env.CI ? 2 : 1,

  // Use single worker in CI for stability
  workers: process.env.CI ? 1 : undefined,

  // Reporters
  reporter: [
    ['line'],
    ['allure-playwright'],
  ],

  // Shared settings for all projects
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 70000,
  },

  projects: [
    // =========================================================
    // 1. AUTH SETUP PROJECT
    // =========================================================
    // Runs once before authenticated projects
    // Creates storage state file after login
    // =========================================================
    {
      name: 'setup',

      testDir: '.',

      // Match setup file only
      testMatch: /auth\.setup\.ts/,

      // Keep setup sequential for reliability
      fullyParallel: true,

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },

    // =========================================================
    // 2. AUTH TESTS PROJECT
    // =========================================================
    // Login / MFA / Forgot Password tests
    // Must use a fresh browser session
    // No storageState here
    // =========================================================
    {
      name: 'auth-tests',

      testDir: './tests/auth',

      // Ignore specs you do not want here
      testIgnore: '**/mfa-login.spec.ts',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },

      // No dependency on setup
      // No storageState intentionally
    },

    // =========================================================
    // 3. MAIN APPLICATION TESTS
    // =========================================================
    // Uses authenticated session from setup project
    // Excludes auth folder completely
    // =========================================================
    {
      name: 'chrome',

      testIgnore: '**/auth/**',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',

        // Reuse authenticated session
        storageState: 'playwright/.auth/user.json',
      },

      // Run setup first
      dependencies: ['setup'],
    },

    // =========================================================
    // OPTIONAL CROSS-BROWSER PROJECTS
    // =========================================================

    // {
    //   name: 'chromium',
    //
    //   testIgnore: '**/auth/**',
    //
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //
    //   dependencies: ['setup'],
    // },

    // {
    //   name: 'firefox',
    //
    //   testIgnore: '**/auth/**',
    //
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //
    //   dependencies: ['setup'],
    // },

    // {
    //   name: 'webkit',
    //
    //   testIgnore: '**/auth/**',
    //
    //   use: {
    //     ...devices['Desktop Safari'],
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //
    //   dependencies: ['setup'],
    // },
  ],
});