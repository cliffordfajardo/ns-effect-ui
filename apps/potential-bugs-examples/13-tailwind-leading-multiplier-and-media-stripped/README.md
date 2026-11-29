# 13 · Tailwind `leading-8` Becomes a `32×` Multiplier (`768pt`) & `@media` Rules Are Stripped

**Owner:** `ns-effect-ui` (`apps/native/vite.config.mts:55-64`) & `@nativescript/tailwind@4.0.10`

## Summary

1. **Length `line-height` becomes a multiplier:** Tailwind v4's `leading-8` emits `line-height: calc(var(--spacing) * 8)`. `convertMasonValue` strips the unit and outputs bare `32`, which CSS/MasonKit interprets as `32 × font-size` — making `<p class="text-2xl leading-8">` **768pt tall** instead of 32pt!
2. **`@media` rules deleted wholesale:** `@nativescript/tailwind`'s `removeUnsupported` strips `@media` queries, causing responsive utilities (`md:hidden`, `md:flex`) to misbehave on iPhone (and `@nativescript/tailwind` also strips MasonKit-supported layout props like `flex-grow`, `min-width`, `min-height`).

## Reproduce

**Unit test (< 1s):**
```bash
pnpm repro:test
```

**Web (`BrowserHost`) vs iOS (`MasonHost`):**
```bash
REPRO=13 pnpm repro:web   # "42 workouts" is compact (32px tall); responsive visibility matches width
REPRO=13 pnpm repro:ios   # "42 workouts" box inflates vertically; @media utilities dropped
```

## Expected vs Actual

- **Expected:** `42 workouts` has a 32pt line height; only the **Mobile Only** banner shows on iPhone.
- **Actual (iOS):** `leading-8` becomes bare `32` (`32 × 24px = 768pt`), and `@media` breakpoint rules are stripped.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

