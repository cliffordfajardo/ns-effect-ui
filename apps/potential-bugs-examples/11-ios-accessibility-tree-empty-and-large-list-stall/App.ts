import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  ClickedSave: {},
  ToggledLargeList: {},
});

const ROWS = Array.from({ length: 500 }, (_, i) => `Exercise Row #${i + 1}`);

/**
 * Minimal repro for two production blockers on iOS MasonKit:
 *  1. Zero iOS Accessibility tree exposed (aria-label / data-testid absent in XCUITest / VoiceOver)
 *  2. Synchronous ~2-3s UI-thread stall mounting 500 unvirtualized rows
 */
export const ReproApp = Html.component({
  name: 'Repro11A11yAndLargeList',
  model: Schema.Struct({
    saves: Schema.Number,
    showList: Schema.Boolean,
  }),
  message: Msg,
}).make({
  init: () => ({ saves: 0, showList: false }),
  update: {
    ClickedSave: ($) => $.evolve({ saves: (n) => n + 1 }),
    ToggledLargeList: ($) => $.evolve({ showList: (v) => !v }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('11 · iOS Accessibility Tree & 500-Row Stall'),
      h.button
        .attrs({ 'aria-label': 'Save Workout', 'data-testid': 'save-btn' })
        .class('px-4 py-2 rounded bg-green-600 text-white')
        .on('click', Msg.ClickedSave())
        .children(`Save (${model.saves})`),
      h.button
        .attrs({ 'aria-label': 'Toggle 500 Rows', 'data-testid': 'toggle-500' })
        .class('px-4 py-2 rounded bg-blue-600 text-white')
        .on('click', Msg.ToggledLargeList())
        .children(model.showList ? 'Unmount 500 Rows' : 'Mount 500 Unvirtualized Rows'),
      model.showList
        ? h.div.class('flex flex-col gap-1').children(
            ...ROWS.map((label) =>
              h.div.class('p-2 border rounded flex justify-between').children(
                h.span(label),
                h.span('Barbell'),
              ),
            ),
          )
        : null,
    ),
});
