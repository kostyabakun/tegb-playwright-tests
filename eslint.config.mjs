// @ts-check

import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import playwright from "eslint-plugin-playwright";

export default [
  ...tseslint.config(
    eslint.configs.recommended,
    tseslint.configs.strict,
    prettier,
  ),
  {
    ...playwright.configs["flat/recommended"],
    files: ["tests/**/*.ts", "src/pages/**/*.ts"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "playwright/expect-expect": "off",
    },
  },
  {
    ignores: [
      "**/playwright-report/**",
      "**/test-results/**",
      "**/node_modules/**",
      "**/dist/**",
      "**/*.config.mjs",
      "**/*.d.ts",
    ],
  },
];
