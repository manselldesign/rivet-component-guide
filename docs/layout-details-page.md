## What it is

A long-form page for one topic. A hero introduces the page, then sections of text, images and cards stack in a single column down to the footer.

- A program or service page, like "Apply for financial aid"
- A policy or process page readers come back to
- An office page with contact details at the end
- Any page where one topic needs room to be explained

## When to use it

- Use it when one topic needs several sections to explain
- Use it when readers will scroll and scan, not jump between views
- Use it with side navigation when the page belongs to a section with sibling pages

## When not to use it

- Don't use it for a list of many items to browse. Use a card grid page instead
- Don't use it for a person. Use a profile page instead
- Don't use it for a site's home page

## Types

- **With side navigation:** The section menu sits on the left and stays in place while the page scrolls. Use it for pages inside a section, like Admissions
- **Without side navigation:** The page content is centered under a full-width header. Use it for standalone pages

On Mobile both types look the same: one column, no side navigation.

## What goes where

Everything under the header sits in one column, top to bottom in this order. Optional sections can be left out. Sections that can be reordered can move or repeat as the content needs. The hero always starts the page; the breadcrumbs sit inside it, in the eyebrow's spot. Quick links, related content, the contact card and the footer always end it, in that order.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero – Callout | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Image hub | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Callout, Default only (Strong, Left, Sticker) | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width, edge to edge | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Card-news, two side by side | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and table | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Heading and accordion | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text block with cards, three across | Text width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, quick links | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Heading and cards, two side by side (related content) | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Card-contact | Text width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Quote | Size follows the columns: **Impact** on one-column pages (no side navigation), **Compact** beside the side navigation. Background runs edge to edge; content is flush left with the other sections | Impact (mobile is always one column) |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## Layout tips

