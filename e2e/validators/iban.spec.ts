import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const REACTIVE_LABEL = 'IBAN (Reactive Forms)';
const SIGNAL_LABEL = 'IBAN (Signal Forms)';
const UKRAINIAN_IBAN = 'UA213223130000026007233566001';
const UKRAINIAN_PRINT_IBAN = 'ua21 3223 1300 0002 6007 2335 6600 1';
const GERMAN_IBAN = 'DE89370400440532013000';
const MESSAGE_TABLE_ROW_COUNT = 8;
const SINGLE_RESULT_ROW_COUNT = 2;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function typeInBothFields(page: Page, iban: string): Promise<void> {
  await page.getByRole('textbox', {name: REACTIVE_LABEL}).fill(iban);
  await page.getByRole('textbox', {name: SIGNAL_LABEL}).fill(iban);
}

async function expectBothErrors(page: Page, expected_message: string): Promise<void> {
  await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAccessibleDescription(expected_message);
  await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAccessibleDescription(expected_message);
}

async function chooseCountry(page: Page, country_name: string): Promise<void> {
  const countriesField = page.getByRole('combobox', {name: 'Countries (none = any)'});
  await countriesField.focus();
  await countriesField.press('Enter');
  await page.getByRole('option', {name: country_name, exact: true}).click();
  await page.keyboard.press('Escape');
}

test.describe('fpIban page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/iban');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpIban'}).click();
    await expect(page).toHaveTitle('fpIban | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpIban'})).toBeVisible();
  });

  test('offers Description, API and Examples tabs with the data source and the discrimination note', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await expect(page.getByRole('complementary', {name: 'Data source'}).getByRole('link', {name: 'ibantools (opens in a new tab)'})).toHaveAttribute('target', '_blank');
    await expect(page.getByRole('complementary', {name: 'IBAN discrimination note'})).toContainText('SEPA Regulation 260/2012');
  });

  test('documents the reasons, the messages and the countries', async ({page}) => {
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpIbanErrorReason'})).toContainText('countryNotAllowed');
    const messagesTable = page.getByRole('table', {name: 'Built-in fpIban messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Кількість символів у цьому IBAN має бути 29.');
    await page.getByLabel('Search IBAN countries').fill('ukraine');
    const countriesTable = page.getByRole('table', {name: 'IBAN countries'});
    await expect(countriesTable.getByRole('row')).toHaveCount(SINGLE_RESULT_ROW_COUNT);
    await expect(countriesTable).toContainText('29');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('accepts the electronic and the print notation in lower case', async ({page}) => {
      await typeInBothFields(page, UKRAINIAN_IBAN);
      await expectBothErrors(page, '');
      await typeInBothFields(page, UKRAINIAN_PRINT_IBAN);
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expectBothErrors(page, '');
    });

    test('tells what is wrong with the value', async ({page}) => {
      await typeInBothFields(page, 'UA2132231300000260072335660');
      await expectBothErrors(page, 'This IBAN must have 29 characters.');
      await typeInBothFields(page, 'UA213223130000026007233566002');
      await expectBothErrors(page, 'This IBAN is not valid. Check that every character is entered correctly.');
      await typeInBothFields(page, 'UA21-3223-1300');
      await expectBothErrors(page, 'An IBAN contains only letters and digits.');
    });

    test('rejects the print notation in strict mode', async ({page}) => {
      await typeInBothFields(page, UKRAINIAN_PRINT_IBAN);
      await page.getByRole('switch', {name: 'Strict matching'}).click();
      await expectBothErrors(page, 'Enter the IBAN without spaces, in capital letters.');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('fpIban(path.iban, {strict: true})');
    });

    test('limits the value to the chosen country', async ({page}) => {
      await chooseCountry(page, 'Ukraine (UA)');
      await typeInBothFields(page, GERMAN_IBAN);
      await expectBothErrors(page, 'IBANs of this country are not accepted.');
      await typeInBothFields(page, UKRAINIAN_IBAN);
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpIban(FpCountry.UA)');
    });

    test('limits the value to the SEPA zone', async ({page}) => {
      await page.getByRole('switch', {name: 'SEPA countries only'}).click();
      await typeInBothFields(page, UKRAINIAN_IBAN);
      await expectBothErrors(page, 'IBANs of this country are not accepted.');
      await typeInBothFields(page, GERMAN_IBAN);
      await expectBothErrors(page, '');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await typeInBothFields(page, 'UA213223130000026007233566002');
      await expectBothErrors(page, 'Цей IBAN недійсний. Перевірте, чи правильно введено кожен символ.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpIban({locale: FpLocale.Uk})');
    });

    test('applies a test case to both fields', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: French IBAN with a wrong RIB key (checksum)'}).click();
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveValue('FR8420041010050500013M02607');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveValue('FR8420041010050500013M02607');
      await expectBothErrors(page, 'This IBAN is not valid. Check that every character is entered correctly.');
    });

    test('copies a code example', async ({page, context}) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.getByRole('button', {name: 'Copy Reactive Forms code'}).click();
      await expect(page.getByRole('button', {name: 'Copied Reactive Forms code'})).toBeVisible();
      const copiedText = await page.evaluate(async () => navigator.clipboard.readText());
      expect(copiedText).toContain('fpIban()');
    });

    test('shows a validity icon with a tooltip', async ({page}) => {
      await typeInBothFields(page, 'UA213223130000026007233566002');
      const reactiveFormField = page.locator('mat-form-field').filter({has: page.getByRole('textbox', {name: REACTIVE_LABEL})});
      await reactiveFormField.getByRole('img', {name: 'Validity: invalid'}).hover();
      await expect(page.locator('.mat-mdc-tooltip')).toHaveText('Invalid');
      await typeInBothFields(page, UKRAINIAN_IBAN);
      const signalFormField = page.locator('mat-form-field').filter({has: page.getByRole('textbox', {name: SIGNAL_LABEL})});
      await expect(signalFormField.getByRole('img', {name: 'Validity: valid'})).toBeVisible();
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await typeInBothFields(page, 'UA213223130000026007233566002');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
