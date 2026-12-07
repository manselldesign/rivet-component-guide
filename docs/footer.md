# Footer

## What it is
The footer is the band at the bottom of every page with the university's contact details, key links, social media links and required legal links. It helps people find what they need when they reach the end of a page.

- Every page of an IU website
- Every page of an IU web app
- Campus contact and address details
- Required legal and accessibility links

## When to use it
- Use it on every page of an IU site
- Use the same footer, with the same links, across the whole site

## When not to use it
- Don't use it for page-specific calls to action, like "Apply now". Put a button or callout near the content instead
- Don't use it as the main navigation. Keep the main links in the header
- Don't list every page of the site. Link to a site map page instead

## Types

### Theme
The footer takes the theme of the area it sits in, like every other component, so there is one footer for all three:
- **Light:** Use it on most sites
- **Crimson:** Use it for a stronger brand look, like an admissions or campaign site
- **Dark:** Use it when the site's header or design is dark

### Footer items
- **Title:** The heading for a group of links, like "Students". Group headings aren't links. The university name at the top of the contact details is the exception: it links to the site's home page
- **Secondary:** A link inside a group, or the address and phone number under the university name
- **Tertiary:** The small legal links in the bottom bar, like Accessibility and Privacy Notice

### Optional parts
- **Resource Links:** Turn it off for a simple footer with only social and legal links
- **Social Badges:** Turn it off if your unit has no active social accounts

## Writing tips
- Keep group titles to one or two words, like "Students" or "Resources"
- Keep each group to about four links
- Use the same words for a link as the title of the page it opens
- Write out the full street address and phone number
- Keep the legal links in the bottom bar on every site

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, links and icons pass contrast on the site's footer theme
- **Content:** Link labels say where they go
- **Developer:** The footer is a `footer` element, and link groups are lists
- **Developer:** Social links have hidden labels, like "IU on Instagram"
- **Developer:** Every link has a visible focus ring

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Shared rules: Where the footer's content sits depends on the page. On a full width page (no side navigation) the footer follows the header's rules: its content sits `spacing/24` from the left and right edges on Desktop, flush left with the header lockup, with no max width. On a page with side navigation the footer stays in the main content column, flush left with the main content of the page. Every theme has one border: a 1px top border on the footer, always on whatever parts are turned on (2026-11-30: the border above the social row was removed so the footer reads as one block). It starts flush with the content on the left and runs past the right padding to the right edge of the page at any screen width; with side navigation it runs left to meet the side menu's border. It never adds height. Border color: `border/default` in every theme, which gives cream on Light (`color/brand/light`), `border/on-brand` on Crimson (`color/brand/extra-dark`, #510606) and black on Dark (`color/base/ultra-dark`, #000000). Background: `background/default` in every theme (white on Light, `color/base/main` on Dark, `color/brand/main` on Crimson). Every color in the footer is a theme token, so it follows the theme it sits in. Text on Crimson and Dark is `color/base/ultra-light`. Link hover: the standard underline (2px, at the font's own underline position, no offset), `text/accent` (`color/brand/main` on Light, `color/brand/extra-light` on Crimson and Dark). The university name links to the site's home page and has the same hover. Mobile stacks every section in one column. The footer switches to the Mobile layout when it is narrower than 880px. Borders are drawn inside, so they don't add height (Desktop 308px, Mobile 972px).

| Element | Desktop | Mobile |
| --- | --- | --- |
| Side padding | Full width page (no side navigation): the page gutter, `spacing/24` left and right (24px), flush left with the header lockup; the footer's top and bottom rules run to the window's right edge, so it scales with the window and never shifts. Page with side navigation: the main content column's gutter, `spacing/responsive/md` left and right (40px), spanning the space beside the menu. The footer adds no padding of its own | The page gutter, `spacing/16` left and right (16px, below 768px) |
| Breakpoints | One row from a 810px window. From 540px to 809px: contact on top, the three groups in a row below, `spacing/24` apart with `spacing/responsive/xs` above them; Desktop spacing and bottom bar. In one row, groups are `spacing/24` apart until the footer is 880px wide, then `spacing/responsive/2xl` | Under 540px: contact on top, groups two across, `spacing/24` apart, `spacing/responsive/md` between rows; bottom bar centered |
| Between sections | None | `spacing/24` gap (24px) |
| Resource links area | `spacing/responsive/xs` top (32px), `spacing/16` bottom (16px), so links to social icons is 32px with the social row's top padding; groups in a row, `spacing/responsive/2xl` gap (64px) | `spacing/responsive/md` top (32px); groups stacked, `spacing/responsive/md` gap (32px) |
| Contact group | `spacing/16` name to details (16px), `spacing/8` between lines (8px) | `spacing/8` gap plus `spacing/8` top padding on the details (16px total), `spacing/8` between lines (8px) |
| Link group | `spacing/20` title to links (20px), `spacing/8` between links (8px) | `spacing/16` title to links (16px), `spacing/12` between links (12px) |
| Group title (Title) | `heading/sm/strong` (16 / 20px, weight 700, width 110% `--rvt-font-width-semi-expanded`, `--rvt-font-axes-heading`), `text/strong` | Same |
| University name | Same as Group title, and a link to the site's home page; hover `text/accent` with the standard underline (2px, at the font's own underline position, no offset), 150ms; focus 2px `border/accent-strong` | Same |
| Links and contact text (Secondary) | `action/sm/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/link-subtle`; links stay on one line | Same |
| Social row | No border; `spacing/16` top and bottom (16px); icons `spacing/8` gap (8px) | Inside the bottom bar, `spacing/8` top and bottom (8px); icons `spacing/12` gap (12px) |
| Social icon | `rvt-link` Social, Size Sm (24 × 24px), 1px `border/accent` drawn inside, 12px icon `icon/accent`; hover `border/accent-strong` and `icon/accent-strong`, 150ms; focus 2px `border/accent-strong` ring, 1px outside the border | Same |
| Bottom bar | No border and no top padding, `spacing/responsive/xs` bottom (32px); trident 22 × 28px `icon/brand`, then legal links in a row, `spacing/24` gap (24px) | No border; `spacing/16` top and bottom (16px), `spacing/20` gap (20px); social and legal links stacked `spacing/8` apart (8px), trident below |
| Legal links (Tertiary) | `action/sm/regular` (14 / 20px), `spacing/16` gap (16px) | Stacked, `spacing/8` gap (8px) |

### Desktop and mobile
The footer follows the same breakpoints as the Rivet build, so it only gets roomier as the screen widens:
- **Desktop (810px and wider):** The contact details and the link groups sit side by side in one row
- **Tablet (540px to 809px):** The contact details run across the top, with the three link groups side by side below them. The social icons and legal links sit on the left, as on Desktop
- **Mobile (narrower than 540px):** The contact details run across the top, with the link groups two across below them (a third group wraps below, on the left). The social icons and legal links are centered

