import { describe, expect, it } from 'vitest';
import type { View as NSView } from '@nativescript/core';
import { MasonHost } from '../../../packages/effect-ui/src/mason/index.js';
import {
  createMockDialogPresenter,
  createMockMasonView,
} from '../../../packages/effect-ui/src/testing/MockMasonHost.js';

describe('01 · MasonHost <dialog> popoverOpen & open attribute', () => {
  it.fails(
    'EXPECTED: setting controlled prop `popoverOpen: true` on <dialog> presents the dialog',
    () => {
      const mockDialogs = createMockDialogPresenter();
      const host = MasonHost.makeHost({
        createElement: (tag) => createMockMasonView(tag) as unknown as NSView,
        dialogPresenter: mockDialogs.presenter,
      });

      const dialog = host.createElement('dialog');
      host.setProp(dialog, 'popoverOpen', true);
      host.commit?.();

      // Upstream MasonHost.ts lists 'popoverOpen' in controlledProps (line 108)
      // but writeControlledProp (line 200) only handles `name === 'open'`.
      expect(mockDialogs.openDialogs.has(dialog as never)).toBe(true);
    },
  );

  it.fails(
    'EXPECTED: setting HTML attribute `open=""` on <dialog> presents the dialog',
    () => {
      const mockDialogs = createMockDialogPresenter();
      const host = MasonHost.makeHost({
        createElement: (tag) => createMockMasonView(tag) as unknown as NSView,
        dialogPresenter: mockDialogs.presenter,
      });

      const dialog = host.createElement('dialog');
      host.setAttr(dialog, 'open', '', undefined);
      host.commit?.();

      expect(mockDialogs.openDialogs.has(dialog as never)).toBe(true);
    },
  );
});
