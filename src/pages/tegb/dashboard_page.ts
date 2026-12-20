import { expect, Locator, Page, test } from "@playwright/test";
import { TEGB_CONFIG, TEGB_TEXTS } from "../../config/tegb_config.ts";
import { LoginPage } from "./login_page.ts";

export type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: string;
};

/** Page Object for the TEG#B Dashboard page (header, sidebar, profile, accounts). */
export class DashboardPage {
  private readonly page: Page;
  readonly dashboardLayout: Locator;

  // Header
  readonly header: Locator;
  readonly logoImg: Locator;
  readonly appTitle: Locator;
  readonly logoutButton: Locator;

  // Sidebar
  readonly sidebar: Locator;
  readonly sidebarNav: Locator;
  readonly menuHome: Locator;
  readonly menuAccounts: Locator;
  readonly menuTransactions: Locator;
  readonly menuSupport: Locator;

  // Profile Section
  readonly profileSection: Locator;
  readonly profileDetailsTitle: Locator;
  readonly toggleEditProfileButton: Locator;
  readonly profileEditForm: Locator;
  readonly nameInput: Locator;
  readonly surnameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly ageInput: Locator;
  readonly saveChangesButton: Locator;
  readonly profileNameText: Locator;
  readonly profileSurnameText: Locator;
  readonly profileEmailText: Locator;
  readonly profilePhoneText: Locator;
  readonly profileAgeText: Locator;

  // Accounts Section
  readonly accountsSection: Locator;
  readonly accountsTitle: Locator;
  readonly addAccountButton: Locator;
  readonly accountsTable: Locator;
  readonly accountNumberHeading: Locator;
  readonly accountBalanceHeading: Locator;
  readonly accountTypeHeading: Locator;
  readonly firstAccountRow: Locator;
  readonly accountNumberCell: Locator;
  readonly accountBalanceCell: Locator;
  readonly accountTypeCell: Locator;

  // Footer
  readonly footer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardLayout = page.locator('[data-testid="dashboard-layout"]');

    // Header
    this.header = page.locator('[data-testid="dashboard-header"]');
    this.logoImg = page.locator('[data-testid="logo-img"]');
    this.appTitle = page.locator('[data-testid="app-title"]');
    this.logoutButton = page.locator('[data-testid="logout-button"]');

    // Sidebar
    this.sidebar = page.locator('[data-testid="dashboard-sidebar"]');
    this.sidebarNav = page.locator('[data-testid="sidebar-nav"]');
    this.menuHome = page.locator('[data-testid="menu-home"]');
    this.menuAccounts = page.locator('[data-testid="menu-accounts"]');
    this.menuTransactions = page.locator('[data-testid="menu-transactions"]');
    this.menuSupport = page.locator('[data-testid="menu-support"]');

    // Profile Section
    this.profileSection = page.locator('[data-testid="account-summary"]');
    this.profileDetailsTitle = page.locator(
      '[data-testid="profile-details-title"]',
    );
    this.toggleEditProfileButton = page.locator(
      '[data-testid="toggle-edit-profile-button"]',
    );
    this.profileEditForm = page.locator('[data-testid="profile-edit-form"]');
    this.nameInput = page.locator('[data-testid="change-name-input"]');
    this.surnameInput = page.locator('[data-testid="change-surname-input"]');
    this.emailInput = page.locator('[data-testid="change-email-input"]');
    this.phoneInput = page.locator('[data-testid="change-phone-input"]');
    this.ageInput = page.locator('[data-testid="change-age-input"]');
    this.saveChangesButton = page.locator(
      '[data-testid="save-changes-button"]',
    );
    this.profileNameText = page.locator('[data-testid="name"]');
    this.profileSurnameText = page.locator('[data-testid="surname"]');
    this.profileEmailText = page.locator('[data-testid="email"]');
    this.profilePhoneText = page.locator('[data-testid="phone"]');
    this.profileAgeText = page.locator('[data-testid="age"]');

    // Accounts Section
    this.accountsSection = page.locator('[data-testid="accounts-section"]');
    this.accountsTitle = page.locator('[data-testid="accounts-title"]');
    this.addAccountButton = page.locator('[data-testid="add-account-button"]');
    this.accountsTable = page.locator('[data-testid="accounts-table"]');
    this.accountNumberHeading = page.locator(
      '[data-testid="account-number-heading"]',
    );
    this.accountBalanceHeading = page.locator(
      '[data-testid="account-balance-heading"]',
    );
    this.accountTypeHeading = page.locator(
      '[data-testid="account-type-heading"]',
    );
    this.firstAccountRow = page.locator('[data-testid="account-row-0"]');
    this.accountNumberCell = page.locator('[data-testid="account-number"]');
    this.accountBalanceCell = page.locator('[data-testid="account-balance"]');
    this.accountTypeCell = page.locator('[data-testid="account-type"]');

