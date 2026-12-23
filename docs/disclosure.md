# Disclosure

## What it is
A single link that opens to show a short extra detail, like fine print, a definition or eligibility rules.

- Definitions on a financial aid page
- Fine print under a registration form
- Eligibility details on a scholarship page
- Optional help text next to a form question

## When to use it
- One optional detail, like "What counts as a dependent?" on a financial aid page
- Fine print, like refund terms under a registration form
- When most people can skip the detail and still finish their task

## When not to use it
- Several related sections, like a list of FAQs. Use an accordion instead
- Information everyone needs, like an application deadline. Show it on the page
- Long content, forms or images. Give that content its own section

## Types

### Open
- **Closed:** Only the title shows, with an arrow pointing right. This is the starting state
- **Open:** The arrow points down and the extra text shows below the title

The box fills with a light cream tint on hover, so people know they can click it.

## Writing tips
- **Title:** A question or a clear label, like "Who is eligible?"
- **Hidden text:** Two or three sentences
- **No repeats:** Don't repeat the title in the text below it
- **Start:** Closed, unless most people need to read it

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Open and closed show a different icon, not only a color
- **Content:** The toggle label says what's hidden, like "Show more details"
- **Developer:** The toggle is a `button` with `aria-expanded` that changes when it opens
- **Developer:** Enter and Space both open and close it
- **Developer:** Nothing animates when readers ask for less motion

---

## Developer spec checklist

Shared rules: Focus puts a 2px `focus/ring-color` ring (`focus/ring-width`) 2px outside the title row button (`focus/ring-offset`), not around the opened text. 1px `border/default` border drawn inside (it doesn't add to the size: closed 56px, open 112px), no fill, no radius. The title row is a real button with `aria-expanded` and `aria-controls`; clicking it, or pressing Enter or Space, opens and closes it. The text slides open and closed (height and fade, 220ms ease-out, off for reduced motion); the arrow swaps, it doesn't spin. Padding drops to `spacing/16` under 768px; everything else is the same on Desktop and Mobile.

| Element | Closed | Open |
| --- | --- | --- |
| Padding | `spacing/24` all sides (24px); `spacing/16` under 768px | Same |
| Arrow | 16px `rvt-chevron-right`, `icon-color/accent`, `spacing/4` top offset, `spacing/8` gap to title | 16px `rvt-chevron-down` |
| Title | `action/lg/strong` (16 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/accent` | Same |
| Body text | — | `body/xs/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, text max width `layout/reading-width-sm` (640px), `spacing/8` below the title, 24px left indent (`spacing/8` + `spacing/16`) to line up with the title, `spacing/8` below |
| Hover | The whole box fills with `background/tint` (the same hover as Accordion), 150ms ease-out. The title keeps its color, with no underline | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/disclosure) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Padding, Desktop** | 16px all sides | 24px all sides (`spacing/24`); 16px under 768px | Use 24px padding from 768px up |
| **Toggle text width** | 600, 125% | `action/lg/strong` 600, 110% | Width 125%->110% |
| **Content text** | 16/24, max 690px | `body/xs/regular` 14/20, max 640px, 8px below; text lines up under the title (24px in, as now) | Smaller text, 640px max |
| **Focus ring** | 2px #6d0808 outline, 2px outside the toggle button | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the title row button (`focus/ring-offset`), not the opened text | None (matches) |
| **Hover** | Title underline | Whole box fills `background/tint`, 150ms ease-out; no underline | Swap the underline for the tint fill |
