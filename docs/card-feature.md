# Card-feature

## What it is
A feature card is a large doorway to a topic, like "Types of financial aid" or "Mental health support". Clicking it opens a page with more cards about that topic.

- Top-level topics on a landing page
- Student support areas, like health and wellness
- Types of financial aid or scholarships
- Colleges or schools on a campus home page

## When to use it
- Use it on a landing page to show the main topics in a section
- Use it when each topic leads to its own page of options
- Use it to give a few key topics more weight than a list of links

## When not to use it
- Don't use it for one item, like a single scholarship or service. Use the Default card instead
- Don't use it for events, news, people or offices. Use the Event, News, Profile or Contact card instead
- Don't mix Feature and Default cards in the same row. They sit on different levels

## Types

### Layout
- **Image:** Use it when a photo helps people recognize the topic, like a residence hall for housing
- **Sticker:** Use it when you don't have a good photo. An illustration sits on a light block
- **Plain:** Use it for simple topic lists where pictures would slow people down

### Orientation
- **Vertical:** Use it in grids of two to three cards across
- **Horizontal:** Use it for one or two big topics in the main column. It stacks to vertical on phones

### Theme
The card always uses the opposite color of the section it sits on, so it stands out. It changes by itself when the section's theme changes:
- **Light section:** crimson card with white text
- **Crimson section:** white card with a crimson title
- **Dark section:** near-black card with a white edge

In a grid, feature cards sit close together (4px apart), so the row reads as one block of choices.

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
- Name the topic, not the action: "Scholarships", not "Find scholarships"
- Keep titles to a few words so they fit on one or two lines
- Write the description from the reader's side: what they'll find on the next page

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast in Light, Dark and Crimson, including text over the image
- **Content:** Titles name the topic on their own, like "Areas of study"
- **Content:** Photos have alt text. Stickers are decorative
- **Developer:** The whole card is one link, named by its title
- **Developer:** The focus ring shows around the whole card

---

## Developer spec checklist

Shared rules: the card takes the opposite surface of its section (see Color tokens below). No radius, no shadow, no border on Light and Crimson; on Dark a 2px white edge sits outside the card. The whole card is one link. Horizontal cards stack like Vertical on Mobile. Images and sticker blocks run edge to edge, outside the content padding.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card surface | `component/card-feature/background` | Same |
| Edge | 2px `component/card-feature/edge` outside the card (shows on Dark only). Adds nothing to the size | Same |
| Image (Vertical) | Full width, 3:2, at the top | Same |
| Image (Horizontal) | 650 × 467px, on the left, text column centered beside it | Stacks like Vertical |
| Sticker block (Vertical) | Full width, 3:2, `component/card/sticker-background`, 148px sticker in `color/brand/main` centered. Same in every theme | Same, 118px sticker |
| Sticker block (Horizontal) | 466 × 311px, as tall as the card, `component/card/sticker-background`, 154px sticker centered | Stacks like Vertical |
| Content padding | `spacing/24` all sides (24px), Vertical and Horizontal | `spacing/24` all sides (24px) |
| Top badge | Strong badge, `heading/xs/strong` (14 / 20px), 1px `component/badge/ring` outside, `spacing/16` below | Same |
| Eyebrow | `tag/sm/caps` (12 / 16px, weight 350, uppercase, 2px tracking `--rvt-font-tracking-xl`), `component/card-feature/title`, `spacing/8` below | Same |
| Title | `display/2xs/strong` (23 / 28px, weight 700, width 110% `--rvt-font-width-semi-expanded`), `component/card-feature/title` | `display/2xs/strong` (20 / 24px) |
| Title (Horizontal, tablet) | Fluid, following the card's own width: 23 / 28px when the card is 832px or wider, shrinking in a straight line to 20 / 24px at 640px. Size is always a whole pixel; line height moves in 4px steps (24, 28px) | Stacks like Vertical |
| Description | `body/sm/regular` (16 / 24px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `component/card-feature/text`, `spacing/16` (16px) above | Same as Desktop |
| Description (Horizontal) | Up to 750px wide | Stacks like Vertical |
| Arrow box | `spacing/responsive/md` (40 × 40px) in the bottom-right corner, outside the text flow, 1px `component/card-feature/border` on top and left, 16px `rvt-arrow-right` in `component/card-feature/title` centered. Decorative | 32 × 32px |
| Arrow box clearance | The last text block (description, or the title if there is none) stops `spacing/8` before the arrow box: `spacing/24` (24px) in from the right padding edge. Long words wrap | Same |
| Hover | When the pointer is anywhere on the card: the title keeps its color and gets the standard underline (2px, at the font's own underline position, no offset), and the arrow box fills with `component/card-feature/hover`. Instant, no transition. The arrow color and the lines stay as they are | Same |
| Focus | 2px `border/accent-strong` ring right outside the card, no gap | Same |
| In a card grid | `spacing/4` (4px) between cards, rows and columns. Other card types keep `spacing/16` | Same |

### Color tokens

One set of tokens, with a value for each theme. The theme class on the section (`.rvt-theme-light`, `.rvt-theme-dark`, `.rvt-theme-crimson`) picks the value, so the card needs no theme rules of its own.

| Token | Used for | Light | Dark | Crimson |
| --- | --- | --- | --- | --- |
| `--rvt-component-card-feature-background` | Card surface | `color/brand/main` #990000 | `color/base/dark` #14181a | `color/base/ultra-light` #ffffff |
| `--rvt-component-card-feature-title` | Eyebrow, title, arrow icon | `color/base/ultra-light` #ffffff | `color/base/ultra-light` #ffffff | `color/brand/main` #990000 |
| `--rvt-component-card-feature-text` | Description | `color/base/ultra-light` #ffffff | `color/base/ultra-light` #ffffff | `color/base/body` #343c42 |
| `--rvt-component-card-feature-border` | Arrow box lines | `color/base/ultra-light` #ffffff | `color/base/ultra-light` #ffffff | `color/brand/main` #990000 |
| `--rvt-component-card-feature-hover` | Arrow box fill on hover | `color/brand/dark` #6d0808 | `color/base/main` #1f2528 | `color/brand/ultra-light` #fdfaf7 |
| `--rvt-component-card-feature-edge` | 2px edge outside the card | transparent | `color/base/ultra-light` #ffffff | transparent |
| `--rvt-component-card-sticker-background` | Sticker block (unchanged) | `color/brand/extra-light` #faf6ef | Same | Same |

Contrast: every text color passes WCAG 2.1 AA on its card surface (white on #990000 is 8.3:1, white on #14181a is 18:1, #990000 on white is 8.3:1, #343c42 on white is 11:1).
