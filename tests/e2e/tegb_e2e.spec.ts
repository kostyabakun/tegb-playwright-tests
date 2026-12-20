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
    await test.step("Create bank account via API", async () => {
      const accessToken = await tegbApi.loginAndGetAccessToken(
        user.username,
        user.password,
      );
      const accountResponse = await tegbApi.createAccount(
        accessToken,
        deposit,
        TEGB_CONFIG.defaultAccountType,
      );
      expect(
        accountResponse.status(),
        "Create account API should return 201",
      ).toBe(201);
    });

    // 3–7. Log in, update profile, verify profile & account, and log out
    await loginPage
      .loginSuccessfully(user.username, user.password)
      .then((dashboard) => dashboard.updateProfile(profile))
      .then((dashboard) => dashboard.expectProfileData(profile))
      .then((dashboard) =>
        dashboard.expectAccountDetails(deposit, TEGB_CONFIG.defaultAccountType),
      )
      .then((dashboard) => dashboard.clickLogout())
      .then((login) => login.expectLoginPageVisible());
  });
});
