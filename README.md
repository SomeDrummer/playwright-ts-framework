# playwright-ts-framework

![Playwright Tests](https://github.com/SomeDrummer/playwright-ts-framework/actions/workflows/playwright.yml/badge.svg)

A small but complete test automation framework built with Playwright and TypeScript. It covers three test layers (UI end-to-end, API and unit) with the Page Object Model, typed fixtures and a CI pipeline.

It runs against public demo apps ([Sauce Demo](https://www.saucedemo.com) for the UI and [JSONPlaceholder](https://jsonplaceholder.typicode.com) for the API), so anyone can clone it and run it without accounts or secrets.

## Stack

Playwright Test · TypeScript (strict) · Page Object Model · custom fixtures · GitHub Actions

## Getting started

```bash
npm ci
npx playwright install chromium
npm test
npm run report
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm test` | Runs all three projects (e2e, api, unit) |
| `npm run test:e2e` | UI tests against Sauce Demo, in Chromium |
| `npm run test:api` | API tests against JSONPlaceholder, no browser |
| `npm run test:unit` | Unit tests for the helpers in `src/utils`, no browser |
| `npm run test:ui` | Opens Playwright UI mode (timeline, traces) |
| `npm run typecheck` | Type checks the whole project with `tsc` |
| `npm run report` | Opens the last HTML report |

## Structure

```
src/
  api/        typed client for the /posts resource (PostsApi)
  data/       shared test data (users)
  fixtures/   fixtures that inject page objects and the API client
  pages/      page objects (BasePage, LoginPage, InventoryPage, CartPage)
  utils/      generic helpers (retry)
tests/
  e2e/        UI specs
  api/        API specs
  unit/       unit specs
```

`playwright.config.ts` defines one Playwright project per layer, each with its own `testDir` and `baseURL`, so the layers can be run and reported independently.

## Design decisions

- **Locators.** Page objects use `data-test` ids (configured once as `testIdAttribute`) and roles. No brittle CSS or XPath selectors.
- **Assertions live in the tests**, not in the page objects. Page objects expose locators and actions, and the spec says what must be true.
- **Verify the effect, not the symptom.** The cart test does not stop at the badge counter: it opens the cart and checks its contents, and a separate test checks that a removed product disappears.
- **Fixtures instead of repeated setup.** `loggedInInventoryPage` logs in and asserts the redirect, so a broken login fails in the fixture with a clear message instead of in the middle of a test.
- **No fixed waits.** Everything relies on Playwright's auto-waiting and retrying assertions.
- **`retries: 0`.** Retries hide flaky tests, so they are off. A flaky test should be visible and investigated, not silently re-run.
- **One project per layer.** API and unit tests never launch a browser, which keeps them fast.
- **Test data in one place.** Credentials for the demo app live in `src/data/users.ts`.

## CI

`.github/workflows/playwright.yml` runs on every push to `main` and on pull requests: install with `npm ci`, type check, install Chromium, run all tests, and upload the HTML report as an artifact (kept 14 days).

## Known limitations

- The tests depend on two public demo sites. If they are down or change their markup, tests can fail for reasons unrelated to this code.
- JSONPlaceholder does not persist writes, so the `POST` test checks the response only. A real API would let us read the created resource back and verify it.
- Chromium only for now.
- Each UI test logs in through the form. Reusing the session with `storageState` would be faster.

## Next steps

- Multi-browser matrix in CI and test sharding.
- Reuse the authenticated session with `storageState`.
- Contract validation of API responses against a schema.
