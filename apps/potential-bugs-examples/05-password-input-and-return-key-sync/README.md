# 05 · iOS `<input type="password">` Drops Controlled Edits (+ Return Key / Email Autocap / Keyboard Dismiss)

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/events.ts:65-95`) & MasonKit (`MasonInput`)

## Summary

On iOS (`MasonKit 1.0.0-beta.135`):
1. `<input type="password">` uses an internal `UITextField` (`secureTextEntry`) that does not reliably emit MasonKit JS `'input'` events (especially with simulator hardware keyboard), leaving controlled `@effect/ui` state empty on submit.
2. Pressing **Return** in single-line inputs emits no `keydown`/submit event.
3. `<input type="email">` does not configure email keyboard or disable autocapitalization.
4. Tapping outside inputs does not dismiss the software keyboard (and window-level `UITapGestureRecognizer` loses to MasonKit recognizers).

## Reproduce

```bash
REPRO=05 pnpm repro:web   # works: live length updates as you type, Return submits
REPRO=05 pnpm repro:ios   # fails on iOS Simulator
```

1. Type `user@example.com` in the Email field (note autocapitalization).
2. Type `secret123` in the Password field (try both software and hardware keyboard).
3. Press **Return** or tap **Sign In**.

## Expected vs Actual

- **Expected:** `password.length` updates live to `9`, Return submits the form, Email does not capitalize the first letter, and tapping empty background dismisses the keyboard.
- **Actual (iOS):** `password.length` remains `0` despite bullet characters showing in the field; Return does not submit; Email auto-capitalizes; keyboard stays open when tapping outside.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

