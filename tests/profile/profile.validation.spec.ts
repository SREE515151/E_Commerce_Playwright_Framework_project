//import { test, expect } from '@playwright/test';
import {test, expect} from '../../fixtures/baseFixtures'
import addresses from '../../data/address.json'
// ============================================================
// Test Data
// ============================================================



// ============================================================
// Shared Login Hook
// ============================================================
// test.beforeEach(async ({ page }) => {

//     // Navigate to application
//     await page.goto(loginData.baseUrl);

//     // Login using registered user credentials
//     await page.getByRole('textbox', {
//         name: 'Username or email address'
//     }).fill(loginData.user);

//     await page.getByRole('textbox', {
//         name: 'Password Required'
//     }).fill(loginData.password);

//     await page.getByRole('button', {
//         name: 'Log in'
//     }).click();

//     // Verify login succeeded
//     await expect(
//         page.getByLabel('Account pages')
//             .getByRole('link', { name: 'Log out' })
//     ).toBeVisible();
// });

// ============================================================
// Billing Address Update Test
// ============================================================
const address = addresses[0]
test.describe('Profile Management  @profile', () => {
  test(
    'registered user successfully updates billing address @regression',
    async ({ LoggedInPage:page }) => {

      // --------------------------------------------------------
      // Step 1 - Navigate to Billing Address Page
      // --------------------------------------------------------

      await test.step('Navigate to Billing Address page', async () => {

        await page.goto('/edit-address/');

        await expect(
          page.getByRole('heading', {
            name: 'Billing address'
          })
        ).toBeVisible();

      });

      // --------------------------------------------------------
      // Step 2 - Open Edit Billing Address Form
      // --------------------------------------------------------

      await test.step('Open Edit Billing Address form', async () => {

        const editBillingLink = page.getByRole(
          'link',
          { name: 'Edit Billing address' }
        );

        await expect(editBillingLink).toBeEnabled();

        await Promise.all([
          page.waitForURL(/edit-billing-address|edit-address/),
          editBillingLink.click()
        ]);

        await page.waitForLoadState('domcontentloaded');

        await expect(
          page.getByRole('heading', {
            name: 'Billing address'
          })
        ).toBeVisible();

      });

      // --------------------------------------------------------
      // Step 3 - Update Billing Address
      // --------------------------------------------------------

      await test.step('Update billing address details', async () => {

        await page
          .getByLabel('First name')
          .fill(address.firstName);

        await page
          .getByLabel('Last name')
          .fill(address.lastName);

        await page
          .getByLabel('Street address')
          .fill(address.street);

        await page
          .getByLabel('Town / City')
          .fill(address.city);

        await page
          .locator('#billing_country')
          .selectOption({
            value: address.country
          });

        // Verify entered values before saving

        await expect(
          page.getByLabel('First name')
        ).toHaveValue(
          address.firstName
        );

        await expect(
          page.getByLabel('Last name')
        ).toHaveValue(
          address.lastName
        );

        await expect(
          page.getByLabel('Town / City')
        ).toHaveValue(
          address.city
        );

      });

      // --------------------------------------------------------
      // Step 4 - Save Billing Address
      // --------------------------------------------------------

      await test.step('Save updated billing address', async () => {

        const saveButton = page.getByRole(
          'button',
          { name: 'SAVE ADDRESS' }
        );

        await expect(saveButton).toBeEnabled();

        await saveButton.click();

        await expect(
          page.getByText(
            'Address changed successfully.'
          )
        ).toBeVisible();

      });

      // --------------------------------------------------------
      // Step 5 - Verify Saved Address
      // --------------------------------------------------------

      await test.step('Verify updated billing address is displayed', async () => {

        const billingSection = page.locator(
          '[class*="woocommerce-Address"]'
        );

        const addressBlock =
          billingSection.locator('address');

        await expect(addressBlock)
          .toContainText(
            address.firstName
          );

        await expect(addressBlock)
          .toContainText(
            address.lastName
          );

        await expect(addressBlock)
          .toContainText(
            address.street
          );

        await expect(addressBlock)
          .toContainText(
            address.city
          );

      });

      // --------------------------------------------------------
      // Step 6 - Logout
      // --------------------------------------------------------

      // await test.step('Logout from application', async () => {

      //   const logoutLink = page
      //     .getByLabel('Account pages')
      //     .getByRole('link', {
      //       name: 'Log out'
      //     });

      //   await expect(logoutLink).toBeEnabled();

      //   await Promise.all([
      //     page.waitForURL(/qa-cart/),
      //     logoutLink.click()
      //   ]);

      //   await page.waitForLoadState(
      //     'domcontentloaded'
      //   );

      //   await expect(
      //     page.getByRole('button', {
      //       name: 'LOG IN'
      //     })
      //   ).toBeVisible();

      // });

    }
  )
}
)