- Keep text, cards, tables and lists at text width so lines stay easy to read
- Keep long lines comfortable to read. Long text stops at the reading width on its own, so don't stretch it
- Let images and stats use the full content width
- Use only the Default callout (Strong tone, sticker on the left) on Details pages. It uses the full content width
- Let the quote run edge to edge. Its text still lines up with the rest of the page
- Start with the hero (its breadcrumbs are built in), end with the footer
- Quick links are part of the end of the page. Always place them right above related content, the contact card or the footer, whichever comes first. This applies to every layout
- Keep quick links simple: links only, with no description under them
- Use no more than 6 cards on a Details page (two rows of 3). If you need more, use a card grid layout instead
- When a section starts with its own heading, don't add extra space above it

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Headings go in order, with one page title in the hero
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Each section makes sense when read on its own
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the single column, top to bottom
- **Developer:** The side navigation scrolls on its own when it is taller than the screen

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top. Light theme, whatever the sections below it use; it turns Dark only when the whole page is set to Dark (same rule as the side navigation) | Same | Same |
| Side navigation | 280px wide, pinned to the left under the header, full height, 1px `--rvt-border-default` on its right edge. Light theme, whatever the sections beside it use; it turns Dark only when the whole page is set to Dark | None | None |
| Content column | Fills the space to the right of the side navigation | Full width | Full width |
| Page container | 1160px column after the 280px side menu (280 + 1160 = 1440), 1080px of content. On screens wider than 1440px the column centers in the space to the right of the menu; the header spans the window and the footer spans the space beside the menu | 1440px page box (1392px of content), centered in the window on screens wider than 1440px. The header and footer span the full window (content at the `spacing/24` gutter), so they grow past the page box; color bands also run the full window width | Full width |
| Gutter | `spacing/40` left and right (40px; left is measured from the side menu's border) | `spacing/24` left and right (24px). Tablet (768 to 1023px) too | `spacing/16` left and right (16px) |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | One column: hero (with its breadcrumbs), sections, footer | Same |
| Spacing rule | Top only. Every section carries the space above it and nothing has space below, so sections can be added, removed or reordered | Same |
| Breadcrumbs | In the hero, in the eyebrow's spot, `spacing/8` above the headline. No separate breadcrumbs row under the hero. The space above the hero is `spacing/96` (96px), with or without side navigation. With side navigation the menu starts `spacing/36` below the header (36px) and the menu title sits `spacing/36` under Back, so it lines up with the breadcrumbs, 96px below the header. One row; a long trail scrolls sideways | Hero keeps `spacing/40` (32px) on top; the trail wraps onto more lines |
| Space above each section | Themeable sections (see CMS setup) pick their own theme; the rest follow the page theme. The page sets all space between sections, always on top; components have no outside space. Same theme as the section above: `layout/section-gap` (80px), or `layout/section-gap-heading` (96px) above a section with a heading. Where the theme changes (in this example, around the Crimson quote): `layout/section-edge` (128px) on each side of the change, because the quote and its neighbours are open components; next to an edged component (stat group) none, so the colour ends on its own line. A coloured section that is the last one before the footer still gets `layout/section-edge` inside its colour at the bottom; the footer has its own top line (edged), so it adds no space there | Same theme: `layout/section-gap` (48px), `layout/section-gap-heading` (60px). Theme change: `layout/section-edge` (72px) each side (0 next to an edged component) |
| Space above the hero | `layout/page-top` (96px), with or without side navigation; the menu title lines up with the breadcrumbs. The hero itself has no top or bottom space | `layout/page-top` (60px) |
| Section that opens with a section heading | `layout/section-gap-heading` above the section (96px). The heading itself has no space above when it comes first | `layout/section-gap-heading` (60px) |
| Feature sections: quote, text essay, image hub with an intro | Always `layout/section-edge` (128px) above them and above the section after them, even when the themes around them are the same, so they always have room to breathe. Where the theme does change, the normal theme-change rule applies on each side. A plain photo image hub (no intro, in running text) keeps the normal gaps | `layout/section-edge` (72px) |
| Open and edged components | The stat group and the hero callout are edged (the hero callout from 2026-12-05): its own full-width lines start and end it, so a theme change sits right on its line (0). Every other component is open and gets `layout/section-edge` of its section's colour around it when the theme changes, including the callout (on a Crimson section the callout box keeps its darker fill inside the crimson), list hubs and card rows (2026-12-04) | Same, with `layout/section-edge` (72px) |
| Main headline inside running text (after a paragraph, list or other content in the same text block) | `spacing/80` above (80px) | 60px |
| Text width | Text blocks, tables, list hubs, the contact card and cards that sit with text (two side by side, or cards in a text block) are capped at 920px | Full content width |
| Reading width | Long body text (paragraphs, list hub and accordion text, hero intros) stops at `layout/reading-width` (800px), so lines stay comfortable to read. Small 14px body text uses `layout/reading-width-sm` (640px). Only the text is capped: its section, images, tables and cards keep their widths, and text stays flush left | Fills the screen (narrower than the cap) |
| Card grids | A row of three or more cards (like a section intro card grid) uses the full content width; every card in the row is as tall as the tallest one | Stacked, full content width |
| Content width | Stat groups use the full content width. Image hubs use the full content width too. Everything ends at the same right edge as the header buttons (24px from the edge) | Image hubs use the full content width |
| Full width | Hero, quote and footer backgrounds and borders run edge to edge. Their content lines up flush left with the other sections | Same |
| Footer | Light footer: it follows the page theme, so it is Light on a Light page (only the quote band turns Crimson). With side navigation: spans the whole space to the right of the menu (from the menu border to the window edge), content at the page gutter. Without side navigation: spans the full window like the header, `spacing/24` gutter, flush left with the header lockup | Page gutter, same as the header |
| Quick links | Links only, no description. Always the last section before related content, the contact card or the footer, whichever comes first. Same on every layout | Same |
| Side by side | Two cards in a row, `spacing/16` apart (16px); they stack when the row is under 600px wide | Stacked, `spacing/16` apart (16px) |
| Cards in a text block | Compact, Raised cards (Plain or Sticker, the eyebrow is optional), three across, `spacing/16` apart (16px), each row as tall as its tallest card. `spacing/32` above (32px). No more than 6 cards on the page | Stacked, `spacing/16` apart (16px). `spacing/32` above (24px) |

## CMS setup

How to set up this layout's edit form in the WCMS (Cascade CMS). Each table is one group on the form, top to bottom. Fields marked ↳ only appear after the choice above them is turned on. The page basics (name, title, description, navigation and search settings) stay as they are today.

### Hero

Always first. Can't be moved or removed.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the Theme field below |
| Theme | Dropdown: Light, Dark, Crimson | <span class="rvt-badge">Required</span> | Background colour of the hero |
| Title | Text | | Under 40 characters. Left blank, the page's Display Name is used |
| Teaser | Rich text (bold, italic, link) | | One short paragraph |
| Show links (buttons)? | Checkbox | | Adds links styled as buttons under the teaser |
| ↳ Links, 1 to 2 | Label + Link | <span class="rvt-badge">Required</span> | Start the label with a verb, like "Apply now". Add a second only for a real second action |
| Show callout card? | Checkbox | | For something timely, like a deadline or event |
| ↳ Eyebrow | Text | | 1–2 words |
| ↳ Title | Text | <span class="rvt-badge">Required</span> | Under 78 characters |
| ↳ Teaser | Rich text (bold, italic, link) | | One or two short sentences |
| ↳ Link | Link | | Page or External Link |

### Page content

Sections editors can add, move, duplicate and delete, in any order. Every section starts with these fields:

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| Component | Dropdown | <span class="rvt-badge">Required</span> | Text block, Image hub, Stat group, Callout, Quote, Table, Accordion or Card grid |
| ↳ Theme | Dropdown: Light, Dark, Crimson | <span class="rvt-badge">Required</span> | Only for Stat group, Callout, Quote, Card grid, and Image hub with an intro. Use colour sparingly |
| Section heading | Text | | Listed in the table of contents |
| Tag | Text | | Small label above the heading, 1–3 words |

Then the fields for the chosen component:

#### Text block

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Body | Rich text (headings, lists, links) | <span class="rvt-badge">Required</span> | Start headings at H2 |

#### Image hub

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Only with an intro. Without one it follows the page theme |
| Type | Dropdown: Landscape, Portrait, Single | <span class="rvt-badge">Required</span> | Landscape for wide photos, Portrait for tall ones, Single when one photo says enough |
| ↳ Position | Dropdown: Start, End | <span class="rvt-badge">Required</span> | Landscape and Portrait. Start puts the main photo first |
| ↳ Shape | Dropdown: Square, 3:2, 2:1, 4:5 | <span class="rvt-badge">Required</span> | Single only |
| Images, 3 (1 for Single) | Image + Alt text | <span class="rvt-badge">Required</span> | Alt text says what the photo shows |
| Intro | Rich text (bold, italic, link) | | One or two sentences ending with a link |
| Caption | Text | | Photo credit or short description |

#### Stat group

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the section's Theme field |
| Stats, exactly 4 | Number + Description | <span class="rvt-badge">Required</span> | Short numbers, like "94%". One line saying what it counts |
| Sticker | Image | | Use on all four stats or none |
| Note | Text | | Like "Statistics are current as of 2026" |

#### Callout

Always the Default callout: Strong tone, sticker on the left. Editors don't pick a type.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the section's Theme field |
| Eyebrow | Text | | 1–2 words, like "Deadline" |
| Title | Text | <span class="rvt-badge">Required</span> | Under 40 characters |
| Description | Rich text (bold, italic, link) | | One or two short sentences |
| Sticker | Sticker picker | <span class="rvt-badge">Required</span> | Pick one that matches the message |
| Links, 0 to 2 | Label + Link | | Start the label with a verb. Add a second only for a real second action |

#### Quote

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the section's Theme field |
| Quote | Text area | <span class="rvt-badge">Required</span> | One or two sentences, in the person's exact words |
| Name | Text | <span class="rvt-badge">Required</span> | Full name |
| Title | Text | | Title, class year or school |
| Show photo? | Checkbox | | Shows the person's photo instead of the quotation mark |
| ↳ Photo | Image | <span class="rvt-badge">Required</span> | A clear headshot. No alt text needed |

#### Table

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme. Table colours follow the section |
| Table | Rich text, table only | <span class="rvt-badge">Required</span> | First row is the header. Item names in the first column |
| Striped? | Checkbox | | For long or wide tables |

#### Accordion

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Items, 2 or more | Title + Content (rich text) | <span class="rvt-badge">Required</span> | Title is a short question or topic |

#### Card grid

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the section's Theme field |
| Card type | Dropdown (below) | <span class="rvt-badge">Required</span> | Every card in the grid uses it |
| Cards per row | Dropdown: 2, 3, 4 | <span class="rvt-badge">Required</span> | Phones always stack the cards |
| Intro text | Rich text (bold, italic, link) | | One or two sentences under the section heading |
| Intro link | Link | | Like "See all news" |
| Cards, up to 6 per page | Fields below | <span class="rvt-badge">Required</span> | The whole card is the link. More than 6? Use a Card Grid Page |

**Card type dropdown.** Each option shows its note so editors can tell them apart. The contact card isn't here; it has its own spot at the end of the page.

| Card type | Note in the dropdown |
| --- | --- |
| Compact | Small text-only card. Best for Details pages and short lists of links |
| Default | All-purpose card with a photo. Use for pages, programs or resources |
| Feature | Large card for a topic or category, like an area of study |
| News | A story or announcement, with its date |
| Event | An upcoming event, with its date, time and place |
| Profile | A person, like a faculty or staff member |

**Card fields.** Only the fields for the chosen card type appear.

| Field | Shows for | Required |
| --- | --- | --- |
| Image + Alt text | All but Compact | <span class="rvt-badge">Required</span> |
| Eyebrow | All | |
| Title | All | <span class="rvt-badge">Required</span> |
| Description | All but Profile | |
| Date | News, Event | <span class="rvt-badge">Required</span> |
| Time and place | Event | |
| Job title | Profile | |
| Link | All | <span class="rvt-badge">Required</span> |

### End of page

Always after the page content, in this order. Can't be moved.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Show quick links? | Checkbox | | |
| ↳ Links, 2 to 8 | Label + Link | <span class="rvt-badge">Required</span> | Links only, no descriptions |
| Show related content? | Checkbox | | |
| ↳ Heading | Text | <span class="rvt-badge">Required</span> | Defaults to "Related content" |
| ↳ Card type + 2 cards | Same as Card grid | <span class="rvt-badge">Required</span> | |
| Show contact card? | Checkbox | | Sits right above the footer |
| ↳ Contact | Shared block | <span class="rvt-badge">Required</span> | Edit the block once to update every page that uses it |

### Set by the template (no fields)

- **Spacing:** all space between sections comes from the page rules above
- **Breadcrumbs:** built from where the page sits in the site; hidden on top-level pages
- **Side navigation, table of contents and page theme:** page options, kept with the page basics
- **Hero layout, stat group type and quote size:** follow whether the side navigation shows
- **Theme on other sections:** text blocks, tables, accordions and the end of the page follow the page theme. Table colours follow the section they sit in
- **Themeable components:** hero, quote, stat group, billboards, card grids, callout, list hub (Image with links, Text with links), image hub with an intro and text essay. Only some of them are on this layout
- **Footer:** comes from the site
