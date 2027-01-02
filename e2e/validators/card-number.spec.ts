import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const REACTIVE_LABEL = 'Card number (Reactive Forms)';
const SIGNAL_LABEL = 'Card number (Signal Forms)';
const MESSAGE_TABLE_ROW_COUNT = 8;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function typeInBothFields(page: Page, card_number: string): Promise<void> {
  await page.getByRole('textbox', {name: REACTIVE_LABEL}).fill(card_number);
  await page.getByRole('textbox', {name: SIGNAL_LABEL}).fill(card_number);
}

async function expectBothErrors(page: Page, expected_message: string): Promise<void> {
  await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAccessibleDescription(expected_message);
  await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAccessibleDescription(expected_message);
}

async function expectDetectedBrand(page: Page, brand_name: string): Promise<void> {
  await expect(page.getByText('Detected brand (Reactive Forms):')).toContainText(brand_name);
  await expect(page.getByText('Detected brand (Signal Forms):')).toContainText(brand_name);
}

async function selectBrands(page: Page, brand_names: readonly string[]): Promise<void> {
  const brandsField = page.getByRole('combobox', {name: 'Accepted brands (none = every brand)'});
  await brandsField.focus();
  await brandsField.press('Enter');
  for (const brandName of brand_names) {
    await page.getByRole('option', {name: brandName, exact: true}).click();
  }
  await page.keyboard.press('Escape');
}

test.describe('fpCardNumber page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/card-number');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpCardNumber'}).click();
    await expect(page).toHaveTitle('fpCardNumber | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpCardNumber'})).toBeVisible();
  });

  test('documents the options, the reasons, the brands, the comparison and the messages', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpCardNumberOptions'})).toContainText('strict');
    await expect(page.getByRole('table', {name: 'FpCardNumberErrorReason'})).toContainText('checksum');
    await expect(page.getByRole('table', {name: 'FpCardBrand'})).toContainText('FpCardBrand.AmericanExpress');
    await expect(page.getByRole('table', {name: 'Card number validators compared'})).toContainText('Yes, not for UnionPay');
    await expect(page.getByRole('complementary', {name: 'Sources'}).getByRole('link', {name: 'Braintree credit-card-type (opens in a new tab)'})).toHaveAttribute('target', '_blank');
    const messagesTable = page.getByRole('table', {name: 'Built-in fpCardNumber messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Приймаються лише картки Visa і Mastercard.');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('accepts a card number in groups and shows its brand', async ({page}) => {
      await typeInBothFields(page, '4111 1111 1111 1111');
      await expectBothErrors(page, '');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expectDetectedBrand(page, 'Visa');
    });

    test('detects the brand while typing', async ({page}) => {
      await typeInBothFields(page, '5');
      await expectDetectedBrand(page, 'none yet');
      await typeInBothFields(page, '37');
      await expectDetectedBrand(page, 'American Express');
      await expectBothErrors(page, 'American Express card numbers have 15 digits.');
    });

    test('reports a typo and a wrong character', async ({page}) => {
      await typeInBothFields(page, '4111 1111 1111 1112');
      await expectBothErrors(page, 'Check the card number for typos.');
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAttribute('aria-invalid', 'true');
      await typeInBothFields(page, '4111.1111.1111.1111');
      await expectBothErrors(page, 'Enter the card number using digits only.');
    });

    test('accepts only digits with strict', async ({page}) => {
      await page.getByRole('switch', {name: 'Digits only (strict)'}).click();
      await typeInBothFields(page, '4111 1111 1111 1111');
      await expectBothErrors(page, 'Enter the card number using digits only.');
      await typeInBothFields(page, '4111111111111111');
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpCardNumber({strict: true})');
    });

    test('limits the accepted brands', async ({page}) => {
      await selectBrands(page, ['Visa', 'Mastercard']);
      await typeInBothFields(page, '3782 822463 10005');
      await expectBothErrors(page, 'Only Visa and Mastercard cards are accepted.');
      await typeInBothFields(page, '5555 5555 5555 4444');
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('fpCardNumber(path.cardNumber, {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]})');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await typeInBothFields(page, '4111 1111');
      await expectBothErrors(page, 'Номер картки Visa має 16, 18 або 19 цифр.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpCardNumber({locale: FpLocale.Uk})');
    });

    test('applies a test case to both fields with its options', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: an American Express card when only Visa and Mastercard are accepted (brand)'}).click();
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveValue('378282246310005');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveValue('378282246310005');
      await expectBothErrors(page, 'Only Visa and Mastercard cards are accepted.');
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await typeInBothFields(page, '4111 1111 1111 1112');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
