# 09 · MasonKit Scroll Container (`overflow-y: auto`) Ignores `flex-grow`

**Owner:** `@triniwiz/nativescript-masonkit` (Taffy scroll-container sizing)

## Summary

Inside a fixed-height column flex container (`Header` + `Main` + `Footer`), a child with `flex-grow: 1; min-height: 0; overflow-y: auto` ignores `flex-grow` and collapses to its intrinsic content height — causing bottom tab bars and footers to float mid-screen. Removing `overflow-y: auto` or adding `height: 0` makes it fill the container as expected.

## Reproduce

```bash
REPRO=09 pnpm repro:web   # all 3 boxes pin Footer to the bottom edge
REPRO=09 pnpm repro:ios   # Box B shrinks green area to 1 line and floats Footer mid-box
```

## Expected vs Actual

- **Expected:** In all 3 boxes (A, B, C), the green middle section expands so the brown **Footer** sits flush against the bottom border (`220px`).
- **Actual (iOS):** Box A and Box C pin **Footer** to the bottom, while Box B (`overflow-y: auto` without `height: 0`) collapses the green region to content height.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

