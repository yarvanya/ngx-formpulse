import type {FpCountry, FpMobilePhoneRule} from 'ngx-formpulse';

export const MOBILE_PHONE_DATA_SOURCE = {
  name: 'Google libphonenumber',
  url: 'https://github.com/google/libphonenumber',
  file: 'resources/PhoneNumberMetadata.xml',
  commit: 'befcd5e5539f992e3919d3eb1061ee3b63896b09',
  license: 'Apache-2.0',
  retrievedOn: '2026-11-28'
} as const;

/**
 * Mobile-number rule of AD (+376) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAd);
 * ```
 */
export const fpMobilePhoneAd: FpMobilePhoneRule = {country: 'AD' as FpCountry, callingCode: '376', nationalPrefix: '', pattern: /^(?:690\d{6}|[356]\d{5})$/, lengths: [6, 9], example: '312345'};

/**
 * Mobile-number rule of AE (+971) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAe);
 * ```
 */
export const fpMobilePhoneAe: FpMobilePhoneRule = {country: 'AE' as FpCountry, callingCode: '971', nationalPrefix: '0', pattern: /^(?:5[02-68]\d{7})$/, lengths: [9], example: '501234567'};

/**
 * Mobile-number rule of AF (+93) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAf);
 * ```
 */
export const fpMobilePhoneAf: FpMobilePhoneRule = {country: 'AF' as FpCountry, callingCode: '93', nationalPrefix: '0', pattern: /^(?:7\d{8})$/, lengths: [9], example: '701234567'};

/**
 * Mobile-number rule of AG (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAg);
 * ```
 */
export const fpMobilePhoneAg: FpMobilePhoneRule = {country: 'AG' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:268(?:464|7(?:1[3-9]|[28]\d|3[0246]|64|7[0-689]))\d{4})$/, lengths: [10], example: '2684641234'};

/**
 * Mobile-number rule of AI (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAi);
 * ```
 */
export const fpMobilePhoneAi: FpMobilePhoneRule = {country: 'AI' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:264(?:235|4(?:69|7[67])|5(?:3[6-9]|8[1-4])|7(?:29|72))\d{4})$/, lengths: [10], example: '2642351234'};

/**
 * Mobile-number rule of AL (+355) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAl);
 * ```
 */
export const fpMobilePhoneAl: FpMobilePhoneRule = {country: 'AL' as FpCountry, callingCode: '355', nationalPrefix: '0', pattern: /^(?:6(?:[78][2-9]|9\d)\d{6})$/, lengths: [9], example: '672123456'};

/**
 * Mobile-number rule of AM (+374) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAm);
 * ```
 */
export const fpMobilePhoneAm: FpMobilePhoneRule = {country: 'AM' as FpCountry, callingCode: '374', nationalPrefix: '0', pattern: /^(?:(?:33|4[1349]|55|77|88|9[13-9])\d{6})$/, lengths: [8], example: '77123456'};

/**
 * Mobile-number rule of AO (+244) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAo);
 * ```
 */
export const fpMobilePhoneAo: FpMobilePhoneRule = {country: 'AO' as FpCountry, callingCode: '244', nationalPrefix: '', pattern: /^(?:9[1-79]\d{7})$/, lengths: [9], example: '923123456'};

/**
 * Mobile-number rule of AR (+54) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAr);
 * ```
 */
export const fpMobilePhoneAr: FpMobilePhoneRule = {country: 'AR' as FpCountry, callingCode: '54', nationalPrefix: '0', pattern: /^(?:93(?:7(?:1[15]|81)|8(?:21|4[16]|69|9[12]))[46]\d{5}|9(?:2(?:2(?:2[59]|44|52)|3(?:26|44)|47[35]|9(?:[07]2|2[26]|34|46))|3327)[45]\d{5}|9(?:2(?:657|9(?:54|66))|3(?:48[27]|7(?:55|77)|8(?:65|78)))[2-8]\d{5}|9(?:2(?:284|3(?:02|23)|477|622|920)|3(?:4(?:46|89|92)|541))[2-7]\d{5}|(?:675\d|9(?:11[0-8]\d|2(?:2(?:0[45]|1[2-6]|3[3-6])|3(?:[06]4|7[45])|494|6(?:04|1[2-8]|[36][45]|4[3-6])|80[45]|9(?:[17][4-6]|[48][45]|9[3-6]))|3(?:364|4(?:1[2-8]|[25][4-6]|3[3-6]|84)|5(?:1[2-9]|[38][4-6])|6(?:2[45]|44)|7[069][45]|8(?:0[45]|1[2-7]|3[4-6]|5[3-6]|7[2-6]|8[3-68]))))\d{6}|9(?:2(?:2(?:62|81)|320|9(?:42|83))|3(?:329|4(?:62|7[16])|5(?:43|64)|7(?:18|5[17])))[2-6]\d{5}|92(?:2(?:21|4[23]|6[145]|7[1-4]|8[356]|9[267])|3(?:16|3[13-8]|43|5[346-8]|9[3-5])|6(?:2[46]|4[78]|5[1568])|9(?:03|2[1457-9]|3[1356]|4[08]|[56][23]|82))4\d{5}|9(?:2(?:257|3(?:24|46|92)|9(?:01|23|64))|3(?:4(?:42|64)|5(?:25|37|4[47]|71)|7(?:35|72)|825))[3-6]\d{5}|9(?:2(?:2(?:02|2[3467]|4[156]|5[45]|6[6-8]|91)|3(?:1[47]|25|[45][25]|96)|47[48]|625|932)|3(?:38[2578]|4(?:0[0-24-9]|3[78]|4[457]|58|6[035-9]|72|83|9[136-8])|5(?:2[124]|[368][23]|4[2689]|7[2-6])|7(?:16|2[15]|3[14]|4[13]|5[468]|7[3-5]|8[26])|8(?:2[67]|3[278]|4[3-5]|5[78]|6[1-378]|[78]7|94)))[4-6]\d{5})$/, lengths: [10, 11], example: '91123456789'};

/**
 * Mobile-number rule of AS (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAs);
 * ```
 */
export const fpMobilePhoneAs: FpMobilePhoneRule = {country: 'AS' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:684(?:2(?:48|5[2468]|7[246])|7(?:3[13]|70|82))\d{4})$/, lengths: [10], example: '6847331234'};

/**
 * Mobile-number rule of AT (+43) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAt);
 * ```
 */
export const fpMobilePhoneAt: FpMobilePhoneRule = {country: 'AT' as FpCountry, callingCode: '43', nationalPrefix: '0', pattern: /^(?:6(?:485|(?:5[0-3579]|6[013-9]|[7-9]\d)\d)\d{3,9})$/, lengths: [7, 8, 9, 10, 11, 12, 13], example: '664123456'};

/**
 * Mobile-number rule of AU (+61) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAu);
 * ```
 */
export const fpMobilePhoneAu: FpMobilePhoneRule = {country: 'AU' as FpCountry, callingCode: '61', nationalPrefix: '0', pattern: /^(?:4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\d{5}|4(?:[0-36]\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\d{6})$/, lengths: [9], example: '412345678'};

/**
 * Mobile-number rule of AW (+297) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAw);
 * ```
 */
export const fpMobilePhoneAw: FpMobilePhoneRule = {country: 'AW' as FpCountry, callingCode: '297', nationalPrefix: '', pattern: /^(?:(?:290|5[69]\d|6(?:[03]0|22|4[0-2]|[69]\d)|7(?:[34]\d|7[07])|9(?:6[45]|9[4-8]))\d{4})$/, lengths: [7], example: '5601234'};

/**
 * Mobile-number rule of AX (+358) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAx);
 * ```
 */
export const fpMobilePhoneAx: FpMobilePhoneRule = {country: 'AX' as FpCountry, callingCode: '358', nationalPrefix: '0', pattern: /^(?:(?:4[0-8]|50)\d{4,8})$/, lengths: [6, 7, 8, 9, 10], example: '412345678'};

/**
 * Mobile-number rule of AZ (+994) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAz);
 * ```
 */
export const fpMobilePhoneAz: FpMobilePhoneRule = {country: 'AZ' as FpCountry, callingCode: '994', nationalPrefix: '0', pattern: /^(?:36554\d{4}|(?:[16]0|4[04]|5[015]|7[07]|99)\d{7})$/, lengths: [9], example: '401234567'};

/**
 * Mobile-number rule of BA (+387) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBa);
 * ```
 */
export const fpMobilePhoneBa: FpMobilePhoneRule = {country: 'BA' as FpCountry, callingCode: '387', nationalPrefix: '0', pattern: /^(?:6040\d{5}|6(?:03|[1-356]|44|7\d)\d{6})$/, lengths: [8, 9], example: '61123456'};

/**
 * Mobile-number rule of BB (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBb);
 * ```
 */
export const fpMobilePhoneBb: FpMobilePhoneRule = {country: 'BB' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:246(?:(?:2(?:[3568]\d|4[0-57-9])|3(?:5[2-9]|6[0-6])|4(?:46|5\d)|69[5-7]|8(?:[2-5]\d|83))\d|52(?:1[147]|20))\d{3})$/, lengths: [10], example: '2462501234'};

/**
 * Mobile-number rule of BD (+880) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBd);
 * ```
 */
export const fpMobilePhoneBd: FpMobilePhoneRule = {country: 'BD' as FpCountry, callingCode: '880', nationalPrefix: '0', pattern: /^(?:(?:1[13-9]|64)\d{8}|(?:3[78]|44|66)[02-9]\d{7})$/, lengths: [10], example: '1812345678'};

/**
 * Mobile-number rule of BE (+32) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBe);
 * ```
 */
export const fpMobilePhoneBe: FpMobilePhoneRule = {country: 'BE' as FpCountry, callingCode: '32', nationalPrefix: '0', pattern: /^(?:4[5-9]\d{7})$/, lengths: [9], example: '450001234'};

/**
 * Mobile-number rule of BF (+226) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBf);
 * ```
 */
export const fpMobilePhoneBf: FpMobilePhoneRule = {country: 'BF' as FpCountry, callingCode: '226', nationalPrefix: '', pattern: /^(?:(?:0[1-7]|4[4-6]|5[0-8]|[67]\d)\d{6})$/, lengths: [8], example: '70123456'};

/**
 * Mobile-number rule of BG (+359) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBg);
 * ```
 */
export const fpMobilePhoneBg: FpMobilePhoneRule = {country: 'BG' as FpCountry, callingCode: '359', nationalPrefix: '0', pattern: /^(?:(?:43[07-9]|99[69]\d)\d{5}|(?:8[7-9]|98)\d{7})$/, lengths: [8, 9], example: '43012345'};

/**
 * Mobile-number rule of BH (+973) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBh);
 * ```
 */
export const fpMobilePhoneBh: FpMobilePhoneRule = {country: 'BH' as FpCountry, callingCode: '973', nationalPrefix: '', pattern: /^(?:(?:3(?:[0-79]\d|8[0-57-9])\d|6(?:3(?:00|33|6[16])|441|6(?:3[03-9]|[69]\d|7[0-689])))\d{4})$/, lengths: [8], example: '36001234'};

/**
 * Mobile-number rule of BI (+257) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBi);
 * ```
 */
export const fpMobilePhoneBi: FpMobilePhoneRule = {country: 'BI' as FpCountry, callingCode: '257', nationalPrefix: '', pattern: /^(?:(?:29|6[1-9]|7[125-9])\d{6})$/, lengths: [8], example: '79561234'};

/**
 * Mobile-number rule of BJ (+229) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBj);
 * ```
 */
export const fpMobilePhoneBj: FpMobilePhoneRule = {country: 'BJ' as FpCountry, callingCode: '229', nationalPrefix: '', pattern: /^(?:01(?:2[5-9]|[4-69]\d)\d{6})$/, lengths: [10], example: '0195123456'};

/**
 * Mobile-number rule of BL (+590) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBl);
 * ```
 */
export const fpMobilePhoneBl: FpMobilePhoneRule = {country: 'BL' as FpCountry, callingCode: '590', nationalPrefix: '0', pattern: /^(?:(?:69(?:0\d\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\d{4})$/, lengths: [9], example: '690001234'};

/**
 * Mobile-number rule of BM (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBm);
 * ```
 */
export const fpMobilePhoneBm: FpMobilePhoneRule = {country: 'BM' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:441(?:[2378]\d|5[0-39]|9[02])\d{5})$/, lengths: [10], example: '4413701234'};

/**
 * Mobile-number rule of BN (+673) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBn);
 * ```
 */
export const fpMobilePhoneBn: FpMobilePhoneRule = {country: 'BN' as FpCountry, callingCode: '673', nationalPrefix: '', pattern: /^(?:(?:22[89]|[78]\d\d)\d{4})$/, lengths: [7], example: '7123456'};

/**
 * Mobile-number rule of BO (+591) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBo);
 * ```
 */
export const fpMobilePhoneBo: FpMobilePhoneRule = {country: 'BO' as FpCountry, callingCode: '591', nationalPrefix: '0', pattern: /^(?:(?:57|[67]\d)\d{6})$/, lengths: [8], example: '71234567'};

/**
 * Mobile-number rule of BQ (+599) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBq);
 * ```
 */
export const fpMobilePhoneBq: FpMobilePhoneRule = {country: 'BQ' as FpCountry, callingCode: '599', nationalPrefix: '', pattern: /^(?:(?:31(?:8[14-8]|9[14578])|416[14-9]|7(?:0[01]|7[07]|8\d|9[056])\d)\d{3})$/, lengths: [7], example: '3181234'};

/**
 * Mobile-number rule of BR (+55) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBr);
 * ```
 */
export const fpMobilePhoneBr: FpMobilePhoneRule = {country: 'BR' as FpCountry, callingCode: '55', nationalPrefix: '0', pattern: /^(?:(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])(?:7|9\d)\d{7})$/, lengths: [10, 11], example: '11961234567'};

/**
 * Mobile-number rule of BS (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBs);
 * ```
 */
export const fpMobilePhoneBs: FpMobilePhoneRule = {country: 'BS' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:242(?:3(?:5[79]|7[56]|95)|4(?:[23][1-9]|4[1-35-9]|5[1-8]|6[2-8]|7\d|81)|5(?:2[45]|3[35]|44|5[1-46-9]|65|77)|6[34]6|7(?:27|38)|8(?:0[1-9]|1[02-9]|2\d|3[0-4]|[89]9))\d{4})$/, lengths: [10], example: '2423591234'};

