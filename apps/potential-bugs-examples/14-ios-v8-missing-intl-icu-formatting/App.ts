import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({});

const SAMPLE_DATE = new Date(2026, 10, 28, 17, 16, 56);

/**
 * Minimal repro for NativeScript iOS V8 missing ICU locale formatting.
 */
export const ReproApp = Html.component({
  name: 'Repro14IntlFormatting',
  model: Schema.Struct({}),
  message: Msg,
}).make({
  init: () => ({}),
  update: {},
  view: (h) => {
    const formattedDate = SAMPLE_DATE.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const formattedNumber = (12345.6).toLocaleString('en-US', {
      maximumFractionDigits: 1,
    });

    return h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('14 · iOS V8 Missing Intl / ICU Formatting'),
      h.p(`toLocaleDateString: "${formattedDate}"`),
      h.p('Expected: "Sat, Nov 28"'),
      h.p(`toLocaleString(12345.6): "${formattedNumber}"`),
      h.p('Expected: "12,345.6"'),
    );
  },
});
