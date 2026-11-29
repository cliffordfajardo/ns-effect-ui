# Potential Bugs — Minimal Isolated Reproductions

Minimal, self-contained `@effect/ui` reproductions extracted from porting a real production web app (Setwise) to iOS via `MasonHost`. Every repro strips out all app/design-system code so maintainers can isolate and verify each issue in seconds.

## Quick Start

### 1. Run pure-JS host repro tests (< 1s, no simulator needed)
```bash
pnpm repro:test
```
These use Vitest's `it.fails(...)` against upstream `packages/effect-ui/src/mason/*` so each failing expectation is immediately visible (and flips when fixed).

### 2. Compare any single bug on Web (`BrowserHost`) vs iOS (`MasonHost`)
Pass `REPRO=01` .. `REPRO=14` to boot **only** that bug's component with zero picker/shell overhead (uses a single NativeScript iOS build in `runner-native/`):

```bash
# Reference behavior on Web (BrowserHost) — also supports ?repro=01 in the URL
REPRO=01 pnpm repro:web

# Reproduce on iOS Simulator (MasonHost)
REPRO=01 pnpm repro:ios
```

Omit `REPRO` to open an interactive 1-tap menu of all 14 repros.

---

## Repro Index

### Bucket 1 — `ns-effect-ui` (`MasonHost`)
| ID | Folder | Unit Test | Summary |
|---|---|---|---|
| **01** | [`01-uikit-mounts-crash-and-drawer-never-opens`](./01-uikit-mounts-crash-and-drawer-never-opens/) | `repro.test.ts` | `runsMounts: true` crashes `@effect/ui-kit` mounts; `popoverOpen` & `open` attr ignored on `<dialog>` |
| **02** | [`02-dialog-showmodal-breaks-clicks-and-portalbox-bounds`](./02-dialog-showmodal-breaks-clicks-and-portalbox-bounds/) | — | `showModal()` breaks MasonKit `'click'` dispatch on iOS; `0×0` `portalBox` kills UIKit `hitTest` |
| **03** | [`03-media-queries-level4-range-and-rem`](./03-media-queries-level4-range-and-rem/) | `repro.test.ts` | `evalMediaQuery` ignores Level 4 range syntax `(width < 48rem)` & `rem`/`em` units |
| **04** | [`04-anchor-links-do-not-navigate-router`](./04-anchor-links-do-not-navigate-router/) | `repro.test.ts` | `<a href="/...">` taps do not invoke `@effect/ui` `Router` |
| **05** | [`05-password-input-and-return-key-sync`](./05-password-input-and-return-key-sync/) | — | iOS `type="password"` drops controlled edits; Return key, email autocap & tap-outside dismiss |
| **06** | [`06-relative-asset-urls-have-no-origin`](./06-relative-asset-urls-have-no-origin/) | `repro.test.ts` | Root-relative `src` / `poster` URLs have no `resolveUrl` / `assetBaseUrl` host hook |

### Bucket 2 — `@triniwiz/nativescript-masonkit`
| ID | Folder | Unit Test | Summary |
|---|---|---|---|
| **07** | [`07-masonkit-ul-span-p-broken-elements`](./07-masonkit-ul-span-p-broken-elements/) | — | `Ul`/`Ol` drop `<li>` children; `Span` collapses flex switch sizing; `P` swallows `<a>` clicks |
| **08** | [`08-missing-html-primitives-svg-select-video`](./08-missing-html-primitives-svg-select-video/) | — | `<svg>` (+ `currentColor`), `<select>`/`<option>`, and `<video>` render blank or stacked inline |
| **09** | [`09-scroll-container-ignores-flex-grow`](./09-scroll-container-ignores-flex-grow/) | — | `flex-1 overflow-y-auto` ignores `flex-grow` unless `height: 0` is forced |
| **10** | [`10-bottom-sheet-max-height-and-layout-css`](./10-bottom-sheet-max-height-and-layout-css/) | — | `inline-flex`, `position: sticky`, `dvh`, and `max-height`-only bottom sheet UIKit hit-testing |
| **11** | [`11-ios-accessibility-tree-empty-and-large-list-stall`](./11-ios-accessibility-tree-empty-and-large-list-stall/) | — | Zero iOS Accessibility tree (`aria-label`/`data-testid` missing) & 500-row synchronous stall |

### Bucket 3 — CSS / Tailwind v4 Pipeline & iOS V8 Runtime
| ID | Folder | Unit Test | Summary |
|---|---|---|---|
| **12** | [`12-css-nesting-truncates-stylesheet-and-preset-env`](./12-css-nesting-truncates-stylesheet-and-preset-env/) | — | Native CSS nesting (`optimize: false`) silently truncates stylesheet; `oklch()` ignored |
| **13** | [`13-tailwind-leading-multiplier-and-media-stripped`](./13-tailwind-leading-multiplier-and-media-stripped/) | `repro.test.ts` | `leading-8` converts to bare `32` (`768pt` tall); `@media` deleted wholesale (`md:hidden`) |
| **14** | [`14-ios-v8-missing-intl-icu-formatting`](./14-ios-v8-missing-intl-icu-formatting/) | — | NativeScript iOS V8 lacks ICU data; `toLocaleDateString` / `toLocaleString` ignore options |
