# Empty state

## What it is
An empty state fills a space that has nothing in it yet, like a file upload area before anyone adds a file. It says what's missing and gives people a clear next step.

- A file upload area before anything is added
- Saved programs or favorites with nothing saved yet
- An appointments list with nothing scheduled
- Search results that come back empty

## When to use it
- Use it where people upload files, like transcripts on an application
- Use it to confirm what's been added before people submit, like "You've added 2 files"
- Use it where a list will fill up later, like saved programs or upcoming appointments

## When not to use it
- Don't use it for an error, like a failed upload. Use an alert instead
- Don't use it for a page that's still loading. Show a loading state instead
- Don't fill it with long instructions. Link to them instead

## Types

### Before and after files are added
- **Empty:** Nothing has been added yet. It explains what goes here and offers a way to add it
- **With files:** Shows what's been added as file chips people can remove, with a way to add more or finish

### Optional parts
- Include only the parts you need: a sticker, body text, and one or two buttons
- Use a sticker that matches the state, like a bell when empty and a check when files are added
- Keep at least one button so people always have a next step

### Button order
- The main button always comes first: on the left on desktop, on top on phones
- Keep the same order on every screen so people using a keyboard or screen reader meet the buttons in the order they see them

## Writing tips
- Write the title as what's happening, like "You haven't added any files"
- Use the body to say what to do next, like "Drag and drop or browse files to add"
- Label buttons with the action, like "Browse files" or "Upload files", not "OK" or "More info"
- Tell people about limits before they hit them, like file types and sizes

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text and borders pass contrast in Light, Dark and Crimson
- **Design:** The sticker is decoration. The words carry the message
- **Content:** The title says what's happening in plain words
- **Content:** There's always a clear next step
- **Content:** Limits are stated before readers hit them
- **Developer:** Readers can add and remove files with only a keyboard
- **Developer:** Screen readers skip the sticker and hear when files are added

---

## Developer spec checklist

Shared rules: `background/strong` fill, 2px dashed `border/default` border, no radius. Content centered. Main (Strong) button first on every breakpoint (left on Desktop, top on Mobile), so the DOM, keyboard and visual order match.

| Element | Desktop | Mobile |
| --- | --- | --- |
| Padding | `spacing/responsive/2xl` all sides (64px) | `spacing/responsive/lg` top and bottom (36px), `spacing/24` sides (24px) |
| Sticker | 80px (`bell` empty, `check` files added), `spacing/16` below | Same |
| Content | `spacing/responsive/md` between text and buttons (40px) | `spacing/responsive/xs` (24px) |
| Title | `heading/lg/strong` (23 / 28px, weight 700, width 110% `--rvt-font-width-semi-expanded`, heading axes), `text/strong` | `heading/lg/strong` (20 / 24px) |
| Body | `body/base/regular` (18 / 28px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `text/default`, `spacing/16` below the title, up to 750px wide | `body/base/regular` (16 / 24px), `spacing/16` below the title |
| File chips | `rvt-button` Form, Small, Normal (`component/button/height-sm`, 24px tall) with a leading 12px `rvt-close` icon, `spacing/12` above the row, `spacing/12` apart | `spacing/8` above the row, `spacing/12` apart |
| File chip states | Same as the Normal button: hover, pressed and focus come from `rvt-button`. Each chip is a button named "Remove" plus the file name | Same |
| Buttons | `rvt-button` Form, Large (`component/button/height-lg`, 40px tall), side by side, Strong first, `spacing/16` gap | Same height (40px), stacked and centered in the same order (Strong on top), each button hugs its label, `spacing/8` gap |
