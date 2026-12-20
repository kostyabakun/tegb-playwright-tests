import { Locator, Page, test } from "@playwright/test";
import { LoginPage } from "./login_page.ts";

/** Page Object for the TEG#B Registration page. */
export class RegisterPage {
  private readonly page: Page;
  readonly registrationContainer: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly backToLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registrationContainer = page.locator(
      '[data-testid="registration-page"]',
    );
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.emailInput = page.locator('[data-testid="email-input"]');
    this.submitButton = page.locator('[data-testid="submit-button"]');
    this.backToLoginButton = page.locator(
      '[data-testid="back-to-login-button"]',
    );
  }

  /** Fills the username field on the registration form. */
  async fillUsername(username: string): Promise<this> {
    await this.usernameInput.fill(username);
    return this;
  }

  /** Fills the password field on the registration form. */
  async fillPassword(password: string): Promise<this> {
    await this.passwordInput.fill(password);
    return this;
  }

  /** Fills the email field on the registration form. */
  async fillEmail(email: string): Promise<this> {
    await this.emailInput.fill(email);
    return this;
  }

  /** Submits the registration form and verifies redirect back to the login page. */
  async clickRegister(): Promise<LoginPage> {
    await this.submitButton.click();
    const loginPage = new LoginPage(this.page);
    await loginPage.expectLoginPageVisible();
    return loginPage;
  }

  /** Completes user registration and returns LoginPage. */
  async registerUser(
    username: string,
    password: string,
    email: string,
  ): Promise<LoginPage> {
    return test.step(`Register user ${username} via frontend`, async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.fillEmail(email);
      return this.clickRegister();
    });
  }
}