/**
 * Mobile-number rule of BT (+975) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBt);
 * ```
 */
export const fpMobilePhoneBt: FpMobilePhoneRule = {country: 'BT' as FpCountry, callingCode: '975', nationalPrefix: '', pattern: /^(?:(?:1[67]|[78]7)\d{6})$/, lengths: [8], example: '17123456'};

/**
 * Mobile-number rule of BW (+267) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBw);
 * ```
 */
export const fpMobilePhoneBw: FpMobilePhoneRule = {country: 'BW' as FpCountry, callingCode: '267', nationalPrefix: '', pattern: /^(?:7(?:[1-8]\d{3}|9(?:(?:[03]\d|2[0-7])\d|1(?:0[13-9]|1[0-35-9]|2\d|3[0-8])))\d{3})$/, lengths: [8], example: '71123456'};

/**
 * Mobile-number rule of BY (+375) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBy);
 * ```
 */
export const fpMobilePhoneBy: FpMobilePhoneRule = {country: 'BY' as FpCountry, callingCode: '375', nationalPrefix: '8', pattern: /^(?:(?:2(?:5[5-79]|9[1-9])|(?:33|44)\d)\d{6})$/, lengths: [9], example: '294911911'};

/**
 * Mobile-number rule of BZ (+501) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneBz);
 * ```
 */
export const fpMobilePhoneBz: FpMobilePhoneRule = {country: 'BZ' as FpCountry, callingCode: '501', nationalPrefix: '', pattern: /^(?:6[0-35-7]\d{5})$/, lengths: [7], example: '6221234'};

/**
 * Mobile-number rule of CA (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCa);
 * ```
 */
export const fpMobilePhoneCa: FpMobilePhoneRule = {country: 'CA' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:(?:2(?:04|[23]6|[48]9|5[07]|[67]3)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\d{6})$/, lengths: [10], example: '5062345678'};

/**
 * Mobile-number rule of CC (+61) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCc);
 * ```
 */
export const fpMobilePhoneCc: FpMobilePhoneRule = {country: 'CC' as FpCountry, callingCode: '61', nationalPrefix: '0', pattern: /^(?:4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\d{5}|4(?:[0-36]\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\d{6})$/, lengths: [9], example: '412345678'};

/**
 * Mobile-number rule of CD (+243) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCd);
 * ```
 */
export const fpMobilePhoneCd: FpMobilePhoneRule = {country: 'CD' as FpCountry, callingCode: '243', nationalPrefix: '0', pattern: /^(?:88\d{5}|(?:8[0-79]|9[016-9])\d{7})$/, lengths: [7, 9], example: '991234567'};

/**
 * Mobile-number rule of CF (+236) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCf);
 * ```
 */
export const fpMobilePhoneCf: FpMobilePhoneRule = {country: 'CF' as FpCountry, callingCode: '236', nationalPrefix: '', pattern: /^(?:7[02-7]\d{6})$/, lengths: [8], example: '70012345'};

/**
 * Mobile-number rule of CG (+242) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCg);
 * ```
 */
export const fpMobilePhoneCg: FpMobilePhoneRule = {country: 'CG' as FpCountry, callingCode: '242', nationalPrefix: '', pattern: /^(?:026(?:1[0-5]|6[6-9])\d{4}|0(?:[14-6]\d\d|2(?:40|5[5-8]|6[07-9]))\d{5})$/, lengths: [9], example: '061234567'};

/**
 * Mobile-number rule of CH (+41) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCh);
 * ```
 */
export const fpMobilePhoneCh: FpMobilePhoneRule = {country: 'CH' as FpCountry, callingCode: '41', nationalPrefix: '0', pattern: /^(?:(?:6[89]|7[235-9])\d{7})$/, lengths: [9], example: '781234567'};

/**
 * Mobile-number rule of CI (+225) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCi);
 * ```
 */
export const fpMobilePhoneCi: FpMobilePhoneRule = {country: 'CI' as FpCountry, callingCode: '225', nationalPrefix: '', pattern: /^(?:0[157]\d{8})$/, lengths: [10], example: '0123456789'};

/**
 * Mobile-number rule of CK (+682) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCk);
 * ```
 */
export const fpMobilePhoneCk: FpMobilePhoneRule = {country: 'CK' as FpCountry, callingCode: '682', nationalPrefix: '', pattern: /^(?:[578]\d{4})$/, lengths: [5], example: '71234'};

/**
 * Mobile-number rule of CL (+56) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCl);
 * ```
 */
export const fpMobilePhoneCl: FpMobilePhoneRule = {country: 'CL' as FpCountry, callingCode: '56', nationalPrefix: '', pattern: /^(?:2(?:1982[0-6]|3314[05-9])\d{3}|(?:2(?:1(?:160|962)|3(?:(?:[24]\d|50)\d|3(?:[0346-9]\d|1[0-35-9]|2[1-9]|5[0-24-9])|600)|646[59])|80[1-8]\d\d|9(?:(?:10[0-2]|7[1-9]\d)\d|3(?:[0-57-9]\d\d|6(?:0[02-9]|[1-9]\d))|6(?:[0-8]\d\d|9(?:[02-79]\d|1[05-9]))|9(?:[03-9]\d\d|1(?:[0235-9]\d|4[0-24-9])|2(?:[0-79]\d|8[0-46-9]))))\d{4}|(?:22|3[2-5]|[47][1-35]|5[1-3578]|6[13-57]|8[1-9]|9[2458])\d{7})$/, lengths: [9], example: '221234567'};

/**
 * Mobile-number rule of CM (+237) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCm);
 * ```
 */
export const fpMobilePhoneCm: FpMobilePhoneRule = {country: 'CM' as FpCountry, callingCode: '237', nationalPrefix: '', pattern: /^(?:(?:24[23]|6(?:[25-9]\d|4[0-2]))\d{6})$/, lengths: [9], example: '671234567'};

/**
 * Mobile-number rule of CN (+86) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCn);
 * ```
 */
export const fpMobilePhoneCn: FpMobilePhoneRule = {country: 'CN' as FpCountry, callingCode: '86', nationalPrefix: '0', pattern: /^(?:1(?:610\d|740[0-5])\d{6}|1(?:[38]\d|4[57]|[59][0-35-9]|6[25-7]|7[0-35-8])\d{8})$/, lengths: [11], example: '13123456789'};

/**
 * Mobile-number rule of CO (+57) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCo);
 * ```
 */
export const fpMobilePhoneCo: FpMobilePhoneRule = {country: 'CO' as FpCountry, callingCode: '57', nationalPrefix: '0', pattern: /^(?:333301[0-5]\d{3}|3333(?:00|2[5-9]|[3-9]\d)\d{4}|(?:3(?:24[1-9]|3(?:00|3[0-24-9]))|9408)\d{6}|3(?:0[0-5]|1\d|2[0-3]|5[01]|70)\d{7})$/, lengths: [10], example: '3211234567'};

/**
 * Mobile-number rule of CR (+506) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCr);
 * ```
 */
export const fpMobilePhoneCr: FpMobilePhoneRule = {country: 'CR' as FpCountry, callingCode: '506', nationalPrefix: '', pattern: /^(?:(?:3005\d|6500[01])\d{3}|(?:5[07]|6[0-4]|7[0-3]|8[3-9])\d{6})$/, lengths: [8], example: '83123456'};

/**
 * Mobile-number rule of CU (+53) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCu);
 * ```
 */
export const fpMobilePhoneCu: FpMobilePhoneRule = {country: 'CU' as FpCountry, callingCode: '53', nationalPrefix: '0', pattern: /^(?:(?:5\d|6[2-4])\d{6})$/, lengths: [8], example: '51234567'};

/**
 * Mobile-number rule of CV (+238) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCv);
 * ```
 */
export const fpMobilePhoneCv: FpMobilePhoneRule = {country: 'CV' as FpCountry, callingCode: '238', nationalPrefix: '', pattern: /^(?:(?:36|5[1-37-9]|9\d)\d{5})$/, lengths: [7], example: '9911234'};

/**
 * Mobile-number rule of CW (+599) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCw);
 * ```
 */
export const fpMobilePhoneCw: FpMobilePhoneRule = {country: 'CW' as FpCountry, callingCode: '599', nationalPrefix: '', pattern: /^(?:953[01]\d{4}|9(?:5[12467]|6[5-9])\d{5})$/, lengths: [7, 8], example: '95181234'};

/**
 * Mobile-number rule of CX (+61) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCx);
 * ```
 */
export const fpMobilePhoneCx: FpMobilePhoneRule = {country: 'CX' as FpCountry, callingCode: '61', nationalPrefix: '0', pattern: /^(?:4(?:79[01]|83[0-36-9]|9(?:5[0-3]|6[0-4]))\d{5}|4(?:[0-36]\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\d{6})$/, lengths: [9], example: '412345678'};

/**
 * Mobile-number rule of CY (+357) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCy);
 * ```
 */
export const fpMobilePhoneCy: FpMobilePhoneRule = {country: 'CY' as FpCountry, callingCode: '357', nationalPrefix: '', pattern: /^(?:9(?:10|[4-79]\d)\d{5})$/, lengths: [8], example: '96123456'};

/**
 * Mobile-number rule of CZ (+420) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneCz);
 * ```
 */
export const fpMobilePhoneCz: FpMobilePhoneRule = {country: 'CZ' as FpCountry, callingCode: '420', nationalPrefix: '', pattern: /^(?:7060\d{5}|(?:60[1-8]|7(?:0[2-5]|19|[2379]\d))\d{6})$/, lengths: [9], example: '601123456'};

/**
 * Mobile-number rule of DE (+49) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDe);
 * ```
 */
export const fpMobilePhoneDe: FpMobilePhoneRule = {country: 'DE' as FpCountry, callingCode: '49', nationalPrefix: '0', pattern: /^(?:1(?:6[023]|7\d)\d{7,8}|15(?:[0-25-9]\d\d|3(?:10|33)|410)\d{6})$/, lengths: [10, 11], example: '15123456789'};

/**
 * Mobile-number rule of DJ (+253) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDj);
 * ```
 */
export const fpMobilePhoneDj: FpMobilePhoneRule = {country: 'DJ' as FpCountry, callingCode: '253', nationalPrefix: '', pattern: /^(?:77\d{6})$/, lengths: [8], example: '77831001'};

/**
 * Mobile-number rule of DK (+45) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDk);
 * ```
 */
export const fpMobilePhoneDk: FpMobilePhoneRule = {country: 'DK' as FpCountry, callingCode: '45', nationalPrefix: '', pattern: /^(?:(?:2[6-8]|6[78]|96)\d{6}|(?:2[0-59]|3[0-689]|[457]\d|6[0-69]|8[126-9]|9[1-47-9])[1-9]\d{5})$/, lengths: [8], example: '34412345'};

/**
 * Mobile-number rule of DM (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDm);
 * ```
 */
export const fpMobilePhoneDm: FpMobilePhoneRule = {country: 'DM' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:767(?:2(?:[2-4689]5|7[5-7])|31[5-7]|61[1-8]|70[1-6])\d{4})$/, lengths: [10], example: '7672251234'};

/**
 * Mobile-number rule of DO (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDo);
 * ```
 */
export const fpMobilePhoneDo: FpMobilePhoneRule = {country: 'DO' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:8[024]9[2-9]\d{6})$/, lengths: [10], example: '8092345678'};

/**
 * Mobile-number rule of DZ (+213) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneDz);
 * ```
 */
export const fpMobilePhoneDz: FpMobilePhoneRule = {country: 'DZ' as FpCountry, callingCode: '213', nationalPrefix: '0', pattern: /^(?:5(?:4[0-29]|6[0-5])\d{6}|(?:55|6\d|7[7-9])\d{7})$/, lengths: [9], example: '551234567'};

/**
 * Mobile-number rule of EC (+593) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEc);
 * ```
 */
export const fpMobilePhoneEc: FpMobilePhoneRule = {country: 'EC' as FpCountry, callingCode: '593', nationalPrefix: '0', pattern: /^(?:964[0-2]\d{5}|9(?:3[0-29]|[57][89]|6[0-36-9]|[89]\d)\d{6})$/, lengths: [9], example: '991234567'};

/**
 * Mobile-number rule of EE (+372) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEe);
 * ```
 */
export const fpMobilePhoneEe: FpMobilePhoneRule = {country: 'EE' as FpCountry, callingCode: '372', nationalPrefix: '', pattern: /^(?:(?:5\d{5}|8(?:1(?:0(?:0(?:00|[178]\d)|[3-9]\d\d)|(?:1(?:0[2-6]|1\d)|[2-79]\d\d)\d)|2(?:0(?:0(?:00|4\d)|[1-7]\d\d)|(?:(?:[124-69]\d|3[5-9])\d|7(?:[0-79]\d|8[013-9])|8(?:[2-6]\d|7[01]))\d)|[349]\d{4}))\d\d|5(?:(?:[02]\d|5[0-478])\d|1(?:[0-8]\d|95)|4[67]0|6(?:4[0-4]|5[1-589]))\d{3})$/, lengths: [7, 8], example: '51234567'};

/**
 * Mobile-number rule of EG (+20) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEg);
 * ```
 */
export const fpMobilePhoneEg: FpMobilePhoneRule = {country: 'EG' as FpCountry, callingCode: '20', nationalPrefix: '0', pattern: /^(?:1[0-25]\d{8})$/, lengths: [10], example: '1001234567'};

/**
 * Mobile-number rule of EH (+212) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEh);
 * ```
 */
export const fpMobilePhoneEh: FpMobilePhoneRule = {country: 'EH' as FpCountry, callingCode: '212', nationalPrefix: '0', pattern: /^(?:(?:6(?:[0-79]\d|8[0-247-9])|7(?:[016-8]\d|2[0-8]|3[01]|5[0-5]))\d{6})$/, lengths: [9], example: '650123456'};

/**
 * Mobile-number rule of ER (+291) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEr);
 * ```
 */
export const fpMobilePhoneEr: FpMobilePhoneRule = {country: 'ER' as FpCountry, callingCode: '291', nationalPrefix: '0', pattern: /^(?:(?:17[1-3]|7\d\d)\d{4})$/, lengths: [7], example: '7123456'};

/**
 * Mobile-number rule of ES (+34) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEs);
 * ```
 */
