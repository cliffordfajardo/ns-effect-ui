# 06 · Root-Relative `src` / `poster` URLs Have No Origin Resolution Hook

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/styles.ts:189`, `MasonHost.ts:62`)

## Summary

Web components commonly render `<img src="/media/photo.jpg">` or `<video poster="/thumb.jpg">`. Natively there is no document origin, and `MasonHost` (`MakeHostOptions`) has no `resolveUrl` / `assetBaseUrl` option, so `applyAttr` writes raw `/...` strings and every root-relative image renders blank.

## Reproduce

**Unit test (< 1s):**
```bash
pnpm repro:test
```

**Web (`BrowserHost`) vs iOS (`MasonHost`):**
```bash
REPRO=06 pnpm repro:web   # image loads from Vite origin
REPRO=06 pnpm repro:ios   # empty 64x64 bordered box
```

## Expected vs Actual

- **Expected:** `MasonHost` supports a `resolveUrl?: (url: string) => string` (or `assetBaseUrl`) host option applied to `src` / `poster`.
- **Actual:** `src="/favicon.png"` is assigned verbatim; native `Img` cannot resolve it and renders blank.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

