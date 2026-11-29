import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({});

/**
 * Minimal repro for two Tailwind v4 + ns-effect-ui Vite pipeline bugs:
 *  1. `leading-8` compiles to `line-height: calc(var(--spacing) * 8)` -> `convertMasonValue`
 *     emits bare `32` (unitless multiplier), making a 24px `text-2xl` line 768pt tall!
 *  2. `@nativescript/tailwind` deletes `@media` rules wholesale, breaking `md:hidden` / `md:flex`.
 */
export const ReproApp = Html.component({
  name: 'Repro13TailwindLeadingAndMedia',
  model: Schema.Struct({}),
  message: Msg,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('13 · Tailwind leading-8 Multiplier & @media Stripped'),
      h.div.class('border p-2').children(
        h.p.class('text-2xl leading-8').children('42 workouts'),
      ),
      h.div.class('p-2 rounded bg-green-700 text-white md:hidden').children(
        'Mobile Only (class="md:hidden") — should be visible on iPhone',
      ),
      h.div.class('p-2 rounded bg-red-700 text-white hidden md:flex').children(
        'Desktop Only (class="hidden md:flex") — should be HIDDEN on iPhone',
      ),
    ),
});
