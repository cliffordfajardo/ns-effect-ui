import { UiSchema } from '@effect/ui';
import type * as Component from '@effect/ui/Component';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';
import { ReproApp as Repro01 } from './01-uikit-mounts-crash-and-drawer-never-opens/App.ts';
import { ReproApp as Repro02 } from './02-dialog-showmodal-breaks-clicks-and-portalbox-bounds/App.ts';
import { ReproApp as Repro03 } from './03-media-queries-level4-range-and-rem/App.ts';
import { ReproApp as Repro04, ReproRoutes } from './04-anchor-links-do-not-navigate-router/App.ts';
import { ReproApp as Repro05 } from './05-password-input-and-return-key-sync/App.ts';
import { ReproApp as Repro06 } from './06-relative-asset-urls-have-no-origin/App.ts';
import { ReproApp as Repro07 } from './07-masonkit-ul-span-p-broken-elements/App.ts';
import { ReproApp as Repro08 } from './08-missing-html-primitives-svg-select-video/App.ts';
import { ReproApp as Repro09 } from './09-scroll-container-ignores-flex-grow/App.ts';
import { ReproApp as Repro10 } from './10-bottom-sheet-max-height-and-layout-css/App.ts';
import { ReproApp as Repro11 } from './11-ios-accessibility-tree-empty-and-large-list-stall/App.ts';
import { ReproApp as Repro12 } from './12-css-nesting-truncates-stylesheet-and-preset-env/App.ts';
import { ReproApp as Repro13 } from './13-tailwind-leading-multiplier-and-media-stripped/App.ts';
import { ReproApp as Repro14 } from './14-ios-v8-missing-intl-icu-formatting/App.ts';

export { ReproRoutes };

export interface ReproEntry {
  readonly id: string;
  readonly slug: string;
  readonly owner: 'MasonHost' | 'MasonKit' | 'CSS / Pipeline' | 'iOS Runtime';
  readonly title: string;
  readonly component: Component.Any;
}

export const REPROS: ReadonlyArray<ReproEntry> = [
  { id: '01', slug: '01-uikit-mounts-crash-and-drawer-never-opens', owner: 'MasonHost', title: 'ui-kit mounts crash & Drawer never opens (popoverOpen)', component: Repro01 },
  { id: '02', slug: '02-dialog-showmodal-breaks-clicks-and-portalbox-bounds', owner: 'MasonHost', title: '<dialog> showModal breaks clicks & 0x0 portalBox hitTest', component: Repro02 },
  { id: '03', slug: '03-media-queries-level4-range-and-rem', owner: 'MasonHost', title: 'MediaQueries Level 4 range syntax & rem units', component: Repro03 },
  { id: '04', slug: '04-anchor-links-do-not-navigate-router', owner: 'MasonHost', title: '<a href="/..."> links do not navigate Router', component: Repro04 },
  { id: '05', slug: '05-password-input-and-return-key-sync', owner: 'MasonHost', title: 'iOS password input drops edits & Return key / keyboard', component: Repro05 },
  { id: '06', slug: '06-relative-asset-urls-have-no-origin', owner: 'MasonHost', title: 'Root-relative src / poster URLs have no origin', component: Repro06 },
  { id: '07', slug: '07-masonkit-ul-span-p-broken-elements', owner: 'MasonKit', title: 'Ul/Ol drop <li>, Span collapses, P swallows <a> clicks', component: Repro07 },
  { id: '08', slug: '08-missing-html-primitives-svg-select-video', owner: 'MasonKit', title: 'Missing <svg>, <select>, and <video> primitives', component: Repro08 },
  { id: '09', slug: '09-scroll-container-ignores-flex-grow', owner: 'MasonKit', title: 'Scroll container (overflow-y: auto) ignores flex-grow', component: Repro09 },
  { id: '10', slug: '10-bottom-sheet-max-height-and-layout-css', owner: 'MasonKit', title: 'inline-flex, sticky, dvh & max-height sheet hitTest', component: Repro10 },
  { id: '11', slug: '11-ios-accessibility-tree-empty-and-large-list-stall', owner: 'MasonKit', title: 'Empty iOS Accessibility tree & 500-row mount stall', component: Repro11 },
  { id: '12', slug: '12-css-nesting-truncates-stylesheet-and-preset-env', owner: 'CSS / Pipeline', title: 'CSS nesting truncates stylesheet & oklch() ignored', component: Repro12 },
  { id: '13', slug: '13-tailwind-leading-multiplier-and-media-stripped', owner: 'CSS / Pipeline', title: 'Tailwind leading-8 -> 768pt & @media stripped', component: Repro13 },
  { id: '14', slug: '14-ios-v8-missing-intl-icu-formatting', owner: 'iOS Runtime', title: 'iOS V8 ignores Date/Number toLocale* options (no ICU)', component: Repro14 },
];

export function findRepro(rawId: string | undefined): ReproEntry | undefined {
  if (!rawId) return undefined;
  const key = rawId.trim().toLowerCase();
  if (!key) return undefined;
  return REPROS.find(
    (r) =>
      r.id === key ||
      r.id === key.padStart(2, '0') ||
      r.slug.toLowerCase() === key ||
      r.slug.toLowerCase().startsWith(key),
  );
}

const PickerMsg = UiSchema.TaggedEnum({
  Selected: { id: Schema.String },
  Back: {},
});

/**
 * Interactive picker shown only when REPRO is not set.
 * For 100% isolated testing of a single bug, launch with `REPRO=01 pnpm repro:ios`.
 */
export const ReproPickerApp = Html.component({
  name: 'ReproPickerApp',
  model: Schema.Struct({ activeId: Schema.NullOr(Schema.String) }),
  message: PickerMsg,
}).make({
  init: () => ({ activeId: null }),
  update: {
    Selected: ($, { id }) => $.evolve({ activeId: id }),
    Back: ($) => $.evolve({ activeId: null }),
  },
  view: (h, model) => {
    const active = model.activeId ? findRepro(model.activeId) : undefined;
    if (active) {
      return h.div.class('flex flex-col').children(
        h.div.class('p-3 border-b flex items-center gap-3').children(
          h.button
            .class('px-3 py-1 rounded bg-gray-700 text-white')
            .on('click', PickerMsg.Back())
            .children('← All Repros'),
          h.span.class('font-semibold').children(`${active.id} · ${active.owner}`),
        ),
        h.div.children((active.component as any)(h, { props: {} })),
      );
    }

    return h.div.class('p-4 flex flex-col gap-2').children(
      h.h1.class('text-xl font-bold').children('ns-effect-ui · Minimal Bug Repros'),
      h.p.class('text-sm').children(
        'Tip: set REPRO=01..14 to boot a single bug directly with zero wrapper UI.',
      ),
      ...REPROS.map((r) =>
        h.button
          .class('p-3 border rounded text-left flex flex-col gap-1')
          .on('click', PickerMsg.Selected({ id: r.id }))
          .children(
            h.span.class('font-bold').children(`${r.id} · [${r.owner}]`),
            h.span.class('text-sm').children(r.title),
          ),
      ),
    );
  },
});
