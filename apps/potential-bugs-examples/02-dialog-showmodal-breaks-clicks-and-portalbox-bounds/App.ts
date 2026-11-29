import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  OpenPlain: {},
  OpenPortalBox: {},
  Close: {},
  Increment: {},
});

/**
 * Minimal <dialog> modal repro — pure @effect/ui (no ui-kit, no design system).
 * Tests two independent iOS failures:
 *  A. Standard <dialog open> presented via NativeScript showModal()
 *  B. <dialog> with ui-kit's inline portalBox (`position:fixed;inset:0;width:0;height:0;overflow:visible`)
 */
export const ReproApp = Html.component({
  name: 'Repro02DialogClicksAndPortalBox',
  model: Schema.Struct({
    mode: Schema.Literals(['closed', 'plain', 'portalBox']),
    taps: Schema.Number,
  }),
  message: Msg,
}).make({
  init: () => ({ mode: 'closed', taps: 0 }),
  update: {
    OpenPlain: ($) => $.evolve({ mode: 'plain' }),
    OpenPortalBox: ($) => $.evolve({ mode: 'portalBox' }),
    Close: ($) => $.evolve({ mode: 'closed' }),
    Increment: ($) => $.evolve({ taps: (n) => n + 1 }),
  },
  view: (h, model) => {
    const isOpen = model.mode !== 'closed';
    const portalStyle =
      model.mode === 'portalBox'
        ? 'position:fixed;inset:0;width:0;height:0;overflow:visible;border:none;padding:0;margin:0;background:transparent;'
        : 'padding: 16px; border-radius: 12px; background: #1e293b; color: #fff;';

    return h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('02 · Dialog showModal & portalBox Hit-Testing'),
      h.p(`Inner button taps recorded: ${model.taps}`),
      h.button
        .class('px-4 py-2 rounded bg-blue-600 text-white')
        .on('click', Msg.OpenPlain())
        .children('Open Plain <dialog> (tests showModal clicks)'),
      h.button
        .class('px-4 py-2 rounded bg-purple-600 text-white')
        .on('click', Msg.OpenPortalBox())
        .children('Open <dialog> with 0x0 portalBox inline style'),
      h.dialog
        .prop('open', isOpen ? 'modal' : false)
        .attr('style', portalStyle)
        .on('cancel', Msg.Close())
        .children(
          h.div
            .attr('style', 'width: 280px; padding: 16px; border-radius: 12px; background: #0f172a; color: #fff;')
            .class('flex flex-col gap-3')
            .children(
              h.h3.class('font-bold').children(`Dialog (${model.mode})`),
              h.p(`Taps inside dialog: ${model.taps}`),
              h.button
                .class('px-4 py-2 rounded bg-green-600 text-white')
                .on('click', Msg.Increment())
                .children('Tap Me (+1)'),
              h.button
                .class('px-4 py-2 rounded bg-gray-600 text-white')
                .on('click', Msg.Close())
                .children('Close'),
            ),
        ),
    );
  },
});
