import { Locator, Page } from "@playwright/test";
import { LoginPage } from "./login_page.ts";

export interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: string;
}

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
    await this.profileEditForm.waitFor({ state: "visible" });
    return this;
  }

  /** Fills all profile fields in the edit form. */
  async fillProfile(profile: ProfileData): Promise<this> {
    await this.nameInput.fill(profile.firstName);
    await this.surnameInput.fill(profile.lastName);
    await this.emailInput.fill(profile.email);
    await this.phoneInput.fill(profile.phone);
    await this.ageInput.fill(profile.age);
    return this;
  }

  /** Saves profile changes and waits for the read-only profile view to reappear. */
  async saveProfile(): Promise<this> {
    await this.saveChangesButton.click();
    await this.profileNameText.waitFor({ state: "visible" });
    return this;
  }

  /** Opens the profile editor, fills the given data, and saves. */
  async updateProfile(profile: ProfileData): Promise<this> {
    await this.openEditProfile();
    await this.fillProfile(profile);
    return this.saveProfile();
  }

  /** Logs out from the dashboard and returns LoginPage. */
  async clickLogout(): Promise<LoginPage> {
    await this.logoutButton.click();
    const loginPage = new LoginPage(this.page);
    await loginPage.loginPageContainer.waitFor({ state: "visible" });
    return loginPage;
  }
}
