# Hero – Profile

## What it is
Opens a person's page with their photo, name, credentials and job title, so visitors know whose page it is and how to reach them.

- Faculty profile pages
- Staff and advisor profile pages
- Dean or department chair pages
- Researcher or lab lead pages

## When to use it
- At the top of a faculty, staff or advisor profile page
- On a leader's page, like a dean or department chair
- When people come to the page to learn about or contact one person

## When not to use it
- An office or department. Use the Contact card instead
- To list several people. Use Profile cards instead
- A news story about a person. Use the article layout instead

## Types

### Layout
- **Default:** Photo, name, title and buttons. Use it when contact details appear further down the page
- **Contact:** Adds a grid of details under the header, like email, phone, office and areas of expertise

### Width
- **Full width:** On pages with no sidebar
- **With sidebar:** A narrower version for pages with a side menu
- On phones, both widths stack into one column. There is no separate phone version

### Optional parts
- **Breadcrumbs:** The trail to this page, above the name. Leave them out only on top-level pages
- **Photo:** Leave it out only when there's no approved headshot
- **Credentials:** Degrees or certifications, like "Ph.D."
- **Job title:** The person's role, like "Associate Professor of Biology"
- **Buttons:** One or two next steps, like "Schedule a meeting"
- **Download icon:** Beside the photo, only when people can download a high-resolution headshot

## Writing tips
- **Name:** The way the person prefers to be addressed
- **Job title:** One line. Skip the department if the page already says it
- **Photo:** A recent, approved headshot with the face centered
- **Buttons:** Start with a verb, like "Email Dr. Lee"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast in Light, Dark and Crimson
- **Content:** The person's name is the page's one `h1`
- **Content:** The photo has alt text with the person's name
- **Developer:** Email and phone are real `mailto:` and `tel:` links
- **Developer:** On phones, the reading order matches the visual order

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

**Shared rules**

