# 12 · Native CSS Nesting Silently Truncates Stylesheet & `oklch()` Ignored

**Owner:** `ns-effect-ui` (`apps/native/vite.config.mts`) & NativeScript CSS parser (`css-what`)

## Summary

1. `apps/native/vite.config.mts` runs `tailwindcssPostcss({ optimize: false })`, which leaves native CSS nesting unflattened. When NativeScript parses a rule containing nested rules, it **silently truncates the remainder of the stylesheet with zero error**. (Running `postcss-preset-env` before Tailwind also rewrites `:is()` selectors into invalid syntax that throws in `css-what`.)
2. NativeScript's `Color` parser does not support `oklch(...)` or `color-mix(in oklab, ...)` emitted by Tailwind v4 / modern design tokens.

## Reproduce

```bash
REPRO=12 pnpm repro:web   # Box 1 is green (#16a34a), Box 2 is lime (oklch)
REPRO=12 pnpm repro:ios   # Box 1 loses its green style (truncated), Box 2 has no color
```

*(See [`styles.css`](./styles.css) imported by `runner-native/src/app.css` and `runner-web/src/main.css`.)*

## Expected vs Actual

- **Expected:** Both boxes render with their background colors (green `#16a34a` and lime `oklch(0.88 0.2 125)`).
- **Actual (iOS):** The nested rule `.repro12-nested-trigger { .repro12-inner { ... } }` truncates `.repro12-after-nesting` silently, and `oklch(...)` produces no background color.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

