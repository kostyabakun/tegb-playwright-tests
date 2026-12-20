import { expect, Locator, Page, test } from "@playwright/test";
import { TEGB_CONFIG } from "../../config/tegb_config.ts";
import { DashboardPage } from "./dashboard_page.ts";
import { RegisterPage } from "./register_page.ts";

/** Page Object for the TEG#B Login page. */
export class LoginPage {
  private readonly page: Page;
  readonly loginPageContainer: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginPageContainer = page.locator('[data-testid="login-page"]');
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.submitButton = page.locator('[data-testid="submit-button"]');
    this.registerButton = page.locator('[data-testid="register-button"]');
  }

  /** Opens the TEG#B login page. */
  async open(): Promise<this> {
    await this.page.goto(TEGB_CONFIG.frontendUrl);
    await this.expectLoginPageVisible();
    return this;
  }

  /** Navigates from the login page to the registration page. */
  async goToRegister(): Promise<RegisterPage> {
    await this.registerButton.click();
    const registerPage = new RegisterPage(this.page);
    await expect(
      registerPage.registrationContainer,
      "Registration page should be visible after clicking Register",
    ).toBeVisible();
    return registerPage;
  }

  /** Fills the username input field. */
  async fillUsername(username: string): Promise<this> {
    await this.usernameInput.fill(username);
    return this;
  }

  /** Fills the password input field. */
  async fillPassword(password: string): Promise<this> {
    await this.passwordInput.fill(password);
    return this;
  }

  /** Submits the login form and verifies the dashboard loads. */
  async clickLogin(): Promise<DashboardPage> {
    await this.submitButton.click();
    const dashboardPage = new DashboardPage(this.page);
    await expect(
      dashboardPage.dashboardLayout,
      "Dashboard layout should be visible after login",
    ).toBeVisible();
    return dashboardPage;
  }

  /** Performs a full login with username and password and returns DashboardPage. */
  async loginSuccessfully(
    username: string,
    password: string,
  ): Promise<DashboardPage> {
    return test.step(`Log in as ${username}`, async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      return this.clickLogin();
    });
  }

  /** Verifies that the login page is visible. */
  async expectLoginPageVisible(): Promise<this> {
    await expect(
      this.loginPageContainer,
      "Login page container should be visible",
    ).toBeVisible();
    return this;
  }
}