export const fpMobilePhoneEs: FpMobilePhoneRule = {country: 'ES' as FpCountry, callingCode: '34', nationalPrefix: '', pattern: /^(?:9(?:6906(?:09|10)|7390\d\d)\d\d|(?:6\d|7[1-48])\d{7})$/, lengths: [9], example: '612345678'};

/**
 * Mobile-number rule of ET (+251) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneEt);
 * ```
 */
export const fpMobilePhoneEt: FpMobilePhoneRule = {country: 'ET' as FpCountry, callingCode: '251', nationalPrefix: '0', pattern: /^(?:(?:7(?:[03]\d|1[0-8]|2[1-35-79]|77|86|99)|(?:8[01]|9\d)\d)\d{6})$/, lengths: [9], example: '911234567'};

/**
 * Mobile-number rule of FI (+358) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFi);
 * ```
 */
export const fpMobilePhoneFi: FpMobilePhoneRule = {country: 'FI' as FpCountry, callingCode: '358', nationalPrefix: '0', pattern: /^(?:(?:4[0-8]|50)\d{4,8})$/, lengths: [6, 7, 8, 9, 10], example: '412345678'};

/**
 * Mobile-number rule of FJ (+679) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFj);
 * ```
 */
export const fpMobilePhoneFj: FpMobilePhoneRule = {country: 'FJ' as FpCountry, callingCode: '679', nationalPrefix: '', pattern: /^(?:(?:[279]\d|45|5[01568]|8[034679])\d{5})$/, lengths: [7], example: '7012345'};

/**
 * Mobile-number rule of FK (+500) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFk);
 * ```
 */
export const fpMobilePhoneFk: FpMobilePhoneRule = {country: 'FK' as FpCountry, callingCode: '500', nationalPrefix: '', pattern: /^(?:[56]\d{4})$/, lengths: [5], example: '51234'};

/**
 * Mobile-number rule of FM (+691) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFm);
 * ```
 */
export const fpMobilePhoneFm: FpMobilePhoneRule = {country: 'FM' as FpCountry, callingCode: '691', nationalPrefix: '', pattern: /^(?:31(?:00[67]|208|309)\d\d|(?:3(?:[2357]0[1-9]|602|804|905)|(?:820|9[2-7]\d)\d)\d{3})$/, lengths: [7], example: '3501234'};

/**
 * Mobile-number rule of FO (+298) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFo);
 * ```
 */
export const fpMobilePhoneFo: FpMobilePhoneRule = {country: 'FO' as FpCountry, callingCode: '298', nationalPrefix: '', pattern: /^(?:(?:[27][1-9]|5\d|9[16])\d{4})$/, lengths: [6], example: '211234'};

/**
 * Mobile-number rule of FR (+33) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneFr);
 * ```
 */
export const fpMobilePhoneFr: FpMobilePhoneRule = {country: 'FR' as FpCountry, callingCode: '33', nationalPrefix: '0', pattern: /^(?:(?:6(?:[0-24-8]\d|3[0-8]|9[589])|7[3-9]\d)\d{6})$/, lengths: [9], example: '612345678'};

/**
 * Mobile-number rule of GA (+241) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGa);
 * ```
 */
export const fpMobilePhoneGa: FpMobilePhoneRule = {country: 'GA' as FpCountry, callingCode: '241', nationalPrefix: '', pattern: /^(?:(?:(?:0[2-7]|7[467])\d|6(?:0[0-4]|10|[256]\d))\d{5}|[2-7]\d{6})$/, lengths: [7, 8], example: '06031234'};

/**
 * Mobile-number rule of GB (+44) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGb);
 * ```
 */
export const fpMobilePhoneGb: FpMobilePhoneRule = {country: 'GB' as FpCountry, callingCode: '44', nationalPrefix: '0', pattern: /^(?:7(?:457[0-57-9]|700[01]|911[028])\d{5}|7(?:[1-3]\d\d|4(?:[0-46-9]\d|5[0-689])|5(?:0[0-8]|[13-9]\d|2[0-35-9])|7(?:0[1-9]|[1-7]\d|8[02-9]|9[0-689])|8(?:[014-9]\d|[23][0-8])|9(?:[024-9]\d|1[02-9]|3[0-689]))\d{6})$/, lengths: [10], example: '7400123456'};

/**
 * Mobile-number rule of GD (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGd);
 * ```
 */
export const fpMobilePhoneGd: FpMobilePhoneRule = {country: 'GD' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:473(?:4(?:0[2-79]|1[04-9]|2[0-5]|49|5[6-8])|5(?:2[01]|3[3-8])|901)\d{4})$/, lengths: [10], example: '4734031234'};

/**
 * Mobile-number rule of GE (+995) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGe);
 * ```
 */
export const fpMobilePhoneGe: FpMobilePhoneRule = {country: 'GE' as FpCountry, callingCode: '995', nationalPrefix: '0', pattern: /^(?:5(?:(?:(?:0555|1(?:[17]77|555))[5-9]|757(?:7[7-9]|8[01]))\d|22252[0-4])\d\d|5(?:0(?:0(?:1[09]|70)|505)|1(?:0[01]0|1(?:07|33|51))|2(?:0[02]0|2[25]2)|3(?:0[03]0|3[35]3)|4(?:0[04]0|411)|5222|9000)[0-4]\d{3}|(?:5(?:0(?:0(?:0\d|1[12]|2[02]|3[0-6]|4[04]|5[05]|77|88|9[09])|(?:[14]\d|77)\d|22[02]|888)|1(?:1(?:[03][01]|[124]\d|5[02-6]|7[0-6])|4\d\d)|2(?:228|555)|3555|4(?:4(?:[02-9]\d|14)|555)|5(?:[0157-9]\d\d|200|333|4(?:44|55))|6[89]\d\d|7(?:(?:[0147-9]\d|22)\d|5(?:00|[57]5))|8(?:0(?:[018]\d|2[0-4])|5(?:55|8[89])|8(?:55|88))|9(?:090|[1-35-9]\d\d))|790\d\d)\d{4})$/, lengths: [9], example: '555123456'};

/**
 * Mobile-number rule of GF (+594) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGf);
 * ```
 */
export const fpMobilePhoneGf: FpMobilePhoneRule = {country: 'GF' as FpCountry, callingCode: '594', nationalPrefix: '0', pattern: /^(?:(?:694(?:[0-249]\d|3[0-8])|7093[0-3])\d{4})$/, lengths: [9], example: '694201234'};

/**
 * Mobile-number rule of GG (+44) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGg);
 * ```
 */
export const fpMobilePhoneGg: FpMobilePhoneRule = {country: 'GG' as FpCountry, callingCode: '44', nationalPrefix: '0', pattern: /^(?:7(?:(?:781|839)\d|911[17])\d{5})$/, lengths: [10], example: '7781123456'};

/**
 * Mobile-number rule of GH (+233) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGh);
 * ```
 */
export const fpMobilePhoneGh: FpMobilePhoneRule = {country: 'GH' as FpCountry, callingCode: '233', nationalPrefix: '0', pattern: /^(?:(?:2(?:[0346-9]\d|5[67])|5(?:[03-7]\d|9[1-9]))\d{6})$/, lengths: [9], example: '231234567'};

/**
 * Mobile-number rule of GI (+350) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGi);
 * ```
 */
export const fpMobilePhoneGi: FpMobilePhoneRule = {country: 'GI' as FpCountry, callingCode: '350', nationalPrefix: '', pattern: /^(?:5251[0-4]\d{3}|(?:5(?:[146-8]\d\d|250)|60(?:1[01]|6\d))\d{4})$/, lengths: [8], example: '57123456'};

/**
 * Mobile-number rule of GL (+299) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGl);
 * ```
 */
export const fpMobilePhoneGl: FpMobilePhoneRule = {country: 'GL' as FpCountry, callingCode: '299', nationalPrefix: '', pattern: /^(?:[245]\d{5})$/, lengths: [6], example: '221234'};

/**
 * Mobile-number rule of GM (+220) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGm);
 * ```
 */
export const fpMobilePhoneGm: FpMobilePhoneRule = {country: 'GM' as FpCountry, callingCode: '220', nationalPrefix: '', pattern: /^(?:(?:(?:[23679]\d|4[015]|8(?:(?:3[35]|6[68]|99)\d|7(?:[27]\d|4[015])))\d|5(?:[0-489]\d|56))\d{4}|8[4-7]\d{5})$/, lengths: [7, 9], example: '3012345'};

/**
 * Mobile-number rule of GN (+224) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGn);
 * ```
 */
export const fpMobilePhoneGn: FpMobilePhoneRule = {country: 'GN' as FpCountry, callingCode: '224', nationalPrefix: '', pattern: /^(?:6[0-356]\d{7})$/, lengths: [9], example: '601123456'};

/**
 * Mobile-number rule of GP (+590) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGp);
 * ```
 */
export const fpMobilePhoneGp: FpMobilePhoneRule = {country: 'GP' as FpCountry, callingCode: '590', nationalPrefix: '0', pattern: /^(?:(?:69(?:0\d\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\d{4})$/, lengths: [9], example: '690001234'};

/**
 * Mobile-number rule of GQ (+240) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGq);
 * ```
 */
export const fpMobilePhoneGq: FpMobilePhoneRule = {country: 'GQ' as FpCountry, callingCode: '240', nationalPrefix: '', pattern: /^(?:(?:222|55\d)\d{6})$/, lengths: [9], example: '222123456'};

/**
 * Mobile-number rule of GR (+30) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGr);
 * ```
 */
export const fpMobilePhoneGr: FpMobilePhoneRule = {country: 'GR' as FpCountry, callingCode: '30', nationalPrefix: '', pattern: /^(?:68[57-9]\d{7}|(?:69|94)\d{8})$/, lengths: [10], example: '6912345678'};

/**
 * Mobile-number rule of GT (+502) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGt);
 * ```
 */
export const fpMobilePhoneGt: FpMobilePhoneRule = {country: 'GT' as FpCountry, callingCode: '502', nationalPrefix: '', pattern: /^(?:(?:[3-5]\d\d|80[0-4])\d{5})$/, lengths: [8], example: '51234567'};

/**
 * Mobile-number rule of GU (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGu);
 * ```
 */
export const fpMobilePhoneGu: FpMobilePhoneRule = {country: 'GU' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:671(?:2\d\d|3(?:00|3[39]|4[349]|55|6[26])|4(?:00|56|7[1-9]|8[02-9])|5(?:55|6[2-5]|88)|6(?:3[2-578]|4[24-9]|5[34]|78|8[235-9])|7(?:[0479]7|2[0167]|3[45]|8[7-9])|8(?:[2-57-9]8|6[478])|9(?:2[29]|6[79]|7[1279]|8[7-9]|9[16-9]))\d{4})$/, lengths: [10], example: '6713001234'};

/**
 * Mobile-number rule of GW (+245) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGw);
 * ```
 */
export const fpMobilePhoneGw: FpMobilePhoneRule = {country: 'GW' as FpCountry, callingCode: '245', nationalPrefix: '', pattern: /^(?:9(?:5\d|6[569]|77)\d{6})$/, lengths: [9], example: '955012345'};

/**
 * Mobile-number rule of GY (+592) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneGy);
 * ```
 */
export const fpMobilePhoneGy: FpMobilePhoneRule = {country: 'GY' as FpCountry, callingCode: '592', nationalPrefix: '', pattern: /^(?:(?:6\d\d|7(?:[0-6]\d|70|8[016-9]))\d{4})$/, lengths: [7], example: '6091234'};

/**
 * Mobile-number rule of HK (+852) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneHk);
 * ```
 */
export const fpMobilePhoneHk: FpMobilePhoneRule = {country: 'HK' as FpCountry, callingCode: '852', nationalPrefix: '', pattern: /^(?:(?:4(?:0(?:6[0-3]|9[3-6])|24[3-6]|44[0-35-9]|6(?:4[0-57-9]|6[0-6])|7(?:4[0-48]|6[0-5]))|5(?:25[3-7]|35[4-8]|73[0-6]|95[0-8])|6(?:26[013-8]|(?:66|78)[0-5])|7(?:0(?:7[1-8]|8[0-8])|10[1-4])|84(?:4[0-2]|5[01]|8[0-35-9])|9(?:29[013-9]|39[014-9]|59[0-467]|899))\d{4}|(?:4(?:4[0-35-9]|6[0-357-9]|7[0-35])|5(?:[1-59][0-46-9]|6[0-4689]|7[0-246-9])|6(?:0[1-9]|[13-59]\d|[268][0-57-9]|7[0-79])|70[1-59]|84[0-39]|9(?:0[1-9]|1[02-9]|[2358][0-8]|[467]\d))\d{5})$/, lengths: [8], example: '51234567'};

/**
 * Mobile-number rule of HN (+504) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneHn);
 * ```
 */
export const fpMobilePhoneHn: FpMobilePhoneRule = {country: 'HN' as FpCountry, callingCode: '504', nationalPrefix: '', pattern: /^(?:[37-9]\d{7})$/, lengths: [8], example: '91234567'};

/**
 * Mobile-number rule of HR (+385) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneHr);
 * ```
 */
export const fpMobilePhoneHr: FpMobilePhoneRule = {country: 'HR' as FpCountry, callingCode: '385', nationalPrefix: '0', pattern: /^(?:9(?:(?:0[1-9]|[12589]\d)\d\d|7(?:[0679]\d\d|5(?:[01]\d|44|55|77|9[5-79])))\d{4}|98\d{6})$/, lengths: [8, 9], example: '921234567'};

/**
 * Mobile-number rule of HT (+509) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneHt);
 * ```
 */
export const fpMobilePhoneHt: FpMobilePhoneRule = {country: 'HT' as FpCountry, callingCode: '509', nationalPrefix: '', pattern: /^(?:(?:[34]\d|5[568])\d{6})$/, lengths: [8], example: '34101234'};

/**
 * Mobile-number rule of HU (+36) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneHu);
 * ```
 */
export const fpMobilePhoneHu: FpMobilePhoneRule = {country: 'HU' as FpCountry, callingCode: '36', nationalPrefix: '06', pattern: /^(?:(?:[257]0|3[01])\d{7})$/, lengths: [9], example: '201234567'};

/**
 * Mobile-number rule of ID (+62) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneId);
 * ```
 */
export const fpMobilePhoneId: FpMobilePhoneRule = {country: 'ID' as FpCountry, callingCode: '62', nationalPrefix: '0', pattern: /^(?:8[1-35-9]\d{7,10})$/, lengths: [9, 10, 11, 12], example: '812345678'};

/**
 * Mobile-number rule of IE (+353) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIe);
 * ```
 */
export const fpMobilePhoneIe: FpMobilePhoneRule = {country: 'IE' as FpCountry, callingCode: '353', nationalPrefix: '0', pattern: /^(?:8(?:22|[35-9]\d)\d{6})$/, lengths: [9], example: '850123456'};

/**
 * Mobile-number rule of IL (+972) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIl);
 * ```
 */
export const fpMobilePhoneIl: FpMobilePhoneRule = {country: 'IL' as FpCountry, callingCode: '972', nationalPrefix: '0', pattern: /^(?:55(?:4(?:0[0-4]|10|6[015-9])|57[0-289]|8[06][0-2])\d{4}|5(?:(?:[0-2][02-9]|[36]\d|[49][2-9]|8[3-7])\d|5(?:01|2\d|3[0-3]|4[3-5]|5[0-25689]|6[6-8]|7[0-267]|8[7-9]|9[1-9]))\d{5})$/, lengths: [9], example: '502345678'};

/**
 * Mobile-number rule of IM (+44) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIm);
 * ```
 */
export const fpMobilePhoneIm: FpMobilePhoneRule = {country: 'IM' as FpCountry, callingCode: '44', nationalPrefix: '0', pattern: /^(?:76245[06]\d{4}|7(?:4576|[59]24\d|624[0-4689])\d{5})$/, lengths: [10], example: '7924123456'};

/**
 * Mobile-number rule of IN (+91) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIn);
 * ```
 */
export const fpMobilePhoneIn: FpMobilePhoneRule = {country: 'IN' as FpCountry, callingCode: '91', nationalPrefix: '0', pattern: /^(?:(?:6(?:1279|828[01489])|7(?:887[02-9]|9313)|8(?:079[04-9]|(?:84|91)7[02-8]))\d{5}|(?:160[01]|6(?:(?:12|[2-4]1|5[17]|6[13]|80)[0189]|7(?:1[0189]|86))|7(?:1(?:2[0189]|9[0-5])|3(?:2[5-8]|[34][017-9]|9[016-9])|5(?:[15][017-9]|2[04-9]|9[7-9])|6(?:0[0-47]|1[0-257-9]|2[0-4]|3[19]|5[4589])|70[0289]|88[089])|8(?:0(?:6[67]|7[02-8])|70[017-9]|84[01489]|91[0-289]))\d{6}|(?:731|8(?:16|2[014]|3[126]|6[136]|7[78]|83))(?:[0189]\d|7[02-8])\d{5}|(?:6(?:(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578])\d|7(?:[23569]\d|4[0189]|8[0-57-9])|8(?:[14-6]\d|2[0-79]))|7(?:1(?:[013-8]\d|9[6-9])|3(?:2[0-49]|9[2-5])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\d|5[0-367])|70[13-7]|881))[0189]\d{5}|(?:6(?:[09]\d|1[04679]|2[03689]|3[05-9]|4[0489]|50|6[069]|7[07]|8[7-9])|7(?:[024]\d|3[05-8]|5[0346-8]|6[6-9]|7[1-9]|8[0-79]|9[06-9])|8(?:0[01589]|1[0-57-9]|2[235-9]|3[03-57-9]|[45]\d|6[02457-9]|7[1-69]|8[0-25-9]|9[02-9])|9\d\d)\d{7})$/, lengths: [10], example: '8123456789'};

