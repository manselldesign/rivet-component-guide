# Card-feature

## What it is
A large doorway to a topic, like "Types of financial aid" or "Mental health support", that opens a page with more cards.

- Top-level topics on a landing page
- Student support areas, like health and wellness
- Types of financial aid or scholarships
- Colleges or schools on a campus home page

## When to use it
- On a landing page to show the main topics in a section
- When each topic leads to its own page of options
- Give a few key topics more weight than a list of links

## When not to use it
- One item, like a single scholarship or service. Use the Default card instead
- Events, news, people or offices. Use the Event, News, Profile or Contact card instead
- Feature and Default cards in the same row. They sit on different levels

## Types

### Layout
- **Image:** When a photo helps people recognize the topic, like a residence hall for housing
- **Sticker:** When you don't have a good photo. An illustration sits on a light block
- **Plain:** Simple topic lists where pictures would slow people down

### Orientation
- **Vertical:** In grids of two to three cards across
- **Horizontal:** One or two big topics in the main column. It stays side by side down to a 520px-wide card (tablets and pages with a side menu) and stacks to vertical only on phones

### Theme
The card always uses the opposite color of its section, so it stands out. It switches on its own when the section's theme changes:
- **Light section:** crimson card with white text
- **Crimson section:** white card with a crimson title
- **Dark section:** near-black card

In a grid, feature cards sit close together (4px apart), so the row reads as one block of choices.

> [!default] Why feature cards look different
> Most card grids are rows of same-size cards, and a page full of them starts to blur together. Feature cards break that pattern on purpose:
> - **Opposite color:** a crimson card on a light page pulls the eye, so the main topics stand out from Default cards
> - **Dynamic grid:** mixes one wide card with tall ones, so a short row of big topics doesn't read like another list
>
> Use All vertical on pages that are mostly cards, like a Card grid page, so the cards line up evenly.

### Grid layout
- **Dynamic:** Up to 4 cards. The first card runs wide across the top and the rest sit below it, tall. With 2 cards, both run wide. Suggested for Index pages
- **All vertical:** Up to 12 same-size cards in even rows. Suggested for Card grid pages

### Optional parts
- **Badge:** One short label, like "New"
- **Eyebrow:** A small tag above the title, like the section name
- **Description:** One or two sentences on what people will find
- **Arrow:** Shows the card leads somewhere. Keep it on unless the design calls for a quieter card

## How they work together

A financial aid section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Financial aid landing page | Topics: Scholarships, Grants, Loans, Work-study | Feature |
| Scholarships page | Scholarships: Hoosier Promise, 21st Century Scholars, Departmental awards | Default |
| Scholarships page | An upcoming FAFSA help session | Event |
| Scholarships page | Financial aid advisors by campus | Profile |
| Scholarships page | The Office of Student Financial Services' address, phone and hours | Contact |
| Scholarships page | A story about this year's scholarship recipients | News |

Program sections work the same way. "Health sciences" is a Feature card, and each program inside it is a Default card.

## Writing tips
- **Title:** Name the topic, not the action: "Scholarships", not "Find scholarships"
- **Length:** A few words, so the title fits on one or two lines
- **Description:** Say what readers will find on the next page

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast in Light, Dark and Crimson, including text over the image
- **Content:** Titles name the topic on their own, like "Areas of study"
- **Content:** Photos have alt text. Stickers are decorative
- **Developer:** The whole card is one link, named by its title
- **Developer:** The focus ring shows around the whole card

---

## Developer spec checklist

