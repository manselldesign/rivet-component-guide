# Alert

## What it is

A colored box for news readers shouldn't miss, like a deadline change or a form error.

- Closed office or weather delay
- Extended application deadline
- Form submitted
- Form error and how to fix it

## When to use it

- Time-sensitive news, like a closed office or an extended deadline
- Confirm something worked: "Your registration was submitted"
- Warn before a mistake or a missed step
- Explain an error and how to fix it
- A must-read note on a Details page, like a deadline. Use the Default alert

## When not to use it

- General content or marketing. Use regular text or a callout
- Several alerts on one page. Combine them or keep the most important
- Messages that never change. Make them regular content

## Types

### Intent

- **Normal:** General notices with no status, like a campus-wide announcement
- **Info:** Helpful, not urgent, like new advising hours
- **Success:** Something worked, like a submitted form
- **Warning:** Something could go wrong, like a deadline coming up
- **Danger:** Something went wrong or needs action now, like a failed payment

### Type

- **Default:** A title, a short message and an optional bulleted list
- **Buttons:** Adds one or two buttons when people need to act, like "Register now"
- **Inline:** One short line, no title. Place it next to the field or section it's about

### Optional parts

- **Close button:** Info and Success only, so readers can dismiss news they've read
- **No close button:** Normal, Warning and Danger. They stay until the issue is fixed or the notice ends

## Writing tips

- **Title:** A few words that sum up the message
- **Message:** One or two short sentences. Say what happened and what to do next
- **List:** Short, related items only, like missing documents
- **Buttons:** Start with a verb ("Update payment"), not "Click here"
- **Status:** Say "Error" or "Warning" in words. Don't rely on color alone

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon, not only a color
- **Content:** The message says what happened and what to do next
- **Content:** Plain words. No codes or jargon
- **Developer:** Screen readers hear a new alert without losing their place
- **Developer:** Alerts stay until closed. They never vanish on a timer
- **Developer:** Buttons and close work with a keyboard alone

## Developer spec checklist

**Width:** every alert type fills its container (`width: 100%`); it never shrinks to fit its text. The section it sits in sets the width: the page's text column for Default and Buttons, and the form field (up to 640px) for Inline status messages. The box stays full width while the text inside keeps its own max width (800px description, 500px Inline message), so the close button always sits in the same top-right spot.

