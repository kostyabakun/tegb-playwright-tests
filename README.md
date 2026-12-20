# TEG#B Playwright Tests

Automated test suite for the **TEG#B** banking application built with **Playwright** and **TypeScript**, using Page Object Model (Fluent API), API helpers, Data-Driven Testing, Atomic Dashboard tests, and Visual Regression testing.

## Target Application

- **Frontend:** `https://tegb-frontend-88542200c6db.herokuapp.com`
- **Backend:** `https://tegb-backend-877a0b063d29.herokuapp.com`

URLs can be overridden via environment variables `TEGB_FRONTEND_URL` and `TEGB_BACKEND_URL`.

## Project Structure

```text
├── assets/
│   └── ddt/
│       └── account_balances.json          # Test data for data-driven balance tests
├── src/
│   ├── api/tegb/
│   │   └── tegb_api.ts                    # API client (register, login, create account)
│   ├── config/
│   │   └── tegb_config.ts                 # Centralized URLs and static UI text constants
│   ├── pages/tegb/
│   │   ├── dashboard_page.ts              # Dashboard Page Object (header, sidebar, profile, accounts)
│   │   ├── login_page.ts                  # Login Page Object
│   │   └── register_page.ts               # Registration Page Object
│   └── utils/
│       └── test_data.ts                   # Faker-based unique user generator
├── tests/
│   ├── api/
│   │   └── tegb_api.spec.ts               # Login API test (status 201 + access_token)
│   ├── atomic/
│   │   └── dashboard_atomic.spec.ts       # Atomic tests for dashboard header, menu, profile, accounts, footer
│   ├── ddt/
│   │   └── tegb_balances_ddt.spec.ts      # Data-driven tests for account balance formatting
│   ├── e2e/
│   │   └── tegb_e2e.spec.ts               # Full E2E flow (register, API account, profile, verify, logout)
│   └── visual/
│       ├── profile_visual.spec.ts         # Visual test for filled profile section
│       └── profile_visual.spec.ts-snapshots/
│           └── filled-profile-section-chromium.png
├── eslint.config.mjs
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests & Checks

```bash
# Run all Playwright tests
npx playwright test

# Run specific test suite
npx playwright test tests/e2e
npx playwright test tests/api
npx playwright test tests/ddt
npx playwright test tests/atomic
npx playwright test tests/visual

# Update visual baseline snapshots
npx playwright test tests/visual --update-snapshots

# Typecheck & Lint
npm run typecheck
npm run lint
```

## Known Backend Issue

- `POST /tegb/accounts/create` returns HTTP `500` when `startBalance` is a 9-digit number (`-196000921` or `298000123`). Those two DDT cases are annotated with `test.fail(...)` in `tests/ddt/tegb_balances_ddt.spec.ts`.
