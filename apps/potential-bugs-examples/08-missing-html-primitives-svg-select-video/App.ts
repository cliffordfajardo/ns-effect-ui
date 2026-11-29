import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  RestChanged: { value: Schema.String },
});

/**
 * Minimal repro for missing HTML primitives in MasonHost / MasonKit:
 *  - <svg> + <path stroke="currentColor">
 *  - <select> + <option>
 *  - <video> + <source>
 */
export const ReproApp = Html.component({
  name: 'Repro08MissingPrimitives',
  model: Schema.Struct({ rest: Schema.String }),
  message: Msg,
}).make({
  init: () => ({ rest: '90' }),
  update: {
    RestChanged: ($, { value }) => $.evolve({ rest: value }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-4').children(
      h.h2.class('text-lg font-bold').children('08 · Missing <svg>, <select>, <video>'),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('1. <svg> icon with currentColor:'),
        h.button
          .attr('style', 'display: flex; flex-direction: row; align-items: center; gap: 8px; padding: 8px 12px; background: #c6f432; color: #0a0c0a; border-radius: 8px;')
          .children(
            h.svg
              .attrs({ viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none' })
              .children(
                h.path.attrs({
                  d: 'M12 5v14M5 12h14',
                  stroke: 'currentColor',
                  'stroke-width': '2',
                }),
              ),
            h.span('New Routine'),
          ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children(`2. <select> picker (value=${model.rest}s):`),
        h.select
          .class('p-2 border rounded')
          .prop('value', model.rest)
          .on('change', (e) => Msg.RestChanged({ value: e.value }))
          .children(
            h.option.attr('value', '60').children('1m 00s'),
            h.option.attr('value', '90').children('1m 30s'),
            h.option.attr('value', '120').children('2m 00s'),
          ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('3. <video> element:'),
        h.video
          .attrs({ controls: '', playsinline: '' })
          .attr('style', 'width: 240px; height: 135px; background: #111;')
          .children(
            h.source.attrs({
              src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              type: 'video/mp4',
            }),
          ),
      ),
    ),
});
