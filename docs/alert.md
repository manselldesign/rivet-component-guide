# Alert

## What it is

An alert is a colored box that tells readers something important about the page or a task, like a deadline change or a problem with a form. It stands out from the rest of the content so people don't miss it.

- Announce a closed office or a weather delay
- Share an extended application deadline
- Confirm a form was submitted
- Explain a form error and how to fix it

## When to use it

- Use it to share time-sensitive news, like a closed office or an extended application deadline
- Use it to confirm something worked, like "Your registration was submitted"
- Use it to warn people before they make a mistake or miss a step
- Use it to explain an error and how to fix it
- Use the Default alert as a note on Details pages, for something readers shouldn't miss, like a deadline

## When not to use it

- Don't use it for general page content or marketing. Use regular text or a callout instead
- Don't stack several alerts on one page. Combine them or pick the most important one
- Don't use it for messages that never change. If it's always there, it's just content

## Types

### Status

- **Info:** Use for helpful news that isn't urgent, like new advising hours
- **Success:** Use to confirm something worked, like a submitted form
- **Warning:** Use when something could go wrong, like a deadline that's coming up soon
- **Danger:** Use when something went wrong or needs action now, like a failed payment
- **Default:** Use for general notices that don't fit a status, like a campus-wide announcement

### Type

- **Default:** A title, a short message, and an optional bulleted list
- **Buttons:** Adds one or two buttons when you want people to act, like "Register now"
- **Inline:** One short line with no title. Use it next to a form field or section it's about

### Optional parts

- **Close button:** Only Info and Success alerts have one, so readers can dismiss news they've read. Warning, Danger and Default alerts stay until the issue is fixed or the notice ends

## Writing tips

- Keep the title to a few words that sum up the message
- Keep the message to one or two short sentences
- Say what happened and what to do next
- Use a list only for short, related items, like missing documents
- Button labels should start with a verb ("Update payment"), not "Click here"
- Don't rely on color alone. Say "Error" or "Warning" in the words too

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** Every status has an icon, not only a color
- **Content:** The message says what happened and what to do next
- **Content:** The words are plain, with no codes or jargon
- **Developer:** Screen readers hear a new alert without losing their place
- **Developer:** Alerts stay until readers close them. They never vanish on a timer
- **Developer:** Readers can reach the buttons and close it with only a keyboard

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

### Default and Buttons

Shared rules: icon and title sit side by side on Desktop and Mobile. Description, list and buttons all start 36px in (28px icon + 8px gap), flush with the title text. All spacing is on a 4px grid.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/24` (24px) all sides | `spacing/16` (16px) all sides |
| Container gap | `spacing/16` (16px) between title block, list and actions | Same |
| Background | `background/{status}-subtle` | Same |
| Border | 1px `border/{status}`, drawn inside the box (`box-sizing: border-box`), so it doesn't add to the width | Same |
| Title row | Icon and title side by side, `spacing/8` (8px) gap, top-aligned | Same |
| Status icon | 28px circle, `background/{status}-strong`, 16px glyph centered | Same |
| Title | `heading/md/strong` (20 / 24px), `text/{status}`, 2px top padding so the first line centers on the 28px icon | Same |
| Title colors | Info `text/info`, Success `text/success`, Warning `text/warning`, Danger `text/danger`, Default `text/brand` | Same |
| Close button | 16px icon, `icon/strong`, 16px from top and right (no token). Hover `component/button/form-text-hover`, the same hover color as buttons. On Info and Success only | Same |
| Description and list indent | 36px left (28px icon + `spacing/8`), flush with the title text | Same |
| Description | `body/sm/regular` (16 / 24px), `text/default`, `spacing/8` (8px) below title row, text max width `layout/reading-width` (800px) | Same |
| List | `body/sm/regular` (16 / 24px), `text/default`, items `spacing/8` (8px) apart, each item 24px tall, bullet 6px `icon/default` centered in a 24px slot, `spacing/8` (8px) bullet to text, max width 920px | Same |
| Height with title, description and 3 list items | 212px (276px with buttons) | 244px (364px with buttons, stacked) at 327px wide |

### Buttons actions row

| Element | Desktop | Mobile |
| --- | --- | --- |
| Actions row | `spacing/8` (8px) top padding, 36px left indent (flush with the title text), `spacing/16` (16px) between buttons | `spacing/8` (8px) top padding, 36px left indent, buttons stacked, `spacing/16` (16px) apart |
| Buttons | `rvt-button` Form, Large, no style overrides. Primary = Style Strong, Secondary = Style Normal. The primary button is always shown with the row; the secondary button is optional | Same |
| Row hidden | When the alert has no buttons, the whole row is removed, including its top padding, so nothing is left below the text | Same |
| Button height | `component/button/height-lg` (40px) | Same |
| Button padding | `spacing/16` (16px) left and right | Same |
| Button label | `action/lg/strong` (16 / 24px) | Same |
| Primary button | `component/button/form-background` (`#1f2528`), label `text/knockout` | Same |
| Secondary button | 1px `component/button/form-border` (`#1f2528`), label `component/button/form-text` | Same |

