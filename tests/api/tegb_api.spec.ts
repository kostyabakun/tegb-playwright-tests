import { test, expect } from "@playwright/test";
import { TegbApi } from "../../src/api/tegb/tegb_api.ts";
import { createUniqueUser } from "../../src/utils/test_data.ts";

test.describe("TEG#B API Tests", () => {
  test("POST /tegb/login returns 201 and access_token", async ({ request }) => {
    const user = createUniqueUser();
    const tegbApi = new TegbApi(request);

    const registerResponse = await tegbApi.registerUser(
      user.username,
      user.password,
      user.email,
    );
    expect(registerResponse.status(), "Register API should return 201").toBe(
      201,
    );

    const loginResponse = await tegbApi.loginUser(user.username, user.password);
    expect(loginResponse.status(), "Login API should return 201").toBe(201);

    const responseBody = await loginResponse.json();
    expect(
      responseBody,
      "Response body should contain access_token property",
    ).toHaveProperty("access_token");
    expect(
      responseBody.access_token,
      "access_token should be a non-empty string",
    ).toBeTruthy();
  });
});
