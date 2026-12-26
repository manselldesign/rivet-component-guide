# Text block (internal use only)

## What it is

Stacks headings, text and other rows in a section with one simple spacing rule, so layouts and the CMS stay consistent.

- The main text of a Details page or Profile Details page
- A short process with one or two steps, like how to request a transcript
- A section that mixes paragraphs with a quote, table or list hub
- Three compact cards inside a section of text

## When to use it

- Body content on Details and Profile Details pages, inside the 920px text width
- One section that mixes headings, text and lists with other components, like a table or a quote
- When editors need to add, remove or reorder rows without choosing any spacing

## When not to use it

- Rows of cards that use the full page width, or more than 12 cards. Use a [Card grid](#card-grid) instead
- A process with more than two steps. Use the Timeline page
- A heading over a row of cards. Use the card grid's own intro, so the heading travels with the cards

## How the spacing works

- **Every row owns one number:** the space above it. That number never changes, wherever the row sits
- **Nothing has space below.** The gap between two rows is always the top space of the second one
- **Rows stack with no gap between them.** Add, remove or reorder rows and the rhythm holds
- **No special cases.** No "first row" rule and no "what comes next" rule to code
- **Mobile is automatic.** The same spacing tokens scale down on small screens
- **Components keep their own specs.** A table, list hub or quote inside a text block only gets its space above from here

## Types

Each row is one type. Mix them in any order.

- **Section heading:** Opens a section. Can show an optional tag above the title, like a department or topic name
- **H2:** A main heading inside a section, like "How to apply"
- **H3:** A heading under an H2, like "Transfer students"
- **Paragraph:** Body text
- **List:** Bulleted or numbered points. One row can hold more than one list
- **CTA group:** One or two buttons for the next step
- **Component rows:** Image hub, quote, note, list hub, table, accordion, stats and cards
- **Cards:** Three compact cards side by side. Add more rows for up to 12 cards in one grid; more belongs in a card grid layout

## Writing tips

- **Section heading:** Names the topic of the section. Add the optional tag only when a department or topic name helps, like "Financial aid"
- **H2 and H3:** Short and specific, like "How to apply" and "Transfer students". Use them in order, never to make text bigger
- **Paragraphs:** Keep them short. Lines stop at 800px so they stay easy to read
- **Links:** Link text says where it goes
- **CTA group:** One or two buttons, for the next step only

## On a page

- **A section heading opens a section.** Its space above, `layout/section-gap-heading` (96px, 56px on Mobile), is the gap from whatever comes before it. The page adds nothing extra
- **Any other section** gets `layout/section-gap` above it (80px, 44px on Mobile)
- **Headings go in order.** The page title lives in the hero, so a section heading is an `h2`, then `h3`, then `h4`
- **Width:** rows fill the block. On page layouts the block is capped at 920px
- **In a CMS,** each block type maps to one row type. Editors can put blocks in any order with no spacing settings to choose

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Content:** Headings go in order: H2, then H3. Never skip a level for size
- **Content:** Link text says where it goes
- **Developer:** Headings, lists and paragraphs use real HTML elements, not styled text

---

## Developer spec checklist

**Shared rules**

- **Block and rows:** no background, border or shadow
- **Rows:** direct children, stacked in one column with no gap
- **Spacing:** all spacing is a top margin on the row. No row has a bottom margin
- **First in a section:** the page's section space replaces the first row's top margin. They are the same token, so the result is identical either way
- **Mobile:** use the spacing tokens so Mobile values apply on their own
- **Nested components:** follow their own specs

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section heading | `heading/3xl/strong` (36 / 40px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong`, `layout/section-gap-heading` above (96px), wherever it sits | `heading/3xl/strong` (23 / 28px), `layout/section-gap-heading` above (56px) |
| Tag, optional part of the section heading | `tag/lg/regular` (16 / 24px), `text/strong`. Sits above the title, `spacing/8` between them (8px). The heading's space above then sits above the tag. With no tag there is no leftover gap | Same |
| H2 | `heading/2xl/strong` (29 / 36px), `text/strong`, `spacing/responsive/lg` above (48px) | `heading/2xl/strong` (23 / 32px), `spacing/responsive/lg` above (36px) |
| H3 | `heading/lg/strong` (23 / 28px), `text/strong`, `spacing/responsive/md` above (40px) | `heading/lg/strong` (20 / 24px), `spacing/responsive/md` above (32px) |
| Paragraph | `body/base/regular` (18 / 28px), `text/default`, `spacing/16` above (16px) under an H3 or another paragraph; `spacing/24` above (24px) when it sits right under a section heading, max width `layout/reading-width` (800px); images, tables, cards and other components keep the full content width | `body/base/regular` (16 / 24px), `spacing/16` above (16px); 16px right under a section heading |
| List | `spacing/16` above (16px); `spacing/16` between lists (16px); list Size Large | `spacing/16` above (16px); `spacing/12` between lists (12px); list Size Medium |
| CTA group | `spacing/24` above (24px); buttons in a wrapping row, `spacing/16` apart (16px); button Link, Subtle, Large | Same |
| Component row: image hub, quote, note, list hub, table, accordion, stats, cards | `spacing/responsive/xs` above (32px) | `spacing/responsive/xs` above (24px) |
| Cards | Card Compact, Raised, Plain or Sticker (optional eyebrow, title, description). Grid of 3 columns when the row is 900px or wider, 2 from 600px, 1 below (columns follow the row's own width). `spacing/16` apart (16px), cards stretch to the tallest in the row. Up to 12 per grid | One column, `spacing/24` apart (24px) |
| Nested types | Image hub Single; quote Default, Compact; alert Default; list hub Compact, Single; table Crimson, Default, not striped; stat Grid | Same, Mobile breakpoint |
| Section on a page | `layout/section-gap` above (80px). `layout/section-gap-heading` above (96px) when the section opens with a section heading | 44px; 56px when it opens with a section heading |