### Inline

| Element | Desktop | Mobile |
| --- | --- | --- |
| Container padding | `spacing/4` (4px) all sides, so the space left of the icon matches the space above and below it | Same |
| Gap | `spacing/8` (8px) icon to text. Icon and text top-aligned | Same |
| Background | `background/{status}-subtle` | Same |
| Border | 1px `border/{status}`, drawn inside the box (`box-sizing: border-box`), so it doesn't add to the width | Same |
| Icon | 24px circle, `background/{status}-strong`, `border-radius/full`, 12px glyph centered, in a 24 × 24px slot. Top-aligned; it stays on the first line when the message wraps | Same |
| Message | `body/xs/regular` (14 / 20px), `text/default`, 2px top padding so the first line centers on the 24px icon, hugs its text, max width 500px | `body/xs/regular` (14 / 20px), fills the width and wraps. With a close button, max width 280px so the text clears the button |
| Close button | 12px icon, `icon/strong`, sits inside the message row, 4px from top and right (no token). Hover `component/button/form-text-hover`, the same hover color as buttons. On Info and Success only | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/alert) differs from this spec, in the order of the component. Checked December 10, 2026, in Light, Dark and Crimson, at Desktop and Mobile. Token names are from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`).

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Container padding, Desktop** | 16px (`--rvt-spacing-sm`) all sides | 24px (`--rvt-spacing-md`) all sides | Change the padding token. Mobile already matches at 16px |
| **Text indent** | 56px left padding (padding + 32px icon + 8px gap, set as one calc) | Desktop 60px (24 + 28 + 8), Mobile 52px (16 + 28 + 8) | Follows from the padding and icon fixes. A flex row (icon, then a text column) is simpler than the calc |
| **Status icon** | 32px circle (`--rvt-spacing-lg`) | 28px circle (`--rvt-size-28`) | Use the size token |
| **Title size** | Fluid 18 to 20px on 24 to 28px line height (`--rvt-font-18-fluid-bold`) | 20px on 24px line height at every screen size (`--rvt-size-20`, `--rvt-size-24`) | Drop the fluid font |
| **Title weight** | 600 (`--rvt-font-weight-bold`) | 700 (not in Rivet core yet) | Add a 700 weight to Rivet tokens |
| **Title width** | 125% (`--rvt-font-width-expanded`) | 110% (`--rvt-font-width-semi-expanded`) | Swap the width token |
| **Close icon color** | The status color | `#1f2528` (`--rvt-color-base-main`) | Change the color token |
| **Close icon hover** | `#14181a` (`--rvt-color-base-dark`) in every theme | Same as the button text hover: Light `#000000` (`--rvt-color-base-ultra-dark`), Dark and Crimson `#efdfc8` (`--rvt-color-brand-light`), with the button's 150ms fade (instant with reduced motion) | Reuse the button hover color for each theme |
| **Close icon position** | About 25px from the top and right edges | 16px from the top and right edges | Move it in |
| **Close button visibility** | On all five statuses | Info and Success only | Remove it from Warning, Danger and Default |
| **List bullets** | Built-in square markers, 16px left padding (`--rvt-spacing-sm`) | 6px square (`--rvt-size-6`), `--rvt-color-base-body`, centered in a 24px slot, 8px to the text (`--rvt-spacing-xs`) | Replace the built-in markers with a custom bullet |
| **List item gap** | 4px (`--rvt-spacing-xxs`) | 8px (`--rvt-spacing-xs`) | Change the gap token |
| **Description max width** | None | 800px (`layout/reading-width`, not in Rivet core yet) | Add the max width; add a reading-width token to Rivet tokens |
| **Buttons** | `rvt-button--medium`: 32px tall, 14 / 20px label (`--rvt-font-14-bold`) | 40px tall (`--rvt-size-40`), 16 / 24px label (`--rvt-font-16-bold`), 16px side padding | Rivet core has 48, 32 and 24px buttons; add a 40px size to Rivet tokens |
| **Space between buttons** | 8px (`--rvt-spacing-xs`) | 16px (`--rvt-spacing-sm`) | Change the gap token |
| **Buttons, Mobile** | Side by side, wrapping | Stacked, 16px apart (`--rvt-spacing-sm`) | Stack the buttons on Mobile |
| **Dark theme** | Stays light (the alert resets itself to the Light theme) | Background `#000000` (`--rvt-color-base-ultra-dark`); title, text, bullets and close icon `#ffffff` (`--rvt-color-base-ultra-light`); border and icon keep the status colors | Remove the Light theme reset so the alert follows the theme |
| **Crimson theme** | Stays light | Background `#420505` (`brand-ultra-dark`, not in Rivet core yet); text `#ffffff` (`--rvt-color-base-ultra-light`) | Add the token, then theme the alert the same way as Dark |
| **Inline message text** | 16 / 24px (`--rvt-font-16`) | 14 / 20px (`--rvt-font-14`) | Swap the font token |
| **Inline icon glyph** | 16px | 12px (`--rvt-size-12`), centered in the 24px circle | Shrink the glyph |
| **Inline message top padding** | None | 2px, so the first line centers on the 24px icon | Add after the font change |
| **Inline message max width** | None | Desktop 500px; Mobile fills the width, 280px with a close button | Add the max widths |
| **Inline close button** | Not built | 12px icon (`--rvt-icon-close-small`), `#1f2528` (`--rvt-color-base-main`), 4px from top and right, Info and Success only, same hover as above | Add the close button |
| **Inline, Dark and Crimson** | Stays light | Same theming as the Default alert | Same fix as above |

