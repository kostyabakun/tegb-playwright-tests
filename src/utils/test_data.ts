import { faker } from "@faker-js/faker";

export interface TestUser {
  username: string;
  password: string;
  email: string;
}

/** Generates unique user credentials compatible with TEG#B registration rules. */
export function createUniqueUser(): TestUser {
  const uniqueSuffix = faker.number.int({ min: 100_000, max: 999_999 });
  const username = `${faker.internet.username().replace(/[^a-zA-Z0-9_]/g, "")}_${uniqueSuffix}`;
  const password = `${faker.internet.password({ length: 10 })}Aa1!`;
  const email = faker.internet.exampleEmail();
  return { username, password, email };
}
