import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product Page Object Model
 * Contains all elements and actions for the product detail page
 */
export class ProductPage extends BasePage {
  // Locators
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly productDescription: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly addToWishlistButton: Locator;
  readonly compareButton: Locator;
  readonly productImages: Locator;
  readonly thumbnails: Locator;
  readonly successAlert: Locator;
  readonly reviewTab: Locator;
  readonly writeReviewButton: Locator;
  readonly availabilityStatus: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.productTitle = page.locator('h1');
    this.productPrice = page.locator('.price-new, .price');
    this.productDescription = page.locator('#tab-description');
    this.quantityInput = page.locator('#input-quantity');
    this.addToCartButton = page.locator('#button-cart');
    this.addToWishlistButton = page.locator('button[data-original-title="Add to Wish List"]');
    this.compareButton = page.locator('button[data-original-title="Compare this Product"]');
    this.productImages = page.locator('.thumbnail-additional img');
    this.thumbnails = page.locator('.image-additional img');
    this.successAlert = page.locator('.alert-success');
    this.reviewTab = page.locator('a[href="#tab-review"]');
    this.writeReviewButton = page.locator('#button-review');
    this.availabilityStatus = page.locator('.list-unstyled:has-text("Availability")');
  }

  /**
   * Get product title
   */
  async getProductTitle(): Promise<string> {
    return await this.getText(this.productTitle);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  /**
   * Set quantity
   */
  async setQuantity(quantity: number): Promise<void> {
    await this.clearInput(this.quantityInput);
    await this.fill(this.quantityInput, quantity.toString());
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
    await this.page.waitForTimeout(2000);
  }

  /**
   * Add product to wishlist
   */
  async addToWishlist(): Promise<void> {
    await this.click(this.addToWishlistButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Add product to compare
   */
  async addToCompare(): Promise<void> {
    await this.click(this.compareButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click on product thumbnail
   */
  async clickThumbnail(index: number): Promise<void> {
    const thumbnail = this.thumbnails.nth(index);
    await this.click(thumbnail);
    await this.page.waitForTimeout(500);
  }

  /**
   * Check if success message is displayed
   */
  async isSuccessMessageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.successAlert);
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string> {
    if (await this.isSuccessMessageDisplayed()) {
      return await this.getText(this.successAlert);
    }
    return '';
  }

  /**
   * Click on reviews tab
   */
  async clickReviewsTab(): Promise<void> {
    await this.click(this.reviewTab);
    await this.page.waitForTimeout(500);
  }

  /**
   * Check product availability
   */
  async isProductAvailable(): Promise<boolean> {
    const status = await this.getText(this.availabilityStatus);
    return status.includes('In Stock');
  }

  /**
   * Get number of product images
   */
  async getImageCount(): Promise<number> {
    return await this.thumbnails.count();
  }
}
