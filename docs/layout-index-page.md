## What it is

The front door of a site or a section. A hero sets the tone, then rows of stats, cards, stories, billboards and news show what the place is like and point readers to the pages inside it, down to the footer. It works like a home page: its job is to make people want to explore.

- A campus home page, like IU Bloomington's, written for prospective students
- A school or college home page, like "Kelley School of Business"
- A section landing page, like "Admissions" or "Campus life"
- Any page whose main job is to welcome readers and send them deeper into the site

## When to use it

- Use it for a home page or the first page of a section, when readers need an overview and a way in
- Use it when the section has several kinds of content to show: programs, stories, news and quick links
- Use it with side navigation when the section has its own menu of pages

## When not to use it

- Don't use it for one topic that needs long explanation. Use the Details Page instead
- Don't use it for a long list of items to browse. Use a card grid page instead
- Don't use it for a person. Use a profile page instead

## Types

- **With side navigation:** The site or section menu sits on the left and stays in place while the page scrolls. The menu title is this page, so no item in the menu is marked current
- **Without side navigation:** The page content is centered under a full-width header

On Mobile both types look the same: one column, no side navigation.

### Hero types

- **Statement, one, two or three images:** A centered headline over one wide photo or a row of photos, with an optional card for a deadline or news item. Use it when photos tell the story
- **Feature:** A headline with an "On this page" list beside a wide photo. Use it when readers need a quick way to jump down the page
- **Split:** Text on one side and a tall photo on the other, with an "On this page" list. Use it for a section with a strong single image

Index pages are top-level pages, so the hero has no breadcrumbs.

## What goes where

Everything under the header sits in one column, top to bottom in this order. Optional sections can be left out. Sections that can be reordered can move or repeat as the content needs. The hero always starts the page. Quick links and the footer always end it, in that order.

| Section | Width | Can reorder? | Optional? |
| --- | --- | --- | --- |
| Hero (Statement, Feature or Split) | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |
| Stat group | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Section intro with featured cards, three across | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Text essay, one column | Centered on a Crimson band, in its own 920px column | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Image hub | Content width, on the same Crimson band | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, text with links | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Billboards | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Section intro with news cards, three across | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Quote | Full width, edge to edge | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| Callout | Content width | <span class="rvt-badge">Yes</span> | <span class="rvt-badge">Yes</span> |
| List hub, quick links | Content width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge">Yes</span> |
| Footer | Full width | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> |

## Layout tips

- Line every section up on the same left and right edges. Card rows, list hubs, billboards, the callout and quick links all use the full content width
- Keep long lines comfortable to read. Long text stops at the reading width on its own, so don't stretch it
- Keep the text essay short: a title, one or two paragraphs and up to two buttons. It stays in its own 920px column, centered on the page
- Write for the people you most want to reach. On a home page, that's usually prospective students: lead with what life at IU is like, then how to visit and apply
- Let the quote run edge to edge. Its text still lines up with the rest of the page
- Quick links are part of the end of the page. Always place them right above the footer, or above related content or a contact card if the page has one
- Keep quick links simple: links only, with no description under them
- Show three cards in a row. Every card in a row is as tall as the tallest one. On tablets the cards go two across so they never get squeezed
- Cards have 24px of padding on every side
- When a section starts with its own heading, it gets more space above it so the page reads in clear chunks

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Headings go in order, with one page title in the hero and one heading for each section
- **Design:** Text on the Crimson band meets WCAG 2.1 AA contrast in every theme
- **Design:** Nothing is cut off or overlapping at any screen width
- **Content:** Every photo has alt text that says what matters in it. Photos beside a title that already says what they show can have empty alt text
- **Content:** Link and button text says where it goes, like "See all majors", not "Read more"
- **Developer:** Header, side navigation, main content and footer are separate landmarks
- **Developer:** Reading and tab order follow the single column, top to bottom
- **Developer:** Each card is one link, so it is one tab stop

## Developer spec checklist

### Page shell

