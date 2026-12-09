# Timeline

## What it is
A vertical line of steps or events in order, so readers can see what happens first, next and last. Each step is a card with a short label, a title and optional details, dates and links.

- Steps to apply to a graduate program
- Phases of a campus building project
- The history of a school or program
- Milestones in a research project

## When to use it
- Use it for steps in a process, like applying to a graduate program
- Use it for milestones, like the phases of a campus building project
- Use it for a chronology, like the history of a school or program

## When not to use it
- Don't use it for topics or resources with no order. Use a list hub or cards instead
- Don't use it for one or two items. A short paragraph is enough

## Default or Centered?
**Is the page wide, and is each step short?**

| Behind the timeline | Examples | Use |
| --- | --- | --- |
| A process people follow step by step | Steps to apply to a graduate program | Default |
| Steps with long descriptions, lists or several dates | Financial aid steps with deadlines and checklists | Default |
| A timeline in a narrow column or beside a side menu | Orientation steps on a school's details page | Default |
| A short history told in a few moments | Milestones in the history of IU Bloomington | Centered |
| A wide landing page with brief steps | Phases of a campus building project | Centered |
| A short list of yearly events | Highlights of a research center's first decade | Centered |

## Types
- **Default:** Use it for most timelines. Cards sit to one side of the line
- **Centered:** Use it on wide pages with short steps. Cards alternate left and right of a center line. Phones show the Default layout

## Optional parts
- **Steps:** Add as many as the process needs, all in one timeline. The line runs unbroken from the first step to the last. Don't stack two timelines
- **Callouts:** A callout right before or after the timeline joins it with no gap. The line runs into the callout's edge
- Add a description, bullet list, important dates (up to three) or buttons (up to two) only when the step needs them
- Add dates to every step if one step has them, so the pattern stays the same

## Writing tips
- Use the label for the step's place in order, like "Step 1" or "Fall 2027". Use numbers, not words, so steps are quick to scan
- Keep titles short and specific, like "Submit your transcripts"
- Keep descriptions to one to three sentences
- Write dates in full, like "January 10, 2026", so screen readers read them clearly
- Start button text with a verb, like "Apply now" or "Register today"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Dates, lines and dots pass contrast in Light, Dark and Crimson
- **Content:** Each step has a date or label that makes sense on its own
- **Developer:** Steps are an ordered list (`ol`)
- **Developer:** Dates use a `time` element

---

## Developer spec checklist

Shared rules: the timeline is an ordered list. Cards use a `background/default` fill and `shadow/md`. The line is 1px `border/default` and never runs through a marker. Each step's marker is a ring (1px `border/default`, drawn inside) with a `background/brand` dot. Steps run in a single column on Mobile, for both types. Buttons are the Link style, Normal, Extra-large size, and fit their text. They sit side by side on Desktop and stack on Mobile, left aligned.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Line | 48px of line above the first step; continues to the bottom of the last step | 32px of line below the last card |
| Marker | 32px ring, 16px dot, 16px from the top of the step so it centers on the label bar; 16px of line above it | 24px ring, 12px dot, centered above the card in a 48px row (16px line, ring, 8px line) |
| Gap, marker to card | `spacing/24` (24px) | Marker row sits right above the card |
| Space between steps | `spacing/responsive/lg` (48px) below each card | Marker row only (48px) |
| Label bar | `background/brand`; `spacing/16` (16px) top and bottom, `spacing/responsive/md` (40px) left | `background/brand`; `spacing/16` (16px) top and bottom, `spacing/24` (24px) left and right |
| Label | `heading/xl/strong` (26 / 32px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes), `text/knockout` | `heading/xl/strong` (23 / 28px), same color |
| Card body padding | `spacing/responsive/md` (40px) left, right and bottom | `spacing/24` (24px) left, right and bottom |
| Title | `heading/md/strong` (20 / 24px, weight 700, width 110%, heading axes), `text/default`; `spacing/responsive/md` (40px) above | Same style; `spacing/24` (24px) above |
| Description | `body/sm/regular` (16 / 24px, weight 350, width 110%), `text/default`; `spacing/12` (12px) above | Same |
| Bullet list | `spacing/16` (16px) above, `spacing/8` (8px) between items; 6px `icon/brand` squares, `spacing/8` to the text | Same |
| Dates section | `spacing/24` (24px) above | `spacing/responsive/xs` (24px) above |
| Dates heading | 16px `rvt-calendar` icon in `icon/accent`, in a 32px `background/strong` circle; `spacing/8` (8px) gap; "Important dates:" in `body/sm/strong` (16 / 24px, weight 600, width 110%), `text/accent` | Same |
| Date lines | 12px below the heading (`spacing/4` + `spacing/8`), `spacing/8` (8px) between lines; name in `body/sm/strong`, date in `body/sm/regular` (16 / 24px), both `text/default` | Same |
| Buttons | `spacing/responsive/xs` (32px) above, `spacing/16` (16px) gap, side by side | `spacing/responsive/xs` (24px) above, `spacing/16` (16px) gap, stacked |
| Centered type | Three columns: card, 32px marker, card, `spacing/24` (24px) apart, with the line in the center. Odd steps sit left of the line, even steps right. Each step has its own row | Not used (shows Default) |
