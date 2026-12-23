# Hero – Statement

## What it is
Opens a page with a bold headline and one to three large photos, plus an optional card for one timely thing, like a deadline.

- School or college home pages
- Campaign or brand pages
- Admissions landing pages
- Anniversary or milestone pages

## When to use it
- At the top of landing pages that need a strong visual opening, like a school home page or a campaign page
- When you have great photos that show the people and places behind the message

## When not to use it
- On most everyday pages. Use Hero – Callout instead
- To introduce a person. Use Hero – Profile instead
- Without strong photos
- More than one hero on a page

## Types

### Layout
- **Single image:** One wide photo. Use it when one image tells the story, like a campus landmark
- **Double image:** Two square photos side by side. Use it to pair two related moments, like a lab and a classroom
- **Triple image:** Three square photos. Use it to show range, like students, faculty and campus

### Headline size
Set automatically from the headline's length. Nobody picks it.
- **Large (80px):** 40 characters or fewer, like "Your Hoosier story starts here"
- **Standard (68px):** 41 characters or more. A long headline steps down instead of crowding the photos

### Optional parts
- **Metadata:** A short label above the headline, like the school or campaign name
- **Body:** One short paragraph of intro
- **Buttons:** Leave them out when the page has no clear next step
- **Second button:** Add it only when there's a real second action
- **Card:** Leave it out when there's nothing timely to feature

## Writing tips
- **Headline:** Short and bold. 40 characters or fewer gets the large size
- **Intro:** One or two sentences
- **Buttons:** Start with a verb, like "Explore programs" or "Give now"
- **Photos:** They run edge to edge on large screens, so small files look blurry. Use at least 2400px wide for one photo, 1200px for two, 800px for three
- **Crop:** Pick photos that still work as a square on mobile
- **Alt text:** Say what the photo shows, not "image of"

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

**Shared rules**