| Element | Desktop, with side navigation | Desktop, without side navigation | Mobile |
| --- | --- | --- | --- |
| Header | Full width, stays at the top | Same | Same |
| Side navigation | Pinned to the left under the header, full height, 1px `--rvt-border-default` on its right edge. No item is current: the menu title is this page | None | None |
| Content column | Fills the space to the right of the side navigation | Full width | Full width |
| Page container | 1160px column after the 280px side menu (280 + 1160 = 1440), 1080px of content. On screens wider than 1440px the column centers in the space to the right of the menu; the header spans the window and the footer spans the space beside the menu | 1440px page box (1392px of content), centered in the window on screens wider than 1440px. The header and footer span the full window (content at the `spacing/24` gutter), so they grow past the page box; color bands also run the full window width | Full width |
| Gutter | `spacing/40` left and right (40px; left is measured from the side menu's border) | `spacing/24` left and right (24px). Tablet (768 to 1023px) too | `spacing/16` left and right (16px) |

### Sections

| Element | Desktop | Mobile |
| --- | --- | --- |
| Order | One column: hero, stat group, featured cards, Crimson band (text essay, image hub), list hub, billboards, news cards, quote, callout, quick links, footer | Same |
| Hero | Statement (one, two or three images), Feature or Split, with every optional part on. The headline is the page's `h1`. No breadcrumbs | Same |
| Spacing rule | Top only. Every section carries the space above it and nothing has space below, so sections can be added, removed or reordered | Same |
| Space above each section | `spacing/80` (80px). The page sets it, always on top; components have no outside space. Next to a Crimson band (above the band and above whatever follows it): `spacing/128` (128px) in the page colour; inside the band `spacing/128` next to open components, `spacing/48` next to edged ones (stat group). Crimson next to Crimson: 0. On Dark and Crimson pages the bands match the page, so there is no band and no band spacing: normal gaps only | `spacing/80` (60px); next to Crimson `spacing/128` (96px) |
| Space above the hero | `spacing/96` (96px), with or without side navigation; with side navigation the menu starts `spacing/36` below the header so its title lines up with the hero's first line. The hero itself has no top or bottom space | 32px |
| Section that opens with a section heading | Section intros and list hubs: `spacing/128` above (128px) | `spacing/128` (96px) |
| Content width | Stat group, card rows, list hubs, billboards, callout and quick links use the full content width, so every section shares the same left and right edges | Full content width |
| Stat group | Full width type without side navigation (four across); Side nav type with it (two by two). Stickers and the note on. Its lines run edge to edge; content is flush left with the page | Stacked |
| Featured cards | Section intro (Featured card grid, Left): meta, title, body, then the button on the right, bottom-aligned, `spacing/64` from the text. Three `rvt-card-feature` (Image) cards, `spacing/32` apart (32px), `spacing/32` below the intro, no Featured badge. Columns follow the row's own width: under 900px (tablets, or beside the side menu on smaller screens) the cards go two across and a third card wraps below, flush left, the same width as the first; under 600px they stack | Stacked, button below the text, cards `spacing/24` apart (24px) |
| Colour bands | The hero and stat group share one Crimson band at the top; the image hub has its own Crimson band; the quote sits on its own Crimson band. Everything else follows the page (Light). On Dark and Crimson pages the bands follow the page. Components bring no outside space; the band supplies it. Inside, the band's padding at each end depends on the component at that end: **open** components (bare text or photos: image hub, quote, text essay) get `spacing/128` (128px); **edged** components (with their own lines or boxes: stat group) get `spacing/48` (48px). The page sets it; the component only decides which of the two sizes applies (the top band starts with the space above the hero instead). Outside it: `spacing/128` in the page colour on both sides, so a colour change always has room. Bands of the same colour next to each other merge into one (no gap; the second band adds no top padding). **No colour change, no band:** on Dark and Crimson pages the bands match the page, so the page adds no band spacing; those sections take the normal gaps (`spacing/80` above, `spacing/128` above a section with a heading, nothing below; the top section keeps the space above the hero) | Open 96px, edged 36px inside; outside 96px |
| Text essay | One column, centered: sticker (96px), eyebrow, title, paragraphs and up to two buttons. Keep it simple: no subheading or list. Everything sits in one 920px column, centered; body text is left-aligned | Full width, sticker 64px |
| Image hub | Landscape, Start, with intro and caption. Full content width, ending at the header buttons | Full content width |
| List hub, text with links | Intro (kicker, `h2` headline, lede, button) on the left and the "On this page" links on the right. Links only | Stacked |
| Billboards | Two billboards, `spacing/64` apart (64px): the first with a list of links, the second reversed with one button. Titles are `h2` | Stacked, `spacing/64` apart (48px) |
| News cards | Section intro (Default card grid, Centered): meta, title and button, stacked and centered, `spacing/32` above the cards. Three `rvt-card-news` (Image, Outlined) cards, `spacing/32` apart (32px), with the external link arrow, the date and no tag badges. Under 900px of row width they go two across (a third wraps below, flush left); under 600px they stack, `spacing/24` apart | Stacked, `spacing/24` apart (24px) |
| Quote | Size follows the columns: **Impact** on one-column pages (no side navigation), **Compact** beside the side navigation. Background runs edge to edge; content is flush left with the other sections. Crimson on a Light page; follows the page on Dark and Crimson | Impact (mobile is always one column) |
| Callout | Sticker, Strong, Left. Title is `h2` | Stacked |
| Quick links | List hub, image with links, eyebrow "Quick links", links only. Always the last section before the footer | Stacked |
| Footer | Light footer: it follows the page theme. With side navigation: spans the whole space to the right of the menu (from the menu border to the window edge), content at the page gutter. Without side navigation: spans the full window like the header, `spacing/24` gutter, flush left with the header lockup | Page gutter, same as the header |
| Reading width | Long body text (section intro bodies, hero intros, list hub ledes) stops at `layout/reading-width` (800px). Only the text is capped | Fills the screen |
