# Dialog

## What it is
A small window that opens over the page to ask for a decision or a few details, like confirming a deletion. People respond before going back to the page.

- Confirm deleting a saved application
- Warn about unsaved changes before leaving a form
- Collect a short note, like a room booking detail
- Confirm signing out of a web app

## When to use it
- Confirm an action that's hard to undo, like deleting a saved application
- Warn about unsaved changes before someone leaves a form
- Collect a few quick details without leaving the page, like a room booking note

## When not to use it
- A message people can read and move past. Use an alert instead
- Long forms or long content. Give it its own page instead
- Anything people didn't ask for, like a newsletter pop-up

## Types

### Type
- **Default:** The dialog by itself
- **Modal:** The same dialog over a dimmed page. People can't use the page until they respond

### Purpose
- **Default:** A title, a short message and buttons. Use it for general questions
- **Success confirmation:** Confirms something worked, like "Changes saved"
- **Warning confirmation:** Asks people to stop and check, like unsaved changes
- **Destructive confirmation:** Confirms something that can't be undone, like deleting a project. It has no close button, so people must choose
- **Form:** Collects a few details with fields and checkboxes

### Optional parts
- **Close button:** Leave it out only when people must pick one of the buttons

## Writing tips
- **Title:** The question or the result, like "Delete project?" or "Changes saved"
- **Message:** One or two short sentences
- **Buttons:** Name the action, like "Delete project" and "Keep editing", not "Yes" and "No"
- **What's next:** Say what happens, like "This can't be undone"

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Content:** The title and buttons say exactly what will happen
- **Content:** Readers are told what happens to unsaved work
- **Developer:** Focus moves into the dialog and returns to where readers were
- **Developer:** Tab stays inside the dialog while it's open
- **Developer:** Escape closes it, unless readers must choose
- **Developer:** It never closes on its own. Readers decide when

---

## Developer spec checklist

Disabled: none for the dialog itself. Buttons, fields and checkboxes inside keep their own hover, focus and disabled looks (see [Button](#button), [Select input](#select-input), [Textarea](#textarea), [Checkbox](#checkbox) and [States](#states) in Foundations).

Layering: open it with `showModal()`, so the dialog and its overlay sit in the browser's top layer, above everything. No `z-index`. See [Layering](#layering) in Foundations.

Long text: the title and body wrap onto more lines; nothing is cut off. A dialog taller than the screen scrolls inside.

**Shared rules**

- **Box:** `background/raised` fill, no radius
- **Shadow:** `shadow/lg`, one step above Dropdown menus, so a dialog always sits on top
- **Modal overlay:** a full-screen `background/overlay` at 85% behind the dialog, the same in every theme
- **Close button:** 16px `rvt-close` in `icon-color/strong`, `spacing/16` from the top and right edges

| Element | Desktop | Mobile |
| --- | --- | --- |
| Modal position | Centered on the screen, `spacing/responsive/lg` from the edges (48px). A dialog taller than the screen scrolls inside | `spacing/24` from the edges (24px) |
| Title bar (Default, Form) | `spacing/responsive/md` all sides (40px); `background/brand-subtle` fill, `border/brand` bottom border | `spacing/responsive/md` all sides (32px) |
| Title area (confirmations) | `spacing/responsive/md` all sides (40px), `spacing/16` gap; fill and bottom border `background/success-subtle` + `border/success`, `background/warning-subtle` + `border/warning`, or `background/danger-subtle` + `border/danger` | `spacing/responsive/md` all sides (32px) |
| Status sticker | 80px `check`, `minus-circle` or `x` | 64px |
| Title | `heading/lg/strong` (23 / 28px, weight 700, width 110% `font/width/semi-expanded`, heading axes); `text/brand`, `text/success`, `text/warning` or `text/danger`. Centered: under the sticker in confirmations, in the title bar in Default (the close button sits in the corner, outside the text). Left-aligned in Form | `heading/lg/strong` (20 / 24px) |
| Content | `spacing/responsive/md` all sides (40px), `spacing/responsive/xs` gap (32px) | 32px all sides, 24px gap |
| Body text | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`. Centered; left-aligned in Form | `body/base/regular` (16 / 24px) |
| Form fields | `rvt-select-input` Medium (`component/input/height-medium`, 40px tall, the same height as the buttons), `rvt-textarea`, `rvt-checkbox`, `spacing/responsive/xs` between. Every field label is `heading/sm/strong` (16 / 20px, weight 700, width 110% `font/width/semi-expanded`, heading axes) | `spacing/responsive/xs` between (24px) |
| Alignment | Everything centered (title, body, buttons) in Default and the 3 confirmations. Form stays left-aligned (title, intro, fields, buttons), because a form reads down one left edge | Same; buttons stack full width |
| Buttons | `rvt-button` Form, Medium (`component/button/height-medium`, 40px tall). Side by side, secondary then primary, `spacing/16` gap, `spacing/8` above. Centered; left-aligned in Form | Same height (40px). Stacked full width, secondary then primary, `spacing/16` gap |
| Focus | 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside (`focus/ring-offset`), on the close button, buttons and fields | Same |
| Keyboard (Modal) | Focus moves into the dialog when it opens (to Cancel in Destructive confirmation). Tab and Shift+Tab stay inside. Escape closes it, except Destructive confirmation. Clicking the overlay doesn't close it. Focus returns to the button that opened it | Same |
| Motion (Modal) | Dialog and overlay fade in, 180ms ease-out. No movement or scaling. Off when reduced motion is on | Same |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/dialog) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Corners** | 8px radius | Square (no radius) | Remove radius |
| **Shadow** | No drop shadow. Its only `box-shadow` is a 99999px spread in rgba(7,35,50,0.85) that draws the overlay | `shadow/lg` (`0 8px 24px`, 16%), one step above Dropdown menus | Add `shadow/lg`; draw the overlay as its own layer so it doesn't use the dialog's `box-shadow` |
| **Form fields** | Text input and select 48px tall, 8px padding; textarea 120px tall | Select Medium, 40px tall (`component/input/height-medium`), the same height as the buttons; textarea as on the Textarea page | Use the 40px field size |
| **Width** | Max 600px | 640px | Widen |
| **Header** | 24px top/bottom, 16px sides, no fill | 24px top/bottom, 40px sides (`spacing/responsive/md`, 40 / 32 mobile), `background/brand-subtle` fill, 1px `border/brand` below | Add fill, widen side padding |
| **Title** | 20px, 600, 125% | `heading/lg/strong` 23/28, 700, `text/brand` crimson | Larger crimson title |
| **Body** | 16px padding, 16/24 text | 40px padding (`spacing/responsive/md`), `body/base/regular` 18/28 | More padding, larger text |
| **Buttons** | Separate footer bar: #faf6ef fill, 1px top border, 16px padding | Inside the body, 32px below the text (`spacing/responsive/xs`), no footer bar | Remove the footer bar |
| **Confirmation dialogs** | Plain header | Success / warning / destructive headers tinted (e.g. `background/danger-subtle` with a `border/danger` border) and colored title, 40px header padding | Add the tinted confirmation headers |
| **Overlay** | Dark navy, rgba(7,35,50,0.85) | `background/overlay` (black) at 85%, the same in every theme | Change the color to `background/overlay`; the 85% opacity already matches |
