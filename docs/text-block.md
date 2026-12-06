# Text block — internal use

## How the spacing works

- **Every row owns one number:** the space above it. That number never changes, wherever the row sits
- **Nothing has space below.** The gap between two rows is always the top space of the second one
- **Rows stack with no gap between them.** Add, remove or reorder rows and the rhythm holds
- **No special cases.** No "first row" rule and no "what comes next" rule to code
- **Mobile is automatic.** The same spacing tokens scale down on small screens
- **Components keep their own specs.** A table, list hub or quote inside a text block only gets its space above from here

## Row types

- **Section heading:** Opens a section. Can show an optional tag above the title, like a department or topic name
- **H2:** A main heading inside a section, like "How to apply"
- **H3:** A heading under an H2, like "Transfer students"
- **Paragraph:** Body text
- **List:** Bulleted or numbered points. One row can hold more than one list
- **CTA group:** One or two buttons for the next step
- **Component rows:** Image hub, quote, note, list hub, table, accordion, stats and cards
- **Cards:** Three compact cards side by side. Add more rows for up to 12 cards in one grid; more belongs in a card grid layout

## On a page

- **A section heading opens a section.** Its 96px above is the gap from the section before it, so the section itself adds nothing
- **Any other section** gets `spacing/responsive/3xl` above it
- **Headings go in order.** The page title lives in the hero, so a section heading is an `h2`, then `h3`, then `h4`
- **Width:** rows fill the block. On page layouts the block is capped at 920px
- **In a CMS,** each block type maps to one row type. Editors can put blocks in any order with no spacing settings to choose

---

## Developer spec checklist

Shared rules: no background, border or shadow on the block or its rows. Rows are direct children, stacked in one column with no gap. All spacing is a top margin on the row; no row has a bottom margin. Do not reset the first row's margin. Use the spacing tokens so Mobile values apply on their own. Nested components follow their own specs.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Section heading | `heading/3xl/strong` (36 / 40px, weight 700, width 110% `--rvt-font-width-semi-expanded`), `text/strong`. Inside running text: `spacing/responsive/3xl` above (80px). First thing in the text block: no space above; the page adds `spacing/responsive/5xl` above the section | `heading/3xl/strong` (23 / 28px). Inside running text: 60px above. First in the block: none (the page adds 96px) |
| Tag, optional part of the section heading | `tag/lg/regular` (16 / 24px), `text/strong`. Sits above the title, `spacing/8` between them (8px). The heading's space above then sits above the tag. With no tag there is no leftover gap | Same |
| H2 | `heading/2xl/strong` (29 / 36px), `text/strong`, `spacing/responsive/lg` above (48px) | `heading/2xl/strong` (23 / 32px), `spacing/responsive/lg` above (36px) |
| H3 | `heading/lg/strong` (23 / 28px), `text/strong`, `spacing/responsive/md` above (40px) | `heading/lg/strong` (20 / 24px), `spacing/responsive/md` above (32px) |
| Paragraph | `body/base/regular` (18 / 28px), `text/default`, `spacing/16` above (16px) under an H3 or another paragraph; `spacing/24` above (24px) when it sits right under a section heading, max width `layout/reading-width` (800px); images, tables, cards and other components keep the full content width | `body/base/regular` (16 / 24px), `spacing/16` above (16px); 24px right under a section heading |
| List | `spacing/16` above (16px); `spacing/16` between lists (16px); list Size Large | `spacing/16` above (16px); `spacing/12` between lists (12px); list Size Medium |
| CTA group | `spacing/24` above (24px); buttons in a wrapping row, `spacing/16` apart (16px); button Link, Subtle, Extra-large | Same |
| Component row: image hub, quote, note, list hub, table, accordion, stats, cards | `spacing/responsive/xs` above (32px) | `spacing/responsive/xs` above (24px) |
| Cards | Card Compact, Raised, Plain or Sticker (optional eyebrow, title, description). Grid of 3 columns when the row is 900px or wider, 2 from 600px, 1 below (columns follow the row's own width). `spacing/16` apart (16px), cards stretch to the tallest in the row. Up to 12 per grid | One column, `spacing/24` apart (24px) |
| Nested types | Image hub Single; quote Default, Compact; alert Default; list hub Compact, Single; table Crimson, Default, not striped; stat Grid | Same, Mobile breakpoint |
| Section on a page | `layout/section-gap` above (80px). `layout/section-gap-heading` above (96px) when the section opens with a section heading | 48px; 60px when it opens with a section heading |
