# playwright-ts-framework

E2E test automation framework built with Playwright and TypeScript, using the Page Object Model and custom fixtures.

## Stack

Playwright Test · TypeScript · Page Object Model · custom fixtures

## Getting started

```bash
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Structure

- `src/pages`: page objects (`BasePage`, `LoginPage`, `InventoryPage`)
- `src/fixtures`: fixtures that inject the page objects into tests
- `tests/e2e`: end-to-end specs against https://www.saucedemo.com

## Design decisions

- Locators use `data-test` ids and roles, never brittle CSS selectors.
- Assertions live in the tests, not in the page objects.
- `retries: 0`, so flaky tests surface instead of being hidden.

## Next steps

GitHub Actions CI, API tests, authenticated fixture, multi-browser matrix.
