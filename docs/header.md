# Header

## What it is
The bar at the top of every page with the IU logo, the site's name, the main links and search, so people know where they are and how to get around.

- Every page of an IU website
- Every page of an IU web app
- Main sections of a school or department site
- Site-wide search

## When to use it
- At the top of every page of a website or web app
- Show the 5 to 7 most important sections of your site
- Give people search from anywhere on the site

## When not to use it
- Inside a page or a card. It belongs only at the very top
- More than 7 links in the main navigation. Group the rest under dropdowns or in the footer

## Types

### Type
- **Default:** Websites, like a school, department or program site
- **App:** Web applications people sign in to. It adds a button with the person's initials for their account and a Log out button

### Color
- **Light:** On most sites. White background with dark links
- **Crimson:** When the site should feel bold and official, like a campus home page
- **Dark:** On sites or pages set to the Dark theme. Near-black background with light links

### Logo lockup
- **Campus:** "Indiana University" with the campus name below, like "Bloomington"
- **Unit:** "Indiana University" with your school, department or office name below, like "Kelley School of Business"
- **Unit, long name:** Names over 52 characters, like a vice president's office, show the name only so it has room to wrap. The site picks this from the name's length, so editors never choose it

### Optional parts
- **Main navigation:** Hide it only on very simple sites with one or two pages
- **Dropdown arrows:** Show them on links that open a menu of more pages
- **Search:** Keep it unless the site is too small to need it
- **Buttons (Default only):** Up to two short buttons, like "Visit" and "Apply", that take people to the most important next step
- **Log out (App only):** Keep it so people can sign out from any page

### On large screens and phones
- **Large screens:** Logo and buttons on the top row, main navigation on its own row below
- **Phones:** Main navigation moves into a menu button next to search. The menu button always shows. The buttons move to a row under the logo
- **Long names:** The name wraps onto more lines and the header grows taller. Search and the menu button never move

## Writing tips
- **Site name:** The way people know it, like "Kelley School of Business"
- **Name length:** 52 characters or fewer keeps "Indiana University" above your name
- **Navigation labels:** One or two words, like "Admissions" or "Research"
- **Order:** Most visited sections first
- **Labels:** Match the page titles they lead to

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Navigation text passes contrast on the header color
- **Content:** Top-level navigation labels are short and plain
- **Developer:** A "Skip to main content" link comes first on the page
- **Developer:** The navigation is a `nav` with a label, and the current section uses `aria-current`
- **Developer:** The mobile menu button is a `button` with `aria-expanded`, and opens and closes with the keyboard
- **Developer:** The logo links home and its accessible name is the full name, like "Indiana University Kelley School of Business, home"

---

## Developer spec checklist

Shared rules: Focus on every link and button in the header is a 2px `border/accent-strong` ring, 2px outside it. The header is full width with a 1px `border/default` line along the bottom. Light uses `background/default`; Crimson uses `background/brand-strong`. The colors of the links, buttons and borders come from the header's theme. Default and App use the same layout; App swaps the buttons for an account button and has no button row on phones.

### Header

