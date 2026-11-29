import { describe, expect, it } from 'vitest';

/**
 * Mirrors upstream `apps/native/vite.config.mts:55-64` (`convertMasonValue`).
 * `leading-8` in Tailwind v4 emits `line-height: calc(var(--spacing) * 8)`.
 */
function upstreamConvertMasonValue(raw: string): string {
  let val = raw.replace(/calc\(\s*var\(--spacing\)\s*\*\s*(-?[\d.]+)\s*\)/g, (_, n: string) =>
    String(Math.round(Number(n) * 4 * 100) / 100),
  );
  val = val.replace(/(-?[\d.]+)rem\b/g, (_, n: string) =>
    String(Math.round(Number(n) * 16 * 100) / 100),
  );
  return val;
}

describe('13 · Tailwind `leading-8` line-height conversion', () => {
  it.fails(
    'EXPECTED: length line-height `calc(var(--spacing) * 8)` converts to `32px`, NOT unitless multiplier `32`',
    () => {
      // Bare `32` on `line-height` means 32 × fontSize (= 768pt on text-2xl)!
      const out = upstreamConvertMasonValue('calc(var(--spacing) * 8)');
      expect(out).toBe('32px');
    },
  );
});
