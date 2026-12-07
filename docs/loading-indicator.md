# Loading indicator

## What it is
A ring of eight small circles that take turns growing and fading, so the movement travels around the ring. It tells people that something is on its way and the page hasn't stopped working.

- Search results that are still coming in
- A course list loading after a filter changes
- A form sending, after someone presses Submit
- A file uploading in an upload area

## When to use it
- Use it when something takes longer than about a second, like loading search results or saving a form
- Use it in the spot where the content will appear, so people know where to look
- Use it inside a button or small area with the Sm size, like "Submit" while a form sends

## When not to use it
- Don't use it for quick changes that finish in under a second. The flash is more distracting than helpful
- Don't use it when you can show progress, like an upload that's 40% done. Show the progress instead
- Don't put more than one on a page at a time. Show one for the area that's loading
- Don't use it for an empty area. Use an empty state instead

## Types

### Size
- **Sm (24px):** Use inside buttons, form fields and other tight spaces
- **Md (48px):** Use in most cases, like a card or a section that's loading
- **Lg (64px):** Use when a whole page or a large area is loading

### Reduced motion
When someone has asked their device for less motion, the circles stop growing and only fade, in a slower wave. People still see that something is happening, without the movement.

## Writing tips
- Give it a short label for screen readers that says what's loading, like "Loading search results". "Loading" works when the context is clear
- When it takes a long time, add a short line of text beside it, like "This can take up to a minute"
- When it finishes, show the result or a message. Don't leave people guessing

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
| Size | Sm 24px, Md 48px (default), Lg 64px | Same |
| Circles | 8 circles, each 20% of the size (Sm 4.8px, Md 9.6px, Lg 12.8px), `border-radius/full`, `aria-hidden="true"` | Same circles, held at 80% scale |
| Placement | Evenly spaced in a ring, every 45°, starting at the top. Each circle's center sits 40% of the size from the middle | Same |
| Color | `icon/accent`, so it follows the theme | Same |
| Motion | Each circle grows from 60% to full size and fades from 50% to full opacity, then eases back and rests. One loop is 1.6s, `cubic-bezier(.45, 0, .55, 1)`: up over the first 25%, back down by 50%, resting for the rest. Circles start 0.2s apart, clockwise from the top | Opacity only: 35% to full and back. One loop is 2.4s: up over the first 30%, back down for the rest. Circles start 0.3s apart, clockwise |
| Loops | Repeats until loading finishes | Same |
| Announcement | Screen readers announce the label once when it appears | Same |
| When done | Remove it and show the content or a message. Keep focus where it was | Same |
