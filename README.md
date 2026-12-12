# Playwright Sauce Demo Tests

Automated end-to-end tests for the [Sauce Demo](https://www.saucedemo.com/) practice store, written in JavaScript with [Playwright](https://playwright.dev/).

## What the tests check

| Test | What it does | Expected result |
|---|---|---|
| Valid user can log in | Logs in as `standard_user` | User reaches the Products page |
| Locked out user sees an error | Logs in as `locked_out_user` | Error message appears and user stays on the login page |

## How to run the tests

1. Install Node.js
2. Run `npm install`
3. Run `npx playwright install`
4. Run `npx playwright test`

## Continuous integration

The tests run automatically on every push using GitHub Actions.

## Author

Molly Gavin