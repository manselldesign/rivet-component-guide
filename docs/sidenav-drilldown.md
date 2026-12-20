# Sidenav – Drilldown

## What it is
A side menu that shows the pages in one section of a site, one level at a time, with a back link to the parent section.

- Admissions sites with many sections
- Large school or college sites
- Policy libraries
- Help centers with nested topics

## When to use it
- On sites with several levels of pages, like an admissions site with sections for applying, visiting and paying
- Show readers where they are inside a section
- Next to the page content, not in place of it

## When not to use it
- On a small site with only a few pages. Use the header links instead
- Pages that must be read in order. Use series nav instead
- To jump between headings on one long page. Use links to those headings instead

## Types

### Levels
- **One:** Shows one level of pages under a back link. It's the only option for now

### Item state
- **Default:** A page in this section
- **Selected:** The page the reader is on. It's red and underlined so readers can see where they are. It has no arrow
- **Hover:** The title turns red and underlines when a reader points at it, and the arrow turns red. A selected item stays as it is
- **Focus:** The title turns red and underlines, with a red ring around the item for keyboard users

### Optional parts
- **Arrow:** Show it only on items that open more pages. Leave it off for items that go straight to a page

## Writing tips
- **Titles:** Match the pages they lead to
- **Length:** Short, ideally one line
- **Back link:** Long names wrap onto a second line and push the menu down
- **Top:** The section name, like "Visit IU". The back link names the section above it, like "Admissions"
- **Selected:** One item only

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** The current page is marked by more than color
- **Developer:** It is a `nav` with a label, and the current page uses `aria-current="page"`
- **Developer:** The back control is a `button` or link with a clear name, like "Back to Admissions"
- **Developer:** Focus moves to the new list after drilling in or out

---

## Developer spec checklist

Shared rules: The menu is 280px wide with a `background/default` fill and a 1px `border/default` line on its right edge, drawn inside the 280px so it takes no space. It has `spacing/40` padding on top (40px) and `spacing/24` on the sides and bottom (24px), which leaves 232px for content. Every size sits on the 4px grid: lines are drawn inside, never added. Every text style here uses width 110% (`--rvt-font-width-semi-expanded`). Underlines are 2px, at the font's own position. Sizes don't change on Mobile.

| Element | Spec |
| --- | --- |
| Back link | 24px tall on one line: `spacing/2` (2px) above and below a 20px line. A long label wraps and is never cut; each extra line adds 20px (two lines: 44px). The arrow stays on the first line. 12px `rvt-arrow-left` in `icon/strong`, `spacing/8` (8px) to the label. Label `action/sm/strong` (14 / 20px, weight 600, width 110%), `text/strong`. Hover and focus: label and arrow `text/inverse-strong`, no underline |
| Section title | `spacing/28` (28px) below the back link, so it starts 92px from the top. `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/strong`. `spacing/12` (12px) to a 1px `border/default` line, drawn inside (36px tall) |
| Item | `spacing/12` (12px) top and bottom, no left padding, `spacing/4` (4px) on the right when there's no arrow, then a 1px `border/default` line under every item, including the last, drawn inside, so each one-line item takes 44px. Items sit right under the title line |
| Item to arrow | `spacing/8` (8px) |
| Arrow (optional) | 12px `rvt-chevron-right` in `icon/strong`, in a 20px-tall box so it centers on the title's first line. The selected item never has one |

| Element | Default | Hover | Selected | Selected hover | Focus |
| --- | --- | --- | --- | --- | --- |
| Title | `action/sm/regular` (14 / 20px, weight 350, width 110%), `text/strong` | `action/sm/regular`, `text/accent`, underline | `action/sm/regular`, `text/accent`, underline | Same as Selected | `action/sm/regular`, `text/accent`, underline |
| Arrow | `icon/strong` | `icon/accent` | None | None | `icon/accent` |
| Ring | None | None | None | None | 2px `border/accent`, `spacing/2` (2px) outside the item |

Changes are instant, with no transition. The page the reader is on uses `aria-current="page"`. Items that open more pages are buttons; after opening one, or going back, focus moves to the new section title.

In a page layout, the title starts 92px from the top of the menu (40px padding, 24px back link, 28px gap), so it lines up with the hero's breadcrumbs.

**Rule: when the back link wraps.** The menu moves down and the `spacing/28` gap under the back link always stays, so nothing gets cramped. On those pages the title doesn't have to line up with the breadcrumbs.

### Converting the sandbox build to the drilldown

