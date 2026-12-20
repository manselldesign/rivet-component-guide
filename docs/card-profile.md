# Card-profile

## What it is
Introduces one person, like a faculty member, advisor or staff contact, with their name, title and ways to reach them, and links to their full profile.

- Faculty and staff directories
- Program, lab or office leadership
- Speakers on an event page
- Advisors on a degree program page

## When to use it
- In a faculty or staff directory
- Show who leads a program, lab or office
- List speakers or advisors on a program page

## When not to use it
- An office or department. Use the Contact card instead
- A story about a person. Use the News card instead
- Extra links or buttons inside a card. The whole card is already the link

## Types

### Layout
- **Image:** When you have a current headshot
- **No image:** A placeholder avatar instead of a photo. Use it when some people in the list have no headshot
- **Plain:** No avatar. Use it in long directories where photos would slow people down

### Style
- Outlined is the main style. Save Raised for cards that need to stand out
- **Outlined:** A thin border. Use it for most cards, in grids and lists
- **Raised:** A soft shadow. Use it for a featured item, or to lift a card off a colored or busy background

### Orientation
- **Vertical:** In grids of two to four cards across
- **Horizontal:** Avatar beside the text. Use it in a single-column list. It stacks to vertical on phones

### Optional parts
- **Details:** Include only what you have: department, email, phone, website, pronouns and areas of expertise
- **Name:** Always shows
- **Pronouns:** Only when the person has chosen to share them

## How they work together

A school of nursing section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Nursing landing page | Topics: Degrees, Clinical placements, Research | Feature |
| Degrees page | Programs: BSN, RN to BSN, Doctor of Nursing Practice | Default |
| Degrees page | An upcoming information session | Event |
| Degrees page | Program directors and academic advisors | Profile |
| Degrees page | The student services office's address, phone and hours | Contact |
| Degrees page | A story about this year's pinning ceremony | News |

A faculty directory works the same way. It lists Profile cards, often in Horizontal orientation, sorted by last name.

## Writing tips
- **Name:** The way the person uses it. Add "PhD" only if they use the title
- **Job title:** Short, like "Associate Professor of Nursing"
- **Email:** A campus address, not a personal one
- **Expertise:** Two to four areas, in plain words

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast in Light, Dark and Crimson
- **Content:** Photos have alt text with the person's name, or are decorative when the name is right below
- **Content:** Job titles are written out, without unexplained abbreviations
- **Developer:** Email and phone are real `mailto:` and `tel:` links
- **Developer:** The whole card is one link, named by the person's name
- **Developer:** The card is one Tab stop with a visible focus ring; Enter opens the profile

---

## Developer spec checklist

Shared rules: Outlined = 1px `border/default` border, no shadow, no radius. Raised = `shadow/sm`, no border. On hover anywhere on a Raised card the shadow deepens one step to `shadow/md` (150ms fade; instant with reduced motion). Both use `background/raised` fill. Hover, only when the pointer is on the name text: name turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset), instantly (no transition). Horizontal cards stack like Vertical on Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Card padding | `spacing/24` all sides (24px) | `spacing/24` all sides (24px) |
| Avatar (Vertical) | `rvt-avatar` 96px, `spacing/responsive/3xs` below (16px) | 64px, `spacing/responsive/3xs` below (12px) |
| Avatar (Horizontal) | `rvt-avatar` 128px, `spacing/responsive/3xs` gap to the text (16px) | Stacks like Vertical |
| Top metadata | `tag/sm/regular` (12 / 16px), `text/brand`, `spacing/4` below | Same |
| Name | `action/xl/strong` (20 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/strong` | `action/xl/strong` (18 / 24px) |
| Name (Horizontal) | Up to 800px wide | Stacks like Vertical |
| Arrow icon | 16px `rvt-arrow-right`, `icon/strong`, `spacing/16` gap from name, centered on the first name line (4px from top) | Same |
| Job title | `body/sm/regular` (16 / 24px), `text/default`, `spacing/4` above | Same |
| Details group | `collapse-guard` 12px + `spacing/12` gap (24px above), `spacing/12` between rows | Guard 8px + `spacing/12` (20px above) |
| Detail row | 16px icon (envelope, phone, device), `icon/default`, `spacing/4` from the top, `spacing/8` gap; link `body/sm/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/accent`, the inline link style (1px underline at rest; hover and focus `text/brand-strong` with a 2px underline, 150ms color fade; at the font's own underline position, no offset). Each detail is its own link and sits above the card link | Same |
| Pronouns row | 16px `rvt-user`, `icon/default`; label `body/sm/strong` (16 / 24px, weight 600, width 110%) `spacing/8` from the icon; value `body/sm/regular` (16 / 24px) `spacing/4` after the label; both `text/default` | Same |
| Bottom group | Label and tags show and hide together. `spacing/24` above, `spacing/16` gap | Same |
| Bottom label | "Area(s) of expertise:" `tag/sm/regular` (12 / 16px), `text/default` | Same |
| Tags row | Subtle badges, `spacing/8` gap, wraps | Same |
| In a grid | Vertical cards in the same row line up: the bottom group starts at the same height in every card (CSS `grid-template-rows: subgrid`). The card's main text sits in a `__main` wrapper before the bottom group; tags flow below and the cards still stretch to the row's height | Same |
| Hover | Only when the pointer is on the name text: name turns `text/accent` with the standard underline (2px, at the font's own underline position, no offset) and the arrow turns `icon/accent`. Instant, no transition. The border stays | Same |
| Focus | 2px `border/accent-strong` ring 2px outside the card (`focus-ring-offset`). Detail links get the same ring on their own | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/card/card-profile) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Name** | 20/28, 125% width | `action/xl/strong` 20/24, 110% | Same fix as Card title |
| **Space above person's title** | 0px | 4px (`spacing/4`) | Add |
| **Space above contact details** | 16px | 12px (`spacing/12`) | Reduce |
| **Between contact rows** | 8px | 12px (`spacing/12`) | Increase |
| **Contact link color** | #343c42 underlined | `text/accent` (crimson #990000) | Use the accent color |
| **Avatar, horizontal** | 128px | To confirm (design Image layout not checked at this depth) | Check avatar size |
| **Areas of expertise tags** | Small square buttons | Subtle badges | Same as Card |

Already matching: 16px icons with 8px gap, "Pronouns:" 600 label, 24px above "Areas of expertise", 24px card padding.