- **Background:** `background/default`, no bottom line
- **Container:** text, buttons and the card sit in the centered 1488px content container. Side padding is the page gutter (`spacing/24` Desktop, `spacing/16` Mobile)
- **Headline length:** the component counts the headline's characters. 40 or fewer adds `rvt-hero-statement--title-lg` (`display/3xl/caps`, 80px). 41 or more keeps `display/2xl/caps` (68px). Count after trimming spaces
- **Full-bleed photos:** the photo row ignores the page gutter and runs to the window's edges, up to 2560px wide, then centers. Beside the side menu it runs from the menu's edge to the window's right edge. Max 720px tall; extra width crops from the bottom. No sideways scroll
- **Photo files:** uploads at least 2400 × 1200 (Single), 1200 × 1200 each (Double) or 800 × 800 each (Triple), matching the image production template. Serve them with `srcset` (800, 1600, 2400 and 3200px versions, WebP or AVIF) and `sizes="100vw"`, so each screen downloads a sharp file
- **Alignment:** text, buttons and metadata are centered
- **Buttons:** primary `rvt-link` Strong, Large, comes first (left on Desktop, top on Mobile); secondary is Normal with a `border/accent` border
- **Photos:** keep their shape at any width, crop to fit, `spacing/8` apart
- **Card:** `_rvt-hero-statement-card`: `component/hero/background`, `shadow/sm`. The whole card is the link
- **Fluid type:** text with a smaller Mobile size scales smoothly from its Mobile size at 375px to its Desktop size at 1024px+. Whole pixels; line heights snap to the 4px grid

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/md` bottom (40px); no top padding (the text block has its own) | `spacing/responsive/md` top and bottom (32px); `spacing/24` left and right on each block (24px) |
| Text block | Centered, `spacing/responsive/5xl` top (128px), `spacing/responsive/lg` bottom (48px) | Centered, starts at the top padding |
| Metadata | `tag/md/caps` (14 / 20px, weight 350, Roboto Mono, `font/tracking/xl`), `text/brand`; `spacing/8` below (8px), the same on every hero. Stays 14px at every width: the all-caps tag does not scale down | Same |
| Headline, 40 characters or fewer | `display/3xl/caps` (80 / 80px, `type/size/responsive/36-80`, `type/line-height/responsive/36-80`, weight 825, width 100% `font/width/normal`, `(code) font/axes/display-caps`, uppercase), `text/brand`, full width, `text-wrap: balance`. Class `rvt-hero-statement--title-lg`. Fluid: 36px at 375px of hero width to 80px at 1024px or wider, always a whole pixel; line height equals the size, rounded up to the 4px grid (36 / 36, 58 / 60, 80 / 80px) | `display/3xl/caps` (36 / 36px) at 375px |
| Headline, 41 characters or more | `display/2xl/caps` (68 / 68px, `type/size/responsive/36-68`, `type/line-height/responsive/36-68`, same weight, width, axes and case), `text/brand`, full width, `text-wrap: balance`. Fluid: 36px at 375px of hero width to 68px at 1024px or wider, always a whole pixel; line height equals the size, rounded up to the 4px grid (36 / 36, 50 / 52, 68 / 68px) | `display/2xl/caps` (36 / 36px) at 375px |
| Body | `body/md/regular` (20 / 28px, `type/size/responsive/18-20`, `type/line-height/responsive/24-28`, weight 350, width 110% `font/width/semi-expanded`), `text/default`, max width `layout/reading-width` (800px), centered; `spacing/24` above (24px). Fluid: 18px at 375px of hero width to 20px at 1024px or wider, always a whole pixel (18 / 24, 19 / 28, 20 / 28px). Larger than Hero – Feature and Hero – Split on purpose | `body/md/regular` (18 / 24px) at 375px; `spacing/20` above (20px) |
| Buttons | Side by side and centered, `spacing/responsive/lg` above (48px), `spacing/16` gap (16px), wrapping when there isn't room; `action/lg/strong` (16 / 24px, weight 600, width 110%), `spacing/16` left and right padding, `spacing/8` to the 16px arrow | Side by side and centered when both fit on one line, otherwise they wrap and stack; each button hugs its label, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Photo row | Runs to the window's edges (beside the side menu: from the menu's edge to the window's right edge), up to 2560px wide, centered; max 720px tall, cropped from the bottom (`object-fit: cover`, top middle kept). The text and card stay on the content grid | Runs to the screen's edges (no gutter) |
| Photos, Single | One photo, 2:1, full width | `spacing/responsive/xs` above (24px); one photo, 8:5, full width |
| Photos, Double | Two squares side by side, sharing the width | `spacing/responsive/xs` above (24px); two squares side by side |
| Photos, Triple | Three squares side by side, sharing the width | `spacing/responsive/xs` above (24px); two squares side by side, then one below at the same size, on the left |
| Card | 700px wide (never wider than the photos), overlapping the photos, lined up with the content's right edge and the photos' bottom edge; `spacing/16` padding all sides (16px) | Full width below the photos, `spacing/8` above (8px); `spacing/16` padding all sides (16px) |
| Card sticker | 48px megaphone sticker (Crimson, with container, the same in every theme), to the left of the text; `spacing/8` gap (8px); the text starts `spacing/4` lower (4px) | 48px megaphone, above the text; `spacing/8` below (8px) |
| Card tag | `tag/sm/regular` (12 / 16px, Roboto Mono, 0.5px `font/tracking/sm`), `text/on-brand-fixed`, 2px inset on the left to line up optically; `spacing/4` below (4px) | Same |
| Card title | `action/lg/strong` (16 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/on-brand-fixed`, up to 3 lines | Same |
| Card arrow | `rvt-arrow-right-12` (12px), `icon-color/on-brand-fixed`, centered on the first line of the title (in code, center it on the first line with flexbox and line height; the small top nudges in the design are optical only); `spacing/16` gap (16px) | Same |
| Card hover | When the pointer is anywhere on the card: the title turns `component/hero/text-hover` with the browser's default underline. Fades over 150ms ease-out. The whole card stays clickable | Same |
| Card focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the card (`focus/ring-offset`) | Same |

### Desktop and mobile
- **Desktop:** Photos run edge to edge below the text. The card overlaps their bottom, lined up with the content's right edge
- **Mobile:** Everything stacks except the buttons, which stay side by side when they fit and stack when the labels are too long. Buttons are sized to their labels. Photos run edge to edge and the card sits below them

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/hero/hero-statement-1) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Eyebrow** | Mono 14/16, 1.68px tracking; shrinks to 12.2px on mobile | `tag/md/caps` 14/20, 2px tracking, 14px at every width | Line height 20, fixed size, 2px tracking |
| **Mobile type** | Fluid sizes that land on fractions (e.g. title 30.9/34.0, intro 16.2/24.4) | Whole-pixel mobile sizes from each text style (e.g. 29/32, 16/24) | Snap fluid type to whole pixels / the design's mobile sizes |
| **Buttons** | 40px action links | Large link, 48px | Use 48px links in every hero |
| **Title to intro** | 20px | 24px (`spacing/24`); Callout 16px (`spacing/16`) | Change per hero |
| **Headline** | 54/56 caps | `display/3xl/caps` 80 / 80px for headlines of 40 characters or fewer, `display/2xl/caps` 68 / 68px for longer ones; both 36px on Mobile | Pick the size from the headline length (`rvt-hero-statement--title-lg` for 40 or fewer) |
| **Space above buttons** | 40px | 48px (`spacing/responsive/lg`) | Increase |
| **Text to photos** | 32px | 48px (`spacing/responsive/lg`) | Increase |
| **Photos** | Inset within the page padding | Full-bleed from 768px of hero width | Run the photos to the window edges from 768px |
| **Intro mobile** | 18.2 / 24.4px, weight 350 (scales, not whole numbers) | `body/md/regular` 18/24 | Use 18/24 (whole numbers) |
