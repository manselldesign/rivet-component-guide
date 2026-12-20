# Hero – Feature

## What it is
The large banner at the top of a major page, with a wide headline and intro above a large photo, that sets the tone and points to the next step.

- Campus or school home pages
- Campaign landing pages
- Campus visit pages
- Major initiative or announcement pages

## When to use it
- At the top of a major landing page, like a campus, school or campaign home page
- When the photo is as important as the message, like a campus scene for a visit page
- When you have a wide photo that still reads well when cropped

## When not to use it
- More than once on a page
- On detail pages, like a news story or event. Start with a simple page title instead
- When the photo is small or only supporting. Use Hero – Split instead
- Without a strong photo. Use a hero without an image instead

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
- **Headline:** Under 40 characters
- **Intro:** One short paragraph
- **List hub:** No more than 5 links
- **Buttons:** Start with a verb, like "Plan a visit" or "Apply now"
- **Alt text:** Say what the photo shows, like "Students crossing Dunn Meadow in fall"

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

**Shared rules**

- **Background:** `background/default`
- **Container:** centered 1488px content container. Side padding is the page gutter, so content lines up with the page's main content
- **Max widths:** headline 950px, body `layout/reading-width` (800px)
- **Buttons:** primary `rvt-link` Strong, Large, comes first; secondary is Normal with a `border/accent` border
- **Photos:** keep their shape at any width: 2:1 Desktop, 3:2 Mobile
- **List hub:** `rvt-list-hub` (Single list hub, Compact, Breakpoint matching the hero)
- **Mobile:** one column. Buttons stack, size to their labels and align left
- **Fluid type:** text with a smaller Mobile size scales smoothly from its Mobile size at 375px to its Desktop size at 1024px+. Whole pixels; line heights snap to the 4px grid

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/md` bottom (40px) | `spacing/responsive/md` top and bottom (32px) |
| Text row padding | `spacing/responsive/5xl` top (128px), `spacing/responsive/3xl` left and right (80px), `spacing/responsive/lg` bottom (48px) | `spacing/24` left and right on each block (24px) |
| Text row layout | Two rows. Metadata and headline span the full width (headline up to 950px), so short headlines stay on one line and long ones break evenly. Below them, the body sits on the left and the buttons on the right, aligned to the bottom of the body, at least `spacing/responsive/2xl` (64px) apart. Under 920px of room, the buttons move under the body, left aligned. With no body, the buttons sit under the headline, left aligned, `spacing/24` above (24px) | Stacked |
| Metadata | `tag/md/caps` (14 / 20px, weight 350, Roboto Mono, `font/tracking/xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline | `display/xl/caps` (54 / 56px, weight 825, width 100% `font/width/normal`, `(code) font/axes/display-caps`, uppercase), `text/brand`. Fluid: 36px at 375px of hero width to 54px at 1024px or wider, always a whole pixel; line height is 1.04 times the size, snapped to the 4px grid (36 / 36, 45 / 48, 54 / 56px) | `display/xl/caps` (36 / 36px) at 375px |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`; `spacing/24` above (24px). Fluid with the headline: 16px at 375px of hero width to 18px at 1024px or wider, always a whole pixel (16 / 24, 17 / 24, 18 / 28px) | `body/base/regular` (16 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side. Beside the body they line up with its bottom edge (no extra space above); under the body (narrow screens), `spacing/responsive/lg` above (48px); with no body, `spacing/24` below the headline (24px); `spacing/16` gap (16px); `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photo, without list hub | Full width inside `spacing/responsive/3xl` left and right (80px), 2:1 | `spacing/responsive/xs` above (24px), full width, 3:2 |
| Photo, with list hub | Right side, `spacing/responsive/3xl` right (80px), 2:1 | Same as without |
| List hub | Left of the photo, aligned to its bottom; `spacing/responsive/md` right (40px). The photo takes 986 of 1440 parts of the width, the list hub the rest. With less than 900px of room it moves under the photo, as on Mobile | Below the photo, `spacing/8` gap plus `spacing/responsive/xs` top padding (32px total) |
| List hub title | `tag/sm/caps` (12 / 16px, Roboto Mono, `font/tracking/xl`), `text/brand`; `spacing/8` below (8px) | Same |
| List hub items | 1px `border/default` rule above every item (one line, never doubled), no rule below the last item; `spacing/12` top and bottom (12px), the last item `spacing/12` top only (12px). `rvt-arrow-right-12` (12px, `icon/strong`) in a 16 x 24px slot, `spacing/4` to the title; title `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/strong` | Same |
| List hub hover | Title `text/accent` with an underline, arrow `icon/accent`, 150ms | Same |

### Desktop and mobile
- **Desktop:** Headline across the full width, intro below it with the buttons on the right, photo below
- **Mobile:** Everything stacks: text, buttons, photo, then the list hub

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/hero/hero-feature) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Eyebrow** | Mono 14/16, 1.68px tracking; shrinks to 12.2px on mobile | `tag/md/caps` 14/20, 2px tracking, 14px at every width | Line height 20, fixed size, 2px tracking |
| **Mobile type** | Fluid sizes that land on fractions (e.g. title 30.9/34.0, intro 16.2/24.4) | Whole-pixel mobile sizes from each text style (e.g. 29/32, 16/24) | Snap fluid type to whole pixels / the design's mobile sizes |
| **Buttons** | 40px action links | Link Size=Xl, 48px | Use 48px links in every hero |
| **Title to intro** | 20px | 24px (`spacing/24`); Callout 16px (`spacing/16`) | Change per hero |
| **Headline mobile** | 37.8/41.6 | `display/xl/caps` 36/36 | Snap to 36/36 |
| **Buttons placement** | Beside the intro, 32px gap | Beside the intro, 64px gap (`spacing/responsive/2xl`), 24px above | Gap 32->64 |
| **Image** | 841x420 block | Full-width 2:1 image (1440x720) with 80px sides (`spacing/responsive/3xl`) | To confirm image layout |

Already matching: 54/56 825 caps headline, 18/28 intro.
