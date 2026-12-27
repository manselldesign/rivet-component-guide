# Empty state

## What it is
Fills a space that has nothing in it yet, like an upload area with no files, and gives people a clear next step.

- A file upload area before anything is added
- Saved programs or favorites with nothing saved yet
- An appointments list with nothing scheduled
- Search results that come back empty

## When to use it
- Where people upload files, like transcripts on an application
- Confirm what's been added before people submit, like "You've added 2 files"
- Where a list will fill up later, like saved programs or upcoming appointments

## When not to use it
- An error, like a failed upload. Use an alert instead
- A page that's still loading. Show a loading state instead
- Long instructions. Link to them instead

## Types

### Before and after files are added
- **Empty:** Nothing has been added yet. It explains what goes here and offers a way to add it
- **With files:** Shows what's been added as file chips people can remove, with a way to add more or finish

### Optional parts
- **Parts:** Include only what you need: a sticker, body text, and one or two buttons
- **Sticker:** Match the state, like a bell when empty and a check when files are added
- **Buttons:** Keep at least one, so people always have a next step

### Button order
- The main button always comes first: on the left on desktop, on top on phones
- The order stays the same on every screen, so keyboard and screen reader users meet the buttons in the order they see them

## Writing tips
- **Title:** What's happening, like "You haven't added any files"
- **Body:** What to do next, like "Drag and drop or browse files to add"
- **Buttons:** Name the action, like "Browse files" or "Upload files", not "OK" or "More info"
- **Limits:** State them before people hit them, like file types and sizes

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The sticker is decoration. The words carry the message
- **Content:** The title says what's happening in plain words
- **Content:** There's always a clear next step
- **Content:** Limits are stated before readers hit them
- **Developer:** Files can be added and removed with a keyboard alone
- **Developer:** Screen readers skip the sticker and hear when files are added

---

## Developer spec checklist

Disabled: none of its own. Its buttons and file chips keep the [Button](#button) Disabled look.

Long text: the title and body wrap onto more lines; nothing is cut off. Its buttons follow the [Button](#button) long-text rule.

**Shared rules**

- **Box:** `background/strong` fill, 2px dashed `border/default` border, no radius
- **Content:** centered
- **Button order:** main (Strong) button first on every breakpoint (left on Desktop, top on Mobile), so the DOM, keyboard and visual order match

| Element | Desktop | Mobile |
| --- | --- | --- |
| Padding | `spacing/responsive/2xl` all sides (64px) | `spacing/responsive/lg` top and bottom (36px), `spacing/24` sides (24px) |
| Sticker | 80px (`bell` empty, `check` files added), `spacing/16` below | Same |
| Content | `spacing/responsive/md` between text and buttons (40px) | `spacing/responsive/xs` (24px) |
| Title | `heading/lg/strong` (23 / 28px, weight 700, width 110% `font/width/semi-expanded`, heading axes), `text/strong` | `heading/lg/strong` (20 / 24px) |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, `spacing/16` below the title, up to 750px wide | `body/base/regular` (16 / 24px), `spacing/16` below the title |
| File chips | `rvt-button` Form, Extra-small, Normal (`component/button/height-x-small`, 24px tall) with a leading 12px `rvt-close` icon, `spacing/12` above the row, `spacing/8` apart (the same as File input chips and card tags) | `spacing/8` above the row, `spacing/8` apart |
| File chip states | Same as the Normal button: hover, pressed and focus come from `rvt-button`. Each chip is a button named "Remove" plus the file name | Same |
| Buttons | `rvt-button` Form, Medium (`component/button/height-medium`, 40px tall), side by side, Strong first, `spacing/16` gap | Same height (40px), stacked and centered in the same order (Strong on top), each button hugs its label, `spacing/16` gap |
