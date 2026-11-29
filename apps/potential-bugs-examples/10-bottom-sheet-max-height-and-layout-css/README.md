# 10 · MasonKit CSS Layout Mismatches: `inline-flex`, `sticky`, `dvh`, and `max-height` Sheet Hit-Testing

**Owner:** `@triniwiz/nativescript-masonkit`

## Summary

1. **`display: inline-flex`** is unsupported and falls back to block layout, stacking inline icon+label pairs vertically.
2. **`position: sticky`** is unsupported and displaces sticky headers down over subsequent rows.
3. **Dynamic viewport units (`dvh`/`svh`/`lvh`)** are ignored.
4. **Bottom sheet with `max-height` + ignored `dvh`** draws children visibly (`clipsToBounds = false`) while its iOS `UIView` frame collapses vertically, causing UIKit `hitTest` to reject taps inside the sheet.

## Reproduce

```bash
REPRO=10 pnpm repro:web   # badge is 1 row, sticky stays at top, sheet button increments
REPRO=10 pnpm repro:ios   # dot stacks above "Synced", sticky displaces, sheet button untappable
```

## Expected vs Actual

- **Expected:** Green dot and `Synced` render horizontally; `MON..SUN` stays above `Week 1`; tapping inside the bottom sheet increments the tap counter.
- **Actual (iOS):** Dot stacks above `Synced`, sticky header overlaps week rows, and tapping inside the `max-height` + `85dvh` sheet fails hit-testing.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

