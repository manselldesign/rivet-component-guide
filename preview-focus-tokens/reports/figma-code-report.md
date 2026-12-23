# Rivet 3: Figma vs. code difference report

Generated 2026-12-18 16:08 UTC · Figma snapshot 2026-12-18T15:40Z · `@rivet-iu/core` 3.0.0-alpha.13 · `@rivet-iu/tokens` 1.0.0-alpha.3

**Direction:** Figma is the reference for values today. Code picks the final names and syntax; Figma is then rebuilt from the code.

## Summary

| Area | Result |
| --- | --- |
| Tokens: Match | 24 |
| Tokens: Same value, different name | 103 |
| Tokens: Missing in code | 212 |
| Tokens: Different name and value | 13 |
| Tokens: Name clash | 1 |
| Tokens: Value differs | 3 |
| Text styles: Missing in code | 60 |
| Text styles: Different name and value | 14 |
| Text styles: Same value, different name | 10 |
| Components: v2 (old classes) | 44 |
| Components: v3 (has an attribute API) | 8 |
| Components with a before/after compare table | 8 of 52 |
| Code-only tokens (no Figma match) | 177 |

## Start here

Families with the most differences, largest first. Each row in the tables below says what to do.

| Family | Differences | Missing in code | Renamed or changed |
| --- | --- | --- | --- |
| Role (theme) colors | 86 of 86 | 49 | 37 |
| Component colors | 78 of 78 | 78 | 0 |
| Spacing | 34 of 34 | 9 | 25 |
| Palette colors | 22 of 38 | 6 | 16 |
| Type sizes | 22 of 22 | 6 | 16 |
| Line heights | 22 of 22 | 9 | 13 |
| Control sizes | 20 of 20 | 20 | 0 |
| Font axes | 10 of 10 | 8 | 2 |
| Letter spacing | 8 of 8 | 7 | 1 |
| Layout and sizes | 8 of 8 | 8 | 0 |
| Shadows | 6 of 6 | 3 | 3 |
| Motion | 6 of 6 | 6 | 0 |
| Font weight | 4 of 4 | 1 | 3 |
| Font families | 2 of 5 | 2 | 0 |
| Font width | 2 of 3 | 0 | 2 |
| Corner radius | 1 of 4 | 0 | 1 |
| Breakpoints | 1 of 2 | 0 | 1 |

## Must build: options that are easy to miss

Components whose options are easy to miss. Build every option listed; each links to its dochub options table and build checklist.

### Card grid (`rvt-card-grid`)

