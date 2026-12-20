# Calendar tile

## What it is
A small square that stacks the month, day and year, so readers spot the date before the details.

- Event lists on a department or calendar page
- Key dates, like the start of a term
- Application or registration deadlines
- News cards where the date matters

## When to use it
- Next to an event in a list, like a lecture series or campus events page
- Show a key date, like an application deadline or the start of a term
- On news or announcement cards when the date matters, like a closing date

## When not to use it
- Date ranges that span several days. Write the range in text instead
- Times. Put the time in the event details
- A page's publish date. Use plain text

## Types

### Parts
- **Month:** Short month name, like "JUN", in capital letters. Always shown
- **Day:** The day of the month, in large type. Always shown
- **Year:** Show it when the date isn't in the current year or could be unclear. Hide it in a list of upcoming events

## Writing tips
- **Month:** Three letters: JAN, FEB, MAR
- **Day:** No leading zero. Write 5, not 05
- **Full date:** Keep it in the nearby text too, like "June 21, 2025", for screen readers and search

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Month and day pass contrast in Light, Dark and Crimson
- **Content:** The full date is written out for screen readers, like "March 4, 2026", not just "MAR 4"
- **Developer:** Uses a `time` element with a full `datetime` value

---

## Developer spec checklist

### Default

| Element | Spec |
| --- | --- |
| Tile size | 128 × 128px, fixed |
| Tile padding | `spacing/16` all sides |
| Background | `component/calendar-tile/background` (`color/brand/extra-light`, #FAF6EF), the same in every theme |
| Corner radius | 0 |
| Content alignment | Centered, stacked vertically |
| Gap between month, day and year | `spacing/12` |
| Month | `tag/lg/caps` (16 / 24px, weight 350, Roboto Mono, `font/tracking/xl` 2px), uppercase, `component/calendar-tile/text` (`color/brand/main`) |
| Day | `component/number/strong` (42 / 44px, weight 825, width 150%, Roboto Flex, no tracking), trimmed to cap height, `component/calendar-tile/text` (`color/brand/main`) |
| Year | `tag/lg/caps` (16 / 24px, weight 350, Roboto Mono, `font/tracking/xl` 2px), `component/calendar-tile/text` (`color/brand/main`) |
| Optional parts | Year can be hidden. Month and Day are always shown |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/cal) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Month / year** | Scaled with the tile, caps mono, 0.12em tracking (e.g. 24/30 in a 192px card tile) | `tag/lg/caps` 16/24, 2px tracking | Keep the tile's fluid size, but set month and year to a fixed 16/24 |
| **Day number** | Scaled with the tile, weight 825, width 150% (e.g. 61.5/76.9 in cards) | `component/number/strong` 42/44 | Fixed 42/44 inside the fluid tile |

Already matching: crimson text on #faf6ef (brand extra light), month/day/year stacked and centred.
