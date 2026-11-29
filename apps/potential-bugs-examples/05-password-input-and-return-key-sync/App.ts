import { UiSchema } from '@effect/ui';
import { Html } from '@effect/ui/html';
import * as Schema from 'effect/Schema';

const Msg = UiSchema.TaggedEnum({
  EmailChanged: { value: Schema.String },
  PasswordChanged: { value: Schema.String },
  Submitted: {},
});

/**
 * Minimal controlled sign-in form with email + password inputs.
 */
export const ReproApp = Html.component({
  name: 'Repro05PasswordInput',
  model: Schema.Struct({
    email: Schema.String,
    password: Schema.String,
    submitted: Schema.String,
  }),
  message: Msg,
}).make({
  init: () => ({ email: '', password: '', submitted: '(not submitted)' }),
  update: {
    EmailChanged: ($, { value }) => $.evolve({ email: value }),
    PasswordChanged: ($, { value }) => $.evolve({ password: value }),
    Submitted: ($) =>
      $.evolve({
        submitted: () =>
          `email="${$.model.email}" password.length=${$.model.password.length}`,
      }),
  },
  view: (h, model) =>
    h.div.class('p-4 flex flex-col gap-3').children(
      h.h2.class('text-lg font-bold').children('05 · Password Input & Keyboard Sync'),
      h.form
        .class('flex flex-col gap-3')
        .on('submit', Msg.Submitted(), { preventDefault: true })
        .children(
          h.input
            .attrs({ type: 'email', name: 'email', placeholder: 'Email (should not auto-capitalize)' })
            .class('p-2 border rounded')
            .prop('value', model.email)
            .on('input', (e) => Msg.EmailChanged({ value: e.value })),
          h.input
            .attrs({ type: 'password', name: 'password', placeholder: 'Password' })
            .class('p-2 border rounded')
            .prop('value', model.password)
            .on('input', (e) => Msg.PasswordChanged({ value: e.value })),
          h.button
            .attr('type', 'submit')
            .class('px-4 py-2 rounded bg-blue-600 text-white')
            .children('Sign In'),
        ),
      h.p(`Live model: email="${model.email}", password.length=${model.password.length}`),
      h.p(`Submitted: ${model.submitted}`),
    ),
});
