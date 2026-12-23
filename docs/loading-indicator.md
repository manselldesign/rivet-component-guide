# Loading indicator

## What it is
A ring of eight small circles that grow and fade in turn, to show something is on its way and the page hasn't stopped working.

- Search results that are still coming in
- A course list loading after a filter changes
- A form sending, after someone presses Submit
- A file uploading in an upload area

## When to use it
- When something takes longer than about a second, like loading search results or saving a form
- In the spot where the content will appear, so people know where to look
- Inside a button or small area with the X-small size, like "Submit" while a form sends

## When not to use it
- Quick changes that finish in under a second. The flash is more distracting than helpful
- When you can show progress, like an upload that's 40% done. Show the progress instead
- More than one on a page at a time. Show one for the area that's loading
- An empty area. Use an empty state instead

## Types

### Size
- **X-small (24px):** Inside buttons, form fields and other tight spaces
- **Large (48px):** In most cases, like a card or a section that's loading
- **X-large (64px):** When a whole page or a large area is loading

### Reduced motion
With reduced motion on, the circles stop growing and only fade, in a slower wave. People still see that something is happening.

## Writing tips
- **Screen reader label:** Say what's loading, like "Loading search results". "Loading" works when the context is clear
- **Long waits:** Add a short line beside it, like "This can take up to a minute"
- **When it finishes:** Show the result or a message. Don't leave people guessing

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** The circles pass contrast against the background in Light, Dark and Crimson
- **Design:** Show it only where the content will appear, and only one at a time
- **Content:** The screen reader label says what's loading
- **Developer:** Screen readers hear the label once, not over and over
- **Developer:** With reduced motion on, the circles only fade
- **Developer:** When loading finishes, it's removed and focus stays where it was

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), the circles stay at 80% size and only fade, in a slower 2.4s wave. Don't turn the animation off completely, or it looks frozen.

| Element | Default | Reduced motion |
| --- | --- | --- |
| Wrapper | `role="status"` with a visually hidden label ("Loading" or what's loading). Square, no padding, no fill | Same |
| Size | X-small 24px, Large 48px (default), X-large 64px | Same |
| Circles | 8 circles, each 20% of the size (X-small 4.8px, Large 9.6px, X-large 12.8px), `border-radius/full`, `aria-hidden="true"` | Same circles, held at 80% scale |
| Placement | Evenly spaced in a ring, every 45°, starting at the top. Each circle's center sits 40% of the size from the middle | Same |
| Color | `icon-color/accent`, so it follows the theme | Same |
| Motion | Each circle grows from 60% to full size and fades from 50% to full opacity, then eases back and rests. One loop is 1.6s, `cubic-bezier(.45, 0, .55, 1)`: up over the first 25%, back down by 50%, resting for the rest. Circles start 0.2s apart, clockwise from the top | Opacity only: 35% to full and back. One loop is 2.4s: up over the first 30%, back down for the rest. Circles start 0.3s apart, clockwise |
| Loops | Repeats until loading finishes | Same |
| Announcement | Screen readers announce the label once when it appears | Same |
| When done | Remove it and show the content or a message. Keep focus where it was | Same |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/loader) differs from this spec, in the order of the component. Checked December 18, 2026, in Light, at desktop (1440px) and mobile (375px) widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.13`, `@rivet-iu/tokens@1.0.0-alpha.3`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name. Two differences affect every component: bold text is 600 in code but 700 in the design, and the semi-expanded width renders at 112.5% in code but 110% in the design.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Shape** | Spinning ring (crimson border with a gap), sizes 16/20/28/32/44 | 8 crimson circles in a ring (`icon-color/accent`), each 20% of the size: X-small 24px (4.8px circles), Large 48px (9.6px), X-large 64px (12.8px); with reduced motion the circles hold at 80% scale | Rebuild as the dotted loader |
| **Sizes** | xxs, xs, sm, md, lg | X-small, Large, X-large | Use the shared size words: `size="x-small"`, `"large"`, `"x-large"` (24 / 48 / 64px) |

The loader is the only component allowed to animate, so it ships with motion.
