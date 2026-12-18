import { test, expect } from "@playwright/test";
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { TEGB_CONFIG, TEGB_TEXTS } from "../../src/config/tegb_config.ts";
import { DashboardPage } from "../../src/pages/tegb/dashboard_page.ts";
import { LoginPage } from "../../src/pages/tegb/login_page.ts";
import { createUniqueUser } from "../../src/utils/test_data.ts";

test.describe("TEG#B Dashboard Atomic Tests", () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page, request }) => {
    const user = createUniqueUser();
    const tegbApi = new TegbApi(request);
    await tegbApi.setupUserWithAccount(
      user.username,
      user.password,
      user.email,
      TEGB_CONFIG.defaultInitialBalance,
    );

    const loginPage = new LoginPage(page);
    dashboardPage = await loginPage
      .open()
      .then((login) => login.loginSuccessfully(user.username, user.password));
  });

  test("Header elements are visible and contain expected static texts", async () => {
    await expect(dashboardPage.header).toBeVisible();
    await expect(dashboardPage.logoImg).toBeVisible();
    await expect(dashboardPage.appTitle).toBeVisible();
    await expect(dashboardPage.appTitle).toHaveText(TEGB_TEXTS.header.appTitle);
    await expect(dashboardPage.logoutButton).toBeVisible();
    await expect(dashboardPage.logoutButton).toHaveText(
      TEGB_TEXTS.header.logoutButton,
    );
  });

  test("Clicking logout redirects to login page", async () => {
    const loginPage = await dashboardPage.clickLogout();
    await expect(loginPage.loginPageContainer).toBeVisible();
  });

  test("Left menu items are visible and contain expected static texts", async () => {
    await expect(dashboardPage.sidebar).toBeVisible();
    await expect(dashboardPage.sidebarNav).toBeVisible();

    await expect(dashboardPage.menuHome).toBeVisible();
    await expect(dashboardPage.menuHome).toContainText(TEGB_TEXTS.sidebar.home);

    await expect(dashboardPage.menuAccounts).toBeVisible();
    await expect(dashboardPage.menuAccounts).toContainText(
      TEGB_TEXTS.sidebar.accounts,
    );

    await expect(dashboardPage.menuTransactions).toBeVisible();
    await expect(dashboardPage.menuTransactions).toContainText(
      TEGB_TEXTS.sidebar.transactions,
    );

    await expect(dashboardPage.menuSupport).toBeVisible();
    await expect(dashboardPage.menuSupport).toContainText(
      TEGB_TEXTS.sidebar.support,
    );
  });

  test("Profile section is visible with expected static headings and fields", async () => {
    await expect(dashboardPage.profileSection).toBeVisible();
    await expect(dashboardPage.profileDetailsTitle).toHaveText(
      TEGB_TEXTS.profile.title,
    );
    await expect(dashboardPage.toggleEditProfileButton).toBeVisible();
    await expect(dashboardPage.toggleEditProfileButton).toHaveText(
      TEGB_TEXTS.profile.editButton,
    );
    await expect(dashboardPage.profileNameText).toBeVisible();
    await expect(dashboardPage.profileSurnameText).toBeVisible();
    await expect(dashboardPage.profileEmailText).toBeVisible();
    await expect(dashboardPage.profilePhoneText).toBeVisible();
    await expect(dashboardPage.profileAgeText).toBeVisible();
  });

  test("Accounts section is visible with expected headings and account row", async () => {
    await expect(dashboardPage.accountsSection).toBeVisible();
    await expect(dashboardPage.accountsTitle).toHaveText(
      TEGB_TEXTS.accounts.title,
    );
    await expect(dashboardPage.addAccountButton).toBeVisible();
    await expect(dashboardPage.addAccountButton).toHaveText(
      TEGB_TEXTS.accounts.addAccountButton,
    );
    await expect(dashboardPage.accountsTable).toBeVisible();
    await expect(dashboardPage.accountNumberHeading).toHaveText(
      TEGB_TEXTS.accounts.numberHeading,
    );
    await expect(dashboardPage.accountBalanceHeading).toHaveText(
      TEGB_TEXTS.accounts.balanceHeading,
    );
    await expect(dashboardPage.accountTypeHeading).toHaveText(
      TEGB_TEXTS.accounts.typeHeading,
    );
    await expect(dashboardPage.firstAccountRow).toBeVisible();
  });

  test("Footer is visible with expected static text", async () => {
    await expect(dashboardPage.footer).toBeVisible();
    await expect(dashboardPage.footer).toHaveText(TEGB_TEXTS.footer);
  });
});