Shared rules: the card takes the opposite surface of its section (see Color tokens below). No radius, no shadow, no border or stroke in any theme. The whole card is one link. Horizontal cards stack like Vertical on Mobile. Images and sticker blocks run edge to edge, outside the content padding.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card surface | `component/card-feature/background` | Same |
| Image (Vertical) | Full width, 3:2, at the top | Same |
| Image (Horizontal) | Fills its column edge to edge (`object-fit: cover`, focal point from the image focus setting). The column is at least 650:467 tall; when the text runs longer, the card grows and the picture crops taller to match | Stacks like Vertical on phones |
| Sticker block (Vertical) | Full width, 3:2, `component/card/sticker-background`, 148px sticker in `color/brand/main` centered. Same in every theme | Same, 118px sticker |
| Sticker block (Horizontal) | 466 × 311px, as tall as the card, `component/card/sticker-background`, 154px sticker centered | Stacks like Vertical |
| Content padding | `spacing/24` all sides (24px), Vertical and Horizontal | `spacing/24` all sides (24px) |
| Text padding (Horizontal) | `spacing/48` above and below the text, `spacing/24` on the sides; text centered beside the picture | Same while side by side |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), 1px `border/ring` outside, `spacing/16` below | Same |
| Eyebrow | `tag/sm/caps` (12 / 16px, weight 350, uppercase, 2px tracking `font/tracking/xl`), `component/card-feature/title`, `spacing/4` below | Same |
| Title | `display/2xs/strong` (weight 700, width 110% `font/width/semi-expanded`), `component/card-feature/title`. Fluid: sized by the width of its own text column (the body's content box, a container), not the window. 20 / 24px at 320px or less, 23 / 28px at 400px or more, whole pixels in between; line height snaps to the 4px grid | Same rule: most phone cards land on 20 / 24px |
| Horizontal width rules | Decided by the card's own width (container query), not the window. 832px or wider: picture column 46.4286% (up to 650px), at least 650:467 tall. 520 to 831px: picture column 40%, at least square, 118px sticker. Under 520px: stacks like Vertical, picture on top at 3:2. The title size follows the fluid title rule | Same |
| In a grid | Grid layout (set on the card grid, not the card): **Dynamic** sets each card's orientation from the card count; **All vertical** keeps every card Vertical. See [Section intro – Default](#section-intro-default) | One card per row |
| Description | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `component/card-feature/text`, `spacing/12` (12px) above | Same as Desktop |
| Description (Horizontal) | Up to 750px wide | Stacks like Vertical |
| Arrow box | `spacing/responsive/md` (40 × 40px) in the bottom-right corner, outside the text flow, 1px `component/card-feature/arrow-border` on top and left, 16px `rvt-arrow-right` in `component/card-feature/title` centered. Decorative | 32 × 32px |
| Arrow box clearance | The last text block (description, or the title if there is none) stops `spacing/8` before the arrow box: `spacing/24` (24px) in from the right padding edge. Long words wrap | Same |
| Hover | When the pointer is anywhere on the card: the title keeps its color and gets the standard underline (2px, at the font's own underline position, no offset), and the arrow box fills with `component/card-feature/arrow-background-hover`. Instant, no transition. The arrow color and the lines stay as they are | Same |
| Focus | 2px `border/accent-strong` ring 2px outside the card (`focus-ring-offset`) | Same |
| In a card grid | `spacing/4` (4px) between cards, rows and columns. Other card types keep `spacing/16` | Same |

### Color tokens

One set of tokens, with a value for each theme. The theme class on the section (`.rvt-theme-light`, `.rvt-theme-dark`, `.rvt-theme-crimson`) picks the value, so the card needs no theme rules of its own.

| Token | Used for | Light | Dark | Crimson |
| --- | --- | --- | --- | --- |
| `component/card-feature/background` | Card surface | `color/brand/main` #990000 | `color/base/dark` #14181a | `color/base/ultra-light` #ffffff |
| `component/card-feature/title` | Eyebrow, title, arrow icon | `color/base/ultra-light` #ffffff | `color/base/ultra-light` #ffffff | `color/brand/main` #990000 |
| `component/card-feature/text` | Description | `color/base/ultra-light` #ffffff | `color/base/ultra-light` #ffffff | `color/base/body` #343c42 |
| `component/card-feature/arrow-border` | Arrow box lines (match the page background) | `color/base/ultra-light` #ffffff | `color/base/main` #1f2528 | `color/brand/main` #990000 |
| `component/card-feature/arrow-background-hover` | Arrow box fill on hover | `color/brand/dark` #6d0808 | `color/base/ultra-dark` #000000 | `color/brand/ultra-light` #fdfaf7 |
| `component/card/sticker-background` | Sticker block (unchanged) | `color/brand/extra-light` #faf6ef | Same | Same |

Contrast: every text color passes WCAG 2.1 AA on its card surface (white on #990000 is 8.3:1, white on #14181a is 18:1, #990000 on white is 8.3:1, #343c42 on white is 11:1).

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card/card-feature) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Card fill** | White with #edddc4 border | Crimson #990000 (`component/card-feature/background`, not in Rivet core yet), no border | Biggest visual gap: make the card crimson |
| **Text colors** | Eyebrow/title #990000, body #343c42 | Title/eyebrow `component/card-feature/title`, body `component/card-feature/text` (light on crimson) | Swap to card-feature tokens |
| **Body padding** | 40px (32 mobile) | 24px (`spacing/24`) | Reduce |
| **Eyebrow** | 12/16 mono, sandbox tracking | `tag/sm/caps` 12/16, 2px tracking, caps | Uppercase + 2px |
| **Title** | 26/28, 750, 87.5%; mobile 20.6/24.4 | `display/2xs/strong` 23/28 desktop, 20/24 mobile, 700, width 100% (not in Rivet core yet) | 23/28, weight 700, width 100%; whole-pixel mobile size |
| **Title to description** | 20px | 12px (`spacing/12`), description has 24px right padding | Reduce |
| **Arrow** | inline after title, 8px gap | 40x40 corner box, 8px padding, 1px left+top border (`component/card-feature/arrow-border`) | Move arrow to the corner box |
| **Default orientation** | Horizontal 50/50 split | Vertical: 3:2 image on top, 444px card | Make vertical the default |
