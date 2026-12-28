# Tabs

## What it is
A row of labels that switches between related sets of content in the same spot, one set at a time.

- Requirements for undergraduate, graduate and online programs
- Tuition for in-state and out-of-state students
- Admissions paths, like first-year and transfer
- Filters that switch one view, like today or this week

## When to use it
- When content splits into a few parallel groups, like requirements for Undergraduate, Graduate and Online programs
- When readers usually need only one group, like tuition for in-state or out-of-state students
- Keep a long program page short without hiding the main point

## When not to use it
- When readers need to compare groups side by side. Use a table instead
- Steps that happen in order. Use steps instead
- To send readers to other pages. Use a subnav instead
- Content everyone must read, like an application deadline
- More than about five groups. Use an accordion instead

## Contained or Segmented?
**Is each tab a full section of content, or a quick switch for one view?** A full section: Contained. A switch for one list or view: Segmented.

| Behind the tabs | Examples | Use |
| :--- | :--- | :--- |
| A full section with a heading, text and sometimes a list | Admission requirements for First-year, Transfer, Graduate and International students | Contained |
| Parallel groups of the same information | Tuition for in-state and out-of-state students | Contained |
| Content long enough that showing it all would bury the page | Course plans for each year of a degree | Contained |
| A filter on one list | Events for Today, This week and This month | Segmented |
| A different view of the same content | A class schedule by Day or by Week | Segmented |
| A small switch beside other controls, like a search box or sort menu | Showing news from All schools or My school | Segmented |

## Types
- **Contained:** When each tab opens a full panel of content, like a heading, text and a list. Tabs share the full width and stack on phones
- **Segmented:** As a compact switch above content that changes, like filtering an event listing by Today, This week and This month. Tabs hug their labels and stay in one row

### Optional parts
- **List:** In a Contained panel, only when it has items worth listing, like required documents
- **Label:** Segmented tabs can have a label above them, like "Admissions events" above Today, This week and This month. Leave it off only when a heading right above already says what the tabs switch

## Writing tips
- **Labels:** One or two words, like "Overview" or "Costs"
- **Parallel:** Labels read as a set, like "Fall", "Spring", "Summer"
- **First tab:** The one most readers need
- **Key information:** Keep it in the first tab. Many readers never click the others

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

Disabled: none. Every tab can be selected. If a tab has nothing to show, leave it out.

**Shared rules**

- **Selection:** one tab is always selected
- **Roles and keys:** `role="tablist"` / `role="tab"` / `role="tabpanel"`. Arrow keys move between tabs; Tab moves into the panel
- **Height:** set by Type and Size, with the label centered vertically. Size names mean the same height as buttons and fields

| Breakpoint | Size | Height |
| --- | --- | --- |
| **Desktop** | Large | 48px |
| **Mobile** | Medium | 40px |

### Tab item