The current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/sidenav) opens nested pages in place, so it's a different pattern from this design and a straight before-and-after doesn't fit. These steps turn it into the drilldown. Checked December 15, 2026, in Light, Dark and Crimson. Token names are from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`).

**Change the structure**
- **One level at a time:** Show only the current section's pages. Drop the nested lists that open in place and their 16px indent
- **Back link and title:** Replace the "Section pages" eyebrow (`--rvt-font-12-mono`, uppercase) with the back link and section title in the spec above
- **Items that open more pages:** Make the whole item a `button` with the 12px right arrow inside it (`--rvt-icon-chevron-right`, sized with `--rvt-size-12`). Remove the separate toggle button and its down arrow
- **Focus:** After drilling in or going back, move focus to the new section title
- **Remove:** The bold style on an open parent item

**Fix what carries over**

| Element | Now | Change to |
| --- | --- | --- |
| **Menu** | No set width, no fill or edge line, 32px top margin (`--rvt-spacing-lg`) | 280px wide, `--rvt-color-theme-background` fill, 1px line on the right, padding 40px top (`--rvt-spacing-xl`) and 24px sides and bottom (`--rvt-spacing-md`) |
| **Item line** | On top of each item (`--rvt-border`) | Under every item, including the last |
| **Item line in Dark and Crimson** | Stays `#efdfc8` in every theme, because `--rvt-border` is set once at the page root | Follows the theme: Dark `#000` (`--rvt-color-theme-ui`), Crimson `#510606` (`--rvt-color-brand-extra-dark`; Crimson's `--rvt-color-theme-ui` is `#000`, so this needs its own value) |
| **Item padding** | 16px all sides (`--rvt-spacing-sm`), 56px tall | 12px top and bottom, 0 left, 4px right with no arrow (`--rvt-spacing-xxs`), 44px tall. 12px isn't in the spacing scale yet, so use `--rvt-size-12` for now |
| **Item text** | 16 / 24px (`--rvt-font-16`) | 14 / 20px (`--rvt-font-14`) |
| **Font width** | Shows at 112.5%: Rivet core sets `--rvt-font-width-semi-expanded` to the keyword `semi-expanded` | 110%: set `--rvt-font-width-semi-expanded: 110%` |
| **Hover** | Tinted background (`--rvt-color-theme-background-strong`), and text drops to `--rvt-color-theme-text` | No background. Text `--rvt-color-theme-text-accent` with a 2px underline; arrow turns accent too |
| **Selected** | Tinted background, weight 600, no underline | No background, weight 350, `--rvt-color-theme-text-accent`, 2px underline, no arrow |
| **Focus ring** | `--rvt-color-theme-accent-strong` (`#6d0808` in Light), plus the hover background | 2px `--rvt-color-theme-accent` (`#990000` in Light), 2px outside the item, no background. Dark and Crimson ring color: to confirm in the design |
| **Title gaps** | No title yet | 28px under the back link and 12px above the title line aren't in the spacing scale yet; use `--rvt-size-28` and `--rvt-size-12` for now |

Already matching: default item text color (`--rvt-color-theme-text-strong`), selected text color in all three themes (`--rvt-color-theme-accent`), and the labelled `nav` with `aria-current="page"`.

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/drilldown) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Back link** | No back link shown | Back link at top: 12px chevron + parent name, `action/sm/strong` 14/20 | Add the back row |
| **Section title** | 18/32, 600, 125% with 4/8px padding | `body/sm/strong` 16/24, 28px above, 12px below, 1px line under it | Smaller title, design spacing |
| **Menu item** | 8px padding all round, 49px row, beige fill on the current item | 12px top/bottom, 0 sides (44px row), no fill; current item crimson text (#990000) | Remove fill, change padding |
| **Item text** | 16/24 | `action/sm/regular` 14/20, #1f2528 | Smaller item text |
| **"Go deeper" control** | 32px bordered button with 16px chevron | 12px chevron, no button frame, 8px gap | Use a plain 12px chevron |
| **Panel** | Full content width, no padding | 280px panel, 40px top / 24px other padding, 1px right border, white | Match the panel |

Already matching: 1px #edddc4 row dividers, #1f2528 item text color.

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. The menu builds itself from the site's pages, so editors only name each page and choose whether it's listed.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Display Name | Text (one line) | <span class="rvt-badge">Required</span> | Short, ideally one line, like "Visit IU". Shows in the menu and in back links |
| Show in navigation? | Checkbox | | On by default. Uncheck to leave this page out of the menu |

### On layouts

| Layout | What changes |
| --- | --- |
| Every layout | The menu always shows. Editors can't turn it off |
| Index Page, home page | No menu. The header already lists the sections |
| Every layout, Mobile | No side menu |

### Set by the template (no fields)

- **Where it shows:** Every page except the site's home page, which is the index page in the site's top folder. There's no field for it, so it can't be switched off by mistake
- **Back link:** The Display Name of the section above, linking to it
- **Section title:** The Display Name of the section the reader is in
- **Items:** The pages in that section, in the order set in the site's folders. Pages with "Show in navigation?" off are left out
- **Selected item:** The page the reader is on
- **Arrow:** Shows on items that have pages under them
- **Levels, states and spacing:** One level at a time; hover, focus, sizes and lines come from the spec above

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Display Name | Built-in page metadata (Display Name) | `displayName` |
| Show in navigation? | Checkbox | `inNav` |

**Hiding it on the home page.** Put the menu in every page template, and have its format skip the menu when the current page is the site root's `index` page. One check in one place covers every layout, and it keeps working if the home page moves to a different layout. A separate home page template would also work, but the Index Page layout is used for section landing pages too, so they'd need two templates for the same layout.
