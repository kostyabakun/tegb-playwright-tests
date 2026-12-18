import { test, expect } from "@playwright/test";
import accountBalances from "../../assets/ddt/account_balances.json" with { type: "json" };
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { LoginPage } from "../../src/pages/tegb/login_page.ts";
import { createUniqueUser } from "../../src/utils/test_data.ts";

interface BalanceTestCase {
  label: string;
  balance: number;
}

test.describe("TEG#B Data-Driven Balance Tests", () => {
  for (const testCase of accountBalances as BalanceTestCase[]) {
    test(`Should display account balance for ${testCase.label} (${testCase.balance})`, async ({
      page,
      request,
    }) => {
      test.fail(
        Math.abs(testCase.balance) >= 100_000_000,
        "Known backend bug: POST /tegb/accounts/create returns 500 for 9-digit balances",
      );

      const user = createUniqueUser();
      const tegbApi = new TegbApi(request);

      await tegbApi.setupUserWithAccount(
        user.username,
        user.password,
        user.email,
        testCase.balance,
      );

      const loginPage = new LoginPage(page);
      const dashboardPage = await loginPage
        .open()
        .then((login) => login.loginSuccessfully(user.username, user.password));

      await expect(dashboardPage.firstAccountRow).toBeVisible();
      await expect(dashboardPage.accountBalanceCell).toHaveText(
        `${testCase.balance.toFixed(2)} Kč`,
      );
    });
  }
});
