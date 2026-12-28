# Card-contact

## What it is
Shows how to reach an office, team or department: name, address, email, phone, website, hours and social links in one place.

- Office and department pages
- A "Contact" page listing several offices
- A program page naming its advisor or coordinator
- Help or support pages in a web app

## When to use it
- On a department or office page so people can find contact details fast
- On a "Contact" page to list several offices side by side
- Give a named contact for a program, like an advisor or coordinator

## When not to use it
- A full staff bio. Use the Profile card instead
- Events or news. Use the Event or News card instead
- To list dozens of people. Use a table or directory instead

## Default or Avatar?
**Is the contact an office or a person?**

| Behind the card | Examples | Use |
| --- | --- | --- |
| An office people call or visit | Office of Admissions, Office of the Bursar | Default |
| A department's main office | Department of Biology main office | Default |
| A help desk or support line | UITS Support Center | Default |
| A named person people meet with | An admissions counselor for central Indiana | Avatar |
| A program's advisor or coordinator | The Informatics undergraduate advisor | Avatar |
| A small team with a group photo | The New Student Orientation team | Avatar |

## Types

### Layout
- **Default:** An office or team. Shows a sticker
- **Avatar:** A person or a team with a photo. Shows a round photo

### Orientation
- **Vertical:** In a sidebar or a grid of two to three contacts
- **Horizontal:** In the main page column when you have one main contact. It stacks to vertical on phones

### Optional parts
- **Details:** Include only what you have: tag, address, email, phone, website, pronouns, hours, social links and buttons
- **Hours:** Add them when people visit in person
- **Buttons:** Only for real next steps, like "Schedule an appointment" or "Get directions". They are Links, Medium

## How they work together

An admissions section might use every card:

| On this page | You show | Use |
| --- | --- | --- |
| Admissions landing page | Topics: Apply, Visit campus, Cost and aid | Feature |
| Visit campus page | Ways to visit: Campus tours, Virtual tour, Visit days | Default |
| Visit campus page | An upcoming fall open house | Event |
| Visit campus page | Admissions counselors by region | Profile |
| Visit campus page | The Office of Admissions' address, phone and hours | Contact |
| Visit campus page | A story about the new welcome center | News |

Department pages work the same way. Each one ends with a Contact card for its main office, and a "Contact" page shows several Contact cards side by side.

## Writing tips
- **Office name:** The way people search for it, like "Office of Admissions"
- **Address:** Written out in full, with the building and room
- **Email and website:** As people would type them
- **Buttons:** A few words that start with a verb

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and icons pass contrast in Light, Dark and Crimson
- **Content:** Each detail has a label or icon with a text name, like "Phone"
- **Developer:** Email and phone are real `mailto:` and `tel:` links
- **Developer:** Social links have hidden labels, like "Office of Admissions on Instagram"
- **Developer:** The address uses an `address` element
- **Developer:** Every link and button in the card is reachable with Tab, in reading order, each with a visible focus ring

---

## Developer spec checklist

Disabled: none. Leave out any link with no page behind it, like a scheduling page that isn't ready; never show it faded.

Long text: the name, department, office, address, pronouns and holiday note wrap onto more lines; nothing is cut off. Email and web addresses wrap anywhere, even mid-word (`overflow-wrap: anywhere`), so a long one never runs out of the card. Phone numbers and hours are fixed formats and stay on one line.

### Layout and spacing

