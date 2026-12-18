import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { TEGB_CONFIG } from "../../src/config/tegb_config.ts";
import { ProfileData } from "../../src/pages/tegb/dashboard_page.ts";
import { LoginPage } from "../../src/pages/tegb/login_page.ts";
import { createUniqueUser } from "../../src/utils/test_data.ts";

test.describe("TEG#B E2E Tests", () => {
  test("Register via frontend, create bank account via API, update profile, verify account, and logout", async ({
    page,
    request,
  }) => {
    const user = createUniqueUser();
    const deposit = TEGB_CONFIG.defaultInitialBalance;
    const profile: ProfileData = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: user.email,
      phone: faker.string.numeric(9),
      age: String(faker.number.int({ min: 18, max: 90 })),
    };

    const loginPage = new LoginPage(page);
    const tegbApi = new TegbApi(request);

    // 1. Register a new user via frontend
    await loginPage
      .open()
      .then((login) => login.goToRegister())
      .then((register) =>
        register.registerUser(user.username, user.password, user.email),
      );

    // 2. Create a bank account for the user via API
    const accessToken = await tegbApi.getAccessToken(
      user.username,
      user.password,
    );
    const accountResponse = await tegbApi.createAccount(
      accessToken,
      deposit,
      TEGB_CONFIG.defaultAccountType,
    );
    expect(accountResponse.status(), "Create account API should return 201").toBe(
      201,
    );

    // 3. Log in via frontend with the newly created user
    const dashboardPage = await loginPage.loginSuccessfully(
      user.username,
      user.password,
    );

    // 4. Fill and save profile
    await dashboardPage.updateProfile(profile);

    // 5. Verify saved profile data
    await expect(dashboardPage.profileNameText).toContainText(
      profile.firstName,
    );
    await expect(dashboardPage.profileSurnameText).toContainText(
      profile.lastName,
    );
    await expect(dashboardPage.profileEmailText).toContainText(profile.email);
    await expect(dashboardPage.profilePhoneText).toContainText(profile.phone);
    await expect(dashboardPage.profileAgeText).toContainText(profile.age);

    // 6. Verify new bank account visibility and balance
    await expect(dashboardPage.firstAccountRow).toBeVisible();
    await expect(dashboardPage.accountBalanceCell).toHaveText(
      `${deposit.toFixed(2)} Kč`,
    );
    await expect(dashboardPage.accountTypeCell).toHaveText(
      TEGB_CONFIG.defaultAccountType,
    );

    // 7. Logout
    const loggedOutPage = await dashboardPage.clickLogout();
    await expect(loggedOutPage.loginPageContainer).toBeVisible();
  });
});
