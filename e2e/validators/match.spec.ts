import type {Page} from '@playwright/test';
import {expect, test} from '../fixtures/sandbox-test';

const FORM_SYSTEMS = ['Reactive Forms', 'Signal Forms'] as const;
const MESSAGE_TABLE_ROW_COUNT = 8;

async function openTab(page: Page, tab_name: string): Promise<void> {
  await page.getByRole('tab', {name: tab_name}).click();
  await expect(page.getByRole('tab', {name: tab_name})).toHaveAttribute('aria-selected', 'true');
}

async function fillBothForms(page: Page, original: string, repeat: string): Promise<void> {
  for (const formSystem of FORM_SYSTEMS) {
    await page.getByRole('textbox', {name: `Original (${formSystem})`}).fill(original);
    await page.getByRole('textbox', {name: `Repeat (${formSystem})`}).fill(repeat);
  }
}

async function fillBothOriginals(page: Page, original: string): Promise<void> {
  for (const formSystem of FORM_SYSTEMS) {
    await page.getByRole('textbox', {name: `Original (${formSystem})`}).fill(original);
  }
}

async function expectRepeatErrors(page: Page, expected_message: string): Promise<void> {
  for (const formSystem of FORM_SYSTEMS) {
    await expect(page.getByRole('textbox', {name: `Repeat (${formSystem})`})).toHaveAccessibleDescription(expected_message);
  }
}

test.describe('fpMatch page', () => {
  test.beforeEach(async ({openPage}) => {
    await openPage('/validators/match');
  });

  test('is reachable from the navigation', async ({page, openPage}) => {
    await openPage('/');
    await page.getByRole('navigation', {name: 'Main'}).getByRole('link', {name: 'fpMatch'}).click();
    await expect(page).toHaveTitle('fpMatch | FormPulse');
    await expect(page.getByRole('heading', {level: 1, name: 'fpMatch'})).toBeVisible();
  });

  test('documents the options, the subjects, the comparison and the messages', async ({page}) => {
    await expect(page.getByRole('tab')).toHaveText(['Description', 'API', 'Examples']);
    await openTab(page, 'API');
    await expect(page.getByRole('table', {name: 'FpMatchOptions'})).toContainText('ignoreWhitespace');
    await expect(page.getByRole('table', {name: 'FpMatchSubject'})).toContainText('FpMatchSubject.Email');
    await expect(page.getByRole('table', {name: 'Field match validators compared'})).toContainText('Needs an error state matcher');
    await expect(page.getByRole('complementary', {name: 'Sources'}).getByRole('link', {name: 'Zod: refine (opens in a new tab)'})).toHaveAttribute('target', '_blank');
    const messagesTable = page.getByRole('table', {name: 'Built-in fpMatch messages'});
    await expect(messagesTable.getByRole('row')).toHaveCount(MESSAGE_TABLE_ROW_COUNT);
    await expect(messagesTable).toContainText('Паролі не збігаються.');
  });

  test.describe('Examples', () => {
    test.beforeEach(async ({page}) => {
      await openTab(page, 'Examples');
    });

    test('reports a mismatch on the repeat field only', async ({page}) => {
      await fillBothForms(page, 'Secret-2027', 'Secret-2028');
      await expectRepeatErrors(page, 'The passwords do not match.');
      for (const formSystem of FORM_SYSTEMS) {
        await expect(page.getByRole('textbox', {name: `Repeat (${formSystem})`})).toHaveAttribute('aria-invalid', 'true');
        await expect(page.getByRole('textbox', {name: `Original (${formSystem})`})).toHaveAttribute('aria-invalid', 'false');
      }
      await fillBothForms(page, 'Secret-2027', 'Secret-2027');
      await expectRepeatErrors(page, '');
    });

    test('follows changes of the original field', async ({page}) => {
      await fillBothForms(page, 'Secret-2027', 'Secret-2027');
      await expectRepeatErrors(page, '');
      await fillBothOriginals(page, 'Secret-2028');
      await expectRepeatErrors(page, 'The passwords do not match.');
      await fillBothOriginals(page, 'Secret-2027');
      await expectRepeatErrors(page, '');
    });

    test('accepts an empty repeat field', async ({page}) => {
      await fillBothForms(page, 'Secret-2027', 'a');
      await expectRepeatErrors(page, 'The passwords do not match.');
      await fillBothForms(page, 'Secret-2027', '');
      await expectRepeatErrors(page, '');
    });

    test('ignores letter case and whitespace when asked', async ({page}) => {
      await page.getByRole('combobox', {name: 'Subject'}).click();
      await page.getByRole('option', {name: 'Email'}).click();
      await fillBothForms(page, 'name@example.com', 'Name@Example.com ');
      await expectRepeatErrors(page, 'The email addresses do not match.');
      await page.getByRole('switch', {name: 'Ignore letter case'}).click();
      await expectRepeatErrors(page, 'The email addresses do not match.');
      await page.getByRole('switch', {name: 'Ignore whitespace'}).click();
      await expectRepeatErrors(page, '');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpMatch(\'password\', {subject: FpMatchSubject.Email, ignoreCase: true, ignoreWhitespace: true})');
      await expect(page.getByRole('figure').filter({hasText: 'Signal Forms'})).toContainText('fpMatch(path.passwordConfirmation, path.password, {subject: FpMatchSubject.Email, ignoreCase: true, ignoreWhitespace: true})');
    });

    test('shows the generic message for the Value subject', async ({page}) => {
      await page.getByRole('combobox', {name: 'Subject'}).click();
      await page.getByRole('option', {name: 'Value'}).click();
      await fillBothForms(page, 'UA21', 'UA22');
      await expectRepeatErrors(page, 'The values do not match.');
    });

    test('shows the message in the selected language', async ({page}) => {
      await page.getByRole('combobox', {name: 'Message language'}).click();
      await page.getByRole('option', {name: 'Ukrainian', exact: true}).click();
      await fillBothForms(page, 'Secret-2027', 'Secret-2028');
      await expectRepeatErrors(page, 'Паролі не збігаються.');
      await expect(page.getByRole('figure').filter({hasText: 'Reactive Forms'})).toContainText('fpMatch(\'password\', {subject: FpMatchSubject.Password, locale: FpLocale.Uk})');
    });

    test('applies a test case to both forms with its options', async ({page}) => {
      await page.getByRole('button', {name: 'Apply case: a code in another letter case with both options'}).click();
      for (const formSystem of FORM_SYSTEMS) {
        await expect(page.getByRole('textbox', {name: `Original (${formSystem})`})).toHaveValue('UA2132231300');
        await expect(page.getByRole('textbox', {name: `Repeat (${formSystem})`})).toHaveValue('ua21 3223 1300');
      }
      await expect(page.getByRole('switch', {name: 'Ignore letter case'})).toBeChecked();
      await expect(page.getByRole('switch', {name: 'Ignore whitespace'})).toBeChecked();
      await expectRepeatErrors(page, '');
    });

    test('has no accessibility violations', async ({page, expectNoAccessibilityViolations}) => {
      await fillBothForms(page, 'Secret-2027', 'Secret-2028');
      await expectNoAccessibilityViolations();
    });
  });

  test('has no accessibility violations on the Description and API tabs', async ({page, expectNoAccessibilityViolations}) => {
    await expectNoAccessibilityViolations();
    await openTab(page, 'API');
    await expectNoAccessibilityViolations();
  });
});
