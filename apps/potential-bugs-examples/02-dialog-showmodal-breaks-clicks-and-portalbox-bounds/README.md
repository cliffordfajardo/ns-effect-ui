# 02 · `<dialog>` `showModal()` Breaks Clicks & `0×0` `portalBox` Kills iOS Hit-Testing

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/dialog.ts:195`, `styles.ts:88-110`) & MasonKit

## Summary

Two issues break interactivity inside `<dialog>` on iOS:

1. **`showModal()` separates the MasonKit tree:** `dialog.ts:195` moves `<dialog>` into a new NativeScript `showModal()` `UIViewController`. MasonKit `'click'` listeners registered on children in the original tree never fire inside the modal window.
2. **Inline `width:0; height:0` (`portalBox`):** `@effect/ui-kit` resets `<dialog>` to `position:fixed;inset:0;width:0;height:0;overflow:visible`. On web, overflowing children remain clickable; on iOS, `UIView.hitTest(_:with:)` rejects all taps outside a `0×0` view frame even when children draw visibly (`clipsToBounds = false`). *(Note: calling UIKit `bringSubviewToFront` on an overlay also breaks MasonKit hit-testing across the app.)*

## Reproduce

```bash
REPRO=02 pnpm repro:web   # works: both buttons open dialog, "Tap Me (+1)" increments
REPRO=02 pnpm repro:ios   # fails: dialog renders visibly, but "Tap Me (+1)" & "Close" ignore taps
```

1. Tap **Open Plain `<dialog>`** → tap **Tap Me (+1)** and **Close**.
2. Tap **Open `<dialog>` with 0x0 portalBox** → tap **Tap Me (+1)**.

## Expected vs Actual

- **Expected:** Tapping **Tap Me (+1)** increments the counter; **Close** closes the dialog.
- **Actual (iOS):** Dialog content draws visibly, but taps on inner buttons never dispatch `'click'`.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

