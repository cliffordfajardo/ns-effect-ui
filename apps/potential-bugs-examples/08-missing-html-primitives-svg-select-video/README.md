# 08 · Missing HTML Primitives: `<svg>`, `<select>`, and `<video>`

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/elements.ts:173-195`) & MasonKit

## Summary

`elements.ts` maps `svg`, `path`, `circle`, `rect`, `select`, and `option` to empty `Div` blocks and omits `video`/`source`:
1. **`<svg>`** renders an empty box (no vector icons or charts, no `currentColor` inheritance).
2. **`<select>`** dumps all `<option>` text inline as stacked blocks with no native picker or `change` dispatch.
3. **`<video>`** renders an empty black box with no poster or native player.

## Reproduce

```bash
REPRO=08 pnpm repro:web   # crisp "+" icon, working select dropdown, playable video
REPRO=08 pnpm repro:ios   # missing icon, stacked option text, blank video box
```

## Expected vs Actual

- **Expected:** A dark `+` SVG icon inside the lime button, an interactive native picker for `<select>`, and a native video player for `<video>`.
- **Actual (iOS):** `<svg>` is invisible, `<select>` displays `1m 00s` / `1m 30s` / `2m 00s` stacked inline without a picker, and `<video>` is an inert dark box.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

