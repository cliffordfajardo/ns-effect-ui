# 03 · `makeNativeMediaQueries` Ignores CSS Media Queries Level 4 Range Syntax & `rem` Units

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/services.ts:153-185`)

## Summary

`evalMediaQuery` only regex-matches `min-width: Npx` and `max-width: Npx`. Queries using CSS Media Queries Level 4 range syntax (`(width < 48rem)`) or `rem`/`em` units (`(min-width: 48rem)`) return `undefined`, causing responsive components (e.g. mobile vs desktop sidebars) to stay stuck in desktop mode on iPhone (`390pt`).

## Reproduce

**Unit test (< 1s, no simulator needed):**
```bash
pnpm repro:test
```

**Web (`BrowserHost`) vs iOS (`MasonHost`):**
```bash
REPRO=03 pnpm repro:web   # resize window < 768px: (width < 48rem) -> true
REPRO=03 pnpm repro:ios   # iPhone 390pt: (width < 48rem) stays null/undefined
```

## Expected vs Actual

- **Expected (390pt iPhone):** `(width < 48rem)` → `true`; `(min-width: 48rem)` → `false`.
- **Actual (iOS):** Both return `undefined` (subscription never fires); only `(max-width: 768px)` returns `true`.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

