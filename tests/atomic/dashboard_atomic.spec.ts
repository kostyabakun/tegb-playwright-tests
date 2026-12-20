import { test } from "@playwright/test";
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { TEGB_CONFIG } from "../../src/config/tegb_config.ts";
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

  test("Dashboard sections and static elements are visible with expected texts", async () => {
    await test.step("Verify header elements and static texts", async () => {
      await dashboardPage.expectHeaderStaticElements();
    });

    await test.step("Verify left menu items and static texts", async () => {
      await dashboardPage.expectSidebarStaticElements();
    });

    await test.step("Verify profile section headings and fields", async () => {
      await dashboardPage.expectProfileSectionStaticElements();
    });

    await test.step("Verify accounts section headings and account row", async () => {
      await dashboardPage.expectAccountsSectionStaticElements();
    });

    await test.step("Verify footer visibility and static text", async () => {
      await dashboardPage.expectFooterStaticElements();
    });
  });

  test("Clicking logout redirects to login page", async () => {
    await dashboardPage
      .clickLogout()
      .then((login) => login.expectLoginPageVisible());
  });
});
