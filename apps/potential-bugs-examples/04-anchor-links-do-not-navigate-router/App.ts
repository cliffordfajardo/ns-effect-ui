import { Route, Router, UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

export const ReproRoutes = Route.union({
  Home: Route.make('/'),
  About: Route.make('/about'),
});
type ReproRoute = typeof ReproRoutes.Type;

const Msg = UiSchema.TaggedEnum({
  RouteChanged: { route: ReproRoutes },
  LoggedClick: {},
});

/**
 * Minimal 2-route app using standard `<a href="/about">`.
 * Works with BrowserRouter on web; inert under MasonHost + Router.memory.
 */
export const ReproApp = Html.component({
  name: 'Repro04AnchorLinks',
  model: Schema.Struct({
    route: ReproRoutes,
    clicks: Schema.Number,
  }),
  message: Msg,
}).make({
  init: () => ({ route: ReproRoutes.Home({}), clicks: 0 }),
  subscriptions: ($) => [
    Router.subscription(ReproRoutes, $.model.route, (route: ReproRoute) =>
      Msg.RouteChanged({ route }),
    ),
  ],
  update: {
    RouteChanged: ($, { route }) => $.evolve({ route }),
    LoggedClick: ($) => $.evolve({ clicks: (c) => c + 1 }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('04 · <a href> Router Navigation'),
      h.p(`Current route: ${model.route._tag} (onClick count: ${model.clicks})`),
      h.nav.class('flex gap-3').children(
        h.a.attr('href', '/').class('px-3 py-2 rounded bg-blue-600 text-white').children('Home (/)'),
        h.a
          .attr('href', '/about')
          .class('px-3 py-2 rounded bg-blue-600 text-white')
          .children('About (/about)'),
        h.a
          .attr('href', '/about')
          .on('click', Msg.LoggedClick())
          .class('px-3 py-2 rounded bg-purple-600 text-white')
          .children('Log Click + Navigate (/about)'),
      ),
    ),
});
