import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({});

/**
 * Exact 3-box probe showing MasonKit's scroll-container flex-grow bug:
 *  A. flex-1 WITHOUT overflow-y: auto  -> fills remaining height
 *  B. flex-1 WITH overflow-y: auto     -> shrinks to content height (BUG)
 *  C. flex-1 WITH overflow-y: auto + height: 0 -> fills remaining height (workaround)
 */
const box = (
  h: any,
  title: string,
  middleStyle: string,
) =>
  h.div
    .attr('style', 'display: flex; flex-direction: column; height: 220px; width: 100%; border: 2px solid #64748b;')
    .children(
      h.div.attr('style', 'height: 32px; background: #1d4ed8; color: #fff; padding: 4px;').children(title),
      h.div
        .attr('style', `${middleStyle} background: #14532d; color: #fff; padding: 6px;`)
        .children('Middle (should fill space to footer)'),
      h.div.attr('style', 'height: 32px; background: #7c2d12; color: #fff; padding: 4px;').children('Footer'),
    );

export const ReproApp = Html.component({
  name: 'Repro09ScrollFlexGrow',
  model: Schema.Struct({}),
  message: Msg,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.class('p-4 flex flex-col gap-4').children(
      h.h2.class('text-lg font-bold').children('09 · Scroll Container Ignores flex-grow'),
      box(h, 'A. flex: 1 (no overflow)', 'flex-grow: 1; flex-shrink: 1; flex-basis: 0%;'),
      box(
        h,
        'B. flex: 1 + overflow-y: auto (BUG)',
        'flex-grow: 1; flex-shrink: 1; flex-basis: 0%; min-height: 0; overflow-y: auto;',
      ),
      box(
        h,
        'C. flex: 1 + overflow-y: auto + height: 0 (workaround)',
        'flex-grow: 1; flex-shrink: 1; flex-basis: 0%; min-height: 0; height: 0; overflow-y: auto;',
      ),
    ),
});
