# Quote

## What it is
A short statement from a real person, with their name and title underneath, that adds a human voice to a page.

- A student or alum voice on a program page
- A faculty member on a research page
- A memorable line in a news feature
- A donor or partner on a campaign page

## When to use it
- Share a student, alum or faculty voice on a program page, like a graduate describing their internship
- Break up a long news story or feature with one memorable line
- When the person agreed to be quoted and you can name them

## When not to use it
- To highlight your own message or a key fact. Use a callout instead
- Anonymous or made-up quotes
- Several quotes in a row. Pick the strongest one

## Types

### Size
- **Impact:** Large type with lots of space around it. Use it as a standalone moment between sections
- **Compact:** Smaller type and tighter spacing. Use it inside a story or next to other content
- **On a page layout:** one-column pages (no side navigation, and every page on mobile) use Impact; pages with side navigation use Compact on desktop
- **Space around it on a page:** the page always gives the quote `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it, so it never feels squished. When the quote is on its own color (for example Crimson on a Light page), it also gets `layout/section-edge` inside the color at the top and bottom, including when it is the last section before the footer

### Layout
- **Default:** Shows a quotation mark icon above the quote. Use it when you don't have a good photo of the person
- **Avatar:** Shows the person's photo above the quote. Use it when seeing the person builds trust, like a student testimonial

## Writing tips
- **Length:** One or two sentences. Use Compact if it runs longer
- **Exact words:** Trim, but don't reword
- **Name:** The full name, then a title, class year or school, like "Class of 2025, Kelley School of Business"
- **Photo:** A clear, well-lit headshot. It needs no alt text, since the name sits under the quote

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The component fades in once, the first time it reaches the screen. Nothing moves, blurs or scales: only opacity changes.

| Part | Behavior |
| --- | --- |
| Trigger | Each part starts fading when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). It plays once and never replays on scroll |
| Fade | Opacity 0 to 1, 0.6s, `cubic-bezier(.25, .6, .3, 1)` |
| Order | The quote mark, then the quote, then the name and title, 0.12s apart (at most 3 steps) |
| Already on screen | Anything on screen when the page opens just shows, with no fade |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, parts show at once with no fade |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden and nothing fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has faded in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Quote and name pass contrast in Light, Dark and Crimson
- **Content:** The quote is the person's exact words, with their name
- **Developer:** Uses `blockquote` for the quote and `figcaption` for the name
- **Developer:** The quotation mark icon is hidden from screen readers. The photo has empty alt text, since the name is right there

---

## Developer spec checklist

Disabled: none. Nothing in it can be clicked.

**Shared rules**

- **Colors:** background `background/default`; quote, name and title `text/brand`
- **Icon (Default):** `icon-color/brand`, 2px stroke that stays 2px at every size (`vector-effect: non-scaling-stroke`), `aria-hidden="true"`
- **Avatar layout:** `rvt-avatar` with `background/brand-container`. The photo has empty alt text because the name sits under it
- **Layout:** one left-aligned column (`flex-direction: column; align-items: flex-start`), flush left with the page content. On a full-width band the background runs edge to edge
- **Markup:** `<figure>`, quote in `<blockquote>`, name and title in `<figcaption>`
- **Space on a page:** none of its own (open component). Theme change next to it: the page adds `layout/section-edge` (128px, 72px Mobile) on that side. Same theme as above: `layout/section-gap` (80px, 44px Mobile)

| Element | Desktop Impact | Desktop Compact | Mobile Impact | Mobile Compact |
| --- | --- | --- | --- | --- |
| Padding | None top and bottom (the page sets it); sides follow the page container (24px gutter) | None top and bottom (the page sets it); sides follow the page container (24px gutter) | None top and bottom (the page sets it); sides follow the page container (16px gutter) | None top and bottom (the page sets it); sides follow the page container (16px gutter) |
| Quote icon | 85 × 64px | 53 × 40px | 53 × 40px | 53 × 40px |
| Avatar | 128px | 64px | 64px | 64px |
| Gap from icon or avatar to quote | `spacing/24` (24px) | `spacing/16` (16px) | `spacing/16` (16px) | Icon `spacing/20` (20px), avatar `spacing/16` (16px) |
| Gap from quote to name | `spacing/responsive/xs` (32px) | `spacing/20` (20px) | `spacing/responsive/xs` (24px) | `spacing/20` (20px) |
| Quote | `editorial/xl/strong` (54 / 56px, weight 600), up to 1160px wide | `editorial/md/strong` (29 / 36px, weight 600), up to 985px wide | `editorial/xl/strong` (29 / 32px, weight 600) | `editorial/md/strong` (29 / 36px, weight 600) |
| Name | `body/sm/strong` (16 / 24px, weight 600, width 110% `font/width/semi-expanded`) | `body/sm/strong` (16 / 24px, weight 600, width 110%) | `body/sm/strong` (16 / 24px, weight 600, width 110%) | `body/sm/strong` (16 / 24px, weight 600, width 110%) |
| Title or school | `body/base/regular` (18 / 28px, weight 350, width 110%) | `body/base/regular` (18 / 28px, weight 350, width 110%) | `body/base/regular` (16 / 24px, weight 350, width 110%) | `body/base/regular` (16 / 24px, weight 350, width 110%) |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/quote) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Quote weight** | 350 (Crimson Pro) | `editorial/md/strong` (Compact 29/36) and `editorial/xl/strong` (Impact) are semibold | Make quotes semibold |
| **Quote mark (Default layout)** | No quote icon | Quote mark above the quote: 53x40 on Compact and on mobile, 85x64 on Impact desktop | Add the quote mark |
| **Avatar** | 128px | 64px on Compact and on mobile; 128px on Impact desktop | Smaller avatar on Compact and mobile |
| **Avatar / icon to quote** | 16px | Compact 16px (`spacing/16`; 20px from the icon on mobile); Impact 24px desktop, 16px mobile | Compact: keep 16 (20 from the icon on mobile); Impact: 16->24 on desktop |
| **Quote to citation** | 16px (Compact) / 32px (Impact) | Compact 20px (`spacing/20`); Impact 32/24 (`spacing/responsive/xs`) | Compact 16->20 |
| **Citation name** | 18/24 (Compact) or 20/28 (Impact), 600 | `body/sm/strong` 16/24, 700 | Smaller name |
| **Citation title** | 18/24 | `body/base/regular` 18/28 desktop, 16/24 mobile | Line height 24->28 |
| **Impact mobile size** | 37.8/41.6 (fluid, not whole pixels) | `editorial/xl/strong` 29/32 on mobile | Snap to 29/32 |