/**
 * Mobile-number rule of IO (+246) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIo);
 * ```
 */
export const fpMobilePhoneIo: FpMobilePhoneRule = {country: 'IO' as FpCountry, callingCode: '246', nationalPrefix: '', pattern: /^(?:38\d{5})$/, lengths: [7], example: '3801234'};

/**
 * Mobile-number rule of IQ (+964) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIq);
 * ```
 */
export const fpMobilePhoneIq: FpMobilePhoneRule = {country: 'IQ' as FpCountry, callingCode: '964', nationalPrefix: '0', pattern: /^(?:7[3-9]\d{8})$/, lengths: [10], example: '7912345678'};

/**
 * Mobile-number rule of IR (+98) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIr);
 * ```
 */
export const fpMobilePhoneIr: FpMobilePhoneRule = {country: 'IR' as FpCountry, callingCode: '98', nationalPrefix: '0', pattern: /^(?:9(?:(?:0[0-5]|[13]\d|2[0-3])\d\d|9(?:[0-46]\d\d|5(?:10|5\d)|8(?:[12]\d|3[0-2]|88)|9(?:[0-359]\d|69|77|8[7-9])))\d{5})$/, lengths: [10], example: '9123456789'};

/**
 * Mobile-number rule of IS (+354) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIs);
 * ```
 */
export const fpMobilePhoneIs: FpMobilePhoneRule = {country: 'IS' as FpCountry, callingCode: '354', nationalPrefix: '', pattern: /^(?:(?:38[589]\d\d|6(?:1[1-8]|2[0-6]|3[026-9]|4[014679]|5[0159]|6[0-69]|70|8[06-8]|9\d)|7(?:5[057]|[6-9]\d)|8(?:2[0-59]|[3-69]\d|8[238]))\d{4})$/, lengths: [7, 9], example: '6111234'};

/**
 * Mobile-number rule of IT (+39) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneIt);
 * ```
 */
export const fpMobilePhoneIt: FpMobilePhoneRule = {country: 'IT' as FpCountry, callingCode: '39', nationalPrefix: '', pattern: /^(?:3[2-9]\d{7,8}|(?:31|43)\d{8})$/, lengths: [9, 10], example: '3123456789'};

/**
 * Mobile-number rule of JE (+44) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneJe);
 * ```
 */
export const fpMobilePhoneJe: FpMobilePhoneRule = {country: 'JE' as FpCountry, callingCode: '44', nationalPrefix: '0', pattern: /^(?:7(?:(?:(?:50|82)9|937)\d|7(?:00[378]|97\d))\d{5})$/, lengths: [10], example: '7797712345'};

/**
 * Mobile-number rule of JM (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneJm);
 * ```
 */
export const fpMobilePhoneJm: FpMobilePhoneRule = {country: 'JM' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:(?:6582(?:[0-4]\d|95)|876(?:2(?:0[1-9]|[13-9]\d|2[013-9])|[348]\d\d|5(?:0[1-9]|[1-9]\d)|6(?:4[89]|6[67])|7(?:0[07]|7\d|8[1-47-9]|9[0-36-9])|9(?:[01]9|9[0579])))\d{4})$/, lengths: [10], example: '8762101234'};

/**
 * Mobile-number rule of JO (+962) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneJo);
 * ```
 */
export const fpMobilePhoneJo: FpMobilePhoneRule = {country: 'JO' as FpCountry, callingCode: '962', nationalPrefix: '0', pattern: /^(?:(?:427|7(?:11|[29]\d|[78][0-25-9]))\d{6})$/, lengths: [9], example: '790123456'};

/**
 * Mobile-number rule of JP (+81) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneJp);
 * ```
 */
export const fpMobilePhoneJp: FpMobilePhoneRule = {country: 'JP' as FpCountry, callingCode: '81', nationalPrefix: '0', pattern: /^(?:[6-9]0[1-9]\d{7})$/, lengths: [10], example: '9012345678'};

/**
 * Mobile-number rule of KE (+254) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKe);
 * ```
 */
export const fpMobilePhoneKe: FpMobilePhoneRule = {country: 'KE' as FpCountry, callingCode: '254', nationalPrefix: '0', pattern: /^(?:(?:1(?:0[0-8]|[18]\d|2[014]|3[05-9]|4[0-6])|7\d\d)\d{6})$/, lengths: [9], example: '712123456'};

/**
 * Mobile-number rule of KG (+996) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKg);
 * ```
 */
export const fpMobilePhoneKg: FpMobilePhoneRule = {country: 'KG' as FpCountry, callingCode: '996', nationalPrefix: '0', pattern: /^(?:312(?:58\d|973)\d{3}|(?:2(?:0[0-35]|2\d)|5[0-24-7]\d|600|7(?:[07]\d|55)|88[08]|9(?:12|9[05-9]))\d{6})$/, lengths: [9], example: '700123456'};

/**
 * Mobile-number rule of KH (+855) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKh);
 * ```
 */
export const fpMobilePhoneKh: FpMobilePhoneRule = {country: 'KH' as FpCountry, callingCode: '855', nationalPrefix: '0', pattern: /^(?:(?:(?:1[28]|3[18]|9[67])\d|6[016-9]|7(?:[07-9]|[16]\d)|8(?:[013-79]|8\d))\d{6}|(?:1\d|9[0-57-9])\d{6}|(?:2[3-6]|3[2-6]|4[2-4]|[5-7][2-5])48\d{5})$/, lengths: [8, 9], example: '91234567'};

/**
 * Mobile-number rule of KI (+686) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKi);
 * ```
 */
export const fpMobilePhoneKi: FpMobilePhoneRule = {country: 'KI' as FpCountry, callingCode: '686', nationalPrefix: '0', pattern: /^(?:(?:6200[01]|7(?:310[1-9]|5(?:02[03-9]|12[0-47-9]|22[0-7]|[34](?:0[1-9]|8[02-9])|50[1-9])))\d{3}|(?:63\d\d|7(?:(?:[0146-9]\d|2[0-689])\d|3(?:[02-9]\d|1[1-9])|5(?:[0-2][013-9]|[34][1-79]|5[1-9]|[6-9]\d)))\d{4})$/, lengths: [8], example: '72001234'};

/**
 * Mobile-number rule of KM (+269) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKm);
 * ```
 */
export const fpMobilePhoneKm: FpMobilePhoneRule = {country: 'KM' as FpCountry, callingCode: '269', nationalPrefix: '', pattern: /^(?:[34]\d{6})$/, lengths: [7], example: '3212345'};

/**
 * Mobile-number rule of KN (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKn);
 * ```
 */
export const fpMobilePhoneKn: FpMobilePhoneRule = {country: 'KN' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:869(?:48[89]|55[6-8]|66\d|76[02-7])\d{4})$/, lengths: [10], example: '8697652917'};

/**
 * Mobile-number rule of KP (+850) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKp);
 * ```
 */
export const fpMobilePhoneKp: FpMobilePhoneRule = {country: 'KP' as FpCountry, callingCode: '850', nationalPrefix: '0', pattern: /^(?:19[1-3]\d{7})$/, lengths: [10], example: '1921234567'};

/**
 * Mobile-number rule of KR (+82) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKr);
 * ```
 */
export const fpMobilePhoneKr: FpMobilePhoneRule = {country: 'KR' as FpCountry, callingCode: '82', nationalPrefix: '0', pattern: /^(?:1(?:05(?:[0-8]\d|9[0-6])|22[13]\d)\d{4,5}|1(?:0[0-46-9]|[16-9]\d|2[013-9])\d{6,7})$/, lengths: [9, 10], example: '1020000000'};

/**
 * Mobile-number rule of KW (+965) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKw);
 * ```
 */
export const fpMobilePhoneKw: FpMobilePhoneRule = {country: 'KW' as FpCountry, callingCode: '965', nationalPrefix: '', pattern: /^(?:(?:41\d\d|5(?:(?:[05]\d|1[0-7]|6[56])\d|2(?:22|5[25])|7(?:55|77)|88[58]|999)|6(?:(?:0[034679]|5[015-9]|6\d)\d|1(?:00|11|6[16])|2[26]2|3[36]3|4[46]4|7(?:0[013-9]|[67]\d)|8[68]8|9(?:[069]\d|3[039]))|9(?:(?:[04679]\d|8[057-9])\d|1(?:00|1[01]|99)|2(?:00|2\d)|3(?:00|3[03])|5(?:00|5\d)))\d{4})$/, lengths: [8], example: '50012345'};

/**
 * Mobile-number rule of KY (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKy);
 * ```
 */
export const fpMobilePhoneKy: FpMobilePhoneRule = {country: 'KY' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:345(?:32[1-9]|4(?:1[2-6]|2[0-4])|5(?:1[67]|2[5-79]|4[6-9]|50|76)|649|82[56]|9(?:1[679]|2[2-9]|3[06-9]|90))\d{4})$/, lengths: [10], example: '3453231234'};

/**
 * Mobile-number rule of KZ (+7) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneKz);
 * ```
 */
export const fpMobilePhoneKz: FpMobilePhoneRule = {country: 'KZ' as FpCountry, callingCode: '7', nationalPrefix: '8', pattern: /^(?:7(?:0[0-25-8]|47|6[0-4]|7[15-8]|85)\d{7})$/, lengths: [10], example: '7710009998'};

/**
 * Mobile-number rule of LA (+856) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLa);
 * ```
 */
export const fpMobilePhoneLa: FpMobilePhoneRule = {country: 'LA' as FpCountry, callingCode: '856', nationalPrefix: '0', pattern: /^(?:208[78]\d{6}|(?:20[23579]|30)\d{7})$/, lengths: [9, 10], example: '2023123456'};

/**
 * Mobile-number rule of LB (+961) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLb);
 * ```
 */
export const fpMobilePhoneLb: FpMobilePhoneRule = {country: 'LB' as FpCountry, callingCode: '961', nationalPrefix: '0', pattern: /^(?:(?:(?:3|81)\d|7(?:[01]\d|6[013-9]|8[7-9]|9[0-4]))\d{5})$/, lengths: [7, 8], example: '71123456'};

/**
 * Mobile-number rule of LC (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLc);
 * ```
 */
export const fpMobilePhoneLc: FpMobilePhoneRule = {country: 'LC' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:758(?:28[4-7]|384|4(?:6[01]|8[4-9])|5(?:1[89]|20|84)|7(?:1[2-9]|2\d|3[0-3])|812)\d{4})$/, lengths: [10], example: '7582845678'};

/**
 * Mobile-number rule of LI (+423) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLi);
 * ```
 */
export const fpMobilePhoneLi: FpMobilePhoneRule = {country: 'LI' as FpCountry, callingCode: '423', nationalPrefix: '0', pattern: /^(?:(?:6(?:(?:4[5-9]|5\d)\d|6(?:[024-68]\d|1[01]|3[7-9]|7[02]))\d|7(?:[37-9]\d|42|56))\d{4})$/, lengths: [7, 9], example: '660234567'};

/**
 * Mobile-number rule of LK (+94) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLk);
 * ```
 */
export const fpMobilePhoneLk: FpMobilePhoneRule = {country: 'LK' as FpCountry, callingCode: '94', nationalPrefix: '0', pattern: /^(?:7(?:[0-25-8]\d|4[0-4])\d{6})$/, lengths: [9], example: '712345678'};

