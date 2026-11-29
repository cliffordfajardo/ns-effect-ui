import { describe, expect, it } from 'vitest';
import { makeNativeMediaQueries } from '../../../packages/effect-ui/src/mason/services.js';

describe('03 · makeNativeMediaQueries Level 4 range & rem support', () => {
  it.fails('EXPECTED: evaluates `(width < 48rem)` to true on a 390 DIP phone', () => {
    const mq = makeNativeMediaQueries();
    // Upstream services.ts:169-177 only matches `min-width: Npx` and `max-width: Npx`.
    expect(mq.matches('(width < 48rem)')).toBe(true);
  });

  it.fails('EXPECTED: evaluates `(min-width: 48rem)` to false on a 390 DIP phone', () => {
    const mq = makeNativeMediaQueries();
    expect(mq.matches('(min-width: 48rem)')).toBe(false);
  });
});
