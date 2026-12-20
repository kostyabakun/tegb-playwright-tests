import { test, expect } from "@playwright/test";
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { TEGB_CONFIG } from "../../src/config/tegb_config.ts";
import { ProfileData } from "../../src/pages/tegb/dashboard_page.ts";
import { LoginPage } from "../../src/pages/tegb/login_page.ts";
import { createUniqueUser } from "../../src/utils/test_data.ts";

const VISUAL_PROFILE_DATA: ProfileData = {
  firstName: "Jan",
  lastName: "Novak",
  email: "jan.novak@example.com",
  phone: "123456789",
  age: "30",
};

test.describe("TEG#B Visual Tests", () => {
  test("Filled profile section matches visual baseline", async ({
    page,
    request,
  }) => {
    const user = createUniqueUser();
    const tegbApi = new TegbApi(request);
    await tegbApi.setupUserWithAccount(
      user.username,
      user.password,
      user.email,
      TEGB_CONFIG.defaultInitialBalance,
    );

    const loginPage = new LoginPage(page);
    const dashboardPage = await loginPage
      .open()
      .then((login) => login.loginSuccessfully(user.username, user.password))
      .then((dashboard) => dashboard.updateProfile(VISUAL_PROFILE_DATA))
      .then((dashboard) => dashboard.expectProfileData(VISUAL_PROFILE_DATA));

    await expect(
      dashboardPage.profileSection,
      "Filled profile section should match visual baseline",
    ).toHaveScreenshot("filled-profile-section.png");
  });
});
