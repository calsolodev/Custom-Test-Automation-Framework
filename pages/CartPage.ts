import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Shopping Cart Page Object Model
 * Contains all elements and actions for the shopping cart page
 */
export class CartPage extends BasePage {
  // Locators
  readonly cartItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly quantityInputs: Locator;
  readonly updateButtons: Locator;
  readonly removeButtons: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly subtotalPrice: Locator;
  readonly totalPrice: Locator;
  readonly emptyCartMessage: Locator;
  readonly couponInput: Locator;
  readonly applyCouponButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.cartItems = page.locator('.table-responsive tbody tr');
    this.productNames = page.locator('.table-responsive tbody tr td:nth-child(2) a');
    this.productPrices = page.locator('.table-responsive tbody tr td:nth-child(5)');
    this.quantityInputs = page.locator('input[name^="quantity"]');
    this.updateButtons = page.locator('button[data-original-title="Update"]');
    this.removeButtons = page.locator('button[data-original-title="Remove"]');
    this.continueShoppingButton = page.locator('a:has-text("Continue Shopping")');
    this.checkoutButton = page.locator('a:has-text("Checkout")');
    this.subtotalPrice = page.locator('.table-responsive tfoot tr:has-text("Sub-Total") td:last-child');
    this.totalPrice = page.locator('.table-responsive tfoot tr:has-text("Total") td:last-child');
    this.emptyCartMessage = page.locator('p:has-text("Your shopping cart is empty!")');
    this.couponInput = page.locator('#input-coupon');
    this.applyCouponButton = page.locator('#button-coupon');
  }

  /**
   * Navigate to cart page
   */
  async navigate(): Promise<void> {
    await this.goto('/index.php?route=checkout/cart');
    await this.waitForPageLoad();
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    if (await this.isCartEmpty()) {
      return 0;
    }
    return await this.cartItems.count();
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    return await this.isVisible(this.emptyCartMessage);
  }

  /**
   * Get product names in cart
   */
  async getProductNames(): Promise<string[]> {
    const count = await this.productNames.count();
    const names: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const name = await this.productNames.nth(i).textContent();
      if (name) names.push(name.trim());
    }
    
    return names;
  }

  /**
   * Update quantity for a product
   */
  async updateQuantity(index: number, quantity: number): Promise<void> {
    const quantityInput = this.quantityInputs.nth(index);
    await this.clearInput(quantityInput);
    await this.fill(quantityInput, quantity.toString());
    await this.click(this.updateButtons.nth(index));
    await this.page.waitForTimeout(2000);
  }

  /**
   * Remove product from cart
   */
  async removeProduct(index: number): Promise<void> {
    await this.click(this.removeButtons.nth(index));
    await this.page.waitForTimeout(2000);
  }

  /**
   * Get subtotal price
   */
  async getSubtotal(): Promise<string> {
    return await this.getText(this.subtotalPrice);
  }

  /**
   * Get total price
   */
  async getTotal(): Promise<string> {
    return await this.getText(this.totalPrice);
  }

  /**
   * Click continue shopping
   */
  async clickContinueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
    await this.waitForPageLoad();
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.click(this.checkoutButton);
    await this.waitForPageLoad();
  }

  /**
   * Apply coupon code
   */
  async applyCoupon(couponCode: string): Promise<void> {
    await this.fill(this.couponInput, couponCode);
    await this.click(this.applyCouponButton);
    await this.page.waitForTimeout(2000);
  }

  /**
   * Clear cart (remove all items)
   */
  async clearCart(): Promise<void> {
    const itemCount = await this.getCartItemCount();
    
    for (let i = itemCount - 1; i >= 0; i--) {
      await this.removeProduct(0); // Always remove first item
      await this.page.waitForTimeout(1000);
    }
  }
}