Reduced motion: hover and focus changes happen instantly. See [Motion](#motion) in Foundations.

Disabled: none of its own. Its buttons keep the [Button](#button) Disabled look.

### Default and Buttons

**Shared rules**

- **Icon and title:** side by side on Desktop and Mobile
- **Indent:** on Desktop, the description, list and buttons start 32px in: the 24px icon (`size/icon/lg`) plus `spacing/8`, flush with the title text. On Mobile they run full width under the icon and title, so narrow screens get more room for the text
- **Grid:** all spacing is on a 4px grid

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/24` (24px) all sides | `spacing/16` (16px) all sides |
| Container gap | `spacing/16` (16px) between title block, list and actions | Same |
| Background | `background/{status}-subtle` | Same |
| Border | `border-width/thin` (1px) `border/{status}`, drawn inside the box (`box-sizing: border-box`), so it doesn't add to the width | Same |
| Status bar | `component/alert/bar-width` (4px) on the left edge, color `component/alert/bar-{status}`. Drawn inside the box on top of the border (a second inset box-shadow), so it adds nothing to the size and the padding stays the same. Light: the strong status color (Normal `border/brand-contrast`, the others `border/{status}-fixed`). Dark and Crimson: the same color as the border (`border/{status}`, Normal `border/brand`). On Dark and Crimson it's the main status cue, since the icons there are white. Warning on Light is 2.1:1 against the fill: the bar backs up the icon and words, which carry the status | Same |
| Title row | Icon and title side by side, `spacing/8` (8px) gap, top-aligned | Same |
| Status icon | 24px circle (`size/icon/lg`), `background/{status}-strong`, 16px glyph centered, glyph `icon-color/on-status-strong` (`icon-color/on-warning-strong` on Warning) | Same |
| Title | `heading/md/strong` (20 / 24px), `text/{status}`, no top padding: its 24px line matches the 24px icon, so they center | Same |
| Title colors | Normal `text/brand`, Info `text/info`, Success `text/success`, Warning `text/warning`, Danger `text/danger` | Same |
| Close button | 16px icon, `icon-color/strong`, 16px from top and right (no token). Hover `component/button/form-text-hover`, the same hover color as buttons. On Info and Success only | Same |
| Description and list indent | 32px left: 24px icon + `spacing/8`, flush with the title text | None: full width under the icon and title |
| Description | `body/sm/regular` (16 / 24px), `text/default`, `spacing/8` (8px) below title row, text max width `layout/reading-width` (800px) | Same |
| List | `body/sm/regular` (16 / 24px), `text/default`, items `spacing/8` (8px) apart, each item 24px tall, bullet 6px `icon-color/default` centered in a 24px slot, `spacing/8` (8px) bullet to text, max width 920px | Same |
| Height with title, description and 3 list items | 212px (276px with buttons) | 216px (336px with buttons, stacked) at 327px wide |

### Buttons actions row

| Element | Desktop | Mobile |
| --- | --- | --- |
| Actions row | `spacing/8` (8px) top padding, `spacing/32` (32px) left indent (flush with the title text), `spacing/16` (16px) between buttons | `spacing/8` (8px) top padding, no left indent, buttons stacked, `spacing/16` (16px) apart |
| Buttons | `rvt-button` Form, Medium, no style overrides. Primary = Tone Strong, Secondary = Tone Normal. The primary button is always shown with the row; the secondary button is optional | Same |
| Row hidden | When the alert has no buttons, the whole row is removed, including its top padding, so nothing is left below the text | Same |
| Button height | `component/button/height-medium` (40px) | Same |
| Button padding | `spacing/16` (16px) left and right | Same |
| Button label | `action/lg/strong` (16 / 24px) | Same |
| Primary button | `component/button/form-background`, label `text/knockout` | Same |
| Secondary button | 1px `component/button/form-border`, label `component/button/form-text` | Same |

### Inline

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/4` (4px) top, right and bottom; `spacing/8` (8px) left, so the icon clears the 4px status bar and the space between the bar and the icon slot matches the space above and below it. Still 32px tall with one line | Same |
| Gap | `spacing/4` (4px) icon to text. Icon and text top-aligned | Same |
| Background | `background/{status}-subtle` | Same |
| Border | `border-width/thin` (1px) `border/{status}`, drawn inside the box (`box-sizing: border-box`), so it doesn't add to the width | Same |
| Status bar | `component/alert/bar-width` (4px) on the left edge, color `component/alert/bar-{status}`. Drawn inside the box on top of the border (a second inset box-shadow), so it adds nothing to the size and the padding stays the same. Light: the strong status color (Normal `border/brand-contrast`, the others `border/{status}-fixed`). Dark and Crimson: the same color as the border (`border/{status}`, Normal `border/brand`). On Dark and Crimson it's the main status cue, since the icons there are white. Warning on Light is 2.1:1 against the fill: the bar backs up the icon and words, which carry the status | Same |
| Icon | 16px outline icon (`size/icon/md`), no circle behind it, centered in a 24 × 24px slot: `rvt-bell` (Normal), `rvt-info-circle` (Info), `rvt-check-circle` (Success), `rvt-minus-circle` (Warning), `rvt-exclamation-circle` (Danger). Color `icon-color/{status}` (Normal `icon-color/brand`): the status color on Light, white on Dark and Crimson. Warning uses `icon-color/warning` (charcoal on Light) because the warning orange is too faint on the cream fill (2.1:1, under the 3:1 minimum for icons). Top-aligned; it stays on the first line when the message wraps | Same |
| Message | `body/xs/strong` (14 / 20px, weight 600), `text/default`, 2px top padding so the first line centers on the icon, hugs its text, max width 500px. Bold because the message is the whole alert: there's no title | `body/xs/strong` (14 / 20px, weight 600), fills the width and wraps. With a close button, max width 280px so the text clears the button |
| Close button | 12px icon, `icon-color/strong`, sits inside the message row, 4px from top and right (no token). Hover `component/button/form-text-hover`, the same hover color as buttons. On Info and Success only | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/alert) on December 10, 2026, in Light, Dark and Crimson, at desktop and mobile widths. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Container padding, Desktop** | 16px (`--rvt-spacing-sm`) all sides | 24px (`spacing/24`) all sides | Change the padding token. Mobile already matches at 16px |
| **Text indent** | 56px left padding (padding + 32px icon + 8px gap, set as one calc) | Desktop 60px (24 + 28 + 8), Mobile 52px (16 + 28 + 8) | Follows from the padding and icon fixes. A flex row (icon, then a text column) is simpler than the calc |
| **Status icon** | 32px circle (`--rvt-spacing-lg`) | 24px circle (`size/icon/lg`) | Use the size token |
| **Title size** | Fluid 18 to 20px on 24 to 28px line height (`--rvt-font-18-fluid-bold`) | 20px on 24px line height at every screen size (`type/size/20`, `type/line-height/24`) | Drop the fluid font |
| **Title weight** | 600 (`--rvt-font-weight-bold`) | 700 (not in Rivet core yet) | Add a 700 weight to Rivet tokens |
| **Title width** | 125% (`--rvt-font-width-expanded`) | 110% (`font/width/semi-expanded`) | Swap the width token |
| **Close icon color** | The status color | `icon-color/strong` | Change the color token |
| **Close icon hover** | `#14181a` (`--rvt-color-base-dark`) in every theme | Same as the button text hover, `component/button/form-text-hover` (follows the theme), with the button's 150ms fade (instant with reduced motion) | Reuse the button hover color for each theme |
| **Close icon position** | About 25px from the top and right edges | 16px from the top and right edges | Move it in |
| **Close button visibility** | On all five statuses | Info and Success only | Remove it from Normal, Warning and Danger |
| **List bullets** | Built-in square markers, 16px left padding (`--rvt-spacing-sm`) | 6px square, `icon-color/default`, centered in a 24px slot, 8px to the text (`spacing/8`) | Replace the built-in markers with a custom bullet |
| **List item gap** | 4px (`--rvt-spacing-xxs`) | 8px (`spacing/8`) | Change the gap token |
| **Description max width** | None | 800px (`layout/reading-width`, not in Rivet core yet) | Add the max width; add a reading-width token to Rivet tokens |
| **Buttons** | `rvt-button--medium`: 32px tall, 14 / 20px label (`--rvt-font-14-bold`) | 40px tall (`component/button/height-medium`), 16 / 24px label (`action/lg/strong`), 16px side padding | Rivet core has 48, 32 and 24px buttons; add a 40px size to Rivet tokens |
| **Space between buttons** | 8px (`--rvt-spacing-xs`) | 16px (`spacing/16`) | Change the gap token |
| **Buttons, Mobile** | Side by side, wrapping | Stacked, 16px apart (`spacing/16`) | Stack the buttons on Mobile |
| **Dark theme** | Stays light (the alert resets itself to the Light theme) | Background `background/brand-subtle` (black on Dark); title, text, bullets and close icon follow their theme tokens and turn white; border and icon keep the status colors | Remove the Light theme reset so the alert follows the theme |
| **Crimson theme** | Stays light | Background `background/brand-subtle` (darkest crimson on Crimson, not in Rivet core yet); text follows its theme tokens and turns white | Add the token, then theme the alert the same way as Dark |
| **Status bar** | Not in the 12/10 check (added to the design 12/28/26) | 4px bar on the left edge of every type (`component/alert/bar-width`), color `component/alert/bar-{status}`, drawn inside on top of the border | Add a second inset shadow before the border one, for example Info: `box-shadow: inset var(--rvt-component-alert-bar-width) 0 0 var(--rvt-component-alert-bar-info), inset 0 0 0 var(--rvt-border-width-thin) var(--rvt-border-info)`; add the 6 new tokens |
| **Inline left padding** | Not in the 12/10 check (changed in the design 12/28/26) | `spacing/8` (8px) on the left, `spacing/4` (4px) on the other sides | Set the Inline padding to 4px 4px 4px 8px so the icon clears the status bar |
| **Inline message text** | 16 / 24px (`--rvt-font-16`) | 14 / 20px, weight 600 (`body/xs/strong`) | Swap the font token |
| **Inline icon** | 16px | 16px outline icon (`size/icon/md`) with no circle, centered in a 24px slot: `rvt-bell`, `rvt-info-circle`, `rvt-check-circle`, `rvt-minus-circle`, `rvt-exclamation-circle`; color `icon-color/{status}` | Keep the 16px size; use the outline circle icons and the `icon-color` tokens |
| **Inline message top padding** | None | 2px, so the first line centers on the icon | Add after the font change |
| **Inline message max width** | None | Desktop 500px; Mobile fills the width, 280px with a close button | Add the max widths |
| **Inline close button** | Not built | 12px close icon (`size/icon/sm`), `icon-color/strong`, 4px from top and right, Info and Success only, same hover as above | Add the close button |
| **Inline, Dark and Crimson** | Stays light | Same theming as the Default alert | Same fix as above |

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | No | | Follows the page theme |
| Intent | Dropdown: Normal, Info, Success, Warning, Danger | Required | Sets the color and icon |
| Title | Text (one line) | Required | Under 60 characters. The key point, like "Fall career fair is September 17" |
| Body | WYSIWYG rich text (bold, italic, link) | | One or two short sentences: what happened and what to do next |
| Show list? | Checkbox | | A few short, related points, like documents to bring |
| ↳ List items, 1 to 5 | Repeatable group: Item (text, one line) | Required | One short line each |

**Intent dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Normal | General notice that fits no status |
| Info | Helpful news that isn't urgent |
| Success | Confirms something worked |
| Warning | Something could go wrong soon |
| Danger | Something went wrong or needs action now |

### On layouts

| Layout | What changes |
| --- | --- |
| Details Page | Called "Note" in the section list. Default type only, at text width |

### Set by the template (no fields)

- Type: always Default. The Buttons and Inline types are for apps and forms, so they aren't in the CMS
- Close button: shown on Info and Success only, set by the intent
- The status icon, colors and border, set by the intent
- Desktop or mobile sizing, set by the screen size
- Hover and focus
- Spacing and the list bullets

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Intent | Dropdown | `intent` |
| Title | Text, max 60 characters | `title` |
| Body | WYSIWYG. Empty hides the body (`hasBody` off) | `body` |
| Show list? | Checkbox | `showList` |
| List items | Group, multiple, min 1, max 5 | `listItems` |
| Item | Text | `item` |
