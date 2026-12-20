# Stat group

## What it is
A row or grid of big numbers that each sum up one fact, like enrollment or job placement rates.

- Enrollment figures on an About IU page
- Job placement or graduation rates on a program page
- Research funding on a research page
- Key facts in a campaign or annual report

## When to use it
- Highlight a few standout figures, like "40,000 students" on an About IU page
- On program pages to show outcomes, like graduation or job placement rates
- Break up a long page with facts readers can scan

## When not to use it
- Detailed data readers need to compare. Use a table instead
- One number. Put it in the text or use a callout instead
- Numbers that need a lot of explaining. Write them into the page copy instead

## Which type?
**Ask: does the page have a side menu?**

| The page | Examples | Use |
| --- | --- | --- |
| Single column, no side menu | A homepage, an About IU page, a landing page | Full width |
| A side menu beside the main column | A Career prep details page, a program page inside a section | Side nav |

## Types
The page decides the type. Match it to the page's layout:

- **Full width:** Four stats side by side. Use it on single-column pages with no side menu
- **Side nav:** Four stats in two rows of two. Use it on pages with a side menu, where the main column is narrower

On phones, both types stack in one column. Under 960px wide, a Full width group shows two by two, so the numbers never squeeze.

### Optional parts
- **Sticker:** A small illustration above each number, only when it helps readers tell the stats apart. Match it to the stat, like a graduation cap for degrees
- **Note:** A line under the group, only when the figures need a source or date, like "Statistics are current as of 2024"

## Writing tips
- **Number:** Lead with it and keep it short, like "94%" or "$2.1 billion"
- **Description:** One short line that says what the number counts
- **Rounding:** Round large numbers so they're easy to read
- **Note:** Say how current the figures are, and update them every year
- **Count:** At least two stats

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

Each stat's number and description rise into place once, the first time the group reaches the screen, while the number counts up. The lines, the cells, the sticker and the note bar never move.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when the stats enter the viewport (`IntersectionObserver`). Plays once and never replays on scroll |
| What moves | The number and description, as one block. They rise 24px and fade in, from `translateY(24px)` and opacity 0 to their resting place, 0.9s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around them shifts |
| What stays still | Lines, cells, the sticker and the note bar with its text. They show from the start |
| Count up | Only the digits count, from 0 to the final value over 1.2s, easing out. Symbols, letters and commas stay in place (`$1B+`, `Top 10`, `806,000+`). Digits use tabular figures so the line doesn't jiggle |
| Order | Stats follow left to right, 0.12s apart (0.06s on Mobile, with a 0.7s rise). The note bar and its text never animate: they are in place from the start |
| Reduced motion | With `prefers-reduced-motion: reduce`: no rise and no counting. Everything fades in together with no delays |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once with the final numbers |
| Screen readers | Each number is in the page twice: the real value, visually hidden, which screen readers read; and the counting copy, which is `aria-hidden`. Screen readers never hear the counting |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Numbers and labels pass contrast in Light, Dark and Crimson
- **Content:** Each label says what the number counts, so the number makes sense on its own
- **Content:** Stickers are decorative
- **Developer:** Each number is read together with its label, in that order

---

## Developer spec checklist

**Shared rules**

- **Fill:** `background/default`. Content flush left with the page content: no side padding, none before the first stat in a row
- **Horizontal lines** (top, between rows, above the note, bottom): 1px `border/default`, each in its own 1px space (no added height). Beside a side menu they run from the menu's border to the right page edge; otherwise edge to edge
- **Between stats:** 1px `border/default` dividers. No outer left or right border
- **Mobile:** every stat stacks in one column
- **Space on a page:** none of its own (edged component). On a theme change the page adds no edge space on its side; the section's color ends on its outer line. The neighboring section still adds its own

| Element | Desktop | Mobile |
| --- | --- | --- |
| Group | `background/default`, no side padding; content flush left with the page content | Same |
| Horizontal lines | 1px `border/default` at the top, between rows, above the note and at the bottom; they run past the group to the side menu's border on the left (or the page edge without one) and to the page edge on the right | Same, edge to edge |
| Columns | Full width: four across (two by two when the group is under 960px wide). Side nav: two across | One column |
| Dividers between stats | 1px `border/default` between columns; no outer left or right border | None; stacked stats are separated by the horizontal lines |
| Stat padding | `spacing/responsive/2xl` top and bottom (64px); `spacing/responsive/xs` (32px) after a divider and on the right; none before the first stat in a row | `spacing/responsive/2xl` top and bottom (48px), no side padding |
| Sticker (optional, on by default) | 64 x 64px, `color/brand/light` circle, `color/base/ultra-light` fill, `color/brand/main` art; the same in every theme. Decorative, hidden from screen readers | Same |
| Sticker to number | `spacing/24` (24px) | `spacing/24` (24px) |
| Number | `component/number/strong` (42 / 44px, weight 825, width 150%), `text/brand`; trimmed to cap height and baseline (`text-box: trim-both cap alphabetic`), so it measures 30px tall | Same |
| Number to description | `spacing/16` (16px) | `spacing/16` (16px) |
| Description | `heading/xs/strong` (14 / 20px, weight 700, width 110%), `text/brand`. Not a tag: tags are kept for eyebrows and metadata | Same |
| Note (optional) | `tag/sm/regular` (12 / 16px, Roboto Mono, weight 350, tracking 0.5px), `text/accent`; `spacing/8` (8px) above and below, flush left, so the note row is 32px tall | Same |
| Markup | A `ul` of stats, each an `li` with the sticker and a `p` holding the number and description, so screen readers read each stat as one item ("94% Of graduates working…") | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/stat-group) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Stat cell padding** | 48px all sides (32 mobile) | 64px top/bottom, 32px sides (first cell 0 left) | Change padding |
| **Number to description** | 4px | 16px (`spacing/16`) | Increase |
| **Description** | Mono 16/24 crimson | `heading/xs/strong` 14/20, 700, sans, `text/brand` | Use the sans heading style |
| **Note row padding** | 16px top/bottom, 48px sides | 8px below, 24px sides (Side nav: 40px) | Tighter note row |

Already matching: number `component/number/strong` 42/44 825 150% crimson, 64px sticker, #edddc4 grid lines, note `tag/sm/regular` 12/16 crimson.
