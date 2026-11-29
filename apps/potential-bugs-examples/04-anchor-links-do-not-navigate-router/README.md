# 04 · `<a href="/...">` Links Are Inert Under `MasonHost` + `Router.memory`

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/MasonHost.ts`, `events.ts`)

## Summary

`MasonHost` has no anchor-click interception (e.g., an `onNavigate` / `onLink` hook) to bridge non-prevented taps on `<a href="/...">` to `@effect/ui`'s `Router`. This affects both plain `<a href="/about">` links and links that also attach an `onClick` handler (such as a drawer link that closes a menu AND navigates).

## Reproduce

**Unit test (< 1s):**
```bash
pnpm repro:test
```

**Web (`BrowserHost`) vs iOS (`MasonHost`):**
```bash
REPRO=04 pnpm repro:web   # tapping "About (/about)" updates route to About
REPRO=04 pnpm repro:ios   # tapping "About (/about)" does nothing
```

## Expected vs Actual

- **Expected:** Tapping **About (/about)** or **Log Click + Navigate (/about)** transitions the active route to `About`.
- **Actual (iOS):** Route remains `Home`. (On the third button, `onClick` increments, but navigation never happens.)

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

