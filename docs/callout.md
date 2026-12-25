# Callout

## What it is
A highlighted box for one thing on a page, like a deadline, a featured program or a contact, with a sticker or photo and up to two links.

- Point to one next step, like registering for orientation
- Feature a person, like a department contact
- Highlight an upcoming deadline
- Break up a long page with one key message

## When to use it
- Point readers to one important next step, like registering for orientation
- Feature a person, like a department contact or a faculty spotlight
- Break up a long page with one key message

## When not to use it
- Urgent warnings or errors. Use an alert instead
- Several callouts in a row. Pick the one that matters most
- A list of items. Use cards or a list instead

## Types

### Tone
- **Strong:** Filled cream background. Use for the most important message on the page
- **Normal:** White background with a thin border. Use for supporting messages

### Layout
- **Sticker:** An illustration. Use for general messages, like "Applications are open"
- **Avatar:** A person's photo. Use when the message is about someone, like "Meet your advisor"

### Orientation
- **Horizontal:** Picture beside the text. Use in wide areas of the page
- **Vertical:** Picture above the text. Use in narrower columns

## Writing tips
- **Title:** Under 40 characters
- **Description:** One or two short sentences
- **Tag:** The small label above the title. Use a category, like "Admissions" or "Event"
- **Links:** Say where they go, like "View the schedule". Avoid "Learn more"
- **Alt text:** Describe photos unless they're only decorative

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The callout rises into place once, as it scrolls into view. Proposed until the IU accessibility review.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| What moves | The whole callout (sticker or photo, text and button) rises as one block |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, links and the border pass contrast in Light, Dark and Crimson, in both tones
- **Content:** The title says the key message on its own
- **Content:** Stickers are decorative. Avatars have alt text with the person's name
- **Developer:** The title sits in the page's heading order
- **Developer:** Buttons stack on phones without changing their order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

In a page layout: the callout has no outside space and is an open component. It has no theme setting of its own: it follows the page theme. On a Crimson page the box keeps its own darker fill inside the crimson.

### Desktop and mobile
- **Desktop:** Use on larger screens
- **Mobile:** Use on phones. Everything stacks and the buttons stack, each sized to its label

### Layout by device

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/responsive/3xl` (80px) all sides | `spacing/responsive/xs` (24px) top and sides, `spacing/responsive/md` (32px) bottom |
| Sticker | 80px, Crimson, with container | 64px, Crimson, with container |
| Avatar | `rvt-avatar` 80px, same size as the sticker | `rvt-avatar` 64px, same size as the sticker |
| Media-to-text gap | Horizontal: `spacing/responsive/xs` (32px). Vertical: `spacing/24` (24px) | `spacing/20` (20px) |
| Text column offset (Horizontal only) | `spacing/8` above | None |
| Eyebrow (tag) | `tag/sm/caps` (12 / 16px), `font/tracking/xl` (2px), `spacing/4` below | Same |
| Title | `display/sm/strong` (29 / 36px, weight 700, width 100% `font/width/normal`), tracking `font/tracking/tight` (−0.5px) | `display/sm/strong` (23 / 28px) |
| Description | `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `spacing/12` (12px) above, max width `layout/reading-width` (800px) | Same |
| Button row | `spacing/responsive/xs` (32px) above | `spacing/responsive/xs` (24px on Mobile) above |
| Buttons | `rvt-link` Normal, Large, side by side, `spacing/16` gap | Stacked, each button hugs its label, left aligned, `spacing/16` gap |
| Optional parts | Eyebrow, description, primary and secondary button can each be hidden | Same |

### Color by tone

| Element | Strong | Normal |
| --- | --- | --- |
| Background | `background/strong` | `background/default` |
| Border | None | `border/default` (1px) |
| Corner radius | 0 | 0 |
| Eyebrow and title | `text/brand` | `text/brand` |
| Description | `text/brand` | `text/default` |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/callout) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Inner padding** | 64px all sides; 24px on mobile | 80px desktop (`spacing/responsive/3xl`, not in Rivet core yet); mobile 24px top/sides, 32px bottom | Increase; add responsive token |
| **Width** | Inner box max 75% of the row, centred, border on the full row | Vertical: box 950px wide at most, text max 850px. Horizontal: fills the content width | Replace the 75% rule with the 950px box (Vertical) and full content width (Horizontal) |
| **Sticker size** | 64px | 80px desktop, 64px mobile | Larger sticker on desktop |
| **Sticker to text** | 32px | Vertical: 24px (`spacing/24`), 20px mobile; Horizontal: 32px (`spacing/responsive/xs`) | Use 24px when stacked |
| **Eyebrow to title** | 8px | 4px (`spacing/4`) | Reduce |
| **Title** | 29/32, weight 750 | `display/sm/strong` 29/36 desktop, 23/28 mobile, 700, −0.5px tracking | Weight 700, line height 36, scales on mobile |
| **Title to description** | 16px | 12px (`spacing/12`) | Reduce |
| **Description to buttons** | 32px + 16px paragraph margin = 48px | 32px desktop, 24px mobile (`spacing/responsive/xs`) | Remove paragraph bottom margin |
| **Buttons** | 40px tall action links | Large link, 48px tall, 16px sides | Use the 48px link |
