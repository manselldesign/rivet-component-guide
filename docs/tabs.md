# Tabs

## What it is
A row of labels that switches between related sets of content in the same spot. Readers see one set at a time and pick the next without leaving the page.

- Requirements for undergraduate, graduate and online programs
- Tuition for in-state and out-of-state students
- Admissions paths, like first-year and transfer
- Filters that switch one view, like today or this week

## When to use it
- Use it when content splits into a few parallel groups, like requirements for Undergraduate, Graduate and Online programs
- Use it when readers usually need only one group, like tuition for in-state or out-of-state students
- Use it to keep a long program page short without hiding the main point

## When not to use it
- Don't use it when readers need to compare groups side by side. Use a table instead
- Don't use it for steps that happen in order. Use steps instead
- Don't use it to send readers to other pages. Use a subnav instead
- Don't use it for content everyone must read, like an application deadline
- Don't use it for more than about five groups. Use an accordion instead

## Contained or Segmented?
Ask one question: **Is each tab a full section of content, or a quick switch for one view?** If each tab opens its own section, use Contained. If the tabs change what one list or view shows, use Segmented.

| Behind the tabs | Examples | Use |
| :--- | :--- | :--- |
| A full section with a heading, text and sometimes a list | Admission requirements for First-year, Transfer, Graduate and International students | Contained |
| Parallel groups of the same information | Tuition for in-state and out-of-state students | Contained |
| Content long enough that showing it all would bury the page | Course plans for each year of a degree | Contained |
| A filter on one list | Events for Today, This week and This month | Segmented |
| A different view of the same content | A class schedule by Day or by Week | Segmented |
| A small switch beside other controls, like a search box or sort menu | Showing news from All schools or My school | Segmented |

## Types
- **Contained:** Use it when each tab opens a full panel of content, like a heading, text and a list. Tabs share the full width and stack on phones
- **Segmented:** Use it as a compact switch above content that changes, like filtering an event listing by Today, This week and This month. Tabs hug their labels and stay in one row

### Optional parts
- **List:** Add a list to the panel of Contained tabs only when it has items worth listing, like required documents
- **Label:** Segmented tabs can have a label above them, like the label on a text input. Use it when the tabs filter or switch something nearby, like "Admissions events" above Today, This week and This month. Leave it off only when a heading right above already says what the tabs switch

## Writing tips
- Keep labels to one or two words, like "Overview" or "Costs"
- Make labels parallel so they read as a set, like "Fall", "Spring", "Summer"
- Open the tab most readers need first
- Don't hide key information in a tab other than the first. Many readers never click the others

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The selected tab stands out without relying on color
- **Content:** Labels are short, plain and parallel
- **Content:** Nothing everyone needs is hidden in a later tab
- **Developer:** Arrow keys move between tabs
- **Developer:** Screen readers hear which tab is selected
- **Developer:** Switching tabs never clears what readers typed

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), the selected look moves to the new tab instantly instead of sliding or fading, and hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

Shared rules: one tab is always selected. Tabs use `role="tablist"` / `role="tab"` / `role="tabpanel"`, arrow keys move between tabs and Tab moves into the panel. Desktop uses Large tabs, Mobile uses Small tabs. Tab height is set by Type and Size, with the label centered vertically.

### Tab item

| Element | Contained | Segmented |
| --- | --- | --- |
| Height, Large | `component/tabs/container-height-lg` (48px) | `component/tabs/segmented-height-lg` (32px) |
| Height, Small | `component/tabs/container-height-sm` (40px) | `component/tabs/segmented-height-sm` (32px) |
| Label padding | `spacing/responsive/xs` left and right (32px Desktop, 24px Mobile) | `spacing/16` left and right (16px) |
| Label, Large | `action/lg/regular` (16 / 24px), `text/strong` | Same |
| Label, Small | `action/sm/regular` (14 / 20px), `text/strong` | Same |
| Border | 1px `border/default`, all sides | None |
| Corner radius | 0 | 0 |
| Selected label | `action/lg/strong` or `action/sm/strong`, `component/tabs/selected-text` | Same |
| Selected fill | `background/brand` | Same |
| Hover (unselected tab) | Fill `background/tint`, label stays `text/strong`, 1px `border/default` stays. The selected tab does not change on hover | Fill `component/tabs/hover-background`, label `component/tabs/hover-text` (crimson label in Light; label unchanged in Dark and Crimson). The selected tab does not change on hover |
| Selection motion | Fill and label fade to the new tab, 150ms ease-out | The selected look (`background/brand` fill with the strong `component/tabs/selected-text` label) slides as one piece to the new tab with an even ease-in-out: 400ms, `cubic-bezier(0.45, 0, 0.2, 1)`. It starts gently, glides, and lands softly, with no overshoot or bounce, so the motion stays calm for people sensitive to movement. The fill matches the tab's exact edges, and the label color changes exactly where the fill passes. Build it as a copy of the labels in the selected style, laid over the tabs and cropped to the selected tab. Slide the crop by moving layers only (`transform`), not by redrawing them (avoid animating `clip-path`, `width` or `left`), so the motion stays smooth even while the page is swapping theme colors. Labels outside the fill always stay regular `text/strong`. Theme colors swap at once with the page. With reduced motion turned on, it moves straight to the new tab with no slide. |
| Hover during a switch | Not applicable | The moment the selection changes, every tab drops its hover fill and the selected tab has no fill of its own, so only the indicator shows. Hover stays off until the slide ends and the pointer moves again. Hover only applies on devices with a mouse or trackpad, so it never sticks after a tap |
| Focus | 2px `border/accent-strong` outline just outside the tab, no gap | Same |

### Tabs

| Element | Desktop | Mobile |
| --- | --- | --- |
| Contained tab row | Horizontal, tabs share the width equally, 1px gap | Tabs stack vertically, full width, 1px gap |
| Contained panel padding | `spacing/responsive/lg` all sides (48px) | `spacing/responsive/xs` all sides (24px) |
| Contained panel border | 1px `border/default` left, right and bottom; none on top | Same |
| Contained side padding | None (the page gutter sets it) | None (the page gutter sets it) |
| Panel heading | `heading/lg/strong` (23 / 28px), `text/strong` | `heading/lg/strong` (20 / 24px) |
| Panel body | `body/base/regular` (18 / 28px), `text/default`, max width `layout/reading-width` (800px) | `body/base/regular` (16 / 24px) |
| Panel gap, heading to body to list | `spacing/24` (24px) | `spacing/24` (24px) |
| Panel list (optional) | `body/sm/regular` (16 / 24px), `text/default`; 6px square bullet `icon/brand` at `spacing/24`, `spacing/8` to the text; nested items at `spacing/responsive/md` (40px) with a 1px outline bullet; `spacing/24` between items | Same, nested items at `spacing/responsive/md` (32px) |
| Segmented group height | 40px total (32px tabs + 4px padding top and bottom); the border is drawn inside and doesn't add to it | Same |
| Segmented group padding | `spacing/4` all sides (4px) | Same |
| Segmented group fill and border | `background/tint`, 1px `component/input/border`, drawn inside | Same |
| Segmented tabs | Hug their label, no gap | Same |
| Segmented label (optional) | `heading/sm/strong` (16 / 20px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes), `text/strong`, `spacing/8` (8px) above the tab group. Same as the text input label. Give it an `id` and point the tablist's `aria-labelledby` at it. With no visible label, use `aria-label` on the tablist instead | Same |