    // Footer
    this.footer = page.locator('[data-testid="dashboard-footer"]');
  }

  /** Opens the profile edit form. */
  async openEditProfile(): Promise<this> {
    await this.toggleEditProfileButton.click();
    await expect(
      this.profileEditForm,
      "Profile edit form should be visible after clicking Edit Profile",
    ).toBeVisible();
    return this;
  }

  /** Fills the first name field in the profile edit form. */
  async fillFirstName(firstName: string): Promise<this> {
    await this.nameInput.fill(firstName);
    return this;
  }

  /** Fills the last name field in the profile edit form. */
  async fillLastName(lastName: string): Promise<this> {
    await this.surnameInput.fill(lastName);
    return this;
  }

  /** Fills the email field in the profile edit form. */
  async fillEmail(email: string): Promise<this> {
    await this.emailInput.fill(email);
    return this;
  }

  /** Fills the phone field in the profile edit form. */
  async fillPhone(phone: string): Promise<this> {
    await this.phoneInput.fill(phone);
    return this;
  }

  /** Fills the age field in the profile edit form. */
  async fillAge(age: string): Promise<this> {
    await this.ageInput.fill(age);
    return this;
  }

  /** Fills all profile fields in the edit form using atomic field methods. */
  async fillProfile(profile: ProfileData): Promise<this> {
    return test.step("Fill all profile fields", async () => {
      await this.fillFirstName(profile.firstName);
      await this.fillLastName(profile.lastName);
      await this.fillEmail(profile.email);
      await this.fillPhone(profile.phone);
      await this.fillAge(profile.age);
      return this;
    });
  }

  /** Saves profile changes and verifies the read-only profile view reappears. */
  async saveProfile(): Promise<this> {
    await this.saveChangesButton.click();
    await expect(
      this.profileNameText,
      "Read-only profile name should be visible after saving",
    ).toBeVisible();
    return this;
  }

  /** Opens the profile editor, fills the given data, and saves. */
  async updateProfile(profile: ProfileData): Promise<this> {
    return test.step("Update user profile", async () => {
      await this.openEditProfile();
      await this.fillProfile(profile);
      return this.saveProfile();
    });
  }

  /** Verifies that all saved profile fields match the expected values. */
  async expectProfileData(profile: ProfileData): Promise<this> {
    return test.step("Verify saved profile data", async () => {
      await expect(
        this.profileNameText,
        `Profile first name should contain "${profile.firstName}"`,
      ).toContainText(profile.firstName);
      await expect(
        this.profileSurnameText,
        `Profile last name should contain "${profile.lastName}"`,
      ).toContainText(profile.lastName);
      await expect(
        this.profileEmailText,
        `Profile email should contain "${profile.email}"`,
      ).toContainText(profile.email);
      await expect(
        this.profilePhoneText,
        `Profile phone should contain "${profile.phone}"`,
      ).toContainText(profile.phone);
      await expect(
        this.profileAgeText,
        `Profile age should contain "${profile.age}"`,
      ).toContainText(profile.age);
      return this;
    });
  }

  /** Verifies that the first bank account row is visible and shows expected balance and type. */
  async expectAccountDetails(
    expectedBalance: number,
    expectedType: string = TEGB_CONFIG.defaultAccountType,
  ): Promise<this> {
    return test.step("Verify bank account visibility and balance", async () => {
      await expect(
        this.firstAccountRow,
        "First account row should be visible",
      ).toBeVisible();
      await expect(
        this.accountBalanceCell,
        `Account balance should be "${expectedBalance.toFixed(2)} Kč"`,
      ).toHaveText(`${expectedBalance.toFixed(2)} Kč`);
      await expect(
        this.accountTypeCell,
        `Account type should be "${expectedType}"`,
      ).toHaveText(expectedType);
      return this;
    });
  }

  /** Verifies header elements are visible and contain expected static texts. */
  async expectHeaderStaticElements(): Promise<this> {
    await expect(
      this.header,
      "Dashboard header should be visible",
    ).toBeVisible();
    await expect(
      this.logoImg,
      "Header logo image should be visible",
    ).toBeVisible();
    await expect(this.appTitle, "App title should be visible").toBeVisible();
    await expect(
      this.appTitle,
      `App title should have text "${TEGB_TEXTS.header.appTitle}"`,
    ).toHaveText(TEGB_TEXTS.header.appTitle);
    await expect(
      this.logoutButton,
      "Logout button should be visible",
    ).toBeVisible();
    await expect(
      this.logoutButton,
      `Logout button should have text "${TEGB_TEXTS.header.logoutButton}"`,
    ).toHaveText(TEGB_TEXTS.header.logoutButton);
    return this;
  }

  /** Verifies left sidebar navigation items are visible and contain expected static texts. */
  async expectSidebarStaticElements(): Promise<this> {
    await expect(
      this.sidebar,
      "Dashboard sidebar should be visible",
    ).toBeVisible();
    await expect(
      this.sidebarNav,
      "Sidebar navigation should be visible",
    ).toBeVisible();
    await expect(
      this.menuHome,
      "Home menu link should be visible",
    ).toBeVisible();
    await expect(
      this.menuHome,
      `Home menu link should contain "${TEGB_TEXTS.sidebar.home}"`,
    ).toContainText(TEGB_TEXTS.sidebar.home);
    await expect(
      this.menuAccounts,
      "Accounts menu button should be visible",
    ).toBeVisible();
    await expect(
      this.menuAccounts,
      `Accounts menu button should contain "${TEGB_TEXTS.sidebar.accounts}"`,
    ).toContainText(TEGB_TEXTS.sidebar.accounts);
    await expect(
      this.menuTransactions,
      "Transactions menu button should be visible",
    ).toBeVisible();
    await expect(
      this.menuTransactions,
      `Transactions menu button should contain "${TEGB_TEXTS.sidebar.transactions}"`,
    ).toContainText(TEGB_TEXTS.sidebar.transactions);
    await expect(
      this.menuSupport,
      "Support menu link should be visible",
    ).toBeVisible();
    await expect(
      this.menuSupport,
      `Support menu link should contain "${TEGB_TEXTS.sidebar.support}"`,
    ).toContainText(TEGB_TEXTS.sidebar.support);
    return this;
  }

  /** Verifies profile section visibility and static headings/fields. */
  async expectProfileSectionStaticElements(): Promise<this> {
    await expect(
      this.profileSection,
      "Profile section should be visible",
    ).toBeVisible();
    await expect(
      this.profileDetailsTitle,
      `Profile title should be "${TEGB_TEXTS.profile.title}"`,
    ).toHaveText(TEGB_TEXTS.profile.title);
    await expect(
      this.toggleEditProfileButton,
      "Edit profile button should be visible",
    ).toBeVisible();
    await expect(
      this.toggleEditProfileButton,
      `Edit profile button should have text "${TEGB_TEXTS.profile.editButton}"`,
    ).toHaveText(TEGB_TEXTS.profile.editButton);
    await expect(
      this.profileNameText,
      "Profile name should be visible",
    ).toBeVisible();
    await expect(
      this.profileSurnameText,
      "Profile surname should be visible",
    ).toBeVisible();
    await expect(
      this.profileEmailText,
      "Profile email should be visible",
    ).toBeVisible();
    await expect(
      this.profilePhoneText,
      "Profile phone should be visible",
    ).toBeVisible();
    await expect(
      this.profileAgeText,
      "Profile age should be visible",
    ).toBeVisible();
    return this;
  }

  /** Verifies accounts section visibility, static headings, and account row. */
  async expectAccountsSectionStaticElements(): Promise<this> {
    await expect(
      this.accountsSection,
      "Accounts section should be visible",
    ).toBeVisible();
    await expect(
      this.accountsTitle,
      `Accounts title should be "${TEGB_TEXTS.accounts.title}"`,
    ).toHaveText(TEGB_TEXTS.accounts.title);
    await expect(
      this.addAccountButton,
      "Add account button should be visible",
    ).toBeVisible();
    await expect(
      this.addAccountButton,
      `Add account button should have text "${TEGB_TEXTS.accounts.addAccountButton}"`,
    ).toHaveText(TEGB_TEXTS.accounts.addAccountButton);
    await expect(
      this.accountsTable,
      "Accounts table should be visible",
    ).toBeVisible();
    await expect(
      this.accountNumberHeading,
      `Account number heading should be "${TEGB_TEXTS.accounts.numberHeading}"`,
    ).toHaveText(TEGB_TEXTS.accounts.numberHeading);
    await expect(
      this.accountBalanceHeading,
      `Account balance heading should be "${TEGB_TEXTS.accounts.balanceHeading}"`,
    ).toHaveText(TEGB_TEXTS.accounts.balanceHeading);
    await expect(
      this.accountTypeHeading,
      `Account type heading should be "${TEGB_TEXTS.accounts.typeHeading}"`,
    ).toHaveText(TEGB_TEXTS.accounts.typeHeading);
    await expect(
      this.firstAccountRow,
      "First account row should be visible",
    ).toBeVisible();
    return this;
  }

  /** Verifies footer visibility and static text. */
  async expectFooterStaticElements(): Promise<this> {
    await expect(
      this.footer,
      "Dashboard footer should be visible",
    ).toBeVisible();
    await expect(
      this.footer,
      `Dashboard footer should have text "${TEGB_TEXTS.footer}"`,
    ).toHaveText(TEGB_TEXTS.footer);
    return this;
  }

  /** Logs out from the dashboard and verifies redirect to LoginPage. */
  async clickLogout(): Promise<LoginPage> {
    await this.logoutButton.click();
    const loginPage = new LoginPage(this.page);
    await loginPage.expectLoginPageVisible();
    return loginPage;
  }
}
