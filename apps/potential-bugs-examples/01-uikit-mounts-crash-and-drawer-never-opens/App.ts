import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import { Drawer, ScrollArea } from '@effect/ui-kit';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  RequestedOpen: {},
  RequestedClose: {},
  ToggledScrollArea: {},
});

/**
 * Minimal @effect/ui-kit Drawer + optional ScrollArea repro.
 * Zero custom design-system code. Works as-is under BrowserHost.
 */
export const ReproApp = Html.component({
  name: 'Repro01UiKitMountsAndDrawer',
  model: Schema.Struct({
    open: Schema.Boolean,
    showScrollArea: Schema.Boolean,
  }),
  message: Msg,
}).make({
  init: () => ({ open: false, showScrollArea: false }),
  update: {
    RequestedOpen: ($) => $.evolve({ open: true }),
    RequestedClose: ($) => $.evolve({ open: false }),
    ToggledScrollArea: ($) => $.evolve({ showScrollArea: (v) => !v }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('01 · ui-kit Mounts & Drawer'),
      h.p(`Model state: open=${String(model.open)}`),
      Drawer(h, {
        props: { open: model.open },
        onEmit: {
          RequestedOpen: () => Msg.RequestedOpen(),
          RequestedClose: () => Msg.RequestedClose(),
          Settled: () => undefined,
          Snapped: () => undefined,
        },
        view: (drawer) =>
          h.div.class('flex flex-col gap-2').children(
            drawer.trigger(h.button.class('px-4 py-2 rounded bg-blue-600 text-white')).children(
              'Open ui-kit Drawer',
            ),
            drawer.portal(h.dialog)?.children(
              drawer.backdrop(h.div.class('fixed inset-0 bg-black/50')),
              drawer.viewport(h.div.class('fixed inset-0 flex items-end justify-center')).children(
                drawer.popup(h.div.class('w-full bg-white text-black p-4 rounded-t-xl')).children(
                  drawer.title(h.h3.class('font-bold')).children('Filters'),
                  drawer.content(h.div.class('py-2')).children('Drawer content is visible.'),
                  drawer.close(h.button.class('px-3 py-2 rounded bg-gray-200')).children('Done'),
                ),
              ),
            ),
          ),
      }),
      h.button
        .class('px-4 py-2 rounded bg-gray-700 text-white')
        .on('click', Msg.ToggledScrollArea())
        .children(model.showScrollArea ? 'Hide ScrollArea' : 'Mount ui-kit ScrollArea'),
      model.showScrollArea
        ? ScrollArea(h, {
            props: {},
            view: (sa) =>
              sa.root(h.div.attr('style', 'height: 120px; border: 1px solid #888;')).children(
                sa.viewport(h.div.attr('style', 'height: 100%; overflow: auto;')).children(
                  sa.content(h.div.class('p-2')).children(
                    h.p('Row 1'),
                    h.p('Row 2'),
                    h.p('Row 3'),
                    h.p('Row 4'),
                    h.p('Row 5'),
                  ),
                ),
              ),
          })
        : null,
    ),
});