| Element | Contained | Segmented |
| --- | --- | --- |
| Height, Large | `component/tabs/container-height-large` (48px, same as `component/input/height-large`) | `component/tabs/segmented-height` (32px, same as `component/input/height-small`); the group is 40px |
| Height, Medium | `component/tabs/container-height-medium` (40px, same as `component/input/height-medium`) | `component/tabs/segmented-height` (32px); the group is 40px |
| Label padding | `spacing/responsive/xs` left and right (32px Desktop, 24px Mobile) | `spacing/16` left and right (16px) |
| Label, Large | `action/lg/regular` (16 / 24px), `text/strong` | Same |
| Label, Medium | `action/sm/regular` (14 / 20px), `text/strong` | Same |
| Border | 1px `component/button/form-border` (the Normal button's outline: dark on Light, light on Dark and Crimson), all sides; one shared line between tabs. The panel below keeps `border/default` | None |
| Corner radius | 0 | 0 |
| Selected label | `action/lg/strong` or `action/sm/strong`, `component/tabs/text-selected` | Same |
| Selected fill | `background/brand` | Same |
| Hover (unselected tab) | Fill `background/tint`, label stays `text/strong`, the 1px border stays. The selected tab does not change on hover | 2px label underline, no fill; label stays `text/strong`. Same in every theme, and the underline still shows in high-contrast mode. The selected tab does not change on hover |
| Selection motion | Fill and label fade to the new tab, 150ms ease-out | The selected look (`background/brand` fill with the strong `component/tabs/text-selected` label) slides as one piece to the new tab with an even ease-in-out: 400ms, `cubic-bezier(0.45, 0, 0.2, 1)`. It starts gently, glides, and lands softly, with no overshoot or bounce, so the motion stays calm for people sensitive to movement. The fill matches the tab's exact edges, and the label color changes exactly where the fill passes. Build it as a copy of the labels in the selected style, laid over the tabs and cropped to the selected tab. Slide the crop by moving layers only (`transform`), not by redrawing them (avoid animating `clip-path`, `width` or `left`), so the motion stays smooth even while the page is swapping theme colors. Labels outside the fill always stay regular `text/strong`. Theme colors swap at once with the page. With reduced motion turned on, it moves straight to the new tab with no slide. |
| Hover during a switch | Not applicable | The moment the selection changes, every tab drops its hover underline and the selected tab has no fill of its own, so only the indicator shows. Hover stays off until the slide ends and the pointer moves again. Hover only applies on devices with a mouse or trackpad, so it never sticks after a tap |
| Focus | 2px ring (`focus/ring-width`) in the tab's own text color (`currentColor`: `text/strong`, or `component/tabs/text-selected` on the selected tab), drawn 4px inside the tab's edge (offset −6px: minus `focus/ring-width` + `spacing/4`). It never covers the tab next to it and stays clear on the selected fill in every theme | Same ring. With the sliding selected look, the selected tab's own label is `text/strong` under the slide, so set its ring to `component/tabs/text-selected`; when a tab becomes selected, the ring changes color as the slide lands (at once with reduced motion) |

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
| Panel list (optional) | `body/sm/regular` (16 / 24px), `text/default`; 6px square bullet `icon-color/brand` at `spacing/24`, `spacing/8` to the text; nested items at `spacing/responsive/md` (40px) with a 1px outline bullet; `spacing/24` between items | Same, nested items at `spacing/responsive/md` (32px) |
| Segmented group height | 40px total (32px tabs + 4px padding top and bottom); the border is drawn inside and doesn't add to it | Same |
| Segmented group padding | `spacing/4` all sides (4px) | Same |
| Segmented group fill and border | No fill (sits on the page color, like a text input), 1px `component/input/border`, drawn inside | Same |
| Segmented tabs | Hug their label, no gap | Same |
| Segmented label (optional) | `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong`, `spacing/8` (8px) above the tab group. Same as the text input label. Give it an `id` and point the tablist's `aria-labelledby` at it. With no visible label, use `aria-label` on the tablist instead | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/tabs) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Tab height and padding** | 57px, 16px all round | 48px (Large) / 40px (Medium), 32px sides desktop (`spacing/responsive/xs`), 1px `component/button/form-border` border | Change padding |
| **Selected tab** | Beige fill, dark text | Crimson fill (`background/brand`), white text (`component/tabs/text-selected`), `action/lg/strong` | Make the selected tab crimson |
| **Panel padding** | 16px | 48px desktop (`spacing/responsive/lg`), 24px mobile (`spacing/responsive/xs`) | More padding |
| **Panel heading** | 23px, 600 | `heading/lg/strong` 23/28 (20/24 mobile), 700, `text/strong` | Weight 700 |
| **Panel body** | 16/24 | `body/base/regular` 18/28 desktop, 16/24 mobile | Larger text |
| **Segmented tabs** | No example | Segmented type: 40px bar, 4px inset, no fill, 1px `component/input/border` border, with a label above | Add the segmented type |
| **Mobile** | Tabs wrap 2 by 2 | Tabs stack in one column with 1px gaps | Stack on mobile |