| Element | Desktop (1024px and up) | Tablet and phones (under 1024px) |
| --- | --- | --- |
| Padding | `spacing/20` (20px) top, `spacing/24` (24px) left and right, `spacing/16` (16px) bottom. 120px tall in all, with the 1px bottom line drawn inside | Top matches the sides: `spacing/16` (16px) on phones, `spacing/24` (24px) on tablets (768–1023px). `spacing/12` (12px) bottom |
| Top row | Logo left, tools right, vertically centered, at least 16px apart | Logo left, search and menu right. The buttons line up with the top of the 44px logo tab (6px down) and never move, however tall the logo gets |
| Logo | Hugs its content | Fills the space left of the buttons, with at least `spacing/24` (24px) between the logo text and search (`spacing/16`, 16px, under 375px), so names wrap before they crowd search |
| Buttons (Default) | In the top row before search, `spacing/8` (8px) between them and before search | Own row under the top row, aligned right, `spacing/12` (12px) below the logo row, `spacing/8` between |
| Search | `rvt-button` Form, Icon, Medium (32 × 32px): 1px `component/button/form-border`, 16px `rvt-magnifying-glass` in `component/button/form-text`. Hover: `component/button/form-border-hover` and `component/button/form-text-hover` | Same, followed by the menu button (16px `rvt-menu`), `spacing/8` between |
| Account button (App) | After search, `spacing/8` between: `rvt-button` Form, Medium (32px), `spacing/12` sides, a 12px `rvt-user-12` icon, `spacing/8`, then the person's initials in `action/sm/strong` (14 / 20px, weight 600, width 110% `--rvt-font-width-semi-expanded`). Its accessible name is the person's name | Not shown |
| Log out button (App, optional) | After the account button, `spacing/8` between: `rvt-button` Form, Medium (32px), `spacing/12` sides, the label "Log out" in `action/sm/strong`, no icon. Signs the person out and returns them to the app's sign-in page | Inside the menu |
| Main navigation | Own row under the top row, `spacing/16` above, links left-aligned with `spacing/24` between, each item 24px tall | Inside the menu |
| Navigation item | `action/sm/regular` (14 / 20px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/strong`. A link with a menu has a 20px box (1px `border/default`, 12px `rvt-chevron-down-12` in `icon/strong`) `spacing/4` after it that opens the menu (Dropdown, Header type). Hover: `text/accent`, no underline. Current section: weight 600, `text/strong`, `aria-current="true"` | Inside the menu |
| Navigation menu | The Dropdown, Header type: `spacing/16` between the text and every edge of the menu, `spacing/8` below the item. **Left aligned:** the menu's links line up on the left with the main menu item above them (the menu sits 16px left of the item, the width of its padding) | Inside the menu |
| Mobile menu head | — | Same padding as the header, so the trident and Close button sit exactly where the logo and menu button were |

### Logo lockup

<p><a class="btn" href="downloads/logo-mark-44.svg" download="logo-mark-44.svg">Download logo-mark<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M9 7.82578L9 1H7L7 7.82578L4.39153 5.58995L3.08995 7.10846L8 11.3171L12.91 7.10847L11.6085 5.58995L9 7.82578Z M3 13V10H1V13C1 14.1046 1.89543 15 3 15H13C14.1046 15 15 14.1046 15 13V10H13V13H3Z"/></svg></a></p>

| Element | Spec |
| --- | --- |
| Which type | Campus is set in the CMS. For everything else, count the name's characters (spaces trimmed): 52 or fewer is Unit, more is Unit long |
| Trident mark | 37 × 44px tab with a 25 × 32px trident centered. Default (Light): `background/brand-strong` tab, `icon/on-brand-fixed` trident. Inverse (Dark and Crimson): `icon/on-brand-fixed` tab, `background/brand-strong` trident |
| Mark to text | `spacing/6` (6px) |
| Unit | "Indiana University" above the name, 2px apart |
| Unit long | The name only |
| Wrap width | Unit: `max-width: 26ch`. Unit long: `max-width: 50ch` (2 lines on desktop and tablet). Both use `text-wrap: balance` so lines come out even. Never truncate |
| Alignment | The text centers on the 44px tab. When it's taller than the tab, its top lines up with the tab's top and it grows down: `align-items: flex-start` on the lockup, `align-self: center` on the text column |
| Trim | The text column is trimmed to the cap height at the top and the baseline at the bottom (`text-box`), so "centered" is centered by eye and "flush" is truly flush. Browsers without `text-box` show normal line spacing, a few pixels lower |
| Campus | Unchanged: "Indiana University" over the campus name, centered on the tab |
| Text color | `text/strong` for the name and "Indiana University", `text/default` for the campus name. Inverse: `color/base/ultra-light` |

### Lockup type settings

Roboto Flex is a variable font. `wdth` is width (`font-stretch` in CSS) and `opsz` is optical size (`font-variation-settings: "opsz" 14`). The "Indiana University" lines use `font/tracking/xs` (0.25px); all other lines use `font/tracking/none`.

| Type | Line | Text style | Size / line height | Weight | Width | Optical size | Case |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Campus | "Indiana University" | `component/lockup/campus-title` | `type/size/16` / `type/line-height/16` (16 / 16px) | `font/weight/600` | 40% | 16 | Uppercase |
| Campus | Campus name | `component/lockup/campus-name` | `type/size/14` / `type/line-height/14` (14 / 14px) | `font/weight/350` | 40% | 20 | Uppercase |
| Unit | "Indiana University" | `component/lockup/unit-title` | `type/size/11` / `type/line-height/11` (11 / 11px), every screen size | `font/weight/600` | 40% | 14 | Uppercase |
| Unit and Unit long | Name | `component/lockup/unit-name` (Desktop), `component/lockup/unit-name-mobile` (Mobile) | Fluid: 15 / 17px at 1280px, 14 / 16px at 375px, 12 / 14px at 320px. Always whole pixels | `font/weight/700` | 90% | 14 | As typed |

### Name size in CSS

The name scales smoothly between its sizes and rounds to whole pixels.

| Screen | Property | Value |
| --- | --- | --- |
| 375px and up | `font-size` | `round(nearest, clamp(var(--rvt-type-size-14), calc(13.586px + 0.1105vw), var(--rvt-type-size-15)), 1px)` |
| 375px and up | `line-height` | `round(nearest, clamp(var(--rvt-type-line-height-16), calc(15.586px + 0.1105vw), var(--rvt-type-line-height-17)), 1px)` |
| Under 375px | `font-size` | `round(nearest, clamp(var(--rvt-type-size-12), calc(0.364px + 3.636vw), var(--rvt-type-size-14)), 1px)` |
| Under 375px | `line-height` | `round(nearest, clamp(var(--rvt-type-line-height-14), calc(2.364px + 3.636vw), var(--rvt-type-line-height-16)), 1px)` |

### Tested name lengths

| Name | Desktop | Tablet | 375px | 320px |
| --- | --- | --- | --- | --- |
| Kelley School of Business (25) | "Indiana University" + 1 line | "Indiana University" + 1 line | "Indiana University" + 1 line | "Indiana University" + 1 line |
| Kinsey-Kelley Center for Gender Equity in Business (49) | "Indiana University" + 2 lines | "Indiana University" + 2 lines | "Indiana University" + 2 lines | "Indiana University" + 2 lines |
| The Office of the Vice President for Student Success, Enrollment and Institutional Effectiveness (96) | 2 lines, centered | 2 lines, centered | 4 lines, flush top | 4 lines, flush top |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/header) ("Header with nav and search") differs from this spec, in the order of the component. Checked December 14, 2026, in Light, Dark and Crimson, at desktop and phone sizes. Token names are from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`).

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Header padding, desktop** | `16px` top and bottom (`--rvt-size-16`); sides `clamp(16px, 4vw, 64px)` (57.6px at 1440px) | `20px` top, `24px` sides, `16px` bottom (`--rvt-size-20`, `--rvt-size-24`, `--rvt-size-16`). 120px tall | Set fixed padding and drop the `clamp()` sides |
| **Header padding, phone** | `16px` all round | `16px` top and sides, `12px` bottom (`--rvt-size-12`) | Change the bottom to 12px |
| **Bottom border** | None | 1px `border/default`: Light `#edddc4`, Dark `#000`, Crimson `#510606`, drawn inside | Add it. `--rvt-border` only matches on Dark (core has Light `#efdfc8`, Crimson `#000`), so `border/default` is not in Rivet core yet |
| **Layout, desktop** | One row: logo, nav aligned right, More, Search | Two rows: logo with the buttons and Search on the right, then the nav on its own row, aligned left, `16px` above it | Move the nav to a second row |
| **"More" overflow button** | Collapses extra nav items into "More" | Not in the design; 7 nav items at most are suggested so all fit | To confirm: keep it only as a fallback for more than 7 items |
| **Nav item spacing** | `8px` padding each side of each item (`--rvt-size-8`) | `24px` gap between items (`--rvt-size-24`), no item padding | Replace the padding with a gap |
| **Nav item height** | `32px` (link has 6px top and bottom padding) | `24px`, `4px` from the link to its menu box (`--rvt-size-4`) | Remove the link's top and bottom padding |
| **Menu button (chevron)** | 24 × 32px, `8px 4px` padding, no border, 16px chevron | 20 × 20px box, 1px `border/default`, 12px `rvt-chevron-down-12` | Resize it and add the border (same token note as Bottom border) |
| **Nav link hover** | Color stays `--rvt-color-theme-text-strong` | `text/accent`: `#900` on Light (`--rvt-color-theme-text-accent`), `#faf6ef` on Dark and Crimson | Add the hover color. The Dark and Crimson value is not in Rivet core yet (core gives `#fff`) |
| **Current section** | `--rvt-color-theme-text-accent`, underlined, `"GRAD" 150` | Weight 600 (`--rvt-font-weight-bold`), `text/strong`, no underline | Change the style. To confirm: no current page is set in the sandbox, so this comes from its CSS |
| **Dropdown menu padding** | `8px 0` on the menu, `6px 16px` on each link, plus a 1px border: the text sits 17px from each edge | `16px` from the text to every edge: menu `10px 8px`, links `0 8px` in 32px rows | Change the padding |
| **Dropdown menu border** | 1px `--rvt-border` (`#efdfc8`) | No border | Remove it |
| **Dropdown menu shadow** | `--rvt-shadow-base` (`0 4px 8px`, 16%) | `shadow/sm` (`0 2px 8px`) | Add `shadow/sm`, not in Rivet core yet |
| **Dropdown menu position** | Right under the item (0px gap); its links sit 9px right of the main menu item | `8px` below the item (`--rvt-size-8`); its links line up on the left with the main menu item | Move the menu 8px down and 16px left of the item so the text lines up |
| **Visit and Apply buttons** | Not in the sandbox example | Normal CTA, Medium (32px), `12px` sides (`--rvt-size-12`), `8px` apart and `8px` before Search (`--rvt-size-8`) | Add them to the example (an optional part of the Default type) |
| **Logo gap** | `12px` (`--rvt-size-12`) | `6px` (`--rvt-size-6`) | Change the gap |
| **Logo tab** | 46 × 54px (`--rvt-graphic-logo-iu-container-width` / `-height`), trident 30 × 38px | 37 × 44px tab, 25 × 32px trident | New size. A 37px width is not in Rivet core yet |
| **"Indiana University" line** | 20 / 20px, weight 750 (`--rvt-font-weight-black`), width 50%, no tracking | 16 / 16px, weight 600 (`--rvt-font-weight-bold`), width 40%, `opsz` 16, 0.25px tracking | Replace `--rvt-font-20-black`. The lockup style, 40% width and `font/tracking/xs` are not in Rivet core yet |
| **Campus name line** | 16 / 16px, weight 350, width 50%, `3px` above (`--rvt-size-3`) | 14 / 14px (`--rvt-size-14`), weight 350, width 40%, `opsz` 20, `2px` above (`--rvt-size-2`) | Change the size, width and gap |
| **Phone top row** | Buttons centered on the logo; `16px` gap | Buttons line up with the top of the tab (6px down, `--rvt-size-6`); at least `24px` between the logo and the buttons (`--rvt-size-24`) | Top-align the buttons, add 6px, use a 24px gap |
| **Phone button order** | Menu, then Search | Search, then Menu | Swap the order |
| **Search button border, Dark and Crimson** | `#fff` (`--rvt-color-theme-text-strong`) | `#faf6ef` (`component/button/form-border`) | Use `--rvt-color-brand-extra-light`. The component token is not in Rivet core yet |