/**
 * Mobile-number rule of LR (+231) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLr);
 * ```
 */
export const fpMobilePhoneLr: FpMobilePhoneRule = {country: 'LR' as FpCountry, callingCode: '231', nationalPrefix: '0', pattern: /^(?:(?:(?:(?:22|33)0|555|7(?:6[01]|7\d)|88\d)\d|4(?:240|[67]))\d{5}|[56]\d{6})$/, lengths: [7, 9], example: '770123456'};

/**
 * Mobile-number rule of LS (+266) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLs);
 * ```
 */
export const fpMobilePhoneLs: FpMobilePhoneRule = {country: 'LS' as FpCountry, callingCode: '266', nationalPrefix: '', pattern: /^(?:[56]\d{7})$/, lengths: [8], example: '50123456'};

/**
 * Mobile-number rule of LT (+370) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLt);
 * ```
 */
export const fpMobilePhoneLt: FpMobilePhoneRule = {country: 'LT' as FpCountry, callingCode: '370', nationalPrefix: '0', pattern: /^(?:6\d{7})$/, lengths: [8], example: '61234567'};

/**
 * Mobile-number rule of LU (+352) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLu);
 * ```
 */
export const fpMobilePhoneLu: FpMobilePhoneRule = {country: 'LU' as FpCountry, callingCode: '352', nationalPrefix: '', pattern: /^(?:6(?:[26][18]|5[1568]|7[189]|81|9[128])\d{6})$/, lengths: [9], example: '628123456'};

/**
 * Mobile-number rule of LV (+371) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLv);
 * ```
 */
export const fpMobilePhoneLv: FpMobilePhoneRule = {country: 'LV' as FpCountry, callingCode: '371', nationalPrefix: '', pattern: /^(?:2333[0-8]\d{3}|2(?:[0-24-9]\d\d|3(?:0[07]|[14-9]\d|2[02-9]|3[0-24-9]))\d{4})$/, lengths: [8], example: '21234567'};

/**
 * Mobile-number rule of LY (+218) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneLy);
 * ```
 */
export const fpMobilePhoneLy: FpMobilePhoneRule = {country: 'LY' as FpCountry, callingCode: '218', nationalPrefix: '0', pattern: /^(?:9[1-6]\d{7})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of MA (+212) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMa);
 * ```
 */
export const fpMobilePhoneMa: FpMobilePhoneRule = {country: 'MA' as FpCountry, callingCode: '212', nationalPrefix: '0', pattern: /^(?:(?:6(?:[0-79]\d|8[0-247-9])|7(?:[016-8]\d|2[0-8]|3[01]|5[0-5]))\d{6})$/, lengths: [9], example: '650123456'};

/**
 * Mobile-number rule of MC (+377) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMc);
 * ```
 */
export const fpMobilePhoneMc: FpMobilePhoneRule = {country: 'MC' as FpCountry, callingCode: '377', nationalPrefix: '0', pattern: /^(?:4(?:[46]\d|5[1-9])\d{5}|(?:3|[67]\d)\d{7})$/, lengths: [8, 9], example: '612345678'};

/**
 * Mobile-number rule of MD (+373) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMd);
 * ```
 */
export const fpMobilePhoneMd: FpMobilePhoneRule = {country: 'MD' as FpCountry, callingCode: '373', nationalPrefix: '0', pattern: /^(?:562\d{5}|(?:6\d|7[16-9])\d{6})$/, lengths: [8], example: '62112345'};

/**
 * Mobile-number rule of ME (+382) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMe);
 * ```
 */
export const fpMobilePhoneMe: FpMobilePhoneRule = {country: 'ME' as FpCountry, callingCode: '382', nationalPrefix: '0', pattern: /^(?:6(?:[07-9]\d|3[024]|6[0-25])\d{5})$/, lengths: [8], example: '60123456'};

/**
 * Mobile-number rule of MF (+590) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMf);
 * ```
 */
export const fpMobilePhoneMf: FpMobilePhoneRule = {country: 'MF' as FpCountry, callingCode: '590', nationalPrefix: '0', pattern: /^(?:(?:69(?:0\d\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\d{4})$/, lengths: [9], example: '690001234'};

/**
 * Mobile-number rule of MG (+261) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMg);
 * ```
 */
export const fpMobilePhoneMg: FpMobilePhoneRule = {country: 'MG' as FpCountry, callingCode: '261', nationalPrefix: '0', pattern: /^(?:3[2-9]\d{7})$/, lengths: [9], example: '321234567'};

/**
 * Mobile-number rule of MH (+692) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMh);
 * ```
 */
export const fpMobilePhoneMh: FpMobilePhoneRule = {country: 'MH' as FpCountry, callingCode: '692', nationalPrefix: '1', pattern: /^(?:(?:(?:23|54)5|329|45[35-8])\d{4})$/, lengths: [7], example: '2351234'};

/**
 * Mobile-number rule of MK (+389) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMk);
 * ```
 */
export const fpMobilePhoneMk: FpMobilePhoneRule = {country: 'MK' as FpCountry, callingCode: '389', nationalPrefix: '0', pattern: /^(?:7(?:3555|(?:474|9[019]7)7)\d{3}|7(?:[0-25-8]\d\d|3(?:[1-478]\d|6[01])|4(?:2\d|60|7[01578])|9(?:[2-4]\d|5[01]|7[015]))\d{4})$/, lengths: [8], example: '72345678'};

/**
 * Mobile-number rule of ML (+223) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMl);
 * ```
 */
export const fpMobilePhoneMl: FpMobilePhoneRule = {country: 'ML' as FpCountry, callingCode: '223', nationalPrefix: '', pattern: /^(?:2(?:0(?:01|79)|17\d)\d{4}|(?:5[0-3]|[679]\d|8[2-59])\d{6})$/, lengths: [8], example: '65012345'};

/**
 * Mobile-number rule of MM (+95) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMm);
 * ```
 */
export const fpMobilePhoneMm: FpMobilePhoneRule = {country: 'MM' as FpCountry, callingCode: '95', nationalPrefix: '0', pattern: /^(?:(?:17[01]|9(?:2(?:[0-4]|[56]\d\d)|(?:3(?:[0-36]|4\d)|(?:6\d|8[89]|9[4-8])\d|7(?:3|40|[5-9]\d))\d|4(?:(?:[0245]\d|[1379])\d|88)|5[0-6])\d)\d{4}|9[69]1\d{6}|9(?:[68]\d|9[089])\d{5})$/, lengths: [7, 8, 9, 10], example: '92123456'};

/**
 * Mobile-number rule of MN (+976) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMn);
 * ```
 */
export const fpMobilePhoneMn: FpMobilePhoneRule = {country: 'MN' as FpCountry, callingCode: '976', nationalPrefix: '0', pattern: /^(?:(?:87[01]|92[0139])\d{5}|(?:5[05]|6[069]|7[28]|8[0135689]|9[013-9])\d{6})$/, lengths: [8], example: '88123456'};

/**
 * Mobile-number rule of MO (+853) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMo);
 * ```
 */
export const fpMobilePhoneMo: FpMobilePhoneRule = {country: 'MO' as FpCountry, callingCode: '853', nationalPrefix: '', pattern: /^(?:6800[0-79]\d{3}|6(?:[235]\d\d|6(?:0[0-5]|[1-9]\d)|8(?:0[1-9]|[14-8]\d|2[5-9]|[39][0-4]))\d{4})$/, lengths: [8], example: '66123456'};

/**
 * Mobile-number rule of MP (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMp);
 * ```
 */
export const fpMobilePhoneMp: FpMobilePhoneRule = {country: 'MP' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:670(?:2(?:3[3-7]|56|8[4-8])|32[1-38]|4(?:33|8[348])|5(?:32|55|88)|6(?:64|70|82)|78[3589]|8[3-9]8|989)\d{4})$/, lengths: [10], example: '6702345678'};

/**
 * Mobile-number rule of MQ (+596) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMq);
 * ```
 */
export const fpMobilePhoneMq: FpMobilePhoneRule = {country: 'MQ' as FpCountry, callingCode: '596', nationalPrefix: '0', pattern: /^(?:(?:69[67]\d\d|7091[0-3])\d{4})$/, lengths: [9], example: '696201234'};

/**
 * Mobile-number rule of MR (+222) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMr);
 * ```
 */
export const fpMobilePhoneMr: FpMobilePhoneRule = {country: 'MR' as FpCountry, callingCode: '222', nationalPrefix: '', pattern: /^(?:[2-4][0-46-9]\d{6})$/, lengths: [8], example: '22123456'};

/**
 * Mobile-number rule of MS (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMs);
 * ```
 */
export const fpMobilePhoneMs: FpMobilePhoneRule = {country: 'MS' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:664(?:3(?:49|9[1-6])|49[2-6])\d{4})$/, lengths: [10], example: '6644923456'};

/**
 * Mobile-number rule of MT (+356) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMt);
 * ```
 */
export const fpMobilePhoneMt: FpMobilePhoneRule = {country: 'MT' as FpCountry, callingCode: '356', nationalPrefix: '', pattern: /^(?:(?:7(?:210|[79]\d\d)|9(?:[29]\d\d|69[67]|8(?:1[1-3]|89|97)))\d{4})$/, lengths: [8], example: '96961234'};

/**
 * Mobile-number rule of MU (+230) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMu);
 * ```
 */
export const fpMobilePhoneMu: FpMobilePhoneRule = {country: 'MU' as FpCountry, callingCode: '230', nationalPrefix: '', pattern: /^(?:5(?:4(?:2[1-389]|7[1-9])|87[15-8])\d{4}|(?:5(?:2[5-9]|4[3-689]|[57]\d|8[0-689]|9[0-8])|7(?:0[0-7]|3[013]))\d{5})$/, lengths: [8], example: '52512345'};

/**
 * Mobile-number rule of MV (+960) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMv);
 * ```
 */
export const fpMobilePhoneMv: FpMobilePhoneRule = {country: 'MV' as FpCountry, callingCode: '960', nationalPrefix: '', pattern: /^(?:(?:46[46]|[79]\d\d)\d{4})$/, lengths: [7], example: '7712345'};

/**
 * Mobile-number rule of MW (+265) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMw);
 * ```
 */
export const fpMobilePhoneMw: FpMobilePhoneRule = {country: 'MW' as FpCountry, callingCode: '265', nationalPrefix: '0', pattern: /^(?:111\d{6}|(?:2[12]|31|77|[89][89])\d{7})$/, lengths: [9], example: '991234567'};

/**
 * Mobile-number rule of MX (+52) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMx);
 * ```
 */
export const fpMobilePhoneMx: FpMobilePhoneRule = {country: 'MX' as FpCountry, callingCode: '52', nationalPrefix: '', pattern: /^(?:(?:2(?:2\d|3[1-35-8]|4[13-9]|7[1-689]|8[1-578]|9[467])|3(?:1[1-79]|[2458][1-9]|3\d|7[1-8]|9[1-5])|4(?:1[1-57-9]|[267][1-9]|3[1-8]|[45]\d|8[1-35-9]|9[2-689])|5(?:[56]\d|88|9[1-79])|6(?:1[2-68]|[2-4][1-9]|5[1-36-9]|6[0-57-9]|7[1-7]|8[67]|9[4-8])|7(?:[1346][1-9]|[27]\d|5[13-9]|8[1-69]|9[17])|8(?:1\d|2[13-689]|3[1-6]|4[124-6]|6[1246-9]|7[0-378]|9[12479])|9(?:1[346-9]|2[1-4]|3[2-46-8]|5[1348]|[69]\d|7[12]|8[1-8]))\d{7})$/, lengths: [10], example: '2221234567'};

/**
 * Mobile-number rule of MY (+60) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMy);
 * ```
 */
export const fpMobilePhoneMy: FpMobilePhoneRule = {country: 'MY' as FpCountry, callingCode: '60', nationalPrefix: '0', pattern: /^(?:1(?:(?:1888[689]|4400|8(?:47|8[27])[0-4])\d{4}|9\d{7,8})|1(?:0(?:[23568]\d|4[0-6]|7[016-9]|9[0-8])|1(?:[1-5]\d\d|6(?:0[5-9]|[1-9]\d)|7(?:[0-4]\d|5[0-79]|6[02-4]|8[02-5]))|(?:[26]\d|[37][1-9]|4[235-9])\d|5(?:31|9\d\d)|8(?:1[23]|[236]\d|4[06]|5(?:46|[7-9])|7[016-9]|8[01]|9[0-8]))\d{5})$/, lengths: [9, 10], example: '123456789'};

/**
 * Mobile-number rule of MZ (+258) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneMz);
 * ```
 */
export const fpMobilePhoneMz: FpMobilePhoneRule = {country: 'MZ' as FpCountry, callingCode: '258', nationalPrefix: '', pattern: /^(?:8[2-9]\d{7})$/, lengths: [9], example: '821234567'};

/**
 * Mobile-number rule of NA (+264) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNa);
 * ```
 */
export const fpMobilePhoneNa: FpMobilePhoneRule = {country: 'NA' as FpCountry, callingCode: '264', nationalPrefix: '0', pattern: /^(?:(?:60|8[1245])\d{7})$/, lengths: [9], example: '811234567'};

/**
 * Mobile-number rule of NC (+687) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNc);
 * ```
 */
export const fpMobilePhoneNc: FpMobilePhoneRule = {country: 'NC' as FpCountry, callingCode: '687', nationalPrefix: '', pattern: /^(?:(?:[579]\d|8[0-79])\d{4})$/, lengths: [6], example: '751234'};

/**
 * Mobile-number rule of NE (+227) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNe);
 * ```
 */
export const fpMobilePhoneNe: FpMobilePhoneRule = {country: 'NE' as FpCountry, callingCode: '227', nationalPrefix: '', pattern: /^(?:(?:23|7[0467]|[89]\d)\d{6})$/, lengths: [8], example: '93123456'};

/**
 * Mobile-number rule of NF (+672) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNf);
 * ```
 */
export const fpMobilePhoneNf: FpMobilePhoneRule = {country: 'NF' as FpCountry, callingCode: '672', nationalPrefix: '', pattern: /^(?:(?:14|3[58])\d{4})$/, lengths: [6], example: '381234'};

/**
 * Mobile-number rule of NG (+234) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNg);
 * ```
 */
