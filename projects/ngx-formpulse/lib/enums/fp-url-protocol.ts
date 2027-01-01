/**
 * Scheme accepted by {@link fpUrl}, for its `protocols` option: `Https`, `Http`, `Ftp`, `Ftps`, `Ws` or `Wss`.
 * Schemes that run code or open local data (`javascript:`, `data:`, `file:`) are not in the set.
 *
 * @example
 * ```ts
 * fpUrl({protocols: [FpUrlProtocol.Https]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export const FpUrlProtocol = {
  Https: 'https',
  Http: 'http',
  Ftp: 'ftp',
  Ftps: 'ftps',
  Ws: 'ws',
  Wss: 'wss'
} as const;

/**
 * Value of {@link FpUrlProtocol}.
 *
 * @example
 * ```ts
 * const protocol: FpUrlProtocol = FpUrlProtocol.Https;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export type FpUrlProtocol = (typeof FpUrlProtocol)[keyof typeof FpUrlProtocol];
