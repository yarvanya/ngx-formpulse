import type {FpErrorMap, FpValidatorKey} from '../../lib/core/fp-error-map';
import type {FpCardNumberError} from '../../lib/validators/card-number/card-number';
import type {FpEmailError} from '../../lib/validators/email/email';
import type {FpIbanError} from '../../lib/validators/iban/iban';
import type {FpMatchError} from '../../lib/validators/match/match';
import type {FpMobilePhoneError} from '../../lib/validators/mobile-phone/mobile-phone';
import type {FpPasswordError} from '../../lib/validators/password/password';
import type {FpPostCodeError} from '../../lib/validators/post-code/post-code';
import type {FpRequiredError} from '../../lib/validators/required/required';
import type {FpUrlError} from '../../lib/validators/url/url';

describe('FpErrorMap', () => {
  it('lists every validator key', () => {
    expectTypeOf<FpValidatorKey>().toEqualTypeOf<'fpCardNumber' | 'fpEmail' | 'fpIban' | 'fpMatch' | 'fpMobilePhone' | 'fpPassword' | 'fpPostCode' | 'fpRequired' | 'fpUrl'>();
  });

  it('maps each key to its error type', () => {
    expectTypeOf<FpErrorMap['fpCardNumber']>().toEqualTypeOf<FpCardNumberError>();
    expectTypeOf<FpErrorMap['fpEmail']>().toEqualTypeOf<FpEmailError>();
    expectTypeOf<FpErrorMap['fpIban']>().toEqualTypeOf<FpIbanError>();
    expectTypeOf<FpErrorMap['fpMatch']>().toEqualTypeOf<FpMatchError>();
    expectTypeOf<FpErrorMap['fpMobilePhone']>().toEqualTypeOf<FpMobilePhoneError>();
    expectTypeOf<FpErrorMap['fpPassword']>().toEqualTypeOf<FpPasswordError>();
    expectTypeOf<FpErrorMap['fpPostCode']>().toEqualTypeOf<FpPostCodeError>();
    expectTypeOf<FpErrorMap['fpRequired']>().toEqualTypeOf<FpRequiredError>();
    expectTypeOf<FpErrorMap['fpUrl']>().toEqualTypeOf<FpUrlError>();
  });
});
