import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('Panier et commande - SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Ajouter un produit au panier', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('Supprimer un produit du panier', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#remove-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('Passer une commande complète', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.fill('#first-name', 'Nihel');
    await page.fill('#last-name', 'Said');
    await page.fill('#postal-code', '75001');
    await page.click('#continue');
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('Commande sans prénom : message d\'erreur', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

});