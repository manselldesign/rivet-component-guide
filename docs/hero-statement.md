# Hero – Statement

## What it is
A statement hero opens a page with a bold headline and one to three large photos. It sets the tone with a strong visual first impression, and can add a card that highlights one thing, like an upcoming deadline.

- School or college home pages
- Campaign or brand pages
- Admissions landing pages
- Anniversary or milestone pages

## When to use it
- Use it at the top of landing pages that need a strong visual opening, like a school home page or a campaign page
- Use it when you have great photos that show the people and places behind the message

## When not to use it
- Don't use it on most everyday pages. Use Hero – Callout instead
- Don't use it to introduce a person. Use Hero – Profile instead
- Don't use it without strong photos
- Don't use more than one hero on a page

## Types

### Layout
- **Single image:** One wide photo. Use it when one image tells the story, like a campus landmark
- **Double image:** Two square photos side by side. Use it to pair two related moments, like a lab and a classroom
- **Triple image:** Three square photos. Use it to show range, like students, faculty and campus

### Optional parts
- **Metadata:** A short label above the headline, like the school or campaign name
- **Body:** One short paragraph of intro
- **Buttons:** Leave them out when the page has no clear next step
- **Second button:** Add it only when there's a real second action
- **Card:** Leave it out when there's nothing timely to feature

## Writing tips
- Keep the headline short and bold, a few words that state the big idea
- Keep the intro to one or two sentences
- Start buttons with a verb, like "Explore programs" or "Give now"
- Pick photos that still work when cropped to a square on mobile
- Write alt text that says what the photo shows, not "image of"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, buttons and the card pass contrast in Light, Dark and Crimson
- **Content:** The title is the page's one `h1`
- **Content:** Each photo has alt text, or is decorative when it only sets the mood
- **Developer:** The card comes after the title and body in reading order
- **Developer:** On phones, the reading order matches the visual order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Shared rules: background `background/default`, no rule. The left and right outer padding is the page's layout gutter (`spacing/24` Desktop, `spacing/16` Mobile): the hero's content lines up with the main content of the page, in the same centered 1392px content container as the page layouts (full-width pages, no side nav). Text, buttons and metadata are centered. Primary button is `rvt-link` (Style Strong, Size Extra-large); secondary is Style Normal with a `border/accent` border. The Strong button comes first: on the left on Desktop, on top on Mobile. Photos keep their shape at any width and crop to fit, with `spacing/8` between them (8px). The card is `_rvt-hero-statement-card`: `component/hero/background`, `shadow/sm`, the whole card is the link. Type is fluid, the same as on every hero: any text with a smaller Mobile size scales with the hero's width in a straight line, from its Mobile size at 375px to its Desktop size at 1024px or wider. Sizes are always whole pixels and line heights snap to the 4px grid.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/md` bottom (40px); no top padding (the text block has its own) | `spacing/responsive/md` top and bottom (32px); `spacing/24` left and right on each block (24px) |
| Text block | Centered, `spacing/responsive/5xl` top (128px), `spacing/responsive/lg` bottom (48px) | Centered, starts at the top padding |
| Metadata | `tag/md/caps` (14 / 20px, weight 350, Roboto Mono, `--rvt-font-tracking-xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline | `display/2xl/caps` (68 / 70px, `type/size/36-68`, `type/line-height/36-70`, weight 825, width 100% `--rvt-font-width-normal`, `--rvt-font-axes-display-caps`, uppercase), `text/brand`, full width. Fluid: 36px at 375px of hero width to 68px at 1024px or wider, always a whole pixel; line height is 1.03 times the size, rounded down to an even pixel (36 / 36, 52 / 52, 68 / 70px) | `display/2xl/caps` (36 / 36px) at 375px |
| Body | `body/md/regular` (20 / 28px, `type/size/18-20`, `type/line-height/28`, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, max width `layout/reading-width` (800px), centered; `spacing/24` above (24px). Fluid: 18px at 375px of hero width to 20px at 1024px or wider, always a whole pixel (18 / 24, 19 / 28, 20 / 28px). Larger than Hero – Feature and Hero – Split on purpose | `body/md/regular` (18 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side and centered, `spacing/responsive/lg` above (48px), `spacing/16` gap (16px), wrapping when there isn't room; `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Side by side and centered when both fit on one line, otherwise they wrap and stack; each button hugs its label, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photos, Single | One photo, 2:1, full width | `spacing/responsive/xs` above (24px); one photo, 8:5, full width |
| Photos, Double | Two squares side by side, sharing the width | `spacing/responsive/xs` above (24px); two squares side by side |
| Photos, Triple | Three squares side by side, sharing the width | `spacing/responsive/xs` above (24px); two squares side by side, then one below at the same size, on the left |
| Card | 700px wide (never wider than the photos), overlapping the photos, lined up with their right and bottom edges; `spacing/16` padding all sides (16px) | Full width below the photos, `spacing/8` above (8px); `spacing/16` padding all sides (16px) |
| Card sticker | 48px megaphone sticker (Crimson, with container, the same in every theme), to the left of the text; `spacing/8` gap (8px); the text starts `spacing/4` lower (4px) | 48px megaphone, above the text; `spacing/8` below (8px) |
| Card tag | `tag/sm/regular` (12 / 16px, Roboto Mono, `--rvt-font-tracking-lg`), `text/on-brand-fixed`, 2px inset on the left to line up optically; `spacing/4` below (4px) | Same |
| Card title | `action/lg/strong` (16 / 24px, weight 600, width 110% `--rvt-font-width-semi-expanded`), `text/on-brand-fixed`, up to 3 lines | Same |
| Card arrow | `rvt-arrow-right-12` (12px), `icon/on-brand-fixed`, centered on the first line of the title; `spacing/16` gap (16px) | Same |
| Card hover | When the pointer is anywhere on the card: the title turns `component/hero/text-hover` with the browser's default underline. Instant, no transition. The whole card stays clickable | Same |
| Card focus | 2px `border/accent-strong` ring, 2px outside the card | Same |

### Desktop and mobile
- **Desktop:** Photos sit in a row below the text, and the card overlaps their bottom right corner
- **Mobile:** Everything stacks except the buttons, which stay side by side when they fit and stack when the labels are too long. Buttons are sized to their labels and the card sits below the photos

