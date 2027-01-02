import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const REACTIVE_LABEL = 'Password (Reactive Forms)';
const SIGNAL_LABEL = 'Password (Signal Forms)';
const REACTIVE_CHECKLIST = 'Password rules (Reactive Forms)';
const SIGNAL_CHECKLIST = 'Password rules (Signal Forms)';
const MESSAGE_TABLE_ROW_COUNT = 8;
const REQUIRED_DIGITS = 2;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function typeInBothFields(page: Page, password: string): Promise<void> {
  await page.getByRole('textbox', {name: REACTIVE_LABEL}).fill(password);
  await page.getByRole('textbox', {name: SIGNAL_LABEL}).fill(password);
}

async function expectBothErrors(page: Page, expected_message: string): Promise<void> {
  await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAccessibleDescription(expected_message);
  await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAccessibleDescription(expected_message);
}

async function setCount(page: Page, field_label: string, count: number): Promise<void> {
  await page.getByRole('spinbutton', {name: field_label}).fill(String(count));
}

test.describe('fpPassword page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/password');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpPassword'}).click();
    await expect(page).toHaveTitle('fpPassword | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpPassword'})).toBeVisible();
  });

  test('offers Description, API and Examples tabs with the standards', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await expect(page.getByRole('complementary', {name: 'Standards'}).getByRole('link', {name: 'NIST SP 800-63B rev. 4 (opens in a new tab)'})).toHaveAttribute('target', '_blank');
  });

  test('documents the options, the reasons, the comparison and the messages', async ({page}) => {
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpPasswordOptions'})).toContainText('forbiddenPasswords');
    await expect(page.getByRole('table', {name: 'FpPasswordErrorReason'})).toContainText('repeated');
    await expect(page.getByRole('table', {name: 'Password validators compared'})).toContainText('Shall not be required');
    const messagesTable = page.getByRole('table', {name: 'Built-in fpPassword messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Використайте щонайменше 12 символів, 1 велику літеру, 2 цифри і 1 спецсимвол.');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('accepts a passphrase with spaces and Unicode by default', async ({page}) => {
      await typeInBothFields(page, 'кава з молоком 2027');
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expectBothErrors(page, '');
    });

    test('asks for the minimum length', async ({page}) => {
      await typeInBothFields(page, 'short');
      await expectBothErrors(page, 'Use at least 8 characters.');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAttribute('aria-invalid', 'true');
    });

    test('lists every unmet rule in one message and in the checklist', async ({page}) => {
      await setCount(page, 'Uppercase letters', 1);
      await setCount(page, 'Digits', REQUIRED_DIGITS);
      await setCount(page, 'Symbols', 1);
      await typeInBothFields(page, 'abc');
      await expectBothErrors(page, 'Use at least 8 characters, 1 uppercase letter, 2 digits, and 1 symbol.');
      for (const checklistName of [REACTIVE_CHECKLIST, SIGNAL_CHECKLIST]) {
        await expect(page.getByRole('list', {name: checklistName}).getByRole('listitem')).toHaveText([
          /At least 8 characters: not met/,
          /At most 64 characters: met/,
          /1 uppercase letter: not met/,
          /2 digits: not met/,
          /1 symbol: not met/
        ]);
      }
      await typeInBothFields(page, 'Abcdefg12!');
      await expectBothErrors(page, '');
      await expect(page.getByRole('list', {name: SIGNAL_CHECKLIST}).getByRole('listitem').filter({hasText: 'not met'})).toHaveCount(0);
    });

    test('forbids whitespace, non-ASCII characters and repeats when asked', async ({page}) => {
      await page.getByRole('switch', {name: 'Allow whitespace'}).click();
      await typeInBothFields(page, 'abc defgh');
      await expectBothErrors(page, 'Remove the spaces.');
      await page.getByRole('switch', {name: 'Allow Unicode'}).click();
      await typeInBothFields(page, 'пароль123');
      await expectBothErrors(page, 'Use only Latin letters, digits and symbols.');
      await setCount(page, 'Repeats in a row (0 = not limited)', REQUIRED_DIGITS);
      await typeInBothFields(page, 'aaabcdefg');
      await expectBothErrors(page, 'Do not repeat a character more than 2 times in a row.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpPassword({allowWhitespace: false, allowUnicode: false, maxRepeatedCharacters: 2})');
    });

    test('rejects common passwords when the list is on', async ({page}) => {
      await typeInBothFields(page, 'password');
      await expectBothErrors(page, '');
      await page.getByRole('switch', {name: 'Reject common passwords'}).click();
      await expectBothErrors(page, 'This password is too common. Choose another one.');
      await expect(page.getByRole('list', {name: REACTIVE_CHECKLIST})).toContainText('Not a common password: not met');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('fpPassword(path.password, {forbiddenPasswords: fpCommonPasswords})');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await typeInBothFields(page, 'abc');
      await expectBothErrors(page, 'Використайте щонайменше 8 символів.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpPassword({locale: FpLocale.Uk})');
    });

    test('applies a test case to both fields with its options', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: no digit (digit)'}).click();
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveValue('Abcdefg!');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveValue('Abcdefg!');
      await expect(page.getByRole('spinbutton', {name: 'Digits'})).toHaveValue('1');
      await expectBothErrors(page, 'Use at least 1 digit.');
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await setCount(page, 'Digits', 1);
      await typeInBothFields(page, 'abc');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
