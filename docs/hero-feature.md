# Hero – Feature

## What it is
A feature hero is the large banner at the top of a page, with a wide headline and intro above a large photo. It sets the tone for the page and points people to their next step.

- Campus or school home pages
- Campaign landing pages
- Campus visit pages
- Major initiative or announcement pages

## When to use it
- Use it at the top of a major landing page, like a campus, school or campaign home page
- Use it when the photo is as important as the message, like a campus scene for a visit page
- Use it when you have a wide photo that still reads well when cropped

## When not to use it
- Don't use it more than once on a page
- Don't use it on detail pages, like a news story or event. Start with a simple page title instead
- Don't use it when the photo is small or only supporting. Use Hero – Split instead
- Don't use it without a strong photo. Use a hero without an image instead

## Types

### List hub
- **With list hub:** Adds a short list of links beside the photo, like "On this page". Use it when people need to jump to a few key sections, like Admissions, Tuition and Visit
- **Without list hub:** The photo runs the full width. Use it when the page has one main path

### Optional parts
- **Metadata:** A short label above the headline, like the school or section name
- **Body:** One or two sentences of intro
- **Buttons:** Leave them out when the list hub already covers the next steps
- **Second button:** Add it only when there's a real second action

## Writing tips
- Keep headlines under 40 characters
- Keep the intro to one short paragraph
- Use no more than 5 links in the list hub
- Start buttons with a verb, like "Plan a visit" or "Apply now"
- Write alt text that says what the photo shows, like "Students crossing Dunn Meadow in fall"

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

Shared rules: background `background/default`. The left and right outer padding is the page's layout gutter: the hero's content always lines up flush left with the main content of the page. Content sits in the same centered 1392px content container as the page layouts (full-width pages, no side nav). Headline max width 950px; body max width `layout/reading-width` (800px). Primary button is `rvt-link` (Style Strong, Size Extra-large); secondary is Style Normal with a `border/accent` border. The Strong button comes first. Photos keep their shape at any width: 2:1 on Desktop, 3:2 on Mobile. Mobile stacks everything in one column; buttons stack, size to their labels and line up on the left. The list hub is `rvt-list-hub` (Layout Single List Hub, Size Compact, Breakpoint matching the hero). Type is fluid, the same as on every hero: any text with a smaller Mobile size scales with the hero's width in a straight line, from its Mobile size at 375px to its Desktop size at 1024px or wider. Sizes are always whole pixels and line heights snap to the 4px grid.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/md` bottom (40px) | `spacing/responsive/md` top and bottom (32px) |
| Text row padding | `spacing/responsive/5xl` top (128px), `spacing/responsive/3xl` left and right (80px), `spacing/responsive/lg` bottom (48px) | `spacing/24` left and right on each block (24px) |
| Text row layout | Two rows. Metadata and headline span the full width (headline up to 950px), so short headlines stay on one line and long ones break evenly. Below them, the body sits on the left and the buttons on the right, aligned to the bottom of the body, at least `spacing/responsive/2xl` (64px) apart. Under 920px of room, the buttons move under the body, left aligned. With no body, the buttons sit under the headline, left aligned, `spacing/24` above (24px) | Stacked |
| Metadata | `tag/md/caps` (14 / 20px, weight 350, Roboto Mono, `--rvt-font-tracking-xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline | `display/xl/caps` (54 / 56px, weight 825, width 100% `--rvt-font-width-normal`, `--rvt-font-axes-display-caps`, uppercase), `text/brand`. Fluid: 36px at 375px of hero width to 54px at 1024px or wider, always a whole pixel; line height is 1.04 times the size, snapped to the 4px grid (36 / 36, 45 / 48, 54 / 56px) | `display/xl/caps` (36 / 36px) at 375px |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`; `spacing/24` above (24px). Fluid with the headline: 16px at 375px of hero width to 18px at 1024px or wider, always a whole pixel (16 / 24, 17 / 24, 18 / 28px) | `body/base/regular` (16 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side. Beside the body they line up with its bottom edge (no extra space above); under the body (narrow screens), `spacing/responsive/lg` above (48px); with no body, `spacing/24` below the headline (24px); `spacing/16` gap (16px); `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photo, without list hub | Full width inside `spacing/responsive/3xl` left and right (80px), 2:1 | `spacing/responsive/xs` above (24px), full width, 3:2 |
| Photo, with list hub | Right side, `spacing/responsive/3xl` right (80px), 2:1 | Same as without |
| List hub | Left of the photo, aligned to its bottom; `spacing/responsive/md` right (40px). The photo takes 986 of 1440 parts of the width, the list hub the rest. With less than 900px of room it moves under the photo, as on Mobile | Below the photo, `spacing/8` gap plus `spacing/responsive/xs` top padding (32px total) |
| List hub title | `tag/sm/caps` (12 / 16px, Roboto Mono, `--rvt-font-tracking-xl`), `text/brand`; `spacing/8` below (8px) | Same |
| List hub items | 1px `border/default` rule above every item (one line, never doubled), no rule below the last item; `spacing/12` top and bottom (12px), the last item `spacing/12` top only (12px). `rvt-arrow-right-12` (12px, `icon/strong`) in a 16 x 24px slot, `spacing/4` to the title; title `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/strong` | Same |
| List hub hover | Title `text/accent` with an underline, arrow `icon/accent`, 150ms | Same |

### Desktop and mobile
- **Desktop:** Headline across the full width, intro below it with the buttons on the right, photo below
- **Mobile:** Everything stacks: text, buttons, photo, then the list hub

