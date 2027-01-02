# Test Automation Framework

A TypeScript-based API and browser test automation framework built with Jest and Playwright. It provides reusable API clients and service layers, Joi response-schema validation, structured logging, HTML reports, DuckDB integration for API-to-database data checks, and WebRTC tests.

The current test suites use the public [DummyJSON](https://dummyjson.com) and [JSONPlaceholder](https://jsonplaceholder.typicode.com) APIs. During global setup, user data is downloaded from DummyJSON and stored in a local DuckDB database. The tests then validate API responses and compare API data with the stored database records.

## Technology stack

- TypeScript
- Jest
- Playwright Test
- Axios
- Joi
- DuckDB
- Log4js
- Jest HTML Reporters

## Prerequisites

Before starting, install:

- [Node.js](https://nodejs.org/) 24 or later
- npm
- Git

The tests require internet access to:

- `https://dummyjson.com`
- `https://jsonplaceholder.typicode.com`
- `https://webrtc.github.io` for the WebRTC call test

## Getting started

1. Clone the repository and enter the project directory:

    ```bash
    git clone https://github.com/SergGrishkov/test-automation-framework.git
    cd test-automation-framework
    ```

2. Install the exact dependency versions from `package-lock.json`:

    ```bash
    npm ci
    ```

3. Create a local environment file.

    On macOS or Linux:

    ```bash
    cp .env.example .env
    ```

    On Windows PowerShell:

    ```powershell
    Copy-Item .env.example .env
    ```

4. Set the desired log level in `.env`:

    ```dotenv
    LOG_LEVEL=info
    ```

5. Verify the TypeScript code:

    ```bash
    npm run typecheck
    ```

6. Run the Jest test suites:

    ```bash
    npm run test:jest
    ```

The global setup automatically creates the `logs` and `tmp` directories, downloads DummyJSON user data, and initializes `tmp/tests.duckdb` before the tests run.

## Available commands

| Command                | Description                                                   |
| ---------------------- | ------------------------------------------------------------- |
| `npm run typecheck`    | Runs TypeScript type checking without generating build files. |
| `npm run test:jest`    | Runs all Jest tests under `tests/jest`.                       |
| `npm run test:pw`      | Runs all Playwright tests under `tests/playwright`.           |
| `npm run test:rtc`     | Runs the WebRTC Playwright tests.                             |
| `npm run test:rtclost` | Runs WebRTC tests with media permissions and fake devices.    |

To run a single Jest test file, pass its path after `--`:

```bash
npm run test:jest -- tests/jest/api/CheckUserDataFromJsonPlaceholder.spec.ts
```

If Windows PowerShell blocks `npm.ps1` because of the local execution policy, use `npm.cmd` instead, for example:

```powershell
npm.cmd run test:jest
```

## WebRTC tests

Install the Playwright browser before running the WebRTC tests locally:

```bash
npx playwright install
```

- `tests/playwright/webRTC/testDevices.spec.ts` checks that `getUserMedia()` provides one live camera track and one live microphone track. It uses Chromium's fake media devices, grants camera and microphone permissions, and serves a minimal page through a Playwright route, so no local web server is needed. Run it with `npm run test:rtc -- --grep '@devices'` or `npm run test:rtc testDevices.spec.ts`.
- `tests/playwright/webRTC/lostConnection.spec.ts` opens the WebRTC peer connection sample, starts local video, establishes a call, and verifies remote video and button states. It samples outbound and inbound video statistics for 30 seconds, attaches both samples as JSON to the test report, then hangs up and checks that the peer connection closes. Run it with `npm run test:rtclost -- --grep '@lost-packets'` or `npm run test:rtclost lostConnection.spec.ts`. When `CICD=true`, it also requires the remote statistics to show packet loss; the `RtcWithPacketsLost` GitHub Actions workflow simulates that loss on the loopback network interface.

## Environment variables

| Variable      | Required | Default            | Purpose                                                              |
| ------------- | -------- | ------------------ | -------------------------------------------------------------------- |
| `LOG_LEVEL`   | No       | Logging disabled   | Log4js level: `trace`, `debug`, `info`, `warn`, `error`, or `fatal`. |
| `DUCKDB_PATH` | No       | `tmp/tests.duckdb` | Overrides the local DuckDB file location.                            |
| `WORKERS`     | No       | `1`                | Sets the maximum number of Jest workers.                             |
| `ENV`         | No       | Not set            | Environment name printed during global setup.                        |
| `RUN_MODE`    | No       | Not set            | Run mode printed during global setup.                                |
| `CI`          | No       | Not set            | Enables two Playwright retries when set.                             |
| `CICD`        | No       | Not set            | Requires packet loss in the WebRTC call test when set to `true`.     |

## Project structure

```text
src/
├── clients/       # HTTP and DuckDB clients
├── configs/       # API, Jest, and Playwright configuration
├── constants/     # API endpoint definitions
├── db/            # DuckDB repository
├── enums/         # Shared enums and timeouts
├── logger/        # Log4js wrapper
├── matchers/      # Custom Jest matchers
├── schemas/       # Joi response schemas
├── services/      # API service layer
├── setup/         # Global and Jest setup
└── types/         # API models and global type declarations
tests/
├── jest/          # Jest API and API-to-database tests
└── playwright/    # Playwright tests
```

## Test reports and generated files

- Jest HTML report: `reports/jest/report.html`
- Playwright HTML report: `reports/playwright/html/index.html`
- Playwright raw results: `reports/playwright/results`
- Local DuckDB database: `tmp/tests.duckdb`

These generated directories and files are excluded from Git.

## Troubleshooting

- If global setup fails with a connection error, confirm that both public APIs are reachable from your network and are not blocked by a firewall or proxy.
- If a previous run left an unusable database file, remove `tmp/tests.duckdb` and rerun the tests; global setup will recreate it.
- Increase logging detail by setting `LOG_LEVEL=debug` or `LOG_LEVEL=trace` in `.env`.
