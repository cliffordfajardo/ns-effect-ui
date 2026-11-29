# 07 · MasonKit Native `Ul`/`Ol`, `Span`, and `P` Element Bugs

**Owner:** `@triniwiz/nativescript-masonkit` (workaround in `ns-effect-ui` `elements.ts`)

## Summary

Stock `ns-effect-ui` (`packages/effect-ui/src/mason/elements.ts:204-227`) maps `ul`, `ol`, `span`, and `p` directly to MasonKit's `Ul`, `Ol`, `Span`, and `P` classes while mapping `li` and `a` to `Div` subclasses. On iOS (`1.0.0-beta.135`):

1. **`Ul` / `Ol`:** Silently drop `Div`-backed `<li>` children added via `insertBefore` — lists render completely empty.
2. **`Span`:** Ignores flex sizing (`width: 44px; height: 26px`), causing CSS-built switches/pills rendered with `<span>` to disappear.
3. **`P`:** Swallows tap events targeting child `<a>` elements.

## Reproduce

```bash
REPRO=07 pnpm repro:web   # all 3 items render; tapping "Create an account" increments count
REPRO=07 pnpm repro:ios   # <ul> is empty, green <span> switch track is missing, <a> tap ignored
```

## Expected vs Actual

- **Expected:** 3 list rows render inside `<ul>`, a `44×26` green pill with a `20×20` white thumb renders, and tapping **Create an account** increments `clicks`.
- **Actual (iOS):** `<ul>` renders empty, `<span>` switch does not size/render, and tapping the link inside `<p>` does not fire `click`.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

