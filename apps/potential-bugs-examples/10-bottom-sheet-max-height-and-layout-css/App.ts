import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  ToggleSheet: {},
  SheetButtonTapped: {},
});

/**
 * Minimal repro for 4 MasonKit CSS layout mismatches:
 *  1. display: inline-flex falls back to block (stacks dot above label)
 *  2. position: sticky displaces header over rows
 *  3. dvh units (h-[80dvh]) are ignored
 *  4. max-height-only bottom overlay draws visibly but collapses UIKit hitTest bounds
 */
export const ReproApp = Html.component({
  name: 'Repro10LayoutCss',
  model: Schema.Struct({
    sheetOpen: Schema.Boolean,
    sheetTaps: Schema.Number,
  }),
  message: Msg,
}).make({
  init: () => ({ sheetOpen: false, sheetTaps: 0 }),
  update: {
    ToggleSheet: ($) => $.evolve({ sheetOpen: (v) => !v }),
    SheetButtonTapped: ($) => $.evolve({ sheetTaps: (n) => n + 1 }),
  },
  view: (h, model) =>
    h.div.attr('style', 'position: relative; width: 100%; height: 100%;').class('p-4 flex flex-col gap-4').children(
      h.h2.class('text-lg font-bold').children('10 · inline-flex, sticky, dvh & max-height Sheet'),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('1. display: inline-flex (dot & text should be 1 row):'),
        h.div
          .attr('style', 'display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: #1e293b; color: #fff; border-radius: 999px;')
          .children(
            h.div.attr('style', 'width: 8px; height: 8px; border-radius: 999px; background: #22c55e;'),
            h.span('Synced'),
          ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('2. position: sticky header above grid:'),
        h.div.attr('style', 'height: 120px; overflow-y: auto; border: 1px solid #64748b;').children(
          h.div.attr('style', 'position: sticky; top: 0; background: #1d4ed8; color: #fff; padding: 4px;').children(
            'MON  TUE  WED  THU  FRI  SAT  SUN',
          ),
          h.div.class('p-2').children('Week 1: 1 2 3 4 5 6 7'),
          h.div.class('p-2').children('Week 2: 8 9 10 11 12 13 14'),
          h.div.class('p-2').children('Week 3: 15 16 17 18 19 20 21'),
        ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children(`3. max-height + 85dvh bottom sheet (taps: ${model.sheetTaps}):`),
        h.button
          .class('px-4 py-2 rounded bg-blue-600 text-white')
          .on('click', Msg.ToggleSheet())
          .children(model.sheetOpen ? 'Close Sheet' : 'Open max-height Sheet'),
      ),

      model.sheetOpen
        ? h.div
            .attr('style', 'position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; background: rgba(0,0,0,0.5);')
            .children(
              h.div
                .attr('style', 'max-height: 80%; height: 85dvh; background: #0f172a; color: #fff; padding: 16px; border-radius: 16px 16px 0 0;')
                .class('flex flex-col gap-3')
                .children(
                  h.h3.class('font-bold').children('Bottom Sheet (max-height: 80%; height: 85dvh)'),
                  h.button
                    .class('px-4 py-2 rounded bg-green-600 text-white')
                    .on('click', Msg.SheetButtonTapped())
                    .children(`Tap Inside Sheet (${model.sheetTaps})`),
                  h.button
                    .class('px-4 py-2 rounded bg-gray-600 text-white')
                    .on('click', Msg.ToggleSheet())
                    .children('Close'),
                ),
            )
        : null,
    ),
});
