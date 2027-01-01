/**
 * Locales with built-in FormPulse messages.
 *
 * English is always available. Every other locale becomes available once its pack is registered
 * through {@link provideFormPulse}.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocaleUk} from 'ngx-formpulse/locales/uk';
 *
 * provideFormPulse({locale: FpLocale.Uk, locales: [fpLocaleUk]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const FpLocale = {
  En: 'en',
  Uk: 'uk',
  Es: 'es',
  Pt: 'pt',
  Pl: 'pl',
  De: 'de',
  Fr: 'fr'
} as const;

/**
 * Value of {@link FpLocale}: one of the locale codes.
 *
 * @example
 * ```ts
 * const locale: FpLocale = FpLocale.Uk;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export type FpLocale = (typeof FpLocale)[keyof typeof FpLocale];