Already matching: nav text (14 / 20px, weight 350, semi-expanded, `--rvt-font-14`), the background on all three themes, the logo colors (white tab on Dark and Crimson), the Search button size (32px with a 16px icon), the 8px gap between the phone buttons, and the focus ring.

## CMS suggestions

Suggestions for how the header's fields could work in the WCMS (Cascade CMS), top to bottom. The header is set once for the whole site, in a shared site settings block, so every page shows the same header. Each page has one header field of its own: Header buttons, listed with the site's buttons below. Fields marked ↳ only appear after the choice above them is turned on.

### Site settings (set once for the whole site)

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Always Light, on every page |
| Header type | Dropdown: Default, App | <span class="rvt-badge">Required</span> | Suggested: Default |
| ↳ Show buttons? | Checkbox, on | | Default only. The site's main next steps, like "Visit" and "Apply" |
| ↳ ↳ Buttons, 1 to 2 | Repeatable group: Label (text), Link (link chooser) | <span class="rvt-badge">Required</span> | One or two words each. Every page shows them unless it sets its own |
| ↳ ↳ Header buttons (on each page) | Radio: Use the site's buttons, Set for this page, None | | Default header only. Suggested: Use the site's buttons |
| ↳ ↳ ↳ Buttons for this page, 1 to 2 | Repeatable group: Label (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Set for this page only. Replaces the site's buttons on this page |
| ↳ Show Log out button? | Checkbox, on | | App only. Lets people sign out from any page |
| Logo | Dropdown: Campus, Unit | <span class="rvt-badge">Required</span> | Campus for a campus home site, Unit for a school, department or office |
| ↳ Campus | Dropdown: Bloomington, Indianapolis, Columbus, East, Fort Wayne, Kokomo, Northwest, South Bend, Southeast | <span class="rvt-badge">Required</span> | Campus only. Shows under "Indiana University" |
| ↳ Unit name | Text (one line) | <span class="rvt-badge">Required</span> | Unit only. The name people know, like "Kelley School of Business". 52 characters or fewer keeps "Indiana University" above it |
| Show search? | Checkbox, on | | Keep it unless the site is too small to need it |
| Show main navigation? | Checkbox, on | | Hide it only on very simple sites with one or two pages |
| ↳ Main navigation, 1 or more | Repeatable group: Label (text), Link (link chooser), Show menu? (checkbox) | <span class="rvt-badge">Required</span> | Strongly suggested: 7 at most, so the row fits and scans at a glance. Labels of one or two words, most visited first |
| ↳ ↳ Menu links, 2 to 8 | Repeatable group: Title (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Shows when Show menu? is on. Adds the arrow box and its menu |

Most pages never touch Header buttons: they keep the site's buttons. Change them only where a page has a better next step, like "Register" on an orientation page, or pick None on pages like an application form.

**Header type dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Default | Websites, like a school, department or program site. Adds up to two buttons |
| App | Web applications people sign in to. Adds the account button for the person signed in, and a Log out button |

### On layouts

| Layout | What changes |
| --- | --- |
| Every layout | Same header on every page. Each page form has the Header buttons field |

### Set by the template (no fields)

- Theme: always Light
- The logo links to the site's home page. Its accessible name is the full name, like "Indiana University Kelley School of Business, home"
- Unit or Unit long: picked from the name's length (over 52 characters shows the name only)
- The current section: the nav item for the section the page sits in gets the current style and `aria-current`
- App account button: the signed-in person's initials, from the sign-in
- Phones and tablets: the navigation moves into the Menu button, and the buttons move under the logo
- Skip link, menus opening and closing, hover and focus, spacing

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Site settings | Shared block (data definition), picked once in the site's settings and read by every page template | `siteHeader` |
| Header type | Dropdown (Default, App) | `headerType` |
| Show buttons? | Checkbox, Default type only | `hasCtas` |
| Buttons | Group, multiple, min 1, max 2 | `ctas` |
| Show Log out button? | Checkbox, App type only. The template links it to the app's sign-out | `hasLogout` |
| Logo | Dropdown (Campus, Unit) | `logoType` |
| Campus | Dropdown | `campus` |
| Unit name | Text. Over 52 characters switches to Unit long | `unitName` |
| Show search? | Checkbox | `hasSearch` |
| Show main navigation? | Checkbox | `hasPrimaryNav` |
| Main navigation | Group, multiple, min 1, no max (7 at most is strongly suggested in the help text) | `navItems` |
| Label | Text | `label` |
| Link | Link | `link` |
| Show menu? | Checkbox | `hasDropdown` |
| Menu links | Group, multiple, min 2, max 8 | `menuLinks` |
| Header buttons (page) | Radio. "Use the site's buttons" reads `siteHeader.ctas`; "Set for this page" reads the page's own `headerCtaItems`; "None" hides them | `headerCtas` |
| Buttons (page) | Group, multiple, min 1, max 2 | `headerCtaItems` |
