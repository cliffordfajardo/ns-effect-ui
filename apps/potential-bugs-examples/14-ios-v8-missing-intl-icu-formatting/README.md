# 14 · NativeScript iOS V8 Ignores `toLocaleDateString` / `toLocaleString` Options (No ICU)

**Owner:** `@nativescript/ios@9.1.1` runtime (or `ns-effect-ui` runtime polyfills)

## Summary

NativeScript's iOS V8 runtime ships without ICU data, so `Date#toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })` silently ignores its options and returns the full `Date#toString()` form (e.g. `Sat Nov 28 2026 17:16:56 GMT-0800 (PST)`), breaking dates and chart axis labels in shared web components.

## Reproduce

```bash
REPRO=14 pnpm repro:web   # prints "Sat, Nov 28" and "12,345.6"
REPRO=14 pnpm repro:ios   # prints full Date#toString() and unformatted number
```

## Expected vs Actual

- **Expected:** `Sat, Nov 28` and `12,345.6`.
- **Actual (iOS):** Full unformatted `Date#toString()` string; options object is silently ignored.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