- **Background:** `background/default`
- **Container:** centered 1488px content container. Side padding is the page gutter, so content lines up with the page's main content
- **Text:** name and credentials `text/brand`; job title `text/default`
- **Buttons:** primary `rvt-link` Strong (`background/brand`); secondary has a 1px `border/accent` border
- **Mobile:** one column. Buttons stack, size to their labels and align left
- **Fluid type:** text with a smaller Mobile size scales smoothly from its Mobile size at 375px to its Desktop size at 1024px+. Whole pixels; line heights snap to the 4px grid

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/4xl` top (96px), `spacing/responsive/3xl` left and right (80px); with sidebar: `spacing/responsive/4xl` left, `spacing/responsive/3xl` right | `spacing/responsive/md` top (32px), `spacing/24` left and right (24px) |
| Photo and text | Side by side: text on the left, photo on the right, `spacing/responsive/lg` gap (48px), top aligned (the photo's top lines up with the breadcrumbs). In code: a two-column grid, text column `1fr`, photo column `auto` | Stacked: breadcrumbs, photo, then the text, `spacing/24` apart (24px) |
| Photo | `rvt-avatar`, 224 × 224px | `rvt-avatar`, 128 × 128px |
| Download icon | `rvt-button` Form, icon only: 32 × 32px square (`component/button/height-small`), 1px `component/button/form-border` drawn inside, 16px `rvt-download` icon in `component/button/form-text`. Sits right beside the photo on its left, between the text and the photo, lined up with its bottom. Hover `component/button/form-border-hover` and `component/button/form-text-hover`; focus 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) | Sits on the photo's right, `spacing/4` from the photo (4px) |
| Download tooltip | `_rvt-tooltip`: "Download headshot", `body/2xs/regular` (12 / 16px, width 110%), `text/inverse` on `background/inverse`, `spacing/4` top and bottom, `spacing/8` sides, square corners, `shadow/sm`, 8 × 4px pointer. Centered, with the pointer tip `spacing/8` above the button. Shows on hover and keyboard focus (150ms fade), Esc hides it; hidden from screen readers because the button already says "Download [name]'s headshot" | Same (shows on keyboard focus) |
| Breadcrumbs | `rvt-breadcrumbs` in the eyebrow's spot, `spacing/8` below (8px), so the name sits where every hero's headline does. One row: a trail too long for the row scrolls sideways (no wrapping; links stay reachable with Tab). With side navigation the layout sets the hero's top padding to `spacing/responsive/3xl` (80px) so the 20px breadcrumb row centers on the menu title (see Details Page layout) | First in the hero, wraps onto more lines when it doesn't fit; `spacing/24` below (24px), above the photo |
| Name | `display/lg/strong` (48 / 52px, weight 700, width 100% `font/width/normal`). Fluid: 29px at 375px of hero width to 48px at 1024px or wider, always a whole pixel (29–30/32, 31–34/36, 35–38/40, 39–41/44, 42–45/48, 46–48/52). Up to 920px wide | `display/lg/strong` (29 / 32px) |
| Credentials | `display/xs/strong` (26 / 32px, weight 700, width 100%), `spacing/4` above (4px). Fluid: 20px at 375px of hero width to 26px at 1024px or wider, always a whole pixel (20–21/24, 22–24/28, 25–26/32) | `heading/md/strong` (20 / 24px), `spacing/4` above (4px) |
| Job title | `body/md/regular` (20 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, `spacing/8` above (8px). Fluid: 18px at 375px of hero width to 20px at 1024px or wider (18/24, 19/28, 20/28) | `body/md/regular` (18 / 24px), `spacing/8` above (8px) |
| Buttons | `rvt-link` Large, side by side, `spacing/responsive/md` above (40px), `spacing/16` gap (16px), 48px tall | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Bottom rule (Default) | `spacing/responsive/4xl` below the content (96px), then a 1px `border/default` line. It starts flush with the content on the left and runs past the side padding to the page edge on the right | `spacing/responsive/lg` below the content (36px), then the same line |
| Details grid (Contact) | `_rvt-factoid`, two columns, `spacing/responsive/2xl` above (64px); closes the hero (no bottom rule, no bottom padding). Single 1px `border/default` lines around and between cells, never doubled. Both cells in a row stretch to the taller one, so the divider always runs the full row height | One column, `spacing/responsive/lg` above (36px). Single 1px line above each item and around the grid |
| Detail item | `spacing/20` top and bottom (20px), `spacing/24` left and right (24px). Label `tag/md/regular` (14 / 20px, 0.5px tracking), `text/strong`, `spacing/4` below plus a `spacing/4` gap (8px total); value `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/strong` | `spacing/16` top and bottom (16px), `spacing/24` left and right (24px); label and value the same |
| Detail links | Phone, email and address are links: `body/sm/strong`, `text/accent`, the inline link style (1px underline at rest; hover and focus `text/brand-strong` with a 2px underline, 150ms color fade; at the font's own underline position, no offset); focus also gets the 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) | Same |
| Detail item types | Default (text), Tags (`rvt-badge` Normal tone, `spacing/8` gap), Social (24px square icon links, `component/button/height-x-small`, 1px `border/accent` drawn inside, 12px `icon-color/accent` glyph, `spacing/8` gap; hover `border/accent-strong` and `icon-color/accent-strong`) | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/hero/hero-profile) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Eyebrow** | Mono 14/16, 1.68px tracking; shrinks to 12.2px on mobile | No eyebrow. `rvt-breadcrumbs` sits in its spot, `spacing/8` below (8px) | Remove the eyebrow and show the breadcrumbs in its place |
| **Mobile type** | Fluid sizes that land on fractions (e.g. title 30.9/34.0, intro 16.2/24.4) | Whole-pixel mobile sizes from each text style (e.g. 29/32, 16/24) | Snap fluid type to whole pixels / the design's mobile sizes |
| **Buttons** | 40px action links | Large link, 48px | Use 48px links in every hero |
| **Title to intro** | 20px | 24px (`spacing/24`); Callout 16px (`spacing/16`) | Change per hero |
| **Name** | 48/52, 750, 87.5% | `display/lg/strong` 48/52, 700, width 100% | Weight 700, width 87.5%->100% |
| **Credentials** | 26/28, 750, 87.5%, no space above | `display/xs/strong` 26/32, 700, 4px above (`spacing/4`) | Line height 32, add 4px |
| **Download button** | 24px small button | 32px icon-only button (Size Small) | Larger button |
| **Factoid row (Contact layout)** | No example | Factoid strip under the hero (1px `border/default` borders) | Add Contact layout example |
