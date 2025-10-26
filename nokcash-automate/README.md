# NokCash E2E (Playwright + TypeScript, POM)

Includes:
- Page Objects for Login, NokCash, Slip Selector, History
- Two tests: success (+105) and fail (incorrect slip)
- Mock server for LINE/DB verification (HTTP endpoints)
- Global setup/teardown automatically starts/stops mock server
- .env for BASE_URL & MOCK_BASE

## Quick Start

```bash
npm i
npm run install:pw
npm test
```

Artifacts: `reports/html`, traces/screenshots/videos.
