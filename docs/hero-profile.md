# Hero – Profile

## What it is
A profile hero opens a person's page with their photo, name, credentials and job title. It tells visitors right away whose page they're on and how to reach them.

- Faculty profile pages
- Staff and advisor profile pages
- Dean or department chair pages
- Researcher or lab lead pages

## When to use it
- Use it at the top of a faculty, staff or advisor profile page
- Use it on a leader's page, like a dean or department chair
- Use it when people come to the page to learn about or contact one person

## When not to use it
- Don't use it for an office or department. Use the Contact card instead
- Don't use it to list several people. Use Profile cards instead
- Don't use it for a news story about a person. Use the article layout instead

## Types

### Layout
- **Default:** Photo, name, title and buttons. Use it when contact details appear further down the page
- **Contact:** Adds a grid of details under the header, like email, phone, office and areas of expertise

### Width
- **Full width:** Use it on pages with no sidebar
- **With sidebar:** A narrower version for pages with a side menu
- On phones, both widths stack into one column, so there is no separate phone version of either

### Optional parts
- **Breadcrumbs:** The trail to this page, above the name. Leave them out only on top-level pages
- **Photo:** Leave it out only when there's no approved headshot
- **Credentials:** Add degrees or certifications, like "Ph.D."
- **Job title:** Add the person's role, like "Associate Professor of Biology"
- **Buttons:** Add one or two next steps, like "Schedule a meeting"
- **Download icon:** Add it beside the photo only when people can download a high-resolution headshot

## Writing tips
- Write the name the way the person prefers to be addressed
- Keep the job title to one line, without the department if the page already says it
- Use a recent, approved headshot with the face centered
- Start button labels with a verb, like "Email Dr. Lee"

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

Shared rules: Background `background/default`. Content sits in the same centered 1392px content container as the page layouts (full-width pages, no side nav). Text color `text/brand` for the name and credentials; `text/default` for the job title. Primary button is `rvt-link` (Style Strong) with `background/brand`; secondary button has a 1px `border/accent` border. Mobile stacks everything in one column; buttons stack, size to their labels and line up on the left. Type is fluid, the same as on every hero: any text with a smaller Mobile size scales with the hero's width in a straight line, from its Mobile size at 375px to its Desktop size at 1024px or wider. Sizes are always whole pixels and line heights snap to the 4px grid. The side padding is the page's layout gutter, so the hero's content sits flush left with the page's main content.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Outer padding | `spacing/responsive/4xl` top (96px), `spacing/responsive/3xl` left and right (80px); with sidebar: `spacing/responsive/4xl` left, `spacing/responsive/3xl` right | `spacing/responsive/md` top (32px), `spacing/24` left and right (24px) |
| Photo and text | Side by side: text on the left, photo on the right, `spacing/responsive/lg` gap (48px), top aligned (the photo's top lines up with the breadcrumbs). In code: a two-column grid, text column `1fr`, photo column `auto` | Stacked: breadcrumbs, photo, then the text, `spacing/24` apart (24px) |
| Photo | `rvt-avatar`, 224 × 224px | `rvt-avatar`, 96 × 96px |
| Download icon | `rvt-button` Form, icon only: 32 × 32px square (`component/button/height-md`), 1px `component/button/form-border` drawn inside, 16px `rvt-download` icon in `component/button/form-text`. Sits right beside the photo on its left, between the text and the photo, lined up with its bottom. Hover `component/button/form-border-hover` and `component/button/form-text-hover`; focus 2px `border/accent-strong` outline, 2px outside | Sits on the photo's right, `spacing/4` from the photo (4px) |
| Download tooltip | `_rvt-tooltip`: "Download headshot", `body/2xs/regular` (12 / 16px, width 110%), `text/inverse` on `background/inverse`, `spacing/4` top and bottom, `spacing/8` sides, square corners, `shadow/sm`, 8 × 4px pointer. Centered, with the pointer tip `spacing/8` above the button. Shows on hover and keyboard focus (150ms fade), Esc hides it; hidden from screen readers because the button already says "Download [name]'s headshot" | Same (shows on keyboard focus) |
| Breadcrumbs | `rvt-breadcrumbs` in the eyebrow's spot, `spacing/8` below (8px), so the name sits where every hero's headline does. One row: a trail too long for the row scrolls sideways (no wrapping; links stay reachable with Tab). With side navigation the layout sets the hero's top padding to `spacing/responsive/3xl` (80px) so the 20px breadcrumb row centers on the menu title (see Details Page layout) | First in the hero, wraps onto more lines when it doesn't fit; `spacing/24` below (24px), above the photo |
| Name | `display/lg/strong` (48 / 52px, weight 700, width 110% `--rvt-font-width-semi-expanded`). Fluid: 29px at 375px of hero width to 48px at 1024px or wider, always a whole pixel (29–30/32, 31–34/36, 35–38/40, 39–41/44, 42–45/48, 46–48/52). Up to 920px wide | `display/lg/strong` (29 / 32px) |
| Credentials | `display/xs/strong` (26 / 32px, weight 700, width 110%), `spacing/4` above (4px). Fluid: 20px at 375px of hero width to 26px at 1024px or wider, always a whole pixel (20–21/24, 22–24/28, 25–26/32) | `heading/md/strong` (20 / 24px), `spacing/4` above (4px) |
| Job title | `body/md/regular` (20 / 28px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/8` above (8px). Fluid: 18px at 375px of hero width to 20px at 1024px or wider (18/24, 19/28, 20/28) | `body/md/regular` (18 / 24px), `spacing/8` above (8px) |
| Buttons | `rvt-link` Extra-large, side by side, `spacing/responsive/md` above (40px), `spacing/16` gap (16px), 48px tall | Stacked, each button hugs its label, left aligned, `spacing/responsive/md` above (32px), `spacing/16` gap (16px) |
| Bottom rule (Default) | `spacing/responsive/4xl` below the content (96px), then a 1px `border/default` line. It starts flush with the content on the left and runs past the side padding to the page edge on the right | `spacing/responsive/lg` below the content (36px), then the same line |
| Details grid (Contact) | `_rvt-factoid`, two columns, `spacing/responsive/2xl` above (64px); closes the hero (no bottom rule, no bottom padding). Single 1px `border/default` lines around and between cells, never doubled. Both cells in a row stretch to the taller one, so the divider always runs the full row height | One column, `spacing/responsive/lg` above (36px). Single 1px line above each item and around the grid |
| Detail item | `spacing/20` top and bottom (20px), `spacing/24` left and right (24px). Label `tag/md/regular` (14 / 20px, 1px tracking), `text/strong`, `spacing/4` below plus a `spacing/4` gap (8px total); value `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/strong` | `spacing/16` top and bottom (16px), `spacing/24` left and right (24px); label and value the same |
| Detail links | Phone, email and address are links: `body/sm/strong`, `text/accent`, underlined (2px, at the font's underline position). Hover `text/brand-strong`; focus 2px `border/accent-strong` outline | Same |
| Detail item types | Default (text), Tags (`rvt-badge` Subtle, `spacing/8` gap), Social (24px square icon links, `component/button/height-sm`, 1px `border/accent` drawn inside, 12px `icon/accent` glyph, `spacing/8` gap; hover `border/accent-strong` and `icon/accent-strong`) | Same |
