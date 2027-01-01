import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const REACTIVE_LABEL = 'Mobile phone (Reactive Forms)';
const SIGNAL_LABEL = 'Mobile phone (Signal Forms)';
const UKRAINIAN_MOBILE = '+380 50 123 45 67';
const POLISH_MOBILE = '+48 512 345 678';
const MESSAGE_TABLE_ROW_COUNT = 8;
const SINGLE_RESULT_ROW_COUNT = 2;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function typeInBothFields(page: Page, phone_number: string): Promise<void> {
  await page.getByRole('textbox', {name: REACTIVE_LABEL}).fill(phone_number);
  await page.getByRole('textbox', {name: SIGNAL_LABEL}).fill(phone_number);
}

async function expectBothErrors(page: Page, expected_message: string): Promise<void> {
  await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAccessibleDescription(expected_message);
  await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAccessibleDescription(expected_message);
}

async function addCountry(page: Page, country_name: string): Promise<void> {
  const countriesField = page.getByRole('combobox', {name: 'Countries'});
  await countriesField.focus();
  await countriesField.press('Enter');
  await page.getByRole('option', {name: country_name, exact: true}).click();
  await page.keyboard.press('Escape');
}

test.describe('fpMobilePhone page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/mobile-phone');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpMobilePhone'}).click();
    await expect(page).toHaveTitle('fpMobilePhone | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpMobilePhone'})).toBeVisible();
  });

  test('offers Description, API and Examples tabs with the data source', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await expect(page.getByRole('complementary', {name: 'Data source'}).getByRole('link', {name: 'Google libphonenumber (opens in a new tab)'})).toHaveAttribute('target', '_blank');
  });

  test('documents the formatting options, the bundle size, the messages and the countries', async ({page}) => {
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpMobilePhoneOptions'})).toContainText('internationalPrefixes');
    await expect(page.getByRole('table', {name: 'Formatting options in practice'})).toContainText('E.164 only');
    await expect(page.getByRole('heading', {level: 2, name: 'Bundle size'})).toBeVisible();
    const messagesTable = page.getByRole('table', {name: 'Built-in fpMobilePhone messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Це не мобільний номер.');
    await page.getByLabel('Search Mobile phone countries').fill('ukraine');
    const countriesTable = page.getByRole('table', {name: 'Mobile phone countries'});
    await expect(countriesTable.getByRole('row')).toHaveCount(SINGLE_RESULT_ROW_COUNT);
    await expect(countriesTable).toContainText('fpMobilePhoneUa');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('accepts a Ukrainian mobile written in any way by default', async ({page}) => {
      for (const phoneNumber of ['+380501234567', UKRAINIAN_MOBILE, '+38 (050) 123-45-67', '00380.50.123.45.67', '050 123 45 67']) {
        await typeInBothFields(page, phoneNumber);
        await expectBothErrors(page, '');
      }
    });

    test('rejects a landline and a wrong number of digits', async ({page}) => {
      await typeInBothFields(page, '+380 44 123 4567');
      await expectBothErrors(page, 'This is not a mobile number.');
      await typeInBothFields(page, '+380 50 123 45');
      await expectBothErrors(page, 'This number has a wrong number of digits, e.g. +380501234567.');
    });

    test('accepts only the passed countries', async ({page}) => {
      await typeInBothFields(page, POLISH_MOBILE);
      await expectBothErrors(page, 'Mobile numbers of this country are not accepted.');
      await addCountry(page, 'Poland (+48)');
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpMobilePhone([fpMobilePhonePl, fpMobilePhoneUa])');
    });

    test('rejects separators that are turned off', async ({page}) => {
      await page.getByRole('switch', {name: 'Dots'}).click();
      await typeInBothFields(page, '+380.50.123.45.67');
      await expectBothErrors(page, 'This number contains a separator that is not allowed, e.g. +380501234567.');
      await typeInBothFields(page, UKRAINIAN_MOBILE);
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('separators: [FpPhoneSeparator.Space, FpPhoneSeparator.Hyphen]');
    });

    test('requires the calling code and the plus sign', async ({page}) => {
      await page.getByRole('combobox', {name: 'Calling code (+380)'}).click();
      await page.getByRole('option', {name: 'Required', exact: true}).click();
      await typeInBothFields(page, '050 123 45 67');
      await expectBothErrors(page, 'Enter the number in the allowed format, e.g. +380501234567.');
      await page.getByRole('switch', {name: '00 (00380…)'}).click();
      await typeInBothFields(page, '00380501234567');
      await expectBothErrors(page, 'Enter the number in the allowed format, e.g. +380501234567.');
      await typeInBothFields(page, UKRAINIAN_MOBILE);
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('callingCode: FpPhoneRequirement.Required');
    });

    test('rejects parentheses when they are turned off', async ({page}) => {
      await page.getByRole('switch', {name: 'Parentheses (050)'}).click();
      await typeInBothFields(page, '+38 (050) 123-45-67');
      await expectBothErrors(page, 'Enter the number without parentheses, e.g. +380501234567.');
    });

    test('forbids the calling code for domestic numbers', async ({page}) => {
      await page.getByRole('combobox', {name: 'Calling code (+380)'}).click();
      await page.getByRole('option', {name: 'Forbidden', exact: true}).click();
      await typeInBothFields(page, UKRAINIAN_MOBILE);
      await expectBothErrors(page, 'Enter the number in the allowed format, e.g. 0501234567.');
      await typeInBothFields(page, '050 123 45 67');
      await expectBothErrors(page, '');
    });

    test('accepts every country with fpMobilePhoneAll', async ({page}) => {
      await page.getByRole('switch', {name: 'All countries (fpMobilePhoneAll)'}).click();
      await typeInBothFields(page, '+44 7400 123456');
      await expectBothErrors(page, '');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await typeInBothFields(page, '+380 44 123 4567');
      await expectBothErrors(page, 'Це не мобільний номер.');
    });

    test('applies a test case to both fields', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: Polish mobile for Ukraine or Poland'}).click();
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveValue(POLISH_MOBILE);
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveValue(POLISH_MOBILE);
      await expectBothErrors(page, '');
    });

    test('copies a code example', async ({page, context}) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.getByRole('button', {name: 'Copy Reactive Forms code'}).click();
      await expect(page.getByRole('button', {name: 'Copied Reactive Forms code'})).toBeVisible();
      const copiedText = await page.evaluate(async () => navigator.clipboard.readText());
      expect(copiedText).toContain('fpMobilePhone(fpMobilePhoneUa)');
    });

    test('shows a validity icon with a tooltip', async ({page}) => {
      await typeInBothFields(page, '+380 44 123 4567');
      const reactiveFormField = page.locator('mat-form-field').filter({has: page.getByRole('textbox', {name: REACTIVE_LABEL})});
      await reactiveFormField.getByRole('img', {name: 'Validity: invalid'}).hover();
      await expect(page.locator('.mat-mdc-tooltip')).toHaveText('Invalid');
      await typeInBothFields(page, UKRAINIAN_MOBILE);
      const signalFormField = page.locator('mat-form-field').filter({has: page.getByRole('textbox', {name: SIGNAL_LABEL})});
      await expect(signalFormField.getByRole('img', {name: 'Validity: valid'})).toBeVisible();
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await typeInBothFields(page, '+380 44 123 4567');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
