import { APIRequestContext, expect } from "@playwright/test";
import { TEGB_CONFIG } from "../../config/tegb_config.ts";

export type LoginResponse = {
  access_token: string;
};

export type CreateAccountResponse = {
  userId: number;
  accountNumber: string;
  accountType: string;
  balance: number;
  status: string;
  accountId: number;
  createdDate: string;
};

export class TegbApi {
  readonly request: APIRequestContext;
  readonly baseUrl: string;

  constructor(
    request: APIRequestContext,
    baseUrl: string = TEGB_CONFIG.backendUrl,
  ) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  /** Registers a new user via backend API. */
  async registerUser(username: string, password: string, email: string) {
    return this.request.post(`${this.baseUrl}/tegb/register`, {
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        username,
        password,
        email,
      },
    });
  }

  /** Logs in a user and returns the raw APIResponse. */
  async loginUser(username: string, password: string) {
    return this.request.post(`${this.baseUrl}/tegb/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        username,
        password,
      },
    });
  }

  /** Logs in a user via /tegb/login, asserts 201 Created, and returns the access token. */
  async loginAndGetAccessToken(
    username: string,
    password: string,
  ): Promise<string> {
    const response = await this.loginUser(username, password);
    expect(response.status(), "Login API should return 201").toBe(201);
    const body = (await response.json()) as LoginResponse;
    expect(body.access_token, "access_token should be present").toBeTruthy();
    return body.access_token;
  }

  /** Creates a bank account for the authenticated user. */
  async createAccount(
    accessToken: string,
    startBalance: number,
    type: string = TEGB_CONFIG.defaultAccountType,
  ) {
    return this.request.post(`${this.baseUrl}/tegb/accounts/create`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      data: {
        startBalance,
        type,
      },
    });
  }

  /** Registers a user, logs in, and creates a bank account in one helper call. */
  async setupUserWithAccount(
    username: string,
    password: string,
    email: string,
    startBalance: number = TEGB_CONFIG.defaultInitialBalance,
    type: string = TEGB_CONFIG.defaultAccountType,
  ): Promise<{ accessToken: string; account: CreateAccountResponse }> {
    const registerResponse = await this.registerUser(username, password, email);
    expect(registerResponse.status(), "Register API should return 201").toBe(
      201,
    );

    const accessToken = await this.loginAndGetAccessToken(username, password);

    const accountResponse = await this.createAccount(
      accessToken,
      startBalance,
      type,
    );
    expect(
      accountResponse.status(),
      "Create account API should return 201",
    ).toBe(201);

    const account = (await accountResponse.json()) as CreateAccountResponse;
    return { accessToken, account };
  }
}