export const fpMobilePhoneNg: FpMobilePhoneRule = {country: 'NG' as FpCountry, callingCode: '234', nationalPrefix: '0', pattern: /^(?:(?:702[0-24-9]|819[01])\d{6}|(?:7(?:0[13-9]|[12]\d)|8(?:0[1-9]|1[0-8])|9(?:0[1-9]|1[0-6]))\d{7})$/, lengths: [10], example: '8021234567'};

/**
 * Mobile-number rule of NI (+505) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNi);
 * ```
 */
export const fpMobilePhoneNi: FpMobilePhoneRule = {country: 'NI' as FpCountry, callingCode: '505', nationalPrefix: '', pattern: /^(?:(?:5(?:5[0-7]|[78]\d)|6(?:20|3[035]|4[045]|5[05]|77|8[1-9]|9[059])|(?:7[5-8]|8\d)\d)\d{5})$/, lengths: [8], example: '81234567'};

/**
 * Mobile-number rule of NL (+31) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNl);
 * ```
 */
export const fpMobilePhoneNl: FpMobilePhoneRule = {country: 'NL' as FpCountry, callingCode: '31', nationalPrefix: '0', pattern: /^(?:(?:6[1-58]|970\d)\d{7})$/, lengths: [9, 11], example: '612345678'};

/**
 * Mobile-number rule of NO (+47) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNo);
 * ```
 */
export const fpMobilePhoneNo: FpMobilePhoneRule = {country: 'NO' as FpCountry, callingCode: '47', nationalPrefix: '', pattern: /^(?:45(?:[0-24-9]\d|3[0-57-9])\d{4}|(?:4[016-8]|9\d)\d{6})$/, lengths: [8], example: '40612345'};

/**
 * Mobile-number rule of NP (+977) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNp);
 * ```
 */
export const fpMobilePhoneNp: FpMobilePhoneRule = {country: 'NP' as FpCountry, callingCode: '977', nationalPrefix: '0', pattern: /^(?:9(?:00|6[0-3]|7[0-24-6]|8[0-24-68])\d{7})$/, lengths: [10], example: '9841234567'};

/**
 * Mobile-number rule of NR (+674) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNr);
 * ```
 */
export const fpMobilePhoneNr: FpMobilePhoneRule = {country: 'NR' as FpCountry, callingCode: '674', nationalPrefix: '', pattern: /^(?:(?:222|55[3-9]|666|777|8\d\d|999)\d{4})$/, lengths: [7], example: '5551234'};

/**
 * Mobile-number rule of NU (+683) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNu);
 * ```
 */
export const fpMobilePhoneNu: FpMobilePhoneRule = {country: 'NU' as FpCountry, callingCode: '683', nationalPrefix: '', pattern: /^(?:(?:[56]|888[1-9])\d{3})$/, lengths: [4, 7], example: '8884012'};

/**
 * Mobile-number rule of NZ (+64) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneNz);
 * ```
 */
export const fpMobilePhoneNz: FpMobilePhoneRule = {country: 'NZ' as FpCountry, callingCode: '64', nationalPrefix: '0', pattern: /^(?:2(?:[0-27-9]\d|6)\d{6,7}|2(?:1\d|75)\d{5})$/, lengths: [8, 9, 10], example: '211234567'};

/**
 * Mobile-number rule of OM (+968) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneOm);
 * ```
 */
export const fpMobilePhoneOm: FpMobilePhoneRule = {country: 'OM' as FpCountry, callingCode: '968', nationalPrefix: '', pattern: /^(?:(?:1505|90[1-9]\d)\d{4}|(?:7[124-9]|9[1-9])\d{6})$/, lengths: [8], example: '92123456'};

/**
 * Mobile-number rule of PA (+507) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePa);
 * ```
 */
export const fpMobilePhonePa: FpMobilePhoneRule = {country: 'PA' as FpCountry, callingCode: '507', nationalPrefix: '', pattern: /^(?:(?:1[16]1|21[89]|6\d{3}|8(?:1[01]|7[23]))\d{4})$/, lengths: [7, 8], example: '61234567'};

/**
 * Mobile-number rule of PE (+51) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePe);
 * ```
 */
export const fpMobilePhonePe: FpMobilePhoneRule = {country: 'PE' as FpCountry, callingCode: '51', nationalPrefix: '0', pattern: /^(?:9\d{8})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of PF (+689) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePf);
 * ```
 */
export const fpMobilePhonePf: FpMobilePhoneRule = {country: 'PF' as FpCountry, callingCode: '689', nationalPrefix: '', pattern: /^(?:8[7-9]\d{6})$/, lengths: [8], example: '87123456'};

/**
 * Mobile-number rule of PG (+675) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePg);
 * ```
 */
export const fpMobilePhonePg: FpMobilePhoneRule = {country: 'PG' as FpCountry, callingCode: '675', nationalPrefix: '', pattern: /^(?:(?:7\d|8[1-58])\d{6})$/, lengths: [8], example: '70123456'};

/**
 * Mobile-number rule of PH (+63) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePh);
 * ```
 */
export const fpMobilePhonePh: FpMobilePhoneRule = {country: 'PH' as FpCountry, callingCode: '63', nationalPrefix: '0', pattern: /^(?:(?:8(?:1[37]|9[5-8])|9(?:0[5-9]|1[0-24-9]|[235-7]\d|4[2-9]|8[135-9]|9[1-9]))\d{7})$/, lengths: [10], example: '9051234567'};

/**
 * Mobile-number rule of PK (+92) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePk);
 * ```
 */
export const fpMobilePhonePk: FpMobilePhoneRule = {country: 'PK' as FpCountry, callingCode: '92', nationalPrefix: '0', pattern: /^(?:3(?:[0-2479]\d|3[0-79]|55|64)\d{7})$/, lengths: [10], example: '3012345678'};

/**
 * Mobile-number rule of PL (+48) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePl);
 * ```
 */
export const fpMobilePhonePl: FpMobilePhoneRule = {country: 'PL' as FpCountry, callingCode: '48', nationalPrefix: '', pattern: /^(?:21(?:1[013-5]|2\d|3[1-9])\d{5}|(?:45|5[0137]|6[069]|7[2389]|88)\d{7})$/, lengths: [9], example: '512345678'};

/**
 * Mobile-number rule of PM (+508) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePm);
 * ```
 */
export const fpMobilePhonePm: FpMobilePhoneRule = {country: 'PM' as FpCountry, callingCode: '508', nationalPrefix: '0', pattern: /^(?:708(?:4[0-5]|5[0-6])\d{4}|(?:[236-9]\d|4[02-489]|5[02-9])\d{4})$/, lengths: [6, 9], example: '551234'};

/**
 * Mobile-number rule of PR (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePr);
 * ```
 */
export const fpMobilePhonePr: FpMobilePhoneRule = {country: 'PR' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:(?:787|939)[2-9]\d{6})$/, lengths: [10], example: '7872345678'};

/**
 * Mobile-number rule of PS (+970) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePs);
 * ```
 */
export const fpMobilePhonePs: FpMobilePhoneRule = {country: 'PS' as FpCountry, callingCode: '970', nationalPrefix: '0', pattern: /^(?:5[69]\d{7})$/, lengths: [9], example: '599123456'};

/**
 * Mobile-number rule of PT (+351) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePt);
 * ```
 */
export const fpMobilePhonePt: FpMobilePhoneRule = {country: 'PT' as FpCountry, callingCode: '351', nationalPrefix: '', pattern: /^(?:6(?:[06]92(?:30|9\d)|[35]92(?:[049]\d|3[034]))\d{3}|(?:(?:16|6[0356])93|9(?:[1-36]\d\d|480))\d{5})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of PW (+680) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePw);
 * ```
 */
export const fpMobilePhonePw: FpMobilePhoneRule = {country: 'PW' as FpCountry, callingCode: '680', nationalPrefix: '', pattern: /^(?:(?:(?:46|83)[0-5]|(?:6[2-4689]|78)0)\d{4}|(?:45|77|88)\d{5})$/, lengths: [7], example: '6201234'};

/**
 * Mobile-number rule of PY (+595) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhonePy);
 * ```
 */
export const fpMobilePhonePy: FpMobilePhoneRule = {country: 'PY' as FpCountry, callingCode: '595', nationalPrefix: '0', pattern: /^(?:9881\d{5}|9(?:51|6[129]|7[1-6]|8[1-7]|9[1-5])\d{6})$/, lengths: [9], example: '961456789'};

/**
 * Mobile-number rule of QA (+974) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneQa);
 * ```
 */
export const fpMobilePhoneQa: FpMobilePhoneRule = {country: 'QA' as FpCountry, callingCode: '974', nationalPrefix: '', pattern: /^(?:[35-7]\d{7})$/, lengths: [8], example: '33123456'};

/**
 * Mobile-number rule of RE (+262) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneRe);
 * ```
 */
export const fpMobilePhoneRe: FpMobilePhoneRule = {country: 'RE' as FpCountry, callingCode: '262', nationalPrefix: '0', pattern: /^(?:(?:69(?:2\d\d|3(?:[06][0-6]|1[0-3]|2[0-2]|3[0-39]|4\d|5[0-5]|7[0-37]|8[0-8]|9[0-479]))|7092[0-3])\d{4})$/, lengths: [9], example: '692123456'};

/**
 * Mobile-number rule of RO (+40) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneRo);
 * ```
 */
export const fpMobilePhoneRo: FpMobilePhoneRule = {country: 'RO' as FpCountry, callingCode: '40', nationalPrefix: '0', pattern: /^(?:7020\d{5}|7(?:0[013-9]|1[0-3]|[2-7]\d|8[03-8]|9[0-39])\d{6})$/, lengths: [9], example: '712034567'};

/**
 * Mobile-number rule of RS (+381) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneRs);
 * ```
 */
export const fpMobilePhoneRs: FpMobilePhoneRule = {country: 'RS' as FpCountry, callingCode: '381', nationalPrefix: '0', pattern: /^(?:6(?:[0-689]|7\d)\d{6,7})$/, lengths: [8, 9, 10], example: '601234567'};

/**
 * Mobile-number rule of RU (+7) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneRu);
 * ```
 */
export const fpMobilePhoneRu: FpMobilePhoneRule = {country: 'RU' as FpCountry, callingCode: '7', nationalPrefix: '8', pattern: /^(?:9\d{9})$/, lengths: [10], example: '9123456789'};

/**
 * Mobile-number rule of RW (+250) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneRw);
 * ```
 */
export const fpMobilePhoneRw: FpMobilePhoneRule = {country: 'RW' as FpCountry, callingCode: '250', nationalPrefix: '0', pattern: /^(?:7[237-9]\d{7})$/, lengths: [9], example: '720123456'};

/**
 * Mobile-number rule of SA (+966) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSa);
 * ```
 */
export const fpMobilePhoneSa: FpMobilePhoneRule = {country: 'SA' as FpCountry, callingCode: '966', nationalPrefix: '0', pattern: /^(?:579[0-8]\d{5}|5(?:[013-689]\d|7[0-8])\d{6})$/, lengths: [9], example: '512345678'};

/**
 * Mobile-number rule of SB (+677) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSb);
 * ```
 */
export const fpMobilePhoneSb: FpMobilePhoneRule = {country: 'SB' as FpCountry, callingCode: '677', nationalPrefix: '', pattern: /^(?:(?:48|99[0-8]\d)\d{3}|(?:6[89]|7[1-9]|8[4-9]|9[0-8])\d{5})$/, lengths: [5, 7], example: '7421234'};

/**
 * Mobile-number rule of SC (+248) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSc);
 * ```
 */
export const fpMobilePhoneSc: FpMobilePhoneRule = {country: 'SC' as FpCountry, callingCode: '248', nationalPrefix: '', pattern: /^(?:2[125-8]\d{5})$/, lengths: [7], example: '2510123'};

/**
 * Mobile-number rule of SD (+249) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSd);
 * ```
 */
export const fpMobilePhoneSd: FpMobilePhoneRule = {country: 'SD' as FpCountry, callingCode: '249', nationalPrefix: '0', pattern: /^(?:(?:1[0-2]|9[0-3569])\d{7})$/, lengths: [9], example: '911231234'};

/**
 * Mobile-number rule of SE (+46) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSe);
 * ```
 */
export const fpMobilePhoneSe: FpMobilePhoneRule = {country: 'SE' as FpCountry, callingCode: '46', nationalPrefix: '0', pattern: /^(?:7[023689]\d{7})$/, lengths: [9], example: '701234567'};

/**
 * Mobile-number rule of SG (+65) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSg);
 * ```
 */
export const fpMobilePhoneSg: FpMobilePhoneRule = {country: 'SG' as FpCountry, callingCode: '65', nationalPrefix: '', pattern: /^(?:80[1-9]\d{5}|(?:8[1-9]|9[0-8])\d{6})$/, lengths: [8], example: '81234567'};

/**
 * Mobile-number rule of SH (+290) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSh);
 * ```
 */
export const fpMobilePhoneSh: FpMobilePhoneRule = {country: 'SH' as FpCountry, callingCode: '290', nationalPrefix: '', pattern: /^(?:[569]\d{4})$/, lengths: [5], example: '51234'};

/**
 * Mobile-number rule of SI (+386) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSi);
 * ```
 */
export const fpMobilePhoneSi: FpMobilePhoneRule = {country: 'SI' as FpCountry, callingCode: '386', nationalPrefix: '0', pattern: /^(?:65(?:[178]\d|5[56]|6[01])\d{4}|(?:[37][01]|4[013]|51|6[489])\d{6})$/, lengths: [8], example: '31234567'};

/**
 * Mobile-number rule of SJ (+47) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSj);
 * ```
 */
export const fpMobilePhoneSj: FpMobilePhoneRule = {country: 'SJ' as FpCountry, callingCode: '47', nationalPrefix: '', pattern: /^(?:45(?:[0-24-9]\d|3[0-57-9])\d{4}|(?:4[016-8]|9\d)\d{6})$/, lengths: [8], example: '41234567'};

/**
 * Mobile-number rule of SK (+421) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSk);
 * ```
 */
export const fpMobilePhoneSk: FpMobilePhoneRule = {country: 'SK' as FpCountry, callingCode: '421', nationalPrefix: '0', pattern: /^(?:909[1-9]\d{5}|9(?:0[1-8]|1[0-24-9]|4[03-57-9]|5\d)\d{6})$/, lengths: [9], example: '912123456'};

/**
 * Mobile-number rule of SL (+232) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSl);
 * ```
 */
