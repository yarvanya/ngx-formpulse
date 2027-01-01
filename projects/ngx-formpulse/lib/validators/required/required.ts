import type {FpError} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {isNumber, isObject, isString} from '../../utilities/core.utility';

/**
 * Error of {@link fpRequired}, reported under `errors.fpRequired`.
 *
 * - `message`: the resolved, localized message.
 *
 * @example
 * ```ts
 * const requiredError: FpRequiredError | undefined = control.errors?.['fpRequired'];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fprequired
 */
export type FpRequiredError = FpError;

/**
 * Options of {@link fpRequired}.
 *
 * - `locale`: message locale for this validator only.
 * - `message`: custom message (string or function).
 *
 * @example
 * ```ts
 * fpRequired({message: 'Enter your name.'});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fprequired
 */
export type FpRequiredOptions = FpBaseOptions<FpRequiredError>;

export const REQUIRED_VALIDATOR_KEY = 'fpRequired';

const FILE_LIST_TAG = '[object FileList]';
const SET_TAG = '[object Set]';
const MAP_TAG = '[object Map]';
const DATE_TAG = '[object Date]';
const STRING_TAG = '[object String]';
const NUMBER_TAG = '[object Number]';
const ARRAY_BUFFER_TAG = '[object ArrayBuffer]';
const SIZE_PROPERTY = 'size';
const BYTE_LENGTH_PROPERTY = 'byteLength';
const INVISIBLE_CHARACTERS = /\u200B|\u200C|\u200D|\u2060|\uFEFF/g;

function readTag(control_value: object): string {
  return Object.prototype.toString.call(control_value);
}

function isMissingText(control_value: string): boolean {
  return control_value.replace(INVISIBLE_CHARACTERS, '').trim() === '';
}

function isFileList(control_value: object): control_value is ArrayLike<unknown> {
  return readTag(control_value) === FILE_LIST_TAG;
}

function isMissingTaggedObject(control_value: object): boolean {
  switch (readTag(control_value)) {
    case SET_TAG:
    case MAP_TAG: {
      return Reflect.get(control_value, SIZE_PROPERTY) === 0;
    }
    case ARRAY_BUFFER_TAG: {
      return Reflect.get(control_value, BYTE_LENGTH_PROPERTY) === 0;
    }
    case DATE_TAG:
    case NUMBER_TAG: {
      return Number.isNaN(Number(control_value));
    }
    case STRING_TAG: {
      return isMissingText(String.prototype.valueOf.call(control_value));
    }
    default: {
      return false;
    }
  }
}

function isMissingObject(control_value: object): boolean {
  if (Array.isArray(control_value) || isFileList(control_value)) {
    return control_value.length === 0;
  }
  if (ArrayBuffer.isView(control_value)) {
    return control_value.byteLength === 0;
  }
  return isMissingTaggedObject(control_value);
}

export function isMissingValue(control_value: unknown): boolean {
  if (control_value === null || control_value === undefined) {
    return true;
  }
  if (isString(control_value)) {
    return isMissingText(control_value);
  }
  if (isNumber(control_value)) {
    return Number.isNaN(control_value);
  }
  return isObject(control_value) && isMissingObject(control_value);
}

export function checkRequired(control_value: unknown, validator_options: FpRequiredOptions): FpRequiredError | null {
  if (!isMissingValue(control_value)) {
    return null;
  }
  const message = resolveMessage({
    validatorKey: REQUIRED_VALIDATOR_KEY,
    englishMessage: 'This field is required.',
    errorParameters: {},
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {message};
}
