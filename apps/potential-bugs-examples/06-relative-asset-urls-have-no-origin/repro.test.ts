import type { View as NSView } from '@nativescript/core';
import { describe, expect, it } from 'vitest';
import { MasonHost } from '../../../packages/effect-ui/src/mason/index.js';
import { createMockMasonView } from '../../../packages/effect-ui/src/testing/MockMasonHost.js';

describe('06 · Relative URL resolution on MasonHost', () => {
  it.fails('EXPECTED: MasonHost exposes an option to resolve root-relative `src` URLs', () => {
    // MakeHostOptions currently has no `resolveUrl` / `assetBaseUrl` option.
    const host = MasonHost.makeHost({
      createElement: (tag) => createMockMasonView(tag) as unknown as NSView,
      ...({ resolveUrl: (u: string) => (u.startsWith('/') ? `http://localhost:5173${u}` : u) } as object),
    });
    const img = host.createElement('img') as unknown as NSView & { src?: string };
    host.setAttr(img, 'src', '/favicon.png', undefined);
    expect(img.src).toBe('http://localhost:5173/favicon.png');
  });
});
