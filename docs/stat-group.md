# Stat group

## What it is
A row or grid of big numbers that each sum up one fact, like enrollment or job placement rates. It helps readers take in key figures at a glance.

- Enrollment figures on an About IU page
- Job placement or graduation rates on a program page
- Research funding on a research page
- Key facts in a campaign or annual report

## When to use it
- Use it to highlight a few standout figures, like "40,000 students" on an About IU page
- Use it on program pages to show outcomes, like graduation or job placement rates
- Use it to break up a long page with facts readers can scan

## When not to use it
- Don't use it for detailed data readers need to compare. Use a table instead
- Don't use it for one number. Put it in the text or use a callout instead
- Don't use it for numbers that need a lot of explaining. Write them into the page copy instead

## Types
- **Default:** Four stats side by side. Use it for a quick overview across a wide page
- **Grid:** Four stats in two rows of two. Use it in the main column of a details page, or when the stats need longer descriptions

On phones, both types stack the stats in one column. When a Default group has less room than it needs (under 960px wide), it shows two by two like Grid so the numbers never squeeze.

## Default or Grid?
**Ask: how much room does each stat need to explain itself?**

| Behind the stats | Examples | Use |
| --- | --- | --- |
| A wide page with short, punchy figures | "750+ student organizations" on an About IU page | Default |
| A campus overview that readers scan in one line | Enrollment, campuses, countries represented | Default |
| A landing page banner of headline facts | "94% of graduates working or in grad school" on an admissions page | Default |
| The main column beside a side menu | Career outcomes on a Career prep details page | Grid |
| Descriptions that run two lines or more | "Of first-year students receive financial aid" | Grid |
| Stats that pair up naturally | Internships and employers, scholarships and grants | Grid |

## Optional parts
- **Sticker:** Add a small illustration above each number only when it helps readers tell the stats apart. Pick one that matches the stat, like a graduation cap for degrees
- **Note:** Add a line under the group only when the figures need a source or date, like "Statistics are current as of 2024"

## Writing tips
- Lead with the number and keep it short, like "94%" or "$2.1 billion"
- Keep each description to one short line that says what the number counts
- Round large numbers so they're easy to read
- Say how current the figures are in the note, and update them every year
- Use at least two stats

---

## Developer spec checklist

Shared rules: The group has a `background/default` fill. Its content sits flush left with the page content: no side padding on the group, and none before the first stat in each row. The horizontal lines (top, between rows, above the note, bottom) are 1px `border/default` and run past the group on both sides: beside a side menu they stop at the menu's border on the left and reach the page edge on the right; without a side menu they reach both page edges. Each line sits in its own 1px space, so it adds no height. There is no outer left or right border, only 1px `border/default` dividers between stats. Every stat stacks in one column on Mobile.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Group | `background/default`, no side padding; content flush left with the page content | Same |
| Horizontal lines | 1px `border/default` at the top, between rows, above the note and at the bottom; they run past the group to the side menu's border on the left (or the page edge without one) and to the page edge on the right | Same, edge to edge |
| Columns | Default: four across (two by two when the group is under 960px wide). Grid: two across | One column |
| Dividers between stats | 1px `border/default` between columns; no outer left or right border | None; stacked stats are separated by the horizontal lines |
| Stat padding | `spacing/64` top and bottom (64px); `spacing/32` (32px) after a divider and on the right; none before the first stat in a row | `spacing/64` top and bottom (48px), no side padding |
| Sticker (optional) | 64 x 64px, `color/brand/light` circle, `color/base/ultra-light` fill, `color/brand/main` art; the same in every theme. Decorative, hidden from screen readers | Same |
| Sticker to number | `spacing/24` (24px) | `spacing/24` (24px) |
| Number | `component/number/strong` (42 / 44px, weight 825, width 150%), `text/brand`; trimmed to cap height and baseline (`text-box: trim-both cap alphabetic`), so it measures 30px tall | Same |
| Number to description | `spacing/16` (16px) | `spacing/16` (16px) |
| Description | `tag/lg/regular` (16 / 24px, Roboto Mono, weight 350, tracking 1px `--rvt-font-tracking-lg`), `text/brand` | Same |
| Note (optional) | `tag/sm/regular` (12 / 16px, Roboto Mono, weight 350, tracking 1px), `text/accent`; `spacing/16` (16px) above and below, flush left | Same |
| Markup | A `ul` of stats, each an `li` with the sticker and a `p` holding the number and description, so screen readers read each stat as one item ("94% Of graduates working…") | Same |
