# 11 · Empty iOS Accessibility Tree & 500-Row Synchronous Mount Stall

**Owner:** `@triniwiz/nativescript-masonkit` & `ns-effect-ui`

## Summary

1. **Zero iOS Accessibility tree:** Elements with `aria-label="Save Workout"` and `data-testid="save-btn"` do not appear in iOS Accessibility Inspector, VoiceOver, or XCUITest (`describe` returns an empty hierarchy inside MasonKit views).
2. **No list virtualization in HTML mode:** Mounting 500 simple rows via standard `Html.component` stalls the iOS main thread for ~2–3 seconds on simulator because all 500 native subtrees are created synchronously.

## Reproduce

```bash
REPRO=11 pnpm repro:web   # instant mount; DOM & a11y tree expose "Save Workout"
REPRO=11 pnpm repro:ios   # run Xcode Accessibility Inspector / XCUITest; tap "Mount 500 Rows"
```

1. Open Xcode **Accessibility Inspector** (or run XCUITest / `argent describe`) against the simulator and inspect **Save (0)**.
2. Tap **Mount 500 Unvirtualized Rows** and observe the UI freeze.

## Expected vs Actual

- **Expected:** `Save Workout` appears in the iOS accessibility hierarchy with label/identifier; 500 rows render smoothly without multi-second UI freeze.
- **Actual (iOS):** Accessibility tree inside MasonKit is empty; mounting 500 rows blocks the main thread for ~2–3 seconds.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

