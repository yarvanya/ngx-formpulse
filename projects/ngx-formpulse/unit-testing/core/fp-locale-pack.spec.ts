import type {FpLocale} from '../../lib/core/fp-locale';
import type {FpLocaleMessages, FpLocalePack} from '../../lib/core/fp-locale-pack';
import type {FpMessage} from '../../lib/core/fp-message';
import type {FpCardNumberError} from '../../lib/validators/card-number/card-number';
import type {FpEmailError} from '../../lib/validators/email/email';
import type {FpIbanError} from '../../lib/validators/iban/iban';
import type {FpMatchError} from '../../lib/validators/match/match';
import type {FpMobilePhoneError} from '../../lib/validators/mobile-phone/mobile-phone';
import type {FpPasswordError} from '../../lib/validators/password/password';
import type {FpPostCodeError} from '../../lib/validators/post-code/post-code';
import type {FpRequiredError} from '../../lib/validators/required/required';
import type {FpUrlError} from '../../lib/validators/url/url';

describe('FpLocalePack', () => {
  it('requires a message for every validator', () => {
    expectTypeOf<FpLocaleMessages>().toEqualTypeOf<{readonly fpCardNumber: FpMessage<FpCardNumberError>; readonly fpEmail: FpMessage<FpEmailError>; readonly fpIban: FpMessage<FpIbanError>; readonly fpMatch: FpMessage<FpMatchError>; readonly fpMobilePhone: FpMessage<FpMobilePhoneError>; readonly fpPassword: FpMessage<FpPasswordError>; readonly fpPostCode: FpMessage<FpPostCodeError>; readonly fpRequired: FpMessage<FpRequiredError>; readonly fpUrl: FpMessage<FpUrlError>}>();
    expectTypeOf({}).not.toExtend<FpLocaleMessages>();
  });

  it('pairs a locale with its messages', () => {
    expectTypeOf<FpLocalePack['locale']>().toEqualTypeOf<FpLocale>();
    expectTypeOf<FpLocalePack['messages']>().toEqualTypeOf<FpLocaleMessages>();
  });
});
