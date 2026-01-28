import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { TestHelpers } from '../utils/TestHelpers';

/**
 * Smoke Tests - Critical User Journeys
 * These tests cover the most important functionality that must work
 * Tag: @smoke
 */

test.describe('Smoke Tests - Critical Flows @smoke', () => {
  test.beforeEach(async ({ page }) => {
    TestHelpers.logStep('Test setup - navigating to home page');
  });

  test('Verify home page loads successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    
    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Verify page elements are visible', async () => {
      expect(await homePage.verifyPageLoaded()).toBeTruthy();
      expect(await homePage.getTitle()).toContain('Your Store');
    });

    await test.step('Verify featured products are displayed', async () => {
      const productCount = await homePage.getFeaturedProductsCount();
      expect(productCount).toBeGreaterThan(0);
    });
  });

  test('Search for a product', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchTerm = 'MacBook';

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step(`Search for "${searchTerm}"`, async () => {
      await homePage.searchProduct(searchTerm);
    });

    await test.step('Verify search results are displayed', async () => {
      await expect(page).toHaveURL(/route=product\/search/);
      await expect(page.locator('h1')).toContainText('Search');
    });
  });

  test('Add product to cart', async ({ page }) => {
    const homePage = new HomePage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Add first featured product to cart', async () => {
      await homePage.addFirstFeaturedProductToCart();
    });

    await test.step('Verify success message is displayed', async () => {
      await expect(page.locator('.alert-success')).toBeVisible();
    });

    await test.step('Verify cart count is updated', async () => {
      const cartCount = await homePage.getCartItemCount();
      expect(parseInt(cartCount)).toBeGreaterThan(0);
    });
  });

  test('Complete add to cart flow', async ({ page }) => {
    const homePage = new HomePage(page);
    const cartPage = new CartPage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Add product to cart', async () => {
      await homePage.addFirstFeaturedProductToCart();
    });

    await test.step('Navigate to cart page', async () => {
      await cartPage.navigate();
    });

    await test.step('Verify product is in cart', async () => {
      expect(await cartPage.isCartEmpty()).toBeFalsy();
      const itemCount = await cartPage.getCartItemCount();
      expect(itemCount).toBeGreaterThan(0);
    });

    await test.step('Verify cart has subtotal and total', async () => {
      const subtotal = await cartPage.getSubtotal();
      const total = await cartPage.getTotal();
      expect(subtotal).toBeTruthy();
      expect(total).toBeTruthy();
    });
  });

  test('Navigate through product categories', async ({ page }) => {
    const homePage = new HomePage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Click on Desktops category', async () => {
      await homePage.clickCategory('Desktops');
    });

    await test.step('Verify category page loads', async () => {
      await expect(page).toHaveURL(/route=product\/category/);
    });

    await test.step('Verify products are displayed', async () => {
      const products = page.locator('.product-layout');
      expect(await products.count()).toBeGreaterThan(0);
    });
  });

  test('View product details', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Click on first featured product', async () => {
      const firstProduct = homePage.featuredProducts.first();
      const productLink = firstProduct.locator('a').first();
      await productLink.click();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Verify product page loads', async () => {
      await expect(page).toHaveURL(/route=product\/product/);
    });

    await test.step('Verify product details are displayed', async () => {
      expect(await productPage.getProductTitle()).toBeTruthy();
      expect(await productPage.getProductPrice()).toBeTruthy();
    });
  });

  test('Login page accessibility', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Navigate to login page', async () => {
      await homePage.goToLogin();
    });

    await test.step('Verify login page elements', async () => {
      expect(await loginPage.verifyPageLoaded()).toBeTruthy();
    });

    await test.step('Verify forgot password link is present', async () => {
      await expect(loginPage.forgotPasswordLink).toBeVisible();
    });
  });

  test('Currency switcher functionality', async ({ page }) => {
    const homePage = new HomePage(page);

    await test.step('Navigate to home page', async () => {
      await homePage.navigate();
    });

    await test.step('Change currency to Euro', async () => {
      await homePage.changeCurrency('EUR');
      await page.waitForTimeout(2000);
    });

    await test.step('Verify currency symbol changed', async () => {
      const priceElements = page.locator('.price');
      const firstPrice = await priceElements.first().textContent();
      expect(firstPrice).toContain('€');
    });
  });
});
