# Playwright Test Automation Project

A comprehensive Playwright test automation project for web application testing and E2E testing using JavaScript.

## Project Overview

This project is configured to run automated tests across multiple browsers (Chromium, Firefox, and WebKit) using the Playwright testing framework.

## ✅ Setup Status

- [x] Project structure created
- [x] Dependencies installed
- [x] Playwright browsers installed
- [x] Example tests configured
- [x] Environment ready for testing

## Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Run tests:**
   ```bash
   npm test
   ```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:ui` | Run tests with interactive UI |
| `npm run test:headed` | Run tests in headed mode (visible browser) |
| `npm run codegen` | Generate tests by recording user actions |

## Project Structure

```
AIAgentMCP/
├── .github/
│   └── copilot-instructions.md   # Project setup instructions
├── tests/
│   └── example.spec.js           # Example test file
├── playwright.config.js          # Playwright configuration
├── package.json                  # Project dependencies and scripts
└── README.md                      # This file
```

## Configuration

The project is configured with:
- **Browsers:** Chromium, Firefox, WebKit
- **Reporter:** HTML test report
- **Trace:** Enabled on first retry for debugging
- **Base URL:** https://example.com (customize in `playwright.config.js`)

## Writing Tests

Example test structure:

```javascript
const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  const title = await page.title();
  expect(title).toBeTruthy();
});
```

### Key Playwright APIs

- `page.goto(url)` - Navigate to a URL
- `page.click(selector)` - Click an element
- `page.fill(selector, text)` - Fill input fields
- `page.getByRole()` - Find elements by accessibility role
- `expect()` - Assert conditions

## Debugging

### 1. **Debug Mode**
```bash
npm run test:debug
```

### 2. **Headed Mode** (see browser)
```bash
npm run test:headed
```

### 3. **Interactive UI**
```bash
npm run test:ui
```

### 4. **Browser DevTools**
```javascript
await page.pause(); // Pauses execution, opens DevTools
```

## Codegen - Generate Tests

Record user interactions and auto-generate tests:

```bash
npm run codegen https://example.com
```

## Test Reports

After running tests, view the HTML report:

```bash
npx playwright show-report
```

## CI/CD Integration

The project is configured to:
- Run with 2 retries on CI (0 on local)
- Use 1 worker on CI (unlimited on local)
- Generate HTML reports for failed tests

## Documentation

For more information, visit:
- [Playwright Documentation](https://playwright.dev)
- [Test Configuration](https://playwright.dev/docs/test-configuration)
- [Debugging Guide](https://playwright.dev/docs/debug)
- [Best Practices](https://playwright.dev/docs/best-practices)

## MCP Integration

This Playwright project is part of the AIAgentMCP workspace with the following MCP servers available:
- **Playwright MCP Server** - Browser automation via MCP
- **Filesystem** - File system access
- **Excel** - Excel file operations
- **MySQL** - Database queries
- **REST API** - HTTP requests

You can use Copilot Chat to ask questions about test automation and get AI-assisted test writing support.

## Next Steps

1. Update the `baseURL` in `playwright.config.js` to your application URL
2. Create test files in the `tests/` directory following the `example.spec.js` pattern
3. Run tests: `npm test`
4. View results in the HTML report

---

**Happy Testing! 🎭**
