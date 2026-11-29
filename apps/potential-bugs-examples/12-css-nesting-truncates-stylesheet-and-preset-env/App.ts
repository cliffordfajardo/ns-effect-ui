import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({});

/**
 * Minimal repro for NativeScript CSS pipeline failures:
 *  1. Native CSS nesting left unflattened by `tailwindcssPostcss({ optimize: false })`
 *     silently truncates the rest of the stylesheet with zero error!
 *  2. `oklch(...)` color values are not parsed by NativeScript Color.
 */
export const ReproApp = Html.component({
  name: 'Repro12CssNestingAndOklch',
  model: Schema.Struct({}),
  message: Msg,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('12 · CSS Nesting Truncation & oklch()'),
      h.div.class('repro12-after-nesting').children(
        'Should have GREEN background (#16a34a) — silently dropped if nesting truncated CSS',
      ),
      h.div.class('repro12-oklch').children(
        'Should have LIME background via oklch(0.88 0.2 125)',
      ),
    ),
});