| Element | Desktop | Mobile |
| --- | --- | --- |
| Surface | `background/raised`, `shadow/sm` (the same as other Raised cards at rest; no hover shadow, since the card has links inside), no border, no corner radius | Same |
| Card padding | `spacing/24` all sides (24px) | `spacing/24` all sides (24px) |
| Sticker (Default) | 80×80 sticker, Crimson, contained, `spacing/responsive/3xs` to the text (below on Vertical, beside on Horizontal) | 64×64 |
| Photo (Avatar) | `rvt-avatar` Image, 80px, Crimson, same spacing as the sticker | 64px |
| Sticker or photo, vertical | `spacing/responsive/3xs` below (16px) | `spacing/responsive/3xs` below (12px) |
| Sticker or photo, horizontal | `spacing/responsive/3xs` gap to content (16px) | Stacks above content |
| Horizontal columns | Left: name, address and hours, `spacing/24` right padding. Right: contact info, 1px `border/default` left divider, `spacing/24` left padding | Single column |
| Tag (eyebrow) | `tag/sm/caps` (12 / 16px, uppercase, 2px `font/tracking/xl`), `text/brand`, `spacing/4` below | Same |
| Title | `heading/md/strong` (20 / 24px), `text/default` | Same |
| Address | `body/sm/regular` (16 / 24px), `text/default`, `spacing/4` above (4px) | Same |
| Contact info group | `spacing/24` above, `spacing/12` between rows | Same |
| Contact info row | 16px icon (`icon-color/strong`), `spacing/8` gap; link `action/lg/regular` (16 / 24px, weight 350, width 110% `font/width/semi-expanded`), `text/accent`, the inline link style (1px underline at rest; hover and focus `text/brand-strong` with a 2px underline, 150ms color fade; at the font's own underline position, no offset); focus also gets the 2px `focus/ring-color` ring (`focus/ring-width`), no offset | Same |
| Pronouns row | `rvt-user` 16px (`icon-color/strong`, like the other contact icons), `spacing/4` gap; label `heading/sm/strong` (16 / 20px), `text/strong`; value `body/sm/regular` (16 / 24px) | Same |
| Social links | `spacing/24` above; label "Social:" `tag/sm/regular` (12 / 16px), `text/default`; `spacing/16` to icons; `rvt-link` Social, X-small: 24×24, 1px `border/accent` drawn inside, 12px `icon-color/accent` glyph, `spacing/8` between; hover `border/accent-strong` + `icon-color/accent-strong`; focus 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) | Same |
| Buttons | `spacing/24` above; `rvt-link` Normal, Medium (`component/button/height-medium`, 40px), arrow by link type (Internal for a scheduling page, External for a map); stacked, `spacing/16` between, each hugging its label; label `action/lg/strong` (16 / 24px, weight 600, width 110%); hover `border/accent-strong`, `text/brand-strong`, `icon-color/accent-strong`; focus 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) | Same: each button hugs its label, left aligned |

### Hours (`_rvt-card-contact-hours`)

| Element | Spec |
| --- | --- |
| Placement | Right under the address, `spacing/12` above; before the contact info. Hidden cleanly when there are no hours |
| Closed | "Hours" toggle button, 16px clock and chevron in `icon-color/accent` (follows the theme), `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/accent`, `spacing/8` between; focus 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`) |
| Opening | `spacing/8` below the toggle; the list opens with height and opacity, 220ms ease-out (none with reduced motion); the chevron swaps to chevron-up (no rotation) |
| Open: list | `spacing/8` left indent, each row `spacing/4` top, `spacing/16` left |
| Open: day | `heading/xs/strong` (14 / 20px), `text/strong` |
| Open: times | `body/xs/regular` (14 / 20px), `text/default` |
| Holiday note | `body/xs/italic` (14 / 20px, weight 350, width 110%), `text/default`, slanted with the font's `slnt` axis: `font-style: oblique 10deg` plus `font-variation-settings: "slnt" var(font/slant/standard)` (-10), not the browser's own italic; asterisk `body/xs/strong`, `text/required` |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/contact-info) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Sticker** | 64px | 80px (chat-bubbles, crimson container) | Larger sticker |
| **Sticker to text** | 24px | 16px desktop, 12px mobile (`spacing/responsive/3xs`, not in Rivet core yet) | Reduce |
| **Office name** | 20/24, 600, 125% | `heading/md/strong` 20/24, 700, 110% | Weight 600->700, width 125%->110% |
| **Space above address** | 8px | 4px (`spacing/4`) | Reduce |
| **Hours toggle** | In the right-hand list, after the date | Left column under the address, 12px above (`spacing/12`) | Move Hours under the address |
| **Right column** | 32px left padding, 8px between rows | 24px left padding (`spacing/24`), 12px between rows, 1px left border | Tighten padding, widen row gap |
| **Date row** | Shown (calendar + date) | Not in the design | Remove the date row |
| **"Pronouns:" label** | 600, 16/24 | `heading/sm/strong` 16/20, 700 | Weight 700 (Change everywhere: affects every component) |
