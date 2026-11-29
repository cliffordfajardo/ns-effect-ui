# 01 · `@effect/ui-kit` DOM Mounts Crash & Drawer Never Opens (`popoverOpen`)

**Owner:** `ns-effect-ui` (`packages/effect-ui/src/mason/MasonHost.ts:108,200,328,343,409`)

## Summary

1. `MasonHost` sets `runsMounts: true` (`MasonHost.ts:409`). `@effect/ui-kit` headless components (`Drawer`, `Dialog`, `ScrollArea`, `Toast`) run browser DOM mounts calling `ownerDocument.defaultView`, `getRootNode`, `querySelectorAll`, and `compareDocumentPosition`, which throw `TypeError` on NativeScript views and fail the mounted component.
2. Even with `runsMounts: false`, `@effect/ui-kit` opens `<dialog>` via `popover("manual", shown)` (controlled prop `popoverOpen`) rather than `open`. `MasonHost.ts:108` includes `'popoverOpen'` in `controlledProps`, but `writeControlledProp` (`line 200`) and `setProp` (`line 343`) only check `name === 'open'` — so drawers/dialogs never present. (`setAttr` also ignores HTML `open` on `<dialog>`.)
3. **Note:** Any fix for `popoverOpen` must check `getTagName(node) === 'dialog'`, because `ui-kit`'s `ToastProvider` sets `popoverOpen: true` on a non-`<dialog>` `<div>`.

## Reproduce

**Unit test (< 1s, no simulator needed):**
```bash
pnpm repro:test
```

**Web (`BrowserHost`) vs iOS (`MasonHost`):**
```bash
REPRO=01 pnpm repro:web   # works: drawer opens & closes, ScrollArea mounts
REPRO=01 pnpm repro:ios   # fails: mount TypeError / drawer never opens
```

1. Tap **Open ui-kit Drawer** (or **Mount ui-kit ScrollArea**).
2. Observe console error and visual behavior.

## Expected vs Actual

- **Expected:** Drawer opens cleanly on tap, closes on **Done**, and `ScrollArea` mounts without throwing.
- **Actual (verified on iOS Simulator):** Under stock `runsMounts: true`, tapping **Open ui-kit Drawer** updates `open=true`, throws in the DOM mount, removes the entire `Drawer` subtree (including its trigger button) from the native view tree, and never opens a drawer. Tapping **Mount ui-kit ScrollArea** flips the button to **Hide ScrollArea** and renders nothing because `ScrollArea` mounts fail the subtree. With `runsMounts: false`, `model.open` flips to `true` but no `<dialog>` is presented because `popoverOpen` is ignored.

## Environment

- **OS:** macOS (Apple Silicon) · iOS Simulator (`iOS 27.2`, iPhone viewport)
- **`@nstudio/nativescript-effect-ui`:** `0.1.1` (`e768087`)
- **`@triniwiz/nativescript-masonkit`:** `1.0.0-beta.135`
- **`@effect/ui` & `@effect/ui-kit`:** `5cb34b2` (also reproduced on `b8c1614`)
- **`effect`:** `4.1.6` / `4.1.7`
- **`@nativescript/core` / `@nativescript/ios`:** `~9.1.3` / `9.1.1`
- **`@nativescript/vite` / `tailwindcss` / `@nativescript/tailwind`:** `8.0.18` / `4.1.0`–`4.3.5` / `4.0.10`