export const fpMobilePhoneSl: FpMobilePhoneRule = {country: 'SL' as FpCountry, callingCode: '232', nationalPrefix: '0', pattern: /^(?:(?:25|3[0-5]|66|7\d|8[08]|9[09])\d{6})$/, lengths: [8], example: '25123456'};

/**
 * Mobile-number rule of SM (+378) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSm);
 * ```
 */
export const fpMobilePhoneSm: FpMobilePhoneRule = {country: 'SM' as FpCountry, callingCode: '378', nationalPrefix: '', pattern: /^(?:6[16]\d{6})$/, lengths: [8], example: '66661212'};

/**
 * Mobile-number rule of SN (+221) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSn);
 * ```
 */
export const fpMobilePhoneSn: FpMobilePhoneRule = {country: 'SN' as FpCountry, callingCode: '221', nationalPrefix: '', pattern: /^(?:7(?:[015-9]\d|21)\d{6})$/, lengths: [9], example: '701234567'};

/**
 * Mobile-number rule of SO (+252) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSo);
 * ```
 */
export const fpMobilePhoneSo: FpMobilePhoneRule = {country: 'SO' as FpCountry, callingCode: '252', nationalPrefix: '0', pattern: /^(?:(?:(?:15|(?:3[59]|4[89]|6\d|7[0-35-9]|8[08])\d|9(?:0\d|[2-9]))\d|2(?:4\d|8))\d{5}|(?:[67]\d\d|904)\d{5})$/, lengths: [7, 8, 9], example: '71123456'};

/**
 * Mobile-number rule of SR (+597) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSr);
 * ```
 */
export const fpMobilePhoneSr: FpMobilePhoneRule = {country: 'SR' as FpCountry, callingCode: '597', nationalPrefix: '', pattern: /^(?:(?:6[08]|7[1-79]|8[1-9])\d{5})$/, lengths: [7], example: '7412345'};

/**
 * Mobile-number rule of SS (+211) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSs);
 * ```
 */
export const fpMobilePhoneSs: FpMobilePhoneRule = {country: 'SS' as FpCountry, callingCode: '211', nationalPrefix: '0', pattern: /^(?:(?:12|9[1257-9])\d{7})$/, lengths: [9], example: '977123456'};

/**
 * Mobile-number rule of ST (+239) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSt);
 * ```
 */
export const fpMobilePhoneSt: FpMobilePhoneRule = {country: 'ST' as FpCountry, callingCode: '239', nationalPrefix: '', pattern: /^(?:900[5-9]\d{3}|9(?:0[1-9]|[89]\d)\d{4})$/, lengths: [7], example: '9812345'};

/**
 * Mobile-number rule of SV (+503) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSv);
 * ```
 */
export const fpMobilePhoneSv: FpMobilePhoneRule = {country: 'SV' as FpCountry, callingCode: '503', nationalPrefix: '', pattern: /^(?:[5-7]\d{7})$/, lengths: [8], example: '70123456'};

/**
 * Mobile-number rule of SX (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSx);
 * ```
 */
export const fpMobilePhoneSx: FpMobilePhoneRule = {country: 'SX' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:7215(?:1[02]|2\d|5[034679]|8[0-24-8])\d{4})$/, lengths: [10], example: '7215205678'};

/**
 * Mobile-number rule of SY (+963) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSy);
 * ```
 */
export const fpMobilePhoneSy: FpMobilePhoneRule = {country: 'SY' as FpCountry, callingCode: '963', nationalPrefix: '0', pattern: /^(?:(?:50|9[03-689])\d{7})$/, lengths: [9], example: '944567890'};

/**
 * Mobile-number rule of SZ (+268) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneSz);
 * ```
 */
export const fpMobilePhoneSz: FpMobilePhoneRule = {country: 'SZ' as FpCountry, callingCode: '268', nationalPrefix: '', pattern: /^(?:7[5-9]\d{6})$/, lengths: [8], example: '76123456'};

/**
 * Mobile-number rule of TC (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTc);
 * ```
 */
export const fpMobilePhoneTc: FpMobilePhoneRule = {country: 'TC' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:649(?:2(?:3[129]|4[1-79])|3\d\d|4[34][1-3])\d{4})$/, lengths: [10], example: '6492311234'};

/**
 * Mobile-number rule of TD (+235) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTd);
 * ```
 */
export const fpMobilePhoneTd: FpMobilePhoneRule = {country: 'TD' as FpCountry, callingCode: '235', nationalPrefix: '', pattern: /^(?:(?:3[01]|[69]\d|77|8[5-7])\d{6})$/, lengths: [8], example: '63012345'};

/**
 * Mobile-number rule of TG (+228) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTg);
 * ```
 */
export const fpMobilePhoneTg: FpMobilePhoneRule = {country: 'TG' as FpCountry, callingCode: '228', nationalPrefix: '', pattern: /^(?:(?:7[0-389]|9[0-36-9])\d{6})$/, lengths: [8], example: '90112345'};

/**
 * Mobile-number rule of TH (+66) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTh);
 * ```
 */
export const fpMobilePhoneTh: FpMobilePhoneRule = {country: 'TH' as FpCountry, callingCode: '66', nationalPrefix: '0', pattern: /^(?:(?:(?:14|[89]\d)\d\d|6(?:[1-6]\d\d|7(?:1[0-8]|2[4-7]|3[1-6])))\d{5})$/, lengths: [9], example: '812345678'};

/**
 * Mobile-number rule of TJ (+992) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTj);
 * ```
 */
export const fpMobilePhoneTj: FpMobilePhoneRule = {country: 'TJ' as FpCountry, callingCode: '992', nationalPrefix: '', pattern: /^(?:(?:33[03-9]|4(?:1[18]|4[02-479])|81[1-9])\d{6}|(?:[09]\d|1[0-27-9]|2[0-27]|3[08]|40|5[05]|66|7[0157-9]|8[07-9])\d{7})$/, lengths: [9], example: '917123456'};

/**
 * Mobile-number rule of TK (+690) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTk);
 * ```
 */
export const fpMobilePhoneTk: FpMobilePhoneRule = {country: 'TK' as FpCountry, callingCode: '690', nationalPrefix: '', pattern: /^(?:7[2-4]\d{2,5})$/, lengths: [4, 5, 6, 7], example: '7290'};

/**
 * Mobile-number rule of TL (+670) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTl);
 * ```
 */
export const fpMobilePhoneTl: FpMobilePhoneRule = {country: 'TL' as FpCountry, callingCode: '670', nationalPrefix: '', pattern: /^(?:7[2-8]\d{6})$/, lengths: [8], example: '77212345'};

/**
 * Mobile-number rule of TM (+993) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTm);
 * ```
 */
export const fpMobilePhoneTm: FpMobilePhoneRule = {country: 'TM' as FpCountry, callingCode: '993', nationalPrefix: '8', pattern: /^(?:(?:6\d|7[12])\d{6})$/, lengths: [8], example: '66123456'};

/**
 * Mobile-number rule of TN (+216) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTn);
 * ```
 */
export const fpMobilePhoneTn: FpMobilePhoneRule = {country: 'TN' as FpCountry, callingCode: '216', nationalPrefix: '', pattern: /^(?:3(?:001|[12]40)\d{4}|(?:(?:[259]\d|4[0-8])\d|3(?:1[1-35]|6[0-4]|91))\d{5})$/, lengths: [8], example: '20123456'};

/**
 * Mobile-number rule of TO (+676) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTo);
 * ```
 */
export const fpMobilePhoneTo: FpMobilePhoneRule = {country: 'TO' as FpCountry, callingCode: '676', nationalPrefix: '', pattern: /^(?:(?:5(?:4[0-5]|5[4-6])|6(?:[09]\d|3[02]|8[15-9])|(?:7\d|8[46-9])\d|999)\d{4})$/, lengths: [7], example: '7715123'};

/**
 * Mobile-number rule of TR (+90) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTr);
 * ```
 */
export const fpMobilePhoneTr: FpMobilePhoneRule = {country: 'TR' as FpCountry, callingCode: '90', nationalPrefix: '0', pattern: /^(?:5(?:61(?:011|61\d)|82[2-5]\d\d)\d{4}|5(?:[03-5]\d|1[06]|24|6[24]|7[245]|9[46])\d{7})$/, lengths: [10], example: '5012345678'};

/**
 * Mobile-number rule of TT (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTt);
 * ```
 */
export const fpMobilePhoneTt: FpMobilePhoneRule = {country: 'TT' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:868(?:(?:2[5-9]|3\d)\d|4(?:3[0-6]|[6-9]\d)|6(?:20|78|8\d)|7(?:0[1-9]|1[02-9]|[2-9]\d))\d{4})$/, lengths: [10], example: '8682911234'};

/**
 * Mobile-number rule of TV (+688) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTv);
 * ```
 */
export const fpMobilePhoneTv: FpMobilePhoneRule = {country: 'TV' as FpCountry, callingCode: '688', nationalPrefix: '', pattern: /^(?:(?:7[01]\d|90)\d{4})$/, lengths: [6, 7], example: '901234'};

/**
 * Mobile-number rule of TW (+886) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTw);
 * ```
 */
export const fpMobilePhoneTw: FpMobilePhoneRule = {country: 'TW' as FpCountry, callingCode: '886', nationalPrefix: '0', pattern: /^(?:(?:40001[0-2]|9[0-8]\d{4})\d{3})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of TZ (+255) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneTz);
 * ```
 */
export const fpMobilePhoneTz: FpMobilePhoneRule = {country: 'TZ' as FpCountry, callingCode: '255', nationalPrefix: '0', pattern: /^(?:(?:6[0-35-9]|7\d)\d{7})$/, lengths: [9], example: '621234567'};

/**
 * Mobile-number rule of UA (+380) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUa);
 * ```
 */
export const fpMobilePhoneUa: FpMobilePhoneRule = {country: 'UA' as FpCountry, callingCode: '380', nationalPrefix: '0', pattern: /^(?:790\d{6}|(?:39|50|6[36-8]|7[1-357]|9[1-9])\d{7})$/, lengths: [9], example: '501234567'};

/**
 * Mobile-number rule of UG (+256) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUg);
 * ```
 */
export const fpMobilePhoneUg: FpMobilePhoneRule = {country: 'UG' as FpCountry, callingCode: '256', nationalPrefix: '0', pattern: /^(?:7(?:28|34)0\d{5}|7(?:[014-8]\d|2[01467]|3[0-267]|9[0-589])\d{6})$/, lengths: [9], example: '712345678'};

/**
 * Mobile-number rule of US (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUs);
 * ```
 */
export const fpMobilePhoneUs: FpMobilePhoneRule = {country: 'US' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:983[2-57-9]\d{6}|(?:2(?:0[1-35-9]|1[02-9]|2[03-57-9]|3[1459]|4[08]|5[1-46]|6[0279]|7[02469]|8[13])|3(?:0[1-57-9]|1[02-9]|2[013-79]|3[0-24679]|4[167]|5[0-3]|6[01349]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[02589]|8[04])|5(?:0[1-57-9]|1[0235-8]|20|3[0149]|4[01]|5[179]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|3[016]|4[0156]|5[01679]|6[0-279]|78|8[0-269])|7(?:0[1-46-8]|1[2-9]|2[04-8]|3[0-2478]|4[0378]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[0168]|3[0-2589]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-3589]|8[04-69]))[2-9]\d{6})$/, lengths: [10], example: '2015550123'};

/**
 * Mobile-number rule of UY (+598) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUy);
 * ```
 */
export const fpMobilePhoneUy: FpMobilePhoneRule = {country: 'UY' as FpCountry, callingCode: '598', nationalPrefix: '0', pattern: /^(?:9[1-9]\d{6})$/, lengths: [8], example: '94231234'};

/**
 * Mobile-number rule of UZ (+998) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUz);
 * ```
 */
export const fpMobilePhoneUz: FpMobilePhoneRule = {country: 'UZ' as FpCountry, callingCode: '998', nationalPrefix: '', pattern: /^(?:(?:(?:[25]0|33|8[078]|9[0-57-9])\d{3}|6(?:1(?:2(?:2[01]|98)|35[0-4]|50\d|61[23]|7(?:[01][017]|4\d|55|9[5-9]))|2(?:(?:11|7\d)\d|2(?:[12]1|9[01379])|5(?:[126]\d|3[0-4]))|5(?:19[01]|2(?:27|9[26])|(?:30|59|7\d)\d)|6(?:2(?:1[5-9]|2[0367]|38|41|52|60)|(?:3[79]|9[0-3])\d|4(?:56|83)|7(?:[07]\d|1[017]|3[07]|4[047]|5[057]|67|8[0178]|9[79]))|7(?:2(?:24|3[237]|4[5-9]|7[15-8])|5(?:7[12]|8[0589])|7(?:0\d|[39][07])|9(?:0\d|7[079])))|7(?:[07]\d{3}|2(?:2(?:2[79]|95)|3(?:2[5-9]|6[0-6])|57\d|7(?:0\d|1[17]|2[27]|3[37]|44|5[057]|66|88))|3(?:2(?:1[0-6]|21|3[469]|7[159])|(?:33|9[4-6])\d|5(?:0[0-4]|5[579]|9\d)|7(?:[0-3579]\d|4[0467]|6[67]|8[078]))|4(?:2(?:29|5[0257]|6[0-7]|7[1-57])|5(?:1[0-4]|8\d|9[5-9])|7(?:0\d|1[024589]|2[0-27]|3[0137]|[46][07]|5[01]|7[5-9]|9[079])|9(?:7[015-9]|[89]\d))|5(?:112|2(?:0\d|2[29]|[49]4)|3[1568]\d|52[6-9]|7(?:0[01578]|1[017]|[23]7|4[047]|[5-7]\d|8[78]|9[079]))|9(?:22[128]|3(?:2[0-4]|7\d)|57[02569]|7(?:2[05-9]|3[37]|4\d|60|7[2579]|87|9[07]))))\d{4})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of VA (+39) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVa);
 * ```
 */
export const fpMobilePhoneVa: FpMobilePhoneRule = {country: 'VA' as FpCountry, callingCode: '39', nationalPrefix: '', pattern: /^(?:3[1-9]\d{8}|3[2-9]\d{7})$/, lengths: [9, 10], example: '3123456789'};

/**
 * Mobile-number rule of VC (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVc);
 * ```
 */