Already matching: Light theme status colors for background, border, icon and title (for example Info `--rvt-color-info-background`, `--rvt-color-info-border`, `--rvt-color-info-main`), the 1px border, 8px from title to description, 16px between description, list and buttons, 24px above the buttons, and the Inline padding (4px), icon circle (24px) and icon-to-text gap (8px).

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Only the Default type is in the CMS. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge rvt-badge--subtle rvt-badge--danger">No</span> | | Follows the page theme |
| Status | Dropdown: Default, Info, Success, Warning, Danger | <span class="rvt-badge">Required</span> | Sets the color and icon |
| Title | Text (one line), 60 characters | <span class="rvt-badge">Required</span> | Say the key point in a few words, like "Fall career fair is September 17" |
| Body | WYSIWYG rich text (bold, italic, link) | | One or two short sentences. Say what happened and what to do next. Left blank, only the title shows |
| Show list? | Checkbox | | A few short, related bullet points, like documents to bring |
| ↳ List items, 1 to 5 | Repeatable group: Item (text, one line) | <span class="rvt-badge">Required</span> | One short line each |

**Status dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Default | General notice that fits no status |
| Info | Helpful news that isn't urgent |
| Success | Confirms something worked |
| Warning | Something could go wrong soon |
| Danger | Something went wrong or needs action now |

### On layouts

| Layout | What changes |
| --- | --- |
| Details Page | Called "Note" in the section list. Default type only, at text width. |

### Set by the template (no fields)

- Type: always Default. The Buttons and Inline types are for apps and forms, so they aren't in the CMS
- Close button: shown on Info and Success only, set by the status
- The status icon, colors and border, set by the status
- Desktop or mobile sizing, set by the screen size
- Hover and focus
- Spacing and the list bullets

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Status | Dropdown | `status` |
| Title | Text, max 60 characters | `title` |
| Body | WYSIWYG. Empty hides the body (`hasBody` off) | `body` |
| Show list? | Checkbox | `showList` |
| List items | Group, multiple, min 1, max 5 | `listItems` |
| Item | Text | `item` |
