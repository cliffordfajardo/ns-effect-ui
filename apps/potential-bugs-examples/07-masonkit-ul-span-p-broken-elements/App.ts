import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  LinkClicked: {},
});

/**
 * Minimal repro for 3 MasonKit native element bugs (`Ul`/`Ol`, `Span`, `P`):
 *  1. <ul><li>...</li></ul> drops Div-backed <li> children (blank list)
 *  2. <span style="display:flex;width:44px;height:26px"> collapses (breaks Switch tracks)
 *  3. <p>Text <a onClick>Link</a></p> swallows clicks on child <a>
 */
export const ReproApp = Html.component({
  name: 'Repro07MasonKitElements',
  model: Schema.Struct({ linkClicks: Schema.Number }),
  message: Msg,
}).make({
  init: () => ({ linkClicks: 0 }),
  update: {
    LinkClicked: ($) => $.evolve({ linkClicks: (n) => n + 1 }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-4').children(
      h.h2.class('text-lg font-bold').children('07 · MasonKit Ul / Span / P Element Bugs'),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('1. <ul> with <li> items (should show 3 rows):'),
        h.ul.class('border p-2').children(
          h.li.class('p-1').children('Row 1 — Bench Press'),
          h.li.class('p-1').children('Row 2 — Squat'),
          h.li.class('p-1').children('Row 3 — Deadlift'),
        ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children('2. <span> styled as 44x26 switch track:'),
        h.span
          .attr('style', 'display: flex; align-items: center; width: 44px; height: 26px; border-radius: 9999px; background: #22c55e; padding: 3px;')
          .children(
            h.span.attr('style', 'display: block; width: 20px; height: 20px; border-radius: 9999px; background: #ffffff;'),
          ),
      ),

      h.div.class('flex flex-col gap-1').children(
        h.h3.class('font-semibold').children(`3. <a> inside <p> (clicks: ${model.linkClicks}):`),
        h.p.children(
          'New here? ',
          h.a
            .attr('href', '#signup')
            .attr('style', 'color: #3b82f6; text-decoration: underline;')
            .on('click', Msg.LinkClicked(), { preventDefault: true })
            .children('Create an account'),
        ),
      ),
    ),
});
