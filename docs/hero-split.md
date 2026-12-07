# Hero – Split

## What it is
A split hero is the large banner at the top of a page, with the headline and intro on one side and a photo on the other. It tells people right away what the page is about and where to go next.

- School or department home pages
- Degree program landing pages
- Office or service landing pages
- Research center home pages

## When to use it
- Use it at the top of a landing page, like a school, department or program home page
- Use it when you have a strong photo that supports the page's main message

## When not to use it
- Don't use it more than once on a page
- Don't use it on detail pages, like a news story or event. Start with a simple page title instead
- Don't use it without a good photo. Use a hero without an image instead

## Types

### List hub
- **With list hub:** Adds a short list of links under the intro, like "On this page". Use it when people need to jump to a few key sections, like Admissions, Tuition and Visit
- **Without list hub:** Headline, intro and buttons only. Use it when the page has one main path

### Optional parts
- **Metadata:** A short label above the headline, like the school or section name
- **Body:** One or two sentences of intro
- **Buttons:** Leave them out when the list hub already covers the next steps
- **Second button:** Add it only when there's a real second action

## Writing tips
- Keep headlines under 40 characters
- Keep the intro to one short paragraph
- Use no more than 5 links in the list hub
- Keep list hub links to a few words each, like "Tuition and aid"
- Start buttons with a verb, like "Apply now" or "Schedule a visit"
- Pick a photo that still works when it's cropped on mobile

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title is the page's one `h1`
- **Content:** The photo has alt text, or is decorative when it only sets the mood
- **Developer:** The "On this page" list is a `nav` with a label, and its links jump to real headings
- **Developer:** On phones, the reading order matches the visual order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Shared rules: background `background/default`. The left and right outer padding is the page's layout gutter: the hero's content always lines up flush left with the main content of the page, and the photo lines up with its right edge. Content sits in the same centered 1392px content container as the page layouts (full-width pages, no side nav). Body max width `layout/reading-width` (800px). Primary button is `rvt-link` (Style Strong, Size Extra-large); secondary is Style Normal with a `border/accent` border. The Strong button comes first: on the left on Desktop, on top on Mobile (the marketing exception to the Button order rule). Photos keep their shape at any width and crop to fit. Mobile stacks everything in one column; buttons stack, size to their labels and line up on the left. The list hub is `rvt-list-hub` (Layout Single List Hub, Size Compact, Breakpoint matching the hero). Type is fluid, the same as on every hero: any text with a smaller Mobile size scales with the hero's width in a straight line, from its Mobile size at 375px to its Desktop size at 1024px or wider. Sizes are always whole pixels and line heights snap to the 4px grid.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | None of its own (the side padding is the page gutter) | `spacing/responsive/md` top and bottom (32px); `spacing/24` left and right on each block (24px) |
| Columns | Text on the left, photo on the right, `spacing/responsive/lg` between them (48px). The text column and the photo column (with its `spacing/responsive/2xl` left padding) share the width 672 : 720, so at 1440px the text column is 672px and the photo 656px | One column: text, buttons, photo, then the list hub |
| Text column, with list hub | Text sits at the bottom of the column, `spacing/responsive/4xl` top (96px); the list hub follows | Stacked |
| Text column, without list hub | Text is centered in the column, `spacing/responsive/lg` top and bottom (48px) | Stacked |
| Metadata | `tag/md/caps` (14 / 20px, weight 350, Roboto Mono, `--rvt-font-tracking-xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline | `display/lg/caps` (48 / 52px, weight 825, width 100% `--rvt-font-width-normal`, `--rvt-font-axes-display-caps`, uppercase), `text/brand`. Fluid: 29px at 375px of hero width to 48px at 1024px or wider, always a whole pixel; line height is 1.08 times the size, snapped to the 4px grid (29 / 32, 38 / 40, 48 / 52px) | `display/lg/caps` (29 / 32px) at 375px |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`; `spacing/24` above (24px). Fluid with the headline: 16px at 375px of hero width to 18px at 1024px or wider, always a whole pixel (16 / 24, 17 / 24, 18 / 28px) | `body/base/regular` (16 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side, `spacing/responsive/lg` above (48px), `spacing/16` gap (16px), wrapping when the column is narrow; `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photo | 4:5. `spacing/responsive/md` top and bottom (40px), `spacing/responsive/2xl` left (64px). Sits at the bottom with list hub, centered without. The photo sets the hero's height | `spacing/responsive/xs` above (24px), full width, 4:5 |
| List hub | Under the text, `spacing/responsive/2xl` above (64px), `spacing/responsive/xs` below (32px), full width of the text column | Below the photo, `spacing/8` gap plus `spacing/responsive/xs` top padding (32px total) |
| List hub title | `tag/sm/caps` (12 / 16px, Roboto Mono, `--rvt-font-tracking-xl`), `text/brand`; `spacing/8` below (8px) | Same |
| List hub items | 1px `border/default` rule above every item (one line, never doubled), no rule below the last item; `spacing/12` top and bottom (12px), the last item `spacing/12` top only (12px). `rvt-arrow-right-12` (12px, `icon/strong`) in a 16 x 24px slot, `spacing/4` to the title; title `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/strong` | Same |
| List hub hover | Title `text/accent` with an underline, arrow `icon/accent`, 150ms | Same |

### Desktop and mobile
- **Desktop:** Text on the left, photo on the right
- **Mobile:** Everything stacks: text, buttons, photo, then the list hub

