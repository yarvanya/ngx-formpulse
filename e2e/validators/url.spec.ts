import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const REACTIVE_LABEL = 'Website (Reactive Forms)';
const SIGNAL_LABEL = 'Website (Signal Forms)';
const MESSAGE_TABLE_ROW_COUNT = 8;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function typeInBothFields(page: Page, address: string): Promise<void> {
  await page.getByRole('textbox', {name: REACTIVE_LABEL}).fill(address);
  await page.getByRole('textbox', {name: SIGNAL_LABEL}).fill(address);
}

async function expectBothErrors(page: Page, expected_message: string): Promise<void> {
  await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAccessibleDescription(expected_message);
  await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAccessibleDescription(expected_message);
}

test.describe('fpUrl page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/url');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpUrl'}).click();
    await expect(page).toHaveTitle('fpUrl | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpUrl'})).toBeVisible();
  });

  test('offers Description, API and Examples tabs with the standards', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await expect(page.getByRole('complementary', {name: 'Standards'}).getByRole('link', {name: 'WHATWG URL Standard (opens in a new tab)'})).toHaveAttribute('target', '_blank');
  });

  test('documents the reasons, the protocols, the comparison and the messages', async ({page}) => {
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpUrlErrorReason'})).toContainText('credentials');
    await expect(page.getByRole('table', {name: 'FpUrlProtocol'})).toContainText('FpUrlProtocol.Wss');
    await expect(page.getByRole('table', {name: 'URL validators compared'})).toContainText('javascript:alert(1)');
    await expect(page.getByRole('complementary', {name: 'Credentials in an address'})).toContainText('evil.example');
    const messagesTable = page.getByRole('table', {name: 'Built-in fpUrl messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Почніть адресу з https:// або http://.');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('accepts a web address with a Cyrillic domain', async ({page}) => {
      await typeInBothFields(page, 'https://приклад.укр/новини?page=2');
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAttribute('aria-invalid', 'false');
      await expectBothErrors(page, '');
    });

    test('tells what is wrong with the value', async ({page}) => {
      await typeInBothFields(page, 'example.com');
      await expectBothErrors(page, 'Start the address with https:// or http://.');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveAttribute('aria-invalid', 'true');
      await typeInBothFields(page, 'https://bank.example@evil.example');
      await expectBothErrors(page, 'Remove the user name and password from the address.');
      await typeInBothFields(page, 'https://example');
      await expectBothErrors(page, 'Check the site name, for example example.com.');
      await typeInBothFields(page, 'https://example.com:0');
      await expectBothErrors(page, 'The port is a number from 1 to 65535.');
      await typeInBothFields(page, 'https://example.com/my page');
      await expectBothErrors(page, 'Enter a web address, for example https://example.com.');
    });

    test('rejects a javascript address', async ({page}) => {
      await typeInBothFields(page, 'javascript:alert(1)');
      await expectBothErrors(page, 'Start the address with https:// or http://.');
    });

    test('accepts https only when http is removed from the protocols', async ({page}) => {
      const protocolsField = page.getByRole('combobox', {name: 'Protocols'});
      await protocolsField.focus();
      await protocolsField.press('Enter');
      await page.getByRole('option', {name: 'http://', exact: true}).click();
      await page.keyboard.press('Escape');
      await typeInBothFields(page, 'http://example.com');
      await expectBothErrors(page, 'Start the address with https://.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpUrl({protocols: [FpUrlProtocol.Https]})');
    });

    test('accepts an address without the scheme when it is optional', async ({page}) => {
      await typeInBothFields(page, 'www.example.com');
      await expectBothErrors(page, 'Start the address with https:// or http://.');
      await page.getByRole('switch', {name: 'Require the scheme'}).click();
      await expectBothErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('fpUrl(path.website, {requireProtocol: false})');
    });

    test('accepts localhost and IP addresses only when allowed', async ({page}) => {
      await typeInBothFields(page, 'http://localhost:4200');
      await expectBothErrors(page, 'Check the site name, for example example.com.');
      await page.getByRole('switch', {name: 'Allow localhost'}).click();
      await expectBothErrors(page, '');
      await typeInBothFields(page, 'http://[::1]:8080');
      await expectBothErrors(page, 'Check the site name, for example example.com.');
      await page.getByRole('switch', {name: 'Allow IP addresses'}).click();
      await expectBothErrors(page, '');
    });

    test('rejects surrounding spaces in strict mode', async ({page}) => {
      await typeInBothFields(page, ' https://example.com ');
      await expectBothErrors(page, '');
      await page.getByRole('switch', {name: 'Strict matching'}).click();
      await expectBothErrors(page, 'Enter a web address, for example https://example.com.');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await typeInBothFields(page, 'https://user@example.com');
      await expectBothErrors(page, 'Приберіть з адреси ім’я користувача та пароль.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpUrl({locale: FpLocale.Uk})');
    });

    test('applies a test case to both fields with its options', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: localhost when it is allowed'}).click();
      await expect(page.getByRole('textbox', {name: REACTIVE_LABEL})).toHaveValue('http://localhost:4200/api');
      await expect(page.getByRole('textbox', {name: SIGNAL_LABEL})).toHaveValue('http://localhost:4200/api');
      await expect(page.getByRole('switch', {name: 'Allow localhost'})).toBeChecked();
      await expectBothErrors(page, '');
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await typeInBothFields(page, 'example.com');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