export const fpMobilePhoneVc: FpMobilePhoneRule = {country: 'VC' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:784(?:4(?:3[0-5]|5[45]|89|9[0-8])|5(?:2[6-9]|3[0-4])|720)\d{4})$/, lengths: [10], example: '7844301234'};

/**
 * Mobile-number rule of VE (+58) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVe);
 * ```
 */
export const fpMobilePhoneVe: FpMobilePhoneRule = {country: 'VE' as FpCountry, callingCode: '58', nationalPrefix: '0', pattern: /^(?:4(?:1[24-8]|2[246])\d{7})$/, lengths: [10], example: '4121234567'};

/**
 * Mobile-number rule of VG (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVg);
 * ```
 */
export const fpMobilePhoneVg: FpMobilePhoneRule = {country: 'VG' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:284(?:245|3(?:0[0-3]|4[0-7]|68|9[34])|4(?:4[0-6]|68|9[69])|5(?:4[0-7]|68|9[69]))\d{4})$/, lengths: [10], example: '2843001234'};

/**
 * Mobile-number rule of VI (+1) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVi);
 * ```
 */
export const fpMobilePhoneVi: FpMobilePhoneRule = {country: 'VI' as FpCountry, callingCode: '1', nationalPrefix: '1', pattern: /^(?:340(?:2(?:0\d|10|2[06-8]|4[49]|77)|3(?:32|44)|4(?:2[23]|44|7[34]|89)|5(?:1[34]|55)|6(?:2[56]|4[23]|77|9[023])|7(?:1[2-57-9]|2[57]|7\d)|884|998)\d{4})$/, lengths: [10], example: '3406421234'};

/**
 * Mobile-number rule of VN (+84) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVn);
 * ```
 */
export const fpMobilePhoneVn: FpMobilePhoneRule = {country: 'VN' as FpCountry, callingCode: '84', nationalPrefix: '0', pattern: /^(?:121[0-3]\d{5}|(?:1[46]0|(?:3\d|7[06-9])\d|5(?:[1689]\d|2[238]|59)|8(?:[1-8]\d|9[6-9])|9(?:[0-8]\d|9[013-9]))\d{6})$/, lengths: [9], example: '912345678'};

/**
 * Mobile-number rule of VU (+678) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneVu);
 * ```
 */
export const fpMobilePhoneVu: FpMobilePhoneRule = {country: 'VU' as FpCountry, callingCode: '678', nationalPrefix: '', pattern: /^(?:(?:[58]\d|7[0-7])\d{5})$/, lengths: [7], example: '5912345'};

/**
 * Mobile-number rule of WF (+681) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneWf);
 * ```
 */
export const fpMobilePhoneWf: FpMobilePhoneRule = {country: 'WF' as FpCountry, callingCode: '681', nationalPrefix: '', pattern: /^(?:(?:72|8[23])\d{4})$/, lengths: [6], example: '821234'};

/**
 * Mobile-number rule of WS (+685) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneWs);
 * ```
 */
export const fpMobilePhoneWs: FpMobilePhoneRule = {country: 'WS' as FpCountry, callingCode: '685', nationalPrefix: '', pattern: /^(?:(?:7[1-35-8]|8(?:[3-7]|9\d{3}))\d{5})$/, lengths: [7, 10], example: '7212345'};

/**
 * Mobile-number rule of XK (+383) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneXk);
 * ```
 */
export const fpMobilePhoneXk: FpMobilePhoneRule = {country: 'XK' as FpCountry, callingCode: '383', nationalPrefix: '0', pattern: /^(?:4[3-9]\d{6})$/, lengths: [8], example: '43201234'};

/**
 * Mobile-number rule of YE (+967) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneYe);
 * ```
 */
export const fpMobilePhoneYe: FpMobilePhoneRule = {country: 'YE' as FpCountry, callingCode: '967', nationalPrefix: '0', pattern: /^(?:7[0-378]\d{7})$/, lengths: [9], example: '712345678'};

/**
 * Mobile-number rule of YT (+262) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneYt);
 * ```
 */
export const fpMobilePhoneYt: FpMobilePhoneRule = {country: 'YT' as FpCountry, callingCode: '262', nationalPrefix: '0', pattern: /^(?:(?:639(?:0[0-79]|1[019]|[267]\d|3[09]|40|5[05-9]|9[04-79])|7093[5-7])\d{4})$/, lengths: [9], example: '639012345'};

/**
 * Mobile-number rule of ZA (+27) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneZa);
 * ```
 */
export const fpMobilePhoneZa: FpMobilePhoneRule = {country: 'ZA' as FpCountry, callingCode: '27', nationalPrefix: '0', pattern: /^(?:(?:1(?:3492[0-25]|4495[0235]|549(?:20|5[01]))|4[34]492[01])\d{3}|8[1-4]\d{3,7}|(?:2[27]|47|54)4950\d{3}|(?:1(?:049[2-4]|9[12]\d\d)|(?:50[0-2]|[67]\d\d)\d\d|8(?:5\d{3}|7(?:08[67]|158|28[5-9]|310)))\d{4}|(?:1[6-8]|28|3[2-69]|4[025689]|5[36-8])4920\d{3}|(?:12|[2-5]1)492\d{4})$/, lengths: [5, 6, 7, 8, 9], example: '711234567'};

/**
 * Mobile-number rule of ZM (+260) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneZm);
 * ```
 */
export const fpMobilePhoneZm: FpMobilePhoneRule = {country: 'ZM' as FpCountry, callingCode: '260', nationalPrefix: '0', pattern: /^(?:(?:[59][5-8]|7[5-9])\d{7})$/, lengths: [9], example: '955123456'};

/**
 * Mobile-number rule of ZW (+263) for fpMobilePhone, generated from Google libphonenumber.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneZw);
 * ```
 */
export const fpMobilePhoneZw: FpMobilePhoneRule = {country: 'ZW' as FpCountry, callingCode: '263', nationalPrefix: '0', pattern: /^(?:7(?:[1278]\d|3[1-9]|51|9[01])\d{6})$/, lengths: [9], example: '712345678'};

/**
 * Mobile-number rules of every country for fpMobilePhone (about 9 KB gzip); prefer the rules of the countries you serve.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneAll);
 * ```
 */
export const fpMobilePhoneAll: readonly FpMobilePhoneRule[] = [
  fpMobilePhoneAd,
  fpMobilePhoneAe,
  fpMobilePhoneAf,
  fpMobilePhoneAg,
  fpMobilePhoneAi,
  fpMobilePhoneAl,
  fpMobilePhoneAm,
  fpMobilePhoneAo,
  fpMobilePhoneAr,
  fpMobilePhoneAs,
  fpMobilePhoneAt,
  fpMobilePhoneAu,
  fpMobilePhoneAw,
  fpMobilePhoneAx,
  fpMobilePhoneAz,
  fpMobilePhoneBa,
  fpMobilePhoneBb,
  fpMobilePhoneBd,
  fpMobilePhoneBe,
  fpMobilePhoneBf,
  fpMobilePhoneBg,
  fpMobilePhoneBh,
  fpMobilePhoneBi,
  fpMobilePhoneBj,
  fpMobilePhoneBl,
  fpMobilePhoneBm,
  fpMobilePhoneBn,
  fpMobilePhoneBo,
  fpMobilePhoneBq,
  fpMobilePhoneBr,
  fpMobilePhoneBs,
  fpMobilePhoneBt,
  fpMobilePhoneBw,
  fpMobilePhoneBy,
  fpMobilePhoneBz,
  fpMobilePhoneCa,
  fpMobilePhoneCc,
  fpMobilePhoneCd,
  fpMobilePhoneCf,
  fpMobilePhoneCg,
  fpMobilePhoneCh,
  fpMobilePhoneCi,
  fpMobilePhoneCk,
  fpMobilePhoneCl,
  fpMobilePhoneCm,
  fpMobilePhoneCn,
  fpMobilePhoneCo,
  fpMobilePhoneCr,
  fpMobilePhoneCu,
  fpMobilePhoneCv,
  fpMobilePhoneCw,
  fpMobilePhoneCx,
  fpMobilePhoneCy,
  fpMobilePhoneCz,
  fpMobilePhoneDe,
  fpMobilePhoneDj,
  fpMobilePhoneDk,
  fpMobilePhoneDm,
  fpMobilePhoneDo,
  fpMobilePhoneDz,
  fpMobilePhoneEc,
  fpMobilePhoneEe,
  fpMobilePhoneEg,
  fpMobilePhoneEh,
  fpMobilePhoneEr,
  fpMobilePhoneEs,
  fpMobilePhoneEt,
  fpMobilePhoneFi,
  fpMobilePhoneFj,
  fpMobilePhoneFk,
  fpMobilePhoneFm,
  fpMobilePhoneFo,
  fpMobilePhoneFr,
  fpMobilePhoneGa,
  fpMobilePhoneGb,
  fpMobilePhoneGd,
  fpMobilePhoneGe,
  fpMobilePhoneGf,
  fpMobilePhoneGg,
  fpMobilePhoneGh,
  fpMobilePhoneGi,
  fpMobilePhoneGl,
  fpMobilePhoneGm,
  fpMobilePhoneGn,
  fpMobilePhoneGp,
  fpMobilePhoneGq,
  fpMobilePhoneGr,
  fpMobilePhoneGt,
  fpMobilePhoneGu,
  fpMobilePhoneGw,
  fpMobilePhoneGy,
  fpMobilePhoneHk,
  fpMobilePhoneHn,
  fpMobilePhoneHr,
  fpMobilePhoneHt,
  fpMobilePhoneHu,
  fpMobilePhoneId,
  fpMobilePhoneIe,
  fpMobilePhoneIl,
  fpMobilePhoneIm,
  fpMobilePhoneIn,
  fpMobilePhoneIo,
  fpMobilePhoneIq,
  fpMobilePhoneIr,
  fpMobilePhoneIs,
  fpMobilePhoneIt,
  fpMobilePhoneJe,
  fpMobilePhoneJm,
  fpMobilePhoneJo,
  fpMobilePhoneJp,
  fpMobilePhoneKe,
  fpMobilePhoneKg,
  fpMobilePhoneKh,
  fpMobilePhoneKi,
  fpMobilePhoneKm,
  fpMobilePhoneKn,
  fpMobilePhoneKp,
  fpMobilePhoneKr,
  fpMobilePhoneKw,
  fpMobilePhoneKy,
  fpMobilePhoneKz,
  fpMobilePhoneLa,
  fpMobilePhoneLb,
  fpMobilePhoneLc,
  fpMobilePhoneLi,
  fpMobilePhoneLk,
  fpMobilePhoneLr,
  fpMobilePhoneLs,
  fpMobilePhoneLt,
  fpMobilePhoneLu,
  fpMobilePhoneLv,
  fpMobilePhoneLy,
  fpMobilePhoneMa,
  fpMobilePhoneMc,
  fpMobilePhoneMd,
  fpMobilePhoneMe,
  fpMobilePhoneMf,
  fpMobilePhoneMg,
  fpMobilePhoneMh,
  fpMobilePhoneMk,
  fpMobilePhoneMl,
  fpMobilePhoneMm,
  fpMobilePhoneMn,
  fpMobilePhoneMo,
  fpMobilePhoneMp,
  fpMobilePhoneMq,
  fpMobilePhoneMr,
  fpMobilePhoneMs,
  fpMobilePhoneMt,
  fpMobilePhoneMu,
  fpMobilePhoneMv,
  fpMobilePhoneMw,
  fpMobilePhoneMx,
  fpMobilePhoneMy,
  fpMobilePhoneMz,
  fpMobilePhoneNa,
  fpMobilePhoneNc,
  fpMobilePhoneNe,
  fpMobilePhoneNf,
  fpMobilePhoneNg,
  fpMobilePhoneNi,
  fpMobilePhoneNl,
  fpMobilePhoneNo,
  fpMobilePhoneNp,
  fpMobilePhoneNr,
  fpMobilePhoneNu,
  fpMobilePhoneNz,
  fpMobilePhoneOm,
  fpMobilePhonePa,
  fpMobilePhonePe,
  fpMobilePhonePf,
  fpMobilePhonePg,
  fpMobilePhonePh,
  fpMobilePhonePk,
  fpMobilePhonePl,
  fpMobilePhonePm,
  fpMobilePhonePr,
  fpMobilePhonePs,
  fpMobilePhonePt,
  fpMobilePhonePw,
  fpMobilePhonePy,
  fpMobilePhoneQa,
  fpMobilePhoneRe,
  fpMobilePhoneRo,
  fpMobilePhoneRs,
  fpMobilePhoneRu,
  fpMobilePhoneRw,
  fpMobilePhoneSa,
  fpMobilePhoneSb,
  fpMobilePhoneSc,
  fpMobilePhoneSd,
  fpMobilePhoneSe,
  fpMobilePhoneSg,
  fpMobilePhoneSh,
  fpMobilePhoneSi,
  fpMobilePhoneSj,
  fpMobilePhoneSk,
  fpMobilePhoneSl,
  fpMobilePhoneSm,
  fpMobilePhoneSn,
  fpMobilePhoneSo,
  fpMobilePhoneSr,
  fpMobilePhoneSs,
  fpMobilePhoneSt,
  fpMobilePhoneSv,
  fpMobilePhoneSx,
  fpMobilePhoneSy,
  fpMobilePhoneSz,
  fpMobilePhoneTc,
  fpMobilePhoneTd,
  fpMobilePhoneTg,
  fpMobilePhoneTh,
  fpMobilePhoneTj,
  fpMobilePhoneTk,
  fpMobilePhoneTl,
  fpMobilePhoneTm,
  fpMobilePhoneTn,
  fpMobilePhoneTo,
  fpMobilePhoneTr,
  fpMobilePhoneTt,
  fpMobilePhoneTv,
  fpMobilePhoneTw,
  fpMobilePhoneTz,
  fpMobilePhoneUa,
  fpMobilePhoneUg,
  fpMobilePhoneUs,
  fpMobilePhoneUy,
  fpMobilePhoneUz,
  fpMobilePhoneVa,
  fpMobilePhoneVc,
  fpMobilePhoneVe,
  fpMobilePhoneVg,
  fpMobilePhoneVi,
  fpMobilePhoneVn,
  fpMobilePhoneVu,
  fpMobilePhoneWf,
  fpMobilePhoneWs,
  fpMobilePhoneXk,
  fpMobilePhoneYe,
  fpMobilePhoneYt,
  fpMobilePhoneZa,
  fpMobilePhoneZm,
  fpMobilePhoneZw
];
