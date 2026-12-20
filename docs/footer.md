# Footer

## What it is
The band at the bottom of every page with the university's contact details, key links, social links and required legal links.

- Every page of an IU website
- Every page of an IU web app
- Campus contact and address details
- Required legal and accessibility links

## When to use it
- On every page of an IU site
- The same footer, with the same links, across the whole site

## When not to use it
- Page-specific calls to action, like "Apply now". Put a button or callout near the content instead
- As the main navigation. Keep the main links in the header
- Every page of the site. Link to a site map page instead

## Types

### Theme
The footer takes the footer block theme, picked on each page. Quick links and the footer share it. Related content and contact cards above them are always Light. One footer covers all three:
- **Light:** On most sites
- **Crimson:** A stronger brand look, like an admissions or campaign site
- **Dark:** When the site's header or design is dark

### Footer items
- **Title:** The heading for a group of links, like "Students". Not a link, except the university name above the contact details, which links to the site's home page
- **Secondary:** A link inside a group, or the address and phone number under the university name
- **Tertiary:** The small legal links in the bottom bar, like Accessibility and Privacy Notice

### Optional parts
- **Resource Links:** Turn it off for a simple footer with only social and legal links
- **Social Badges:** Turn it off if your unit has no active social accounts

## Writing tips
- **Group titles:** One or two words, like "Students" or "Resources"
- **Group size:** About four links
- **Link text:** Match the title of the page it opens
- **Address:** The full street address and phone number
- **Legal links:** In the bottom bar on every site

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, links and icons pass contrast on every footer block theme
- **Content:** Link labels say where they go
- **Developer:** The footer is a `footer` element, and link groups are lists
- **Developer:** Social links have hidden labels, like "IU on Instagram"
- **Developer:** Every link has a visible focus ring

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

**Shared rules**

- **Content position:** full-width page: `spacing/24` from the left and right edges on Desktop, flush with the header lockup, no max width. With side navigation: in the main content column, flush left with the content
- **Border:** one 1px top border, `border/default` (Light `color/brand/light`, Crimson `color/brand/extra-dark`, Dark `color/base/ultra-dark`). Starts flush with the content and runs to the right page edge; with side navigation it runs left to meet the side menu's border. Drawn inside, so it adds no height
- **Colors:** all theme tokens. Background `background/default`. Text on Crimson and Dark: `color/base/ultra-light`
- **Link hover:** standard 2px underline, no offset, `text/accent`. The university name links home with the same hover
- **Mobile:** below 880px wide, every section stacks in one column. Heights: Desktop 308px, Mobile 972px

| Element | Desktop | Mobile |
| --- | --- | --- |
| Side padding | Full width page (no side navigation): the page gutter, `spacing/24` left and right (24px), flush left with the header lockup; the footer's top and bottom rules run to the window's right edge, so it scales with the window and never shifts. Page with side navigation: the main content column's gutter, `spacing/responsive/md` left and right (40px), spanning the space beside the menu. The footer adds no padding of its own | The page gutter, `spacing/16` left and right (16px, below 768px) |
| Breakpoints | One row from a 810px window. From 540px to 809px: contact on top, the three groups in a row below, `spacing/24` apart with `spacing/responsive/xs` above them; Desktop spacing and bottom bar. In one row, groups are `spacing/24` apart until the footer is 880px wide, then `spacing/responsive/2xl` | Under 540px: contact on top, groups two across, `spacing/24` apart, `spacing/responsive/md` between rows; bottom bar centered |
| Between sections | None | `spacing/24` gap (24px) |
| Resource links area | `spacing/responsive/xs` top (32px), `spacing/16` bottom (16px), so links to social icons is 32px with the social row's top padding; groups in a row, `spacing/responsive/2xl` gap (64px) | `spacing/responsive/md` top (32px); groups stacked, `spacing/responsive/md` gap (32px) |
| Contact group | `spacing/16` name to details (16px), `spacing/8` between lines (8px) | `spacing/8` gap plus `spacing/8` top padding on the details (16px total), `spacing/8` between lines (8px) |
| Link group | `spacing/20` title to links (20px), `spacing/8` between links (8px) | `spacing/16` title to links (16px), `spacing/12` between links (12px) |
| Group title (Title) | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, `(code) font/axes/heading`), `text/strong` | Same |
| University name | Same as Group title, and a link to the site's home page; hover `text/accent` with the standard underline (2px, at the font's own underline position, no offset), 150ms; focus 2px `border/accent-strong` | Same |
| Links and contact text (Secondary) | `action/sm/regular` (14 / 20px, weight 350, width 110% `font/width/semi-expanded`), `text/link-subtle`; links stay on one line | Same |
| Social row | No border; `spacing/16` top and bottom (16px); icons `spacing/8` gap (8px) | Inside the bottom bar, `spacing/8` top and bottom (8px); icons `spacing/12` gap (12px) |
| Social icon | `rvt-link` Social, Size Sm (24 × 24px), 1px `border/accent` drawn inside, 12px icon `icon/accent`; hover `border/accent-strong` and `icon/accent-strong`, 150ms; focus 2px `border/accent-strong` ring, 2px outside the border (`focus-ring-offset`) | Same |
| Bottom bar | No border and no top padding, `spacing/responsive/xs` bottom (32px); trident 22 × 28px `icon/brand`, then legal links in a row, `spacing/24` gap (24px) | No border; `spacing/16` top and bottom (16px), `spacing/20` gap (20px); social and legal links stacked `spacing/8` apart (8px), trident below |
| Legal links (Tertiary) | `action/sm/regular` (14 / 20px), `spacing/16` gap (16px) | Stacked, `spacing/8` gap (8px) |

### Desktop and mobile
The footer follows the same breakpoints as the Rivet build, so it only gets roomier as the screen widens:
- **Desktop (810px and wider):** The contact details and the link groups sit side by side in one row
- **Tablet (540px to 809px):** The contact details run across the top, with the three link groups side by side below them. The social icons and legal links sit on the left, as on Desktop
- **Mobile (narrower than 540px):** The contact details run across the top, with the link groups two across below them (a third group wraps below, on the left). The social icons and legal links are centered

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/footer) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Resources padding** | 48px top and bottom | 32px top (`spacing/responsive/xs`), 16px bottom | Reduce |
| **Side padding** | 4% of the page (57.6px at 1440) | 80px desktop (`spacing/responsive/3xl`, not in Rivet core yet) | Fixed 80px sides |
| **Gap between resource columns** | 24px | 64px (`spacing/responsive/2xl`) | Increase |
| **Column title** | To confirm (dark heading) | `heading/sm/strong` 16/20 | Check style |
| **Column title to links** | 16px | 20px (`spacing/20`); first column 16px | Increase for link columns |
| **Resource links** | 16/24 | `action/sm/regular` 14/20 | Smaller links |
| **Legal row bottom padding** | 16px | 32px (`spacing/responsive/xs`) | Increase |

Already matching: 1px #edddc4 top rule, 24px social icons with 8px gap and crimson 1px border, 16px social row padding, legal links 14/20 with 16px gaps, 8px between resource links.