Today: Not built. The sandbox has rvt-grid (general layout grid) and rvt-card-grid (auto-fit) only. Options table and build checklist: [Card grid page](https://manselldesign.github.io/rivet-component-guide/#card-grid).

- [ ] Grid type 2 across (--cols-2): any card, 2/4/6 cards
- [ ] Grid type 3 across (--cols-3, default): any card, 3/6/9 cards
- [ ] Grid type 4 across (--cols-4): any card, 4/8/12 cards
- [ ] Grid type Dynamic (--dynamic): Feature cards only, 2/3/4 cards
- [ ] Grid type Lead + list (--lead-list): News cards only, 3/4 cards
- [ ] Side menu (--side-menu): 2 across at most, leftover card alone on the left
- [ ] Card: Default, Compact, Feature, News, Event, Profile (one type per grid)
- [ ] Intro on/off, Left/Centered, intro link on/off
- [ ] Columns follow the grid's own width (container queries): 2 from 600px, 3 from 900px, 4 from 1280px
- [ ] Equal heights with subgrid rows: picture, main text, foot (meta lines line up)
- [ ] Gap 16px; Feature cards 4px
- [ ] Up to 12 cards; Light, Dark, Crimson

## How to use this with Claude

Give Claude `figma-code-report.json` (same content, structured) and ask, for example:

- "List every token marked Missing in code, grouped by family, as a checklist."
- "Show me everything that differs for Button, with the Figma value and my current code."
- "Which components have no before/after compare table yet?"
- "Draft the tokens JSON entries for the Spacing family using my naming."

## Motion: check with the accessibility team first

Code (components.md): components do not animate, including CSS transitions; state changes are instant. The loader is the only exception.

**Caveat:** Proposed only. Check with the IU accessibility team before anyone builds or removes these. Each has a reduced-motion version in the dochub.

| Component | What moves | Dochub |
| --- | --- | --- |
| image-hub | Intro link underline grows on hover | [page](https://manselldesign.github.io/rivet-component-guide/#image-hub) |
| quote | Quote animates in | [page](https://manselldesign.github.io/rivet-component-guide/#quote) |
| stat-group | Numbers count up, stats rise in | [page](https://manselldesign.github.io/rivet-component-guide/#stat-group) |
| text-essay | Content animates in | [page](https://manselldesign.github.io/rivet-component-guide/#text-essay) |
| loading-indicator | Squares grow in a ring (loader: allowed exception) | [page](https://manselldesign.github.io/rivet-component-guide/#loading-indicator) |

Pages that spec a 150ms fade or transition on hover or focus (41): accordion, alert, billboard, breadcrumbs, button, callout, card, card-contact, card-event, card-feature, card-news, card-profile, dialog, disclosure, dropdown, file-input, footer, hero-callout, hero-feature, hero-profile, hero-split, hero-statement, image-hub, input-group, link, list-hub, loading-indicator, pagination, quote, select-input, series-nav, sidenav-drilldown, stat-group, steps, subnav, switch, table, tabs, text-essay, text-input, textarea. Under the code rule these become instant.

## Tokens by family

| Family | Match | Same value, different name | Value differs | Different name and value | Missing in code | Name clash |
| --- | --- | --- | --- | --- | --- | --- |
| Palette colors | 16 | 16 |  |  | 6 |  |
| Role (theme) colors |  | 34 |  | 2 | 49 | 1 |
| Component colors |  |  |  |  | 78 |  |
| Type sizes |  | 15 |  | 1 | 6 |  |
| Line heights |  | 11 |  | 2 | 9 |  |
| Font weight |  | 3 |  |  | 1 |  |
| Font families | 3 |  |  |  | 2 |  |
| Font width | 1 |  | 2 |  |  |  |
| Letter spacing |  | 1 |  |  | 7 |  |
| Font axes |  | 2 |  |  | 8 |  |
| Spacing |  | 20 |  | 5 | 9 |  |
| Corner radius | 3 | 1 |  |  |  |  |
| Shadows |  |  |  | 3 | 3 |  |
| Control sizes |  |  |  |  | 20 |  |
| Breakpoints | 1 |  | 1 |  |  |  |
| Layout and sizes |  |  |  |  | 8 |  |
| Motion |  |  |  |  | 6 |  |

**Status key:** **Match:** Same name and value. Nothing to do. **Same value, different name:** Code has it under another name. Developer picks the final name; Figma is renamed later. **Value differs:** Same name, different value. Code updates to the Figma value. **Different name and value:** Code updates the value and picks the final name. **Missing in code:** Code adds it. **Name clash:** The Figma token's code name is already used in code for something else. Code picks a new name.

## Token differences

Every Figma token that isn't a full match. Figma value is the target.

| Family | Figma token | Figma value | Code today | Code value | Status | Detail |
| --- | --- | --- | --- | --- | --- | --- |
| Palette colors | `color/status/info/background` | #f5fcff | `--rvt-color-info-background` | #f5fcff | Same value, different name |  |
| Palette colors | `color/status/info/container` | #d9eefc | `--rvt-color-info-container` | #d9eefc | Same value, different name |  |
| Palette colors | `color/status/info/border` | #9ed5fd | `--rvt-color-info-border` | #9ed5fd | Same value, different name |  |
| Palette colors | `color/status/info/main` | #004f9e | `--rvt-color-info-main` | #004f9e | Same value, different name |  |
| Palette colors | `color/status/info/hover` | #031c4a | — |  | Missing in code |  |
| Palette colors | `color/status/success/background` | #f5fff6 | `--rvt-color-success-background` | #f5fff6 | Same value, different name |  |
| Palette colors | `color/status/success/container` | #dff9d2 | `--rvt-color-success-container` | #dff9d2 | Same value, different name |  |
| Palette colors | `color/status/success/border` | #acee8b | `--rvt-color-success-border` | #acee8b | Same value, different name |  |
| Palette colors | `color/status/success/main` | #13650b | `--rvt-color-success-main` | #13650b | Same value, different name |  |
| Palette colors | `color/status/success/hover` | #0d4a08 | — |  | Missing in code |  |
| Palette colors | `color/status/warning/background` | #fffbf0 | `--rvt-color-warning-background` | #fffbf0 | Same value, different name |  |
| Palette colors | `color/status/warning/container` | #ffecc7 | `--rvt-color-warning-container` | #ffecc7 | Same value, different name |  |
| Palette colors | `color/status/warning/border` | #ffd580 | `--rvt-color-warning-border` | #ffd580 | Same value, different name |  |
| Palette colors | `color/status/warning/main` | #ff9602 | `--rvt-color-warning-main` | #ff9602 | Same value, different name |  |
| Palette colors | `color/status/warning/deep` | #422400 | — |  | Missing in code |  |
| Palette colors | `color/status/warning/hover` | #241400 | — |  | Missing in code |  |
| Palette colors | `color/status/danger/background` | #fff6f5 | `--rvt-color-danger-background` | #fff6f5 | Same value, different name |  |
| Palette colors | `color/status/danger/container` | #fdd4ce | `--rvt-color-danger-container` | #fdd4ce | Same value, different name |  |
| Palette colors | `color/status/danger/border` | #faa094 | `--rvt-color-danger-border` | #faa094 | Same value, different name |  |
| Palette colors | `color/status/danger/main` | #cd210a | `--rvt-color-danger-main` | #cd210a | Same value, different name |  |
| Palette colors | `color/status/danger/deep` | #ab0723 | — |  | Missing in code |  |
| Palette colors | `color/status/danger/hover` | #760518 | — |  | Missing in code |  |
| Role (theme) colors | `background/accent` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | `--rvt-color-theme-accent-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | Same value, different name |  |
| Role (theme) colors | `background/accent-subtle` | light: #edddc4, dark: #000000, crimson: #510606 | `--rvt-color-theme-background-accent-strong` | light: #edddc4, dark: #000, crimson: #510606 | Same value, different name |  |
| Role (theme) colors | `background/brand` | light: #990000, dark: #faf6ef, crimson: #faf6ef | `--rvt-color-theme-accent` | light: #900, dark: #faf6ef, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `background/brand-contrast` | light: #990000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-accent` | light: #900, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `background/brand-container` | light: #edddc4, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Role (theme) colors | `background/brand-strong` | light: #990000, dark: #990000, crimson: #990000 | — |  | Missing in code |  |
| Role (theme) colors | `background/brand-subtle` | light: #fdfaf7, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Role (theme) colors | `background/danger-container` | light: #fdd4ce, dark: #fdd4ce, crimson: #fdd4ce | — |  | Missing in code |  |
| Role (theme) colors | `background/danger-strong` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Role (theme) colors | `background/danger-subtle` | light: #fff6f5, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Role (theme) colors | `background/default` | light: #ffffff, dark: #1f2528, crimson: #990000 | `--rvt-color-theme-background` | light: #fff, dark: #1f2528, crimson: #900 | Same value, different name |  |
| Role (theme) colors | `background/overlay` | light: #000000, dark: #000000, crimson: #000000 | — |  | Missing in code |  |
| Role (theme) colors | `background/info-container` | light: #d9eefc, dark: #d9eefc, crimson: #d9eefc | — |  | Missing in code |  |
| Role (theme) colors | `background/info-strong` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Role (theme) colors | `background/info-subtle` | light: #f5fcff, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Role (theme) colors | `background/inverse` | light: #1f2528, dark: #ffffff, crimson: #faf6ef | `--rvt-color-theme-background-inverse` | light: #1f2528, dark: #fff, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `background/inverse-contrast` | light: #1f2528, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-strong` | light: #1f2528, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `background/inverse-strong` | light: #000000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-background-inverse-strong` | light: #000, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `background/inverse-subtle` | light: #343c42, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text` | light: #343c42, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `background/muted` | light: #edddc4, dark: #000000, crimson: #420505 | `--rvt-color-theme-ui` | light: #edddc4, dark: #000, crimson: #000 | Different name and value | crimson: Figma #420505 vs code #000 |
| Role (theme) colors | `background/raised` | light: #ffffff, dark: #14181a, crimson: #6d0808 | — |  | Missing in code |  |
| Role (theme) colors | `background/required` | light: #faf6ef, dark: #000000, crimson: #510606 | — |  | Missing in code |  |
| Role (theme) colors | `background/strong` | light: #faf6ef, dark: #14181a, crimson: #6d0808 | `--rvt-color-theme-background-strong` | light: #faf6ef, dark: #14181a, crimson: #6d0808 | Same value, different name |  |
| Role (theme) colors | `background/success-container` | light: #dff9d2, dark: #dff9d2, crimson: #dff9d2 | — |  | Missing in code |  |
| Role (theme) colors | `background/success-strong` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Role (theme) colors | `background/success-subtle` | light: #f5fff6, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Role (theme) colors | `background/tint` | light: #fdfaf7, dark: #14181a, crimson: #6d0808 | `--rvt-color-theme-background-light` | light: #fdfaf7, dark: #14181a, crimson: #6d0808 | Same value, different name |  |
| Role (theme) colors | `background/warning-container` | light: #ffecc7, dark: #ffecc7, crimson: #ffecc7 | — |  | Missing in code |  |
| Role (theme) colors | `background/warning-strong` | light: #ff9602, dark: #ff9602, crimson: #ff9602 | — |  | Missing in code |  |
| Role (theme) colors | `background/warning-subtle` | light: #fffbf0, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Role (theme) colors | `text/accent` | light: #990000, dark: #faf6ef, crimson: #faf6ef | `--rvt-color-theme-accent` | light: #900, dark: #faf6ef, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `text/brand` | light: #990000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-accent` | light: #900, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `text/brand-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | `--rvt-color-theme-accent-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | Same value, different name |  |
| Role (theme) colors | `text/danger` | light: #cd210a, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `text/danger-fixed` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Role (theme) colors | `text/default` | light: #343c42, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text` | light: #343c42, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `text/info` | light: #004f9e, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `text/info-fixed` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Role (theme) colors | `text/inverse` | light: #ffffff, dark: #1f2528, crimson: #1f2528 | `--rvt-color-theme-text-inverse` | light: #fff, dark: #1f2528, crimson: #1f2528 | Same value, different name |  |
| Role (theme) colors | `text/inverse-strong` | light: #000000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-background-inverse-strong` | light: #000, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `text/link` | light: #990000, dark: #faf6ef, crimson: #faf6ef | `--rvt-color-theme-accent` | light: #900, dark: #faf6ef, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `text/link-subtle` | light: #343c42, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Role (theme) colors | `text/link-strong` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Role (theme) colors | `text/on-brand` | light: #ffffff, dark: #990000, crimson: #990000 | `--rvt-color-theme-text-accent-inverse` | light: #fff, dark: #900, crimson: #900 | Same value, different name |  |
| Role (theme) colors | `text/knockout` | light: #ffffff, dark: #1f2528, crimson: #990000 | `--rvt-color-theme-background` | light: #fff, dark: #1f2528, crimson: #900 | Same value, different name |  |
| Role (theme) colors | `text/on-brand-fixed` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `text/required` | light: #cd210a, dark: #fdd4ce, crimson: #fdd4ce | — |  | Missing in code |  |
| Role (theme) colors | `text/strong` | light: #1f2528, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-strong` | light: #1f2528, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `text/success` | light: #13650b, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `text/success-fixed` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Role (theme) colors | `text/warning` | light: #1f2528, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `text/warning-fixed` | light: #ff9602, dark: #ff9602, crimson: #ff9602 | — |  | Missing in code |  |
| Role (theme) colors | `icon/accent` | light: #990000, dark: #faf6ef, crimson: #faf6ef | `--rvt-color-theme-accent` | light: #900, dark: #faf6ef, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `icon/accent-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Role (theme) colors | `icon/link-subtle` | light: #343c42, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Role (theme) colors | `icon/link-strong` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Role (theme) colors | `icon/brand` | light: #990000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-accent` | light: #900, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `icon/danger` | light: #cd210a, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `icon/default` | light: #343c42, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text` | light: #343c42, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `icon/info` | light: #004f9e, dark: #ffffff, crimson: #ffffff | `--rvt-icon-info` | (SVG icon path) | Name clash | `--rvt-icon-info` in code is the icon's picture (SVG path), not a color. Same name, two meanings. |
| Role (theme) colors | `icon/inverse` | light: #ffffff, dark: #1f2528, crimson: #1f2528 | `--rvt-color-theme-text-inverse` | light: #fff, dark: #1f2528, crimson: #1f2528 | Same value, different name |  |
| Role (theme) colors | `icon/knockout` | light: #ffffff, dark: #1f2528, crimson: #990000 | `--rvt-color-theme-background` | light: #fff, dark: #1f2528, crimson: #900 | Same value, different name |  |
| Role (theme) colors | `icon/on-brand-fixed` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `icon/required` | light: #cd210a, dark: #fdd4ce, crimson: #fdd4ce | — |  | Missing in code |  |
| Role (theme) colors | `icon/strong` | light: #1f2528, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-strong` | light: #1f2528, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `icon/success` | light: #13650b, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `icon/warning` | light: #1f2528, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Role (theme) colors | `border/accent` | light: #990000, dark: #faf6ef, crimson: #faf6ef | `--rvt-color-theme-accent` | light: #900, dark: #faf6ef, crimson: #faf6ef | Same value, different name |  |
| Role (theme) colors | `border/accent-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | `--rvt-color-theme-accent-strong` | light: #6d0808, dark: #edddc4, crimson: #edddc4 | Same value, different name |  |
| Role (theme) colors | `border/brand` | light: #edddc4, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Role (theme) colors | `border/brand-contrast` | light: #990000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-accent` | light: #900, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `border/danger` | light: #faa094, dark: #faa094, crimson: #faa094 | — |  | Missing in code |  |
| Role (theme) colors | `border/danger-fixed` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Role (theme) colors | `border/default` | light: #edddc4, dark: #000000, crimson: #510606 | `--rvt-color-theme-ui` | light: #edddc4, dark: #000, crimson: #000 | Different name and value | crimson: Figma #510606 vs code #000 |
| Role (theme) colors | `border/on-brand` | light: #510606, dark: #510606, crimson: #510606 | — |  | Missing in code |  |
| Role (theme) colors | `border/info` | light: #9ed5fd, dark: #9ed5fd, crimson: #9ed5fd | — |  | Missing in code |  |
| Role (theme) colors | `border/info-fixed` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Role (theme) colors | `border/inverse-strong` | light: #000000, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-background-inverse-strong` | light: #000, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `border/neutral` | light: #343c42, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text` | light: #343c42, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `border/knockout` | light: #ffffff, dark: #1f2528, crimson: #990000 | `--rvt-color-theme-background` | light: #fff, dark: #1f2528, crimson: #900 | Same value, different name |  |
| Role (theme) colors | `border/strong` | light: #1f2528, dark: #ffffff, crimson: #ffffff | `--rvt-color-theme-text-strong` | light: #1f2528, dark: #fff, crimson: #fff | Same value, different name |  |
| Role (theme) colors | `border/success` | light: #acee8b, dark: #acee8b, crimson: #acee8b | — |  | Missing in code |  |
| Role (theme) colors | `border/success-fixed` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Role (theme) colors | `border/warning` | light: #ffd580, dark: #ffd580, crimson: #ffd580 | — |  | Missing in code |  |
| Role (theme) colors | `border/warning-fixed` | light: #ff9602, dark: #ff9602, crimson: #ff9602 | — |  | Missing in code |  |
| Role (theme) colors | `border/outline-fixed` (was `border/ring`) | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/default-subtle-background` | light: #faf6ef, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/badge/default-subtle-border` | light: #edddc4, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Component colors | `component/badge/default-subtle-text` | light: #990000, dark: #990000, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/badge/default-subtle-icon` | light: #990000, dark: #990000, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/badge/default-strong-background` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/badge/default-strong-text` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/default-strong-icon` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/info-subtle-background` | light: #f5fcff, dark: #f5fcff, crimson: #f5fcff | — |  | Missing in code |  |
| Component colors | `component/badge/info-subtle-border` | light: #9ed5fd, dark: #9ed5fd, crimson: #9ed5fd | — |  | Missing in code |  |
| Component colors | `component/badge/info-subtle-text` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Component colors | `component/badge/info-subtle-icon` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Component colors | `component/badge/info-strong-background` | light: #004f9e, dark: #004f9e, crimson: #004f9e | — |  | Missing in code |  |
| Component colors | `component/badge/info-strong-text` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/info-strong-icon` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/success-subtle-background` | light: #f5fff6, dark: #f5fff6, crimson: #f5fff6 | — |  | Missing in code |  |
| Component colors | `component/badge/success-subtle-border` | light: #acee8b, dark: #acee8b, crimson: #acee8b | — |  | Missing in code |  |
| Component colors | `component/badge/success-subtle-text` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Component colors | `component/badge/success-subtle-icon` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Component colors | `component/badge/success-strong-background` | light: #13650b, dark: #13650b, crimson: #13650b | — |  | Missing in code |  |
| Component colors | `component/badge/success-strong-text` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/success-strong-icon` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/warning-subtle-background` | light: #fffbf0, dark: #fffbf0, crimson: #fffbf0 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-subtle-border` | light: #ffd580, dark: #ffd580, crimson: #ffd580 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-subtle-text` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-subtle-icon` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-strong-background` | light: #ff9602, dark: #ff9602, crimson: #ff9602 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-strong-text` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/badge/warning-strong-icon` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/badge/danger-subtle-background` | light: #fff6f5, dark: #fff6f5, crimson: #fff6f5 | — |  | Missing in code |  |
| Component colors | `component/badge/danger-subtle-border` | light: #faa094, dark: #faa094, crimson: #faa094 | — |  | Missing in code |  |
| Component colors | `component/badge/danger-subtle-text` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Component colors | `component/badge/danger-subtle-icon` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Component colors | `component/badge/danger-strong-background` | light: #cd210a, dark: #cd210a, crimson: #cd210a | — |  | Missing in code |  |
| Component colors | `component/badge/danger-strong-text` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/badge/danger-strong-icon` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/button/form-background` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/button/form-background-hover` | light: #000000, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Component colors | `component/button/form-border` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/button/form-border-hover` | light: #000000, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Component colors | `component/button/form-text` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/button/form-text-hover` | light: #000000, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Component colors | `component/button/form-text-subtle` | light: #343c42, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/hero/background` | light: #990000, dark: #14181a, crimson: #6d0808 | — |  | Missing in code |  |
| Component colors | `component/hero/text-hover` | light: #faf6ef, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/input/border` | light: #1f2528, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/input/icon` | light: #343c42, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/input/text` | light: #343c42, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/list-hub/check-background` | light: #990000, dark: #000000, crimson: #510606 | — |  | Missing in code |  |
| Component colors | `component/list-hub/icon` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/list-hub/x-background` | light: #1f2528, dark: #000000, crimson: #510606 | — |  | Missing in code |  |
| Component colors | `component/table-header/background` | light: #990000, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Component colors | `component/table-header/border` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/table-header/text` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/list/marker` | light: #990000, dark: #edddc4, crimson: #edddc4 | — |  | Missing in code |  |
| Component colors | `component/tabs/text-selected` | light: #ffffff, dark: #1f2528, crimson: #6d0808 | — |  | Missing in code |  |
| Component colors | `component/tabs/background-hover` | light: #faf6ef, dark: #000000, crimson: #420505 | — |  | Missing in code |  |
| Component colors | `component/tabs/text-hover` | light: #990000, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/avatar/foreground` | light: #990000, dark: #990000, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/calendar-tile/background` | light: #faf6ef, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/calendar-tile/text` | light: #990000, dark: #990000, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/card/sticker-background` | light: #faf6ef, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Component colors | `component/card-feature/background` | light: #990000, dark: #14181a, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/card-feature/title` | light: #ffffff, dark: #ffffff, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/card-feature/text` | light: #ffffff, dark: #ffffff, crimson: #343c42 | — |  | Missing in code |  |
| Component colors | `component/card-feature/arrow-border` | light: #ffffff, dark: #1f2528, crimson: #990000 | — |  | Missing in code |  |
| Component colors | `component/card-feature/arrow-background-hover` | light: #6d0808, dark: #000000, crimson: #fdfaf7 | — |  | Missing in code |  |
| Component colors | `component/pagination/background-selected` | light: #990000, dark: #14181a, crimson: #6d0808 | — |  | Missing in code |  |
| Component colors | `component/pagination/text-selected` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/pagination/icon-selected` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/pagination/border-selected` | light: #990000, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/steps/indicator-text-fixed` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/steps/indicator-text-warning` | light: #1f2528, dark: #1f2528, crimson: #1f2528 | — |  | Missing in code |  |
| Component colors | `component/switch/label-text-on` | light: #f5fff6, dark: #f5fff6, crimson: #f5fff6 | — |  | Missing in code |  |
| Component colors | `component/switch/label-text-danger` | light: #ffffff, dark: #ffffff, crimson: #ffffff | — |  | Missing in code |  |
| Component colors | `component/switch/track-off-hover` | light: #14181a, dark: #f7f7f8, crimson: #f7f7f8 | — |  | Missing in code |  |
| Component colors | `component/switch/track-on-hover` | light: #0d4a08, dark: #0d4a08, crimson: #0d4a08 | — |  | Missing in code |  |
| Component colors | `component/switch/track-danger-hover` | light: #ab0723, dark: #ab0723, crimson: #ab0723 | — |  | Missing in code |  |
| Component colors | `component/switch/knob-on` | light: #ffffff, dark: #faf6ef, crimson: #faf6ef | — |  | Missing in code |  |
| Type sizes | `type/size/11` | 11 | — |  | Missing in code |  |
| Type sizes | `type/size/12` | 12 | `--rvt-size-12` | .75rem | Same value, different name |  |
| Type sizes | `type/size/14` | 14 | `--rvt-size-14` | .875rem | Same value, different name |  |
| Type sizes | `type/size/15` | 15 | — |  | Missing in code |  |
| Type sizes | `type/size/16` | 16 | `--rvt-size-16` | 1rem | Same value, different name |  |
| Type sizes | `type/size/responsive/16-18` | desktop: 18, mobile: 16 | `--rvt-size-16-18` | clamp(var(--rvt-size-16), .9265rem + .3676vw, var(--rvt-size-18)) | Same value, different name |  |
| Type sizes | `type/size/18` | 18 | `--rvt-size-18` | 1.125rem | Same value, different name |  |
| Type sizes | `type/size/responsive/18-20` | desktop: 20, mobile: 18 | `--rvt-size-18-20` | clamp(var(--rvt-size-18), 1.0515rem + .3676vw, var(--rvt-size-20)) | Same value, different name |  |
| Type sizes | `type/size/20` | 20 | `--rvt-size-20` | 1.25rem | Same value, different name |  |
| Type sizes | `type/size/responsive/20-23` | desktop: 23, mobile: 20 | `--rvt-size-20-23` | clamp(var(--rvt-size-20), 1.1397rem + .5515vw, var(--rvt-size-23)) | Same value, different name |  |
| Type sizes | `type/size/responsive/20-26` | desktop: 26, mobile: 20 | `--rvt-size-20-26` | clamp(var(--rvt-size-20), 1.0294rem + 1.1029vw, var(--rvt-size-26)) | Same value, different name |  |
| Type sizes | `type/size/23` | 23 | `--rvt-size-23` | 1.4375rem | Same value, different name |  |
| Type sizes | `type/size/responsive/23-26` | desktop: 26, mobile: 23 | — |  | Missing in code |  |
| Type sizes | `type/size/responsive/23-29` | desktop: 29, mobile: 23 | `--rvt-size-23-29` | clamp(var(--rvt-size-23), 1.2169rem + 1.1029vw, var(--rvt-size-29)) | Same value, different name |  |
| Type sizes | `type/size/responsive/26-29` | desktop: 29, mobile: 26 | — |  | Missing in code |  |
| Type sizes | `type/size/responsive/23-36` | desktop: 36, mobile: 23 | `--rvt-size-26-36` | clamp(var(--rvt-size-26), 1.2574rem + 1.8382vw, var(--rvt-size-36)) | Different name and value | Figma {'desktop': 36, 'mobile': 23} vs code clamp(var(--rvt-size-26), 1.2574rem + 1.8382vw, var(--rvt-size-36)) |
| Type sizes | `type/size/29` | 29 | `--rvt-size-29` | 1.8125rem | Same value, different name |  |
| Type sizes | `type/size/responsive/29-48` | desktop: 48, mobile: 29 | `--rvt-size-29-48` | clamp(var(--rvt-size-29), 1.114rem + 3.4926vw, var(--rvt-size-48)) | Same value, different name |  |
| Type sizes | `type/size/responsive/36-54` | desktop: 54, mobile: 36 | `--rvt-size-36-54` | clamp(var(--rvt-size-36), 1.5882rem + 3.3088vw, var(--rvt-size-54)) | Same value, different name |  |
| Type sizes | `type/size/responsive/36-68` | desktop: 68, mobile: 36 | — |  | Missing in code |  |
| Type sizes | `type/size/responsive/36-80` | desktop: 80, mobile: 36 | — |  | Missing in code |  |
| Type sizes | `type/size/42` | 42 | `--rvt-size-42` | 2.625rem | Same value, different name |  |
| Line heights | `type/line-height/11` | 11 | — |  | Missing in code |  |
| Line heights | `type/line-height/12` | 12 | `--rvt-size-12` | .75rem | Same value, different name |  |
| Line heights | `type/line-height/14` | 14 | `--rvt-size-14` | .875rem | Same value, different name |  |
| Line heights | `type/line-height/16` | 16 | `--rvt-size-16` | 1rem | Same value, different name |  |
| Line heights | `type/line-height/17` | 17 | — |  | Missing in code |  |
| Line heights | `type/line-height/20` | 20 | `--rvt-size-20` | 1.25rem | Same value, different name |  |
| Line heights | `type/line-height/24` | 24 | `--rvt-size-24` | 1.5rem | Same value, different name |  |
| Line heights | `type/line-height/responsive/24-28` | desktop: 28, mobile: 24 | `--rvt-size-24-28` | clamp(var(--rvt-size-24), 1.3529rem + .7353vw, var(--rvt-size-28)) | Same value, different name |  |
| Line heights | `type/line-height/responsive/28-32` | desktop: 32, mobile: 28 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/28-40` | desktop: 40, mobile: 28 | `--rvt-size-28-40` | clamp(var(--rvt-size-28), 1.3088rem + 2.2059vw, var(--rvt-size-40)) | Same value, different name |  |
| Line heights | `type/line-height/responsive/24-32` | desktop: 32, mobile: 24 | — |  | Missing in code |  |
| Line heights | `type/line-height/32` | 32 | `--rvt-size-32` | 2rem | Same value, different name |  |
| Line heights | `type/line-height/responsive/32-36` | desktop: 36, mobile: 32 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/32-48` | desktop: 48, mobile: 32 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/32-52` | desktop: 52, mobile: 32 | `--rvt-size-32-52` | clamp(var(--rvt-size-32), 1.2647rem + 3.6765vw, var(--rvt-size-52)) | Same value, different name |  |
| Line heights | `type/line-height/36` | 36 | `--rvt-size-36` | 2.25rem | Same value, different name |  |
| Line heights | `type/line-height/responsive/36-40` | desktop: 40, mobile: 36 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/32-56` | desktop: 56, mobile: 32 | `--rvt-size-36-56` | clamp(var(--rvt-size-36), 1.5147rem + 3.6765vw, var(--rvt-size-56)) | Different name and value | Figma {'desktop': 56, 'mobile': 32} vs code clamp(var(--rvt-size-36), 1.5147rem + 3.6765vw, var(--rvt-size-56)) |
| Line heights | `type/line-height/responsive/36-68` | desktop: 68, mobile: 36 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/36-80` | desktop: 80, mobile: 36 | — |  | Missing in code |  |
| Line heights | `type/line-height/responsive/36-56` | desktop: 56, mobile: 36 | `--rvt-size-40-56` | clamp(var(--rvt-size-40), 1.9118rem + 2.9412vw, var(--rvt-size-56)) | Different name and value | Figma {'desktop': 56, 'mobile': 36} vs code clamp(var(--rvt-size-40), 1.9118rem + 2.9412vw, var(--rvt-size-56)) |
| Line heights | `type/line-height/44` | 44 | `--rvt-size-44` | 2.75rem | Same value, different name |  |
| Font weight | `font/weight/350` | 350 | `--rvt-font-weight-normal` | 350 | Same value, different name |  |
| Font weight | `font/weight/600` | 600 | `--rvt-font-weight-bold` | 600 | Same value, different name |  |
| Font weight | `font/weight/700` | 700 | — |  | Missing in code |  |
| Font weight | `font/weight/825` | 825 | `--rvt-font-weight-extra-black` | 825 | Same value, different name |  |
| Font families | `font/family/sans-heading` | Roboto Flex | — |  | Missing in code |  |
| Font families | `font/family/sans-display` | Roboto Flex | — |  | Missing in code |  |
| Font width | `font/width/semi-expanded` | 110 | `--rvt-font-width-semi-expanded` | semi-expanded | Value differs | Figma 110 vs code semi-expanded |
| Font width | `font/width/expanded` | desktop: 115, mobile: 125 | `--rvt-font-width-expanded` | expanded | Value differs | Figma {'desktop': 115, 'mobile': 125} vs code expanded |
| Letter spacing | `font/tracking/none` | 0 | `--rvt-letter-spacing-normal` | normal | Same value, different name |  |
| Letter spacing | `font/tracking/2xs` | 0.1 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/xs` | 0.25 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/sm` | 0.5 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/md` | 0.75 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/lg` | 1 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/xl` | 2 | — |  | Missing in code |  |
| Letter spacing | `font/tracking/2xl` | 3 | — |  | Missing in code |  |
| Font axes | `font/slant/standard` | -10 | `--rvt-font-variation-slant` | "slnt" -10 | Same value, different name |  |
| Font axes | `font/optical-size/standard` | 14 | — |  | Missing in code |  |
| Font axes | `(code) font/axes/heading` | "YTAS" 720, "YTLC" 530 | — |  | Missing in code |  |
| Font axes | `(code) font/axes/display-caps` | "slnt" -10 | `--rvt-font-variation-slant` | "slnt" -10 | Same value, different name |  |
| Font axes | `type/paragraph-spacing/xs` | 16 | — |  | Missing in code |  |
| Font axes | `type/paragraph-spacing/sm` | 24 | — |  | Missing in code |  |
| Font axes | `type/paragraph-spacing/md` | desktop: 32, mobile: 24 | — |  | Missing in code |  |
| Font axes | `type/paragraph-spacing/lg` | desktop: 40, mobile: 32 | — |  | Missing in code |  |
| Font axes | `type/paragraph-spacing/xl` | 48 | — |  | Missing in code |  |
| Font axes | `type/paragraph-spacing/2xl` | 64 | — |  | Missing in code |  |
| Spacing | `spacing/0` | 0 | — |  | Missing in code |  |
| Spacing | `spacing/2` | 2 | `--rvt-size-2` | .125rem | Same value, different name |  |
| Spacing | `spacing/4` | 4 | `--rvt-spacing-xxs` | .25rem | Same value, different name |  |
| Spacing | `spacing/6` | 6 | `--rvt-size-6` | .375rem | Same value, different name |  |
| Spacing | `spacing/8` | 8 | `--rvt-spacing-xs` | .5rem | Same value, different name |  |
| Spacing | `spacing/12` | 12 | `--rvt-size-12` | .75rem | Same value, different name |  |
| Spacing | `spacing/16` | 16 | `--rvt-spacing-sm` | 1rem | Same value, different name |  |
| Spacing | `spacing/20` | 20 | `--rvt-size-20` | 1.25rem | Same value, different name |  |
| Spacing | `spacing/24` | 24 | `--rvt-spacing-md` | 1.5rem | Same value, different name |  |
| Spacing | `spacing/28` | 28 | `--rvt-size-28` | 1.75rem | Same value, different name |  |
| Spacing | `spacing/32` | 32 | `--rvt-size-32` | 2rem | Same value, different name |  |
| Spacing | `spacing/36` | 36 | `--rvt-size-36` | 2.25rem | Same value, different name |  |
| Spacing | `spacing/40` | 40 | `--rvt-size-40` | 2.5rem | Same value, different name |  |
| Spacing | `spacing/48` | 48 | `--rvt-size-48` | 3rem | Same value, different name |  |
| Spacing | `spacing/56` | 56 | `--rvt-size-56` | 3.5rem | Same value, different name |  |
| Spacing | `spacing/64` | 64 | `--rvt-size-64` | 4rem | Same value, different name |  |
| Spacing | `spacing/80` | 80 | `--rvt-size-80` | 5rem | Same value, different name |  |
| Spacing | `spacing/96` | 96 | `--rvt-size-96` | 6rem | Same value, different name |  |
| Spacing | `spacing/128` | 128 | `--rvt-size-128` | 8rem | Same value, different name |  |
| Spacing | `spacing/160` | 160 | `--rvt-size-160` | 10rem | Same value, different name |  |
| Spacing | `spacing/192` | 192 | `--rvt-size-192` | 12rem | Same value, different name |  |
| Spacing | `spacing/responsive/3xs` | desktop: 16, mobile: 12 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/2xs` | desktop: 28, mobile: 24 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/xs` | desktop: 32, mobile: 24 | `--rvt-spacing-lg` | 2rem | Different name and value | Figma {'desktop': 32, 'mobile': 24} vs code 2rem |
| Spacing | `spacing/responsive/sm` | desktop: 36, mobile: 28 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/md` | desktop: 40, mobile: 32 | `--rvt-spacing-xl` | 2.5rem | Different name and value | Figma {'desktop': 40, 'mobile': 32} vs code 2.5rem |
| Spacing | `spacing/responsive/lg` | desktop: 48, mobile: 36 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/xl` | desktop: 56, mobile: 44 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/2xl` | desktop: 64, mobile: 48 | `--rvt-spacing-xxl` | 4rem | Different name and value | Figma {'desktop': 64, 'mobile': 48} vs code 4rem |
| Spacing | `spacing/responsive/3xl` | desktop: 80, mobile: 60 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/4xl` | desktop: 96, mobile: 72 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/5xl` | desktop: 128, mobile: 96 | `--rvt-spacing-3-xl` | 8rem | Different name and value | Figma {'desktop': 128, 'mobile': 96} vs code 8rem |
| Spacing | `spacing/responsive/6xl` | desktop: 160, mobile: 120 | — |  | Missing in code |  |
| Spacing | `spacing/responsive/7xl` | desktop: 192, mobile: 144 | `--rvt-spacing-4-xl` | 12rem | Different name and value | Figma {'desktop': 192, 'mobile': 144} vs code 12rem |
| Corner radius | `border-radius/full` | 99999 | `--rvt-border-radius-circle` | 6249.94rem | Same value, different name |  |
| Shadows | `shadow/xs` | 0 1px 4px 0px var(--rvt-shadow-color-xs) | — |  | Missing in code |  |
| Shadows | `shadow/sm` | 0 2px 8px 0px var(--rvt-shadow-color-sm) | `--rvt-shadow-subtle` | 0 .1875rem .375rem 0 #07233212 | Different name and value | Figma 0 2px 8px 0px var(--rvt-shadow-color-sm) vs code 0 .1875rem .375rem 0 #07233212 |
| Shadows | `shadow/md` | 0 4px 12px 0px var(--rvt-shadow-color-md) | `--rvt-shadow-base` | 0 .25rem .5rem 0 #07233229 | Different name and value | Figma 0 4px 12px 0px var(--rvt-shadow-color-md) vs code 0 .25rem .5rem 0 #07233229 |
| Shadows | `shadow/lg` | 0 8px 24px 0px var(--rvt-shadow-color-lg) | `--rvt-shadow-heavy` | 0 .25rem 1rem 0 #07233233 | Different name and value | Figma 0 8px 24px 0px var(--rvt-shadow-color-lg) vs code 0 .25rem 1rem 0 #07233233 |
| Shadows | `shadow/xl` | 0 14px 36px 2px var(--rvt-shadow-color-xl) | — |  | Missing in code |  |
| Shadows | `shadow/2xl` | 0 24px 56px 4px var(--rvt-shadow-color-2xl) | — |  | Missing in code |  |
| Control sizes | `component/button/height-sm` | 24 | — |  | Missing in code |  |
| Control sizes | `component/button/height-md` | 32 | — |  | Missing in code |  |
| Control sizes | `component/button/height-lg` | 40 | — |  | Missing in code |  |
| Control sizes | `component/button/height-xl` | 48 | — |  | Missing in code |  |
| Control sizes | `layout/reading-width` | 800 | — |  | Missing in code |  |
| Control sizes | `layout/reading-width-sm` | 640 | — |  | Missing in code |  |
| Control sizes | `component/input/height-sm` | 32 | — |  | Missing in code |  |
| Control sizes | `component/input/height-md` | 40 | — |  | Missing in code |  |
| Control sizes | `component/input/height-lg` | 48 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-48` | 20 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-56` | 24 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-64` | 28 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-80` | 36 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-96` | 48 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-128` | 56 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-160` | 72 | — |  | Missing in code |  |
| Control sizes | `component/avatar/type-224` | 108 | — |  | Missing in code |  |
| Control sizes | `component/tabs/container-height-lg` | 48 | — |  | Missing in code |  |
| Control sizes | `component/tabs/container-height-md` | 40 | — |  | Missing in code |  |
| Control sizes | `component/tabs/segmented-height` | 32 | — |  | Missing in code |  |
| Breakpoints | `breakpoint/md` | 768 | `--rvt-breakpoint-md` | 50rem | Value differs | Figma 768 vs code 50rem |
| Layout and sizes | `size/icon/sm` | 12 | — |  | Missing in code |  |
| Layout and sizes | `size/icon/md` | 16 | — |  | Missing in code |  |
| Layout and sizes | `size/icon/lg` | 24 | — |  | Missing in code |  |
| Layout and sizes | `border-width/thin` | 1 | — |  | Missing in code |  |
| Layout and sizes | `border-width/thick` | 2 | — |  | Missing in code |  |
| Layout and sizes | `focus/ring-width` | 2 | — |  | Missing in code |  |
| Layout and sizes | `focus/ring-offset` | 2 | — |  | Missing in code |  |
| Layout and sizes | `focus/ring-color` | light: #6d0808, dark: #edddc4, crimson: #edddc4 (→ `border/accent-strong`) | — |  | Missing in code | Code uses `--rvt-color-theme-accent-strong` directly |
| Motion | `motion/duration/fast` | 150ms | — |  | Missing in code |  |
| Motion | `motion/duration/base` | 200ms | — |  | Missing in code |  |
| Motion | `motion/duration/slow` | 300ms | — |  | Missing in code |  |
| Motion | `motion/duration/slower` | 400ms | — |  | Missing in code |  |
| Motion | `motion/easing/standard` | ease-out | — |  | Missing in code |  |
| Motion | `motion/easing/emphasized` | cubic-bezier(0.4, 0, 0.2, 1) | — |  | Missing in code |  |

## Text styles

| Figma style | Code today | Status | Note |
| --- | --- | --- | --- |
| `display/3xl/caps` | — | Missing in code |  |
| `display/2xl/caps` | — | Missing in code |  |
| `display/xl/caps` | `--rvt-font-36-fluid-extra-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `display/xl/strong` | `--rvt-font-36-fluid-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `display/lg/caps` | — | Missing in code |  |
| `display/lg/strong` | `--rvt-font-29-fluid-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `display/md/strong` | — | Missing in code |  |
| `display/sm/strong` | `--rvt-font-29-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `display/xs/strong` | `--rvt-font-20-fluid-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `display/2xs/strong` | — | Missing in code |  |
| `heading/3xl/strong` | — | Missing in code |  |
| `heading/2xl/strong` | — | Missing in code |  |
| `heading/xl/strong` | — | Missing in code |  |
| `heading/lg/strong` | — | Missing in code |  |
| `heading/md/strong` | `--rvt-font-20-black` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `heading/sm/strong` | — | Missing in code |  |
| `heading/xs/strong` | — | Missing in code |  |
| `heading/2xs/strong` | `--rvt-font-12-bold` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `body/2xl/strong` | — | Missing in code |  |
| `body/2xl/regular` | — | Missing in code |  |
| `body/2xl/italic` | — | Missing in code |  |
| `body/xl/strong` | — | Missing in code |  |
| `body/xl/regular` | — | Missing in code |  |
| `body/xl/italic` | — | Missing in code |  |
| `body/lg/strong` | — | Missing in code |  |
| `body/lg/regular` | — | Missing in code |  |
| `body/lead/regular` | `--rvt-font-20-fluid` | Same value, different name |  |
| `body/lg/italic` | — | Missing in code |  |
| `body/md/strong` | `--rvt-font-20-bold` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `body/md/regular` | `--rvt-font-18-fluid` | Same value, different name |  |
| `body/md/italic` | `--rvt-font-20` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `body/base/strong` | — | Missing in code |  |
| `body/base/regular` | `--rvt-font-16-fluid` | Same value, different name |  |
| `body/base/italic` | — | Missing in code |  |
| `body/sm/strong` | `--rvt-font-16-bold` | Same value, different name |  |
| `body/sm/regular` | `--rvt-font-16` | Same value, different name |  |
| `body/sm/italic` | — | Missing in code |  |
| `body/xs/strong` | `--rvt-font-14-bold` | Same value, different name |  |
| `body/xs/regular` | `--rvt-font-14` | Same value, different name |  |
| `body/xs/italic` | — | Missing in code |  |
| `body/2xs/strong` | — | Missing in code |  |
| `body/2xs/regular` | — | Missing in code |  |
| `body/2xs/italic` | — | Missing in code |  |
| `action/xl/strong-fixed` | — | Missing in code |  |
| `action/xl/strong` | `--rvt-font-18-fluid-bold` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `action/lg/strong` | — | Missing in code |  |
| `action/lg/regular` | — | Missing in code |  |
| `action/sm/strong` | — | Missing in code |  |
| `action/sm/regular` | — | Missing in code |  |
| `tag/lg/caps` | — | Missing in code |  |
| `tag/lg/strong` | — | Missing in code |  |
| `tag/lg/regular` | `--rvt-font-16-mono` | Same value, different name |  |
| `tag/md/caps` | `--rvt-font-14-mono` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. |
| `tag/md/strong` | — | Missing in code |  |
| `tag/md/regular` | — | Missing in code |  |
| `tag/sm/caps` | — | Missing in code |  |
| `tag/sm/strong` | — | Missing in code |  |
| `tag/sm/regular` | `--rvt-font-12-mono` | Same value, different name |  |
| `editorial/xl/strong` | `--rvt-font-36-fluid-serif` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. Figma weight changed to 600 (SemiBold) on 2026-11-12. |
| `editorial/lg/strong` | `--rvt-font-29-fluid-serif` | Different name and value | Closest Figma style; see typography.textStyles for the exact differences. Figma weight changed to 600 (SemiBold) on 2026-11-12. |
| `editorial/md/strong` | `--rvt-font-29-serif` | Different name and value | Figma weight changed to 600 (SemiBold) on 2026-11-12. |
| `editorial/sm/strong` | — | Missing in code |  |
| `link/serif-xl/strong` | — | Missing in code |  |
| `link/base/regular` | — | Missing in code |  |
| `link/sm/regular` | — | Missing in code |  |
| `link/xs/regular` | — | Missing in code |  |
| `component/lockup/campus-title` | — | Missing in code |  |
| `component/lockup/unit-title` | — | Missing in code |  |
| `component/lockup/campus-name` | — | Missing in code |  |
| `component/lockup/unit-name` | — | Missing in code |  |
| `component/lockup/unit-name-mobile` | — | Missing in code |  |
| `component/required-field` | — | Missing in code |  |
| `component/number/strong` | `--rvt-font-42-extra-black` | Same value, different name |  |
| `component/number/regular` | — | Missing in code |  |
| `component/avatar/224` | — | Missing in code |  |
| `component/avatar/160` | — | Missing in code |  |
| `component/avatar/128` | — | Missing in code |  |
| `component/avatar/96` | — | Missing in code |  |
| `component/avatar/80` | — | Missing in code |  |
| `component/avatar/64` | — | Missing in code |  |
| `component/avatar/56` | — | Missing in code |  |
| `component/avatar/48` | — | Missing in code |  |
| `component/avatar/40` | — | Missing in code |  |
| `component/avatar/32` | — | Missing in code |  |

## Components

| Figma | Code element | Code status | Compare table | Motion | Dochub |
| --- | --- | --- | --- | --- | --- |
| `rvt-sidenav-drilldown` | `<rvt-drilldown>` | v2 (old classes) | Not yet | transition | [page](https://manselldesign.github.io/rivet-component-guide/#sidenav-drilldown) |
| `rvt-stat-group` | `<rvt-stat-group>` | v2 (old classes) | Not yet | Animation section | [page](https://manselldesign.github.io/rivet-component-guide/#stat-group) |
| `rvt-steps` | `<rvt-steps>` | v2 (old classes) | Not yet | fade | [page](https://manselldesign.github.io/rivet-component-guide/#steps) |
| `rvt-subnav` | `<rvt-subnav>` | v2 (old classes) | Not yet | ease-out, fade | [page](https://manselldesign.github.io/rivet-component-guide/#subnav) |
| `rvt-switch` | `<rvt-switch>` | v2 (old classes) | Not yet | 150ms, ease-out | [page](https://manselldesign.github.io/rivet-component-guide/#switch) |
| `rvt-table` | `<rvt-table>` | v3 (has an attribute API) | Not yet | fade, transition | [page](https://manselldesign.github.io/rivet-component-guide/#table) |
| `rvt-tabs` | `<rvt-tabs>` | v2 (old classes) | Not yet | 150ms, animating, ease-in | [page](https://manselldesign.github.io/rivet-component-guide/#tabs) |
| `rvt-text-essay` | `<rvt-text-essay>` | v2 (old classes) | Yes | Animation section | [page](https://manselldesign.github.io/rivet-component-guide/#text-essay) |
| `rvt-text-input` | `<rvt-text-input>` | v2 (old classes) | Not yet | fade | [page](https://manselldesign.github.io/rivet-component-guide/#text-input) |
| `rvt-textarea` | `<rvt-textarea>` | v2 (old classes) | Not yet | fade | [page](https://manselldesign.github.io/rivet-component-guide/#textarea) |
| `rvt-timeline` | `<rvt-timeline>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#timeline) |
| `rvt-hero-split` | `<rvt-hero>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#hero-split) |
| `rvt-hero-statement` | `<rvt-hero>` | v2 (old classes) | Not yet | 150ms, fade, transition | [page](https://manselldesign.github.io/rivet-component-guide/#hero-statement) |
| `rvt-image-hub` | `<rvt-image-hub>` | v2 (old classes) | Yes | Animation section | [page](https://manselldesign.github.io/rivet-component-guide/#image-hub) |
| `rvt-input-group` | `<rvt-input-group>` | v2 (old classes) | Not yet | fade | [page](https://manselldesign.github.io/rivet-component-guide/#input-group) |
| `rvt-link` | `<rvt-link>` | v3 (has an attribute API) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#link) |
| `rvt-list` | `<rvt-list>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#list) |
| `rvt-list-hub` | `<rvt-list-hub>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#list-hub) |
| `rvt-loading-indicator` | `<rvt-loader>` | v3 (has an attribute API) | Not yet | animation, fade | [page](https://manselldesign.github.io/rivet-component-guide/#loading-indicator) |
| `rvt-pagination` | `<rvt-pagination>` | v3 (has an attribute API) | Not yet | 150ms, ease-out | [page](https://manselldesign.github.io/rivet-component-guide/#pagination) |
| `rvt-quote` | `<rvt-quote>` | v2 (old classes) | Not yet | Animation section | [page](https://manselldesign.github.io/rivet-component-guide/#quote) |
| `rvt-radio` | `<rvt-radio>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#radio) |
| `rvt-section-intro` | `<rvt-section-intro>` | v2 (old classes) | Not yet |  | — |
| `rvt-select-input` | `<rvt-select>` | v2 (old classes) | Not yet | fade | [page](https://manselldesign.github.io/rivet-component-guide/#select-input) |
| `rvt-series-nav` | `<rvt-series-nav>` | v3 (has an attribute API) | Not yet | 150ms, ease-out | [page](https://manselldesign.github.io/rivet-component-guide/#series-nav) |
| `rvt-accordion` | `<rvt-accordion>` | v2 (old classes) | Yes | 150ms, animates, animation | [page](https://manselldesign.github.io/rivet-component-guide/#accordion) |
| `rvt-alert` | `<rvt-alert>` | v2 (old classes) | Yes | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#alert) |
| `rvt-avatar` | `<rvt-avatar>` | v2 (old classes) | Yes |  | [page](https://manselldesign.github.io/rivet-component-guide/#avatar) |
| `rvt-badge` | `<rvt-badge>` | v3 (has an attribute API) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#badge) |
| `rvt-billboard` | `<rvt-billboard>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#billboard) |
| `rvt-breadcrumbs` | `<rvt-breadcrumbs>` | v3 (has an attribute API) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#breadcrumbs) |
| `rvt-button` | `<rvt-button>` | v3 (has an attribute API) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#button) |
| `rvt-calendar-tile` | `<rvt-cal>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#calendar-tile) |
| `rvt-callout` | `<rvt-callout>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#callout) |
| `rvt-card` | `<rvt-card>` | v2 (old classes) | Not yet | 150ms, transition | [page](https://manselldesign.github.io/rivet-component-guide/#card) |
| `rvt-card-contact` | `<rvt-card>` | v2 (old classes) | Not yet | 150ms, ease-out, fade | [page](https://manselldesign.github.io/rivet-component-guide/#card-contact) |
| `rvt-card-event` | `<rvt-card>` | v2 (old classes) | Not yet | 150ms, fade, transition | [page](https://manselldesign.github.io/rivet-component-guide/#card-event) |
| `rvt-card-feature` | `<rvt-card>` | v2 (old classes) | Not yet | transition | [page](https://manselldesign.github.io/rivet-component-guide/#card-feature) |
| `rvt-card-news` | `<rvt-card>` | v2 (old classes) | Not yet | 150ms, fade, transition | [page](https://manselldesign.github.io/rivet-component-guide/#card-news) |
| `rvt-card-profile` | `<rvt-card>` | v2 (old classes) | Not yet | 150ms, fade, transition | [page](https://manselldesign.github.io/rivet-component-guide/#card-profile) |
| `rvt-card-grid` | `<rvt-grid>` | Not built (see Must build) | Yes |  | [page](https://manselldesign.github.io/rivet-component-guide/#card-grid) |
| `rvt-checkbox` | `<rvt-checkbox>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#checkbox) |
| `rvt-dialog` | `<rvt-dialog>` | v2 (old classes) | Not yet | ease-out, fade | [page](https://manselldesign.github.io/rivet-component-guide/#dialog) |
| `rvt-disclosure` | `<rvt-disclosure>` | v2 (old classes) | Not yet | 150ms, animates, ease-out | [page](https://manselldesign.github.io/rivet-component-guide/#disclosure) |
| `rvt-dropdown` | `<rvt-dropdown>` | v2 (old classes) | Not yet |  | [page](https://manselldesign.github.io/rivet-component-guide/#dropdown) |
| `rvt-empty-state` | `<rvt-empty-state>` | v2 (old classes) | Yes |  | [page](https://manselldesign.github.io/rivet-component-guide/#empty-state) |
| `rvt-file-input` | `<rvt-file>` | v2 (old classes) | Yes |  | [page](https://manselldesign.github.io/rivet-component-guide/#file-input) |
| `rvt-footer` | `<rvt-footer>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#footer) |
| `rvt-header` | `<rvt-header>` | v2 (old classes) | Yes |  | [page](https://manselldesign.github.io/rivet-component-guide/#header) |
| `rvt-hero-callout` | `<rvt-hero>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#hero-callout) |
| `rvt-hero-feature` | `<rvt-hero>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#hero-feature) |
| `rvt-hero-profile` | `<rvt-hero>` | v2 (old classes) | Not yet | 150ms, fade | [page](https://manselldesign.github.io/rivet-component-guide/#hero-profile) |

## Component properties (v3 components)

Components whose code already has an attribute API. Figma property → code attribute.

### `rvt-table` → `<rvt-table>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Breakpoint | Desktop, Mobile | — |  | Figma only (designer helper) |
| Type | Default, App | type |  | No `type` attribute in code |
| Striped | False, True | trait | cells, striped | Rename values only |
| Size | Default, Compact | spacing | normal, compact | Rename values only |
| — |  | tone | normal, strong, subtle | In code, not in Figma |

### `rvt-link` → `<rvt-link>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Type | Social, Link | type | action, skip, social | Values differ |
| Style | Normal, Subtle, Strong | tone | normal, strong, subtle | Match |
| Layout | Icon only, Default | — |  | No matching code attribute |
| Link type | —, Internal, In-page, External | — |  | No matching code attribute |
| Platform | Email, Link, Bluesky, YouTube, X, LinkedIn, Instagram, Facebook, — | name |  | No `name` attribute in code |
| Size | Xl, Lg, Md, Sm | size | small, medium, large, x-large | Rename values only |
| State | Default, Hover, Disabled, Focus | — |  | Figma only (designer helper) |
| — |  | trait | stretch | In code, not in Figma |

### `rvt-loading-indicator` → `<rvt-loader>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Size | Sm, Md, Lg | size | xxs, xs, sm, md, lg, xl, xxl | Values differ |
| Motion | Default, Reduced | — |  | No matching code attribute |

### `rvt-pagination` → `<rvt-pagination>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Breakpoint | Desktop, Mobile | — |  | Figma only (designer helper) |

### `rvt-series-nav` → `<rvt-series-nav>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Breakpoint | Desktop, Mobile | — |  | Figma only (designer helper) |

### `rvt-badge` → `<rvt-badge>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Status | Default, Info, Success, Warning, Danger | intent | normal, info, success, warning, danger | Rename values only |
| Style | Strong, Subtle | tone | normal, strong | Values differ |
| Layout | Default, Icon only | — |  | No matching code attribute |

### `rvt-breadcrumbs` → `<rvt-breadcrumbs>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |

### `rvt-button` → `<rvt-button>`

| Figma property | Figma values | Code attribute | Code values | Status |
| --- | --- | --- | --- | --- |
| Style | Strong, Normal, Subtle | tone | normal, strong, subtle | Match |
| Layout | Default, Icon only | — |  | No matching code attribute |
| Size | Xl, Lg, Md, Sm | size | large, small, medium, extra-large | Values differ |
| State | Default, Hover, Active, Disabled, Focus | — |  | Figma only (designer helper) |
| — |  | trait | stretch | In code, not in Figma |

## Not in both

- **Figma components with no code folder:** none
- **Code folders with no Figma component:** `alert-list`, `button-group`, `button-segmented`, `contact-info`, `container`, `eyebrow`, `factoid`, `fieldset`, `icon`, `input`, `input-error`, `layout`, `layout-base`, `lockup`, `logo`, `page`, `priority-nav`, `rich-text`, `section`, `sidenav`, `sr-only`, `stat`, `sticker`, `validation`
- **Code-only tokens:** `breakpoint` (3); `color-black` (10); `color-blue` (10); `color-crimson` (10); `color-gold` (10); `color-green` (10); `color-orange` (10); `color-purple` (10); `color-shadow` (5); `color-theme` (1); `color-white` (1); `font shorthands (font-NN-*)` (10); `font-variation` (2); `font-weight` (1); `font-width` (3); `letter-spacing` (1); `line-length` (3); `shadow` (1); `size` (34); `spacing` (1); `ts` (20); `width` (10); `z-index` (11)
