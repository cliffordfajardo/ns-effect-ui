import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({});

/**
 * Minimal root-relative <img src="/..."> repro.
 */
export const ReproApp = Html.component({
  name: 'Repro06RelativeUrls',
  model: Schema.Struct({}),
  message: Msg,
}).make({
  init: () => ({}),
  update: {},
  view: (h) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('06 · Root-Relative Asset URLs'),
      h.p('Image below uses a root-relative path: src="/favicon.png"'),
      h.img
        .attrs({ src: '/favicon.png', alt: 'Relative image' })
        .attr('style', 'width: 64px; height: 64px; border: 1px solid #888;'),
    ),
});
