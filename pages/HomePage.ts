import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Home Page Object Model
 * Contains all elements and actions for the home page
 */
export class HomePage extends BasePage {
  // Locators
  readonly logo: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cartButton: Locator;
  readonly myAccountDropdown: Locator;
  readonly loginLink: Locator;
  readonly registerLink: Locator;
  readonly featuredProducts: Locator;
  readonly categoryMenu: Locator;
  readonly currencyDropdown: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.logo = page.locator('#logo');
    this.searchInput = page.locator('input[name="search"]');
    this.searchButton = page.locator('button.btn-default.btn-lg');
    this.cartButton = page.locator('#cart button');
    this.myAccountDropdown = page.locator('.dropdown:has-text("My Account")');
    this.loginLink = page.locator('a:has-text("Login")');
    this.registerLink = page.locator('a:has-text("Register")');
    this.featuredProducts = page.locator('.product-layout');
    this.categoryMenu = page.locator('#menu');
    this.currencyDropdown = page.locator('#form-currency');
  }

  /**
   * Navigate to home page
   */
  async navigate(): Promise<void> {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  /**
   * Search for a product
   */
  async searchProduct(productName: string): Promise<void> {
    await this.fill(this.searchInput, productName);
    await this.click(this.searchButton);
    await this.waitForPageLoad();
  }

  /**
   * Click on My Account dropdown
   */
  async openMyAccountMenu(): Promise<void> {
    await this.click(this.myAccountDropdown);
  }

  /**
   * Navigate to login page
   */
  async goToLogin(): Promise<void> {
    await this.openMyAccountMenu();
    await this.click(this.loginLink);
    await this.waitForPageLoad();
  }

  /**
   * Navigate to registration page
   */
  async goToRegister(): Promise<void> {
    await this.openMyAccountMenu();
    await this.click(this.registerLink);
    await this.waitForPageLoad();
  }

  /**
   * Get number of featured products
   */
  async getFeaturedProductsCount(): Promise<number> {
    return await this.featuredProducts.count();
  }

  /**
   * Click on a category from menu
   */
  async clickCategory(categoryName: string): Promise<void> {
    const category = this.page.locator(`#menu a:has-text("${categoryName}")`);
    await this.click(category);
    await this.waitForPageLoad();
  }

  /**
   * Add first featured product to cart
   */
  async addFirstFeaturedProductToCart(): Promise<void> {
    const firstProduct = this.featuredProducts.first();
    const addToCartButton = firstProduct.locator('button[title="Add to Cart"]');
    await this.click(addToCartButton);
    await this.page.waitForTimeout(2000); // Wait for cart update
  }

  /**
   * Open shopping cart
   */
  async openCart(): Promise<void> {
    await this.click(this.cartButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Change currency
   */
  async changeCurrency(currency: string): Promise<void> {
    await this.click(this.currencyDropdown);
    const currencyOption = this.page.locator(`button[name="${currency}"]`);
    await this.click(currencyOption);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Verify home page is loaded
   */
  async verifyPageLoaded(): Promise<boolean> {
    return await this.isVisible(this.logo) && 
           await this.isVisible(this.searchInput);
  }

  /**
   * Get cart item count
   */
  async getCartItemCount(): Promise<string> {
    const cartText = await this.getText(this.cartButton);
    const match = cartText.match(/\d+/);
    return match ? match[0] : '0';
  }
}
