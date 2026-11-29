import { UiSchema } from '@effect/ui';
import { Html, HtmlSubscription } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  RangeChanged: { matches: Schema.Boolean },
  MinRemChanged: { matches: Schema.Boolean },
  MaxPxChanged: { matches: Schema.Boolean },
});

/**
 * Minimal HtmlSubscription.onMediaQuery repro.
 * `@effect/ui-kit` / modern CSS use Level 4 range syntax `(width < 48rem)` and `rem` units.
 */
export const ReproApp = Html.component({
  name: 'Repro03MediaQueries',
  model: Schema.Struct({
    rangeRem: Schema.NullOr(Schema.Boolean),
    minRem: Schema.NullOr(Schema.Boolean),
    maxPx: Schema.NullOr(Schema.Boolean),
  }),
  message: Msg,
}).make({
  init: () => ({ rangeRem: null, minRem: null, maxPx: null }),
  subscriptions: () => [
    HtmlSubscription.onMediaQuery('(width < 48rem)', (matches) => Msg.RangeChanged({ matches })),
    HtmlSubscription.onMediaQuery('(min-width: 48rem)', (matches) => Msg.MinRemChanged({ matches })),
    HtmlSubscription.onMediaQuery('(max-width: 768px)', (matches) => Msg.MaxPxChanged({ matches })),
  ],
  update: {
    RangeChanged: ($, { matches }) => $.evolve({ rangeRem: matches }),
    MinRemChanged: ($, { matches }) => $.evolve({ minRem: matches }),
    MaxPxChanged: ($, { matches }) => $.evolve({ maxPx: matches }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-2').children(
      h.h2.class('text-lg font-bold').children('03 · MediaQueries Level 4 Range & rem'),
      h.p(`(width < 48rem)  → ${String(model.rangeRem)}  (expected: true on iPhone)`),
      h.p(`(min-width: 48rem) → ${String(model.minRem)}  (expected: false on iPhone)`),
      h.p(`(max-width: 768px) → ${String(model.maxPx)}  (control: works today)`),
    ),
});
