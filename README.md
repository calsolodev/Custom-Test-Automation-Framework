# eCommerce Test Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-1.40-green)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A comprehensive, production-ready test automation framework built with Playwright and TypeScript for eCommerce testing.

## 🎯 Features

- ✅ **Page Object Model (POM)** - Maintainable and reusable page objects
- ✅ **Multi-Browser Support** - Chrome, Firefox, Safari, Mobile browsers
- ✅ **Parallel Execution** - Run tests in parallel for faster feedback
- ✅ **Multiple Reporters** - HTML, JSON, JUnit, Allure
- ✅ **Screenshot & Video** - Capture on failure for debugging
- ✅ **API Testing** - Separate project configuration for API tests
- ✅ **Test Data Generation** - Faker integration for dynamic test data
- ✅ **CI/CD Ready** - GitHub Actions workflow included
- ✅ **TypeScript** - Type safety and better IDE support
- ✅ **Custom Utilities** - Helper functions for common operations

## 📁 Project Structure

```
ecommerce-test-framework/
├── pages/                    # Page Object Models
│   ├── BasePage.ts          # Base page with common methods
│   ├── HomePage.ts          # Home page object
│   ├── LoginPage.ts         # Login page object
│   ├── ProductPage.ts       # Product detail page object
│   └── CartPage.ts          # Shopping cart page object
├── tests/                    # Test specifications
│   ├── smoke.spec.ts        # Smoke tests
│   ├── regression.spec.ts   # Regression tests
│   └── api/                 # API tests
├── utils/                    # Utility functions
│   ├── TestDataGenerator.ts # Test data generation
│   └── TestHelpers.ts       # Helper functions
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── .env.example             # Environment variables template
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ecommerce-test-framework.git
cd ecommerce-test-framework
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install
```

4. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your configuration
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode
```bash
npm run test:ui
```

### Run tests on specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:safari
```

### Run tests by tags
```bash
npm run test:smoke        # Run smoke tests
npm run test:regression   # Run regression tests
```

### Run API tests only
```bash
npm run test:api
```

## 📊 Test Reports

### View HTML report
```bash
npm run report
```

### Generate and view Allure report
```bash
npm run allure:generate
npm run allure:open
```

## 🏗️ Writing Tests

### Example Test

```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

test.describe('Product Search Tests', () => {
  test('should find and view product', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await homePage.navigate();
    await homePage.searchProduct('MacBook');
    
    // Click on first result
    await page.locator('.product-layout').first().click();
    
    // Verify product details
    const title = await productPage.getProductTitle();
    expect(title).toContain('MacBook');
  });
});
```

### Page Object Example

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  readonly myElement: Locator;

  constructor(page: Page) {
    super(page);
    this.myElement = page.locator('#my-element');
  }

  async performAction(): Promise<void> {
    await this.click(this.myElement);
  }
}
```

## 🎭 Test Tagging

Use tags to organize and filter tests:

```typescript
test.describe('Login Tests @smoke', () => {
  test('successful login @critical', async ({ page }) => {
    // Test implementation
  });
});
```

Run tagged tests:
```bash
npx playwright test --grep @smoke
npx playwright test --grep @critical
```

## 🔧 Configuration

### Environment Variables

Key environment variables in `.env`:

```env
BASE_URL=https://demo.opencart.com
HEADLESS=true
WORKERS=4
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=Test@123
```

### Browser Configuration

Configure browsers in `playwright.config.ts`:

```typescript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

## 📱 Mobile Testing

Run tests on mobile devices:

```bash
npx playwright test --project=mobile
```

Mobile devices are configured in `playwright.config.ts`:
- Pixel 5 (Android)
- iPhone 13 (iOS)

## 🔄 CI/CD Integration

### GitHub Actions

Add to `.github/workflows/tests.yml`:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 📝 Best Practices

1. **Use Page Objects** - Encapsulate page interactions
2. **Write Atomic Tests** - Each test should be independent
3. **Use Descriptive Names** - Clear test and method names
4. **Handle Waits Properly** - Use Playwright's auto-waiting
5. **Take Screenshots on Failure** - Enabled by default
6. **Use Test Data Generators** - Don't hardcode test data
7. **Tag Tests Appropriately** - Use @smoke, @regression tags
8. **Keep Tests DRY** - Reuse code through utilities
9. **Run in Parallel** - Utilize parallel execution
10. **Review Reports** - Always check test reports

## 🐛 Debugging

### Debug specific test
```bash
npx playwright test --debug tests/smoke.spec.ts
```

### Debug with browser UI
```bash
npx playwright test --ui
```

### Generate trace
```bash
npx playwright test --trace on
npx playwright show-trace trace.zip
```

## 📦 Dependencies

### Main Dependencies
- `@playwright/test` - Test runner and automation library
- `typescript` - Programming language
- `dotenv` - Environment configuration
- `faker` - Test data generation

### Dev Dependencies
- `allure-playwright` - Allure reporting
- `@types/node` - Node.js type definitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Caleb Solomon**
- Principal QA Technical Lead
- 12+ years in Quality Engineering
- Specializing in Test Automation & CI/CD

## 🙏 Acknowledgments

- Built with [Playwright](https://playwright.dev/)
- Test site: [OpenCart Demo](https://demo.opencart.com/)
- Inspired by industry best practices in test automation

## 📧 Support

For questions or support, please open an issue in the GitHub repository.

---

**Happy Testing! 🎉**
