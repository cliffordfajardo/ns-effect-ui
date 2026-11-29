import { Router } from '@effect/ui';
import type { View as NSView } from '@nativescript/core';
import * as Effect from 'effect/Effect';
import { describe, expect, it } from 'vitest';
import { MasonHost } from '../../../packages/effect-ui/src/mason/index.js';
import {
  createMockMasonView,
  findViews,
} from '../../../packages/effect-ui/src/testing/MockMasonHost.js';
import { ReproApp, ReproRoutes } from './App.ts';

describe('04 · <a href="/..."> navigation via MasonHost', () => {
  it.fails('EXPECTED: clicking <a href="/about"> navigates Router.memory to About', async () => {
    const root = createMockMasonView('scroll');
    await Effect.runPromise(
      Effect.scoped(
        Effect.gen(function* () {
          const mounted = yield* MasonHost.mountEffect(
            ReproApp,
            {},
            root as unknown as NSView,
            {
              host: {
                createElement: (tag) => createMockMasonView(tag) as unknown as NSView,
              },
            },
          );
          const links = findViews(
            root,
            (v) => v.cssType === 'a' && (v as unknown as Record<string, unknown>)['href'] === '/about',
          );
          expect(links.length).toBeGreaterThan(0);
          links[0]!.emit('click');
          yield* Effect.promise(() => new Promise((r) => setTimeout(r, 10)));
          expect(mounted.model()?.route._tag).toBe('About');
        }),
      ).pipe(Effect.provide(Router.memory({ routes: ReproRoutes, url: '/' }))) as Effect.Effect<
        void,
        never,
        never
      >,
    );
  });
});
