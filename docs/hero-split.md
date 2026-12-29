# Hero – Split

## What it is
The large banner at the top of a landing page, with the headline and intro on one side and a photo on the other.

- School or department home pages
- Degree program landing pages
- Office or service landing pages
- Research center home pages

## When to use it
- At the top of a landing page, like a school, department or program home page
- When you have a strong photo that supports the page's main message

## When not to use it
- More than once on a page
- On detail pages, like a news story or event. Start with a simple page title instead
- Without a good photo. Use a hero without an image instead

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
- **Headline:** 40 characters or fewer. Long all-caps text is hard to read
- **Dashes:** No em dashes (—) in the headline. Use a comma or a period instead
- **Intro:** One short paragraph
- **List hub:** No more than 5 links
- **List hub links:** A few words each, like "Tuition and aid"
- **Buttons:** Start with a verb, like "Apply now" or "Schedule a visit"
- **Photo:** 4:5, 1440 × 1800px. Keep the main subject in the middle two-thirds: on some screens the photo trims its sides

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and buttons pass contrast in Light, Dark and Crimson
- **Content:** The title is the page's one `h1`
- **Content:** The photo has alt text, or is decorative when it only sets the mood
- **Developer:** The "On this page" list is a `nav` with a label, and its links jump to real headings
- **Developer:** On phones, the reading order matches the visual order

---

## Developer spec checklist

Reduced motion: hover and focus changes happen instantly. See [Motion](#motion) in Foundations.

Disabled: none. If a button or link has no page to go to yet, leave it out; never show it faded.

Long text: the headline wraps onto more lines and keeps its size, whatever its length; it is never cut off. Past 40 characters the CMS counter warns, but the page still saves. At 390px, up to 40 characters stays within 3 lines.

**Shared rules**

- **Background:** `background/default`
- **Container:** centered 1488px content container. Side padding is the page gutter, so content lines up with the page's main content. The photo lines up with the right edge
- **Max width:** body `layout/reading-width` (800px)
- **Buttons:** primary `rvt-link` Strong, Large, comes first (left on Desktop, top on Mobile; the marketing exception to the Button order rule); secondary is Normal with a `border/accent` border
- **Photo:** fills its column from top to bottom, at least 4:5. When the text column is taller, the photo grows to match and trims its sides (`object-fit: cover`, focal point `--image-focus`, top center by default)
- **List hub:** `rvt-list-hub` (Single list hub, Compact, Breakpoint matching the hero)
- **Mobile:** one column. Buttons stack, size to their labels and align left
- **Smooth scaling:** text with a smaller Mobile size scales smoothly from its Mobile size at 375px of hero width to its Desktop size at 1024px+. Whole pixels; line heights snap to the 4px grid. Spacing with a Mobile value glides the same way

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | None of its own (the side padding is the page gutter) | `spacing/responsive/md` top and bottom (32px); `spacing/24` left and right on each block (24px) |
| Columns | Text on the left, photo on the right: two equal columns, `spacing/responsive/2xl` between them (64px). At the 1536px container each column is 712px | One column: text, buttons, photo, then the list hub |
| Text column, with list hub | Text sits at the bottom of the column, `spacing/responsive/4xl` top (96px); the list hub follows | Stacked |
| Text column, without list hub | Text is centered in the column, `spacing/responsive/lg` top and bottom (48px) | Stacked |
| Metadata | `tag/md/caps` (14 / 20px, weight 375, Roboto Mono, `font/tracking/xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline | `display/xl/caps` (54 / 56px, weight 825, width 100% `font/width/normal`, `(code) font/axes/display-caps`, uppercase), `text/brand`. Fluid: 29px at 375px of hero width to 54px at 1024px or wider, always a whole pixel; line height equals the size, rounded up to the 4px grid (29 / 32, 42 / 44, 54 / 56px) | `display/xl/caps` (29 / 32px) at 375px |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`; `spacing/24` above (24px). Fluid with the headline: 16px at 375px of hero width to 18px at 1024px or wider, always a whole pixel (16 / 24, 17 / 24, 18 / 28px) | `body/base/regular` (16 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side, `spacing/responsive/lg` above (48px), `spacing/16` gap (16px), wrapping when the column is narrow; `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photo | Fills its column from the top of the hero to the bottom, no padding of its own. At least 4:5 (712 × 890px at the 1536px container); when the text column is taller, the photo grows to match and trims its sides. The taller column sets the hero's height | `spacing/responsive/md` above (32px). 4:5, up to 480px wide, left aligned; edge to edge when the hero is 480px or narrower |
| List hub | Under the text, `spacing/responsive/2xl` above (64px), `spacing/responsive/xs` below (32px), full width of the text column | Below the photo, `spacing/8` gap plus `spacing/responsive/xs` top padding (32px total) |
| List hub title | `tag/sm/caps` (12 / 16px, Roboto Mono, `font/tracking/xl`), `text/brand`; `spacing/8` below (8px) | Same |
| List hub items | 1px `border/default` rule above every item (one line, never doubled), no rule below the last item; `spacing/12` top and bottom (12px), the last item `spacing/12` top only (12px). `rvt-arrow-right-12` (12px, `icon-color/strong`) in a 16 x 24px slot, `spacing/4` to the title; title `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/strong` | Same |
| List hub hover | Title `text/accent` with an underline, arrow `icon-color/accent`, 150ms | Same |

### Desktop and mobile
- **Desktop:** Text on the left, photo on the right
- **Mobile:** Everything stacks: text, buttons, photo, then the list hub

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/hero/hero-split) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Eyebrow** | Mono 14/16, 1.68px tracking; shrinks to 12.2px on mobile | `tag/md/caps` 14/20, 2px tracking, 14px at every width | Line height 20, fixed size, 2px tracking |
| **Mobile type** | Fluid sizes that land on fractions (e.g. title 30.9/34.0, intro 16.2/24.4) | Whole-pixel mobile sizes from each text style (e.g. 29/32, 16/24) | Snap fluid type to whole pixels / the design's mobile sizes |
| **Buttons** | 40px action links | Large link, 48px | Use 48px links in every hero |
| **Title to intro** | 20px | 24px (`spacing/24`); Callout 16px (`spacing/16`) | Change per hero |
| **Headline** | 54/56 caps | `display/xl/caps` 54/56 (29/32 mobile) | Same desktop size as the sandbox and Hero – Feature; 29/32 on mobile |
| **Title to intro** | 20px | 24px | Increase |
| **Space above buttons** | 40px | 48px desktop, 36px mobile (`spacing/responsive/lg`) | Increase |
| **Image column** | 614x768, no padding | Two equal columns, 64px apart (`spacing/responsive/2xl`). The photo fills its column top to bottom, at least 4:5 (712x890 at the 1536px container), no padding | Equal columns; the photo fills the hero's height and trims its sides when the text is taller |
| **List hub option** | No example | Optional list hub under the buttons, 64px above | Add example |
