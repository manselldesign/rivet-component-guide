# Text Essay

## What it is
A mission, vision or editorial statement: a strong title, a few short sentences and up to two buttons. It gives an index page one clear message.

- A mission or vision statement
- A school's values on its home page
- An intro to a research center
- A short message with one or two next steps

## When to use it
- A mission, vision or values statement, like a school's commitment to student success
- Introduce a section with some context, like what a research center does and why it matters
- Pair a short statement with one or two next steps, like "Explore programs" and "Plan a visit"

## When not to use it
- Someone else's words. Use a quote instead
- To call out a single deadline or key fact. Use a callout instead
- To link to a group of pages. Use a list hub instead
- A one-line section introduction. Use a section intro instead

## Centered or Two columns?
**How much are you saying, and does it need the reader's full attention?**

| Behind the text essay | Examples | Use |
| --- | --- | --- |
| One short statement you want people to stop and read | A school's mission statement on its home page | Centered |
| A short message that leads to one or two next steps | "A big university that feels like home" with Visit campus and Take a virtual tour | Centered |
| Values or a promise you want to stand on its own | The Office of Admissions' promise that every student is more than a number | Centered |
| Longer context split into two related ideas | Academic advising and health and wellness on a student services page | Two columns |
| An intro that needs to line up with other content on the page | What a research center studies and who it partners with | Two columns |
| Several short sections with lists | Housing options and dining plans on a campus life page | Two columns |

## Types
- **Centered:** One focused column in the middle of the page. Use it for a short statement you want people to stop and read
- **Two columns:** The text flows into two columns that line up with other content on the page. On phones it becomes one column. Use it for longer context or two related ideas
- **Space around it on a page:** the page always gives the text essay `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it, so it never feels squished

### Optional parts
- **Title:** Always keep it. It's the one required part
- **Sticker:** Only when it reinforces the message, like a cap for admissions
- **Eyebrow:** Only when a topic or department name helps people find their place
- **Subheadings:** Only when the text has more than one idea
- **Bulleted list:** Only when the points are short and parallel
- **Buttons:** Only when there's a clear next step. Two at most
- **Unused parts:** Leave them out. Don't fill them with placeholder text. The spacing adjusts on its own
- **Two columns:** Write in reading order. Text fills the left column first, then the right

## Writing tips
- **Heart:** Write a statement, not a notice. Say why this place matters and how it feels to be here, like "Somewhere on this campus is a class that will change your mind"
- **Facts:** Save deadlines, numbers and how-to steps for a callout or a details page
- **Title:** Lead with the main idea, under 40 characters
- **Eyebrow:** One or two words, like a topic or department name
- **Body:** A few short sentences per section
- **Emphasis:** Bold and italics sparingly. When everything stands out, nothing does
- **Headings:** Pick the level that fits the page order, like H2 then H3. Never skip levels or pick one for its look
- **Buttons:** A short action, like "Apply now". Avoid "Read more" or "Click here". Two at most

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in Theme below |
| Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Section background. Suggested: Light |
| Type | Radio: Centered, Two columns | <span class="rvt-badge">Required</span> | Centered for a short statement, Two columns for longer text. Suggested: Centered |
| Eyebrow | Text (one line) | | 1–2 words. A topic or department name |
| Title | Text (one line) | <span class="rvt-badge">Required</span> | Under 40 characters. The main idea |
| Show sticker? | Checkbox | | Only when it backs up the message |
| ↳ Sticker | Sticker chooser | <span class="rvt-badge">Required</span> | |
| Body | Rich text: subheadings, bold, italics, lists, links | <span class="rvt-badge">Required</span> | About 150 words. Why this place matters, not deadlines or numbers. Subheadings only for more than one idea |
| Show buttons? | Checkbox | | A next step after reading |
| ↳ Links, 1 to 2 | Repeatable group: Label (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Labels start with a verb, like "Apply now". A second only for a real second action |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested: Light, Centered |

### Set by the template (no fields)

- Heading levels inside the body follow the title's level
- Text alignment: centered for Centered, left for Two columns
- The fade-in animation
- Spacing

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Theme | Dropdown | `theme` |
| Type | Radio (Centered, Two columns) | `layout` |
| Eyebrow | Text. Empty hides the eyebrow | `eyebrow` |
| Title | Text | `title` |
| Show sticker? | Checkbox | `showSticker` |
| Sticker | Sticker | `sticker` |
| Body | WYSIWYG | `body` |
| Show buttons? | Checkbox | `showLinks` |
| Links | Group, multiple, min 1, max 2 | `links` |
| Label | Text | `label` |
| Link | Link | `link` |

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The component fades in once, the first time it reaches the screen. Nothing moves, blurs or scales: only opacity changes.

| Part | Behavior |
| --- | --- |
| Trigger | Each part starts fading when it enters the viewport (`IntersectionObserver`). It plays once and never replays on scroll |
| Fade | Opacity 0 to 1, 1s, `cubic-bezier(.25, .6, .3, 1)` |
| Order | The sticker, eyebrow and title, then each paragraph and the buttons, 0.12s apart. Longer essays fade in piece by piece as each part reaches the screen. |
| Reduced motion | With `prefers-reduced-motion: reduce`, a 0.3s fade with no delays |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once. Anything that gets keyboard focus shows immediately |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has faded in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text passes contrast in Light, Dark and Crimson
- **Content:** Subheadings go in order under the title
- **Content:** Stickers are decorative
- **Developer:** In two columns, the reading order runs down the left column first, then the right

---

## Developer spec checklist

**Shared rules**

- **Colors:** background `background/default`; all text `text/brand`
- **One column:** sticker, eyebrow, title, subheadings and body centered; the list stays left-aligned. One container, centered, max 640px (`layout/reading-width-sm`), full width on narrow screens. Nothing inside has its own width cap
- **Two columns:** left-aligned. The body is one rich-text stream that flows into two columns (one on Mobile). Keep a subheading with its text; don't split a list item. Paragraphs max `layout/reading-width` (800px)
- **Lists:** same text style as the body. Square bullets in `component/list/marker`, centered on the first line in a fixed 16px column
- **Buttons:** `rvt-link` Normal, Large, once below the body. Stacked on Mobile, `spacing/24` apart
- **Parts:** all optional except the title. The author sets the title level (H2–H6); its style never changes. Space between parts is the lower part's top margin, so hiding a part never leaves a wrong gap
- **Space on a page:** none of its own (open component). On a theme change the page adds `layout/section-edge` (128px, 72px Mobile) on that side

| Element | Desktop one column | Desktop two columns | Mobile one column | Mobile two columns |
| --- | --- | --- | --- | --- |
| Padding | None top and bottom (0); the page sets the space around it. Left and right is the page gutter | Same | Same | Same |
| Gap between columns | None | `spacing/responsive/2xl` (64px) | None | One column on Mobile |
| Sticker | 96px, `spacing/responsive/xs` below (32px) | 80px, `spacing/24` below (24px) | 64px, `spacing/20` below (20px) | 64px, `spacing/20` below (20px) |
| Eyebrow | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) |
| Title | `display/lg/strong` (48 / 52px, weight 700, width 110% `font/width/semi-expanded`), `spacing/32` below (32px) | `display/lg/strong` (48 / 52px, weight 700, width 110%), up to 960px wide, `spacing/responsive/md` below (40px) | `display/lg/strong` (29 / 32px), `spacing/responsive/md` below (32px) | `display/lg/strong` (29 / 32px), `spacing/responsive/md` below (32px) |
| Subheading | `heading/2xl/strong` (29 / 36px), `spacing/24` below (24px) | `display/xs/strong` (26 / 32px), `spacing/16` below (16px) | `heading/lg/strong` (20 / 24px), `spacing/24` below (24px) | `heading/md/strong` (20 / 24px), `spacing/16` below (16px) |
| Body text | `body/lg/regular` (23 / 32px, weight 350, width 110% `font/width/semi-expanded`), `spacing/24` between paragraphs, centered | `body/base/regular` (18 / 28px, weight 350, width 110%), `spacing/24` between paragraphs | `body/lg/regular` (20 / 28px), `spacing/24` between paragraphs, centered | `body/base/regular` (16 / 24px), `spacing/24` between paragraphs |
| Space above list | `spacing/responsive/xs` (32px) | `spacing/24` (24px) | `spacing/responsive/xs` (24px) | `spacing/24` (24px) |
| List item text | `body/lg/regular` (23 / 32px) | `body/base/regular` (18 / 28px) | `body/lg/regular` (20 / 28px) | `body/base/regular` (16 / 24px) |
| Gap between list items | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |
| Bullet | 8 × 8px square, `spacing/8` gap to text (8px) | 6 × 6px square, `spacing/4` gap to text (4px) | 8 × 8px square, `spacing/8` gap to text (8px) | 6 × 6px square, `spacing/4` gap to text (4px) |
| Space above second subheading | `spacing/responsive/lg` (48px) | `spacing/responsive/md` (40px) | `spacing/responsive/lg` (36px) | `spacing/responsive/md` (32px) |
| Buttons | `rvt-link` Normal, Large (48px tall, `action/lg/strong` 16 / 24px, weight 600, width 110%), `spacing/responsive/lg` above (48px), `spacing/24` between (24px), centered | Below both columns, `spacing/responsive/xs` above (32px), `spacing/24` between (24px), left-aligned | `spacing/responsive/md` above (32px), stacked `spacing/24` apart, centered | Below the body, `spacing/responsive/xs` above (24px), stacked `spacing/24` apart, left-aligned |

### Before and after: sandbox vs. design

Where the current [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/text-essay) differs from this spec, in the order of the component. Checked December 15, 2026, on the Text Essay (one column) and Text Essay - Wide (two columns) examples, in Light, at desktop and Mobile widths. The Before and What to change columns use code names from Rivet core (`@rivet-iu/core@3.0.0-alpha.12`, `@rivet-iu/tokens@1.0.0-alpha.2`). The After column uses design token names; the [Figma vs. code report](#figma-code-report) maps each one to its code name.

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Width, one column** | 690px (`--rvt-line-length-normal`, 75ch) | Max 640px (`layout/reading-width-sm`, not in Rivet core yet) | Narrow the container and add a 640px token |
| **Paragraph width, two columns** | Max 75ch (`--rvt-line-length-normal`) | Max 800px (`layout/reading-width`, not in Rivet core yet) | Add an 800px token and use it for paragraphs |
| **Sticker, one column** | 80px | 96px | Use the larger sticker |
| **Sticker, Mobile** | 80px | 64px | Use the smaller sticker |
| **Space below sticker, one column** | 24px (`--rvt-spacing-md`) | 32px, 24px on Mobile (`spacing/responsive/xs`, not in Rivet core yet) | Add a responsive token. Until then, use `--rvt-spacing-lg` (32px) |
| **Space below sticker, Mobile** | 24px | 20px (`spacing/20`) | Reduce on Mobile |
| **Eyebrow size** | 12–14px, shrinks on Mobile (`--rvt-font-12-fluid-mono`) | 14px at every width (`type/size/14`) | Use a fixed size |
| **Eyebrow line height** | 16px | 20px (`type/line-height/20`) | Change the line height |
| **Eyebrow letter spacing** | 1.68px (`--rvt-letter-spacing-wide`, 0.12em) | 2px (`font/tracking/xl`, not in Rivet core yet) | Add a 2px tracking token |
| **Title size, one column** | 54 / 56px (`--rvt-size-36-54` / `--rvt-size-40-56`) | 48 / 52px, 29 / 32px on Mobile (`type/size/responsive/29-48` / `type/line-height/responsive/32-52`) | Change the size tokens |
| **Title size, two columns** | 36 / 40px (`--rvt-font-26-fluid-black`) | 48 / 52px, 29 / 32px on Mobile (`type/size/responsive/29-48` / `type/line-height/responsive/32-52`) | Change the size tokens. The title is too small today |
| **Title weight** | 750 (`--rvt-font-weight-black`) | 700 (not in Rivet core yet) | Add a 700 weight token |
| **Title width** | 87.5% (`--rvt-font-width-semi-condensed`) | 110% (`font/width/semi-expanded`) | Change the width token |
| **Title max width, two columns** | None | 960px (not in Rivet core yet) | Cap the title at 960px |
| **Space below title, one column** | 40px (`--rvt-size-40`) | 32px (`spacing/32`) | Reduce the space |
| **Subheading, one column** | 23 / 32px, weight 600 (`--rvt-size-20-23` / `--rvt-size-24-32`) | 29 / 36px, 20 / 24px on Mobile, weight 700 (`type/size/responsive/23-29`, line height `32-36` not in Rivet core yet) | Make the subheading larger and add a 32–36px line-height token |
| **Subheading, two columns** | 23 / 32px, weight 600 | 26 / 32px, weight 700 (`type/size/responsive/20-26` / `type/line-height/responsive/24-32`) | Change the size token |
| **Space below subheading, one column** | 16px (half a line) | 24px (`spacing/24`) | Increase the space |
| **Body text, one column** | 18 / 28px (`--rvt-font-16-fluid`) | 23 / 32px, 20 / 28px on Mobile (`type/size/responsive/20-23`, line height `28-32` not in Rivet core yet) | Make body and list text larger and add a 28–32px line-height token |
| **Body alignment, one column** | Left | Centered (the list stays left-aligned) | Center the paragraphs |
| **Text color** | #343c42 (`--rvt-color-theme-text`) | #990000 (`text/brand`) | Set all body and list text to the brand color |
| **Space between paragraphs** | 28px (one line) | 24px (`spacing/24`) | Use the token, not one line height |
| **Space above list** | 28px (one line) | One column: 32px, 24px on Mobile (`spacing/responsive/xs`, not in Rivet core yet). Two columns: 24px (`spacing/24`) | Change the space |
| **Bullet** | The browser's square bullet, which grows with the text | Drawn square: 8 × 8px in one column, 6 × 6px in two columns, in `icon/accent`, centered on the first line of a 16px column | Draw the bullet as a square instead of using the browser's bullet |
| **List text indent** | 16px (`--rvt-size-16`) | One column: 24px (16px bullet column + 8px gap, `spacing/8`). Two columns: 20px (16px + 4px gap, `spacing/4`) | Widen the indent |
| **Space above second subheading** | 32px (one line) | One column: 48px, 36px on Mobile (`spacing/responsive/lg`, not in Rivet core yet). Two columns: 40px, 32px on Mobile | Increase the space |
| **Space above buttons** | 40px (`--rvt-spacing-xl`) | One column: 48px, 36px on Mobile (`spacing/responsive/lg`). Two columns: 32px, 24px on Mobile (`spacing/responsive/xs`). Neither is in Rivet core yet | Change the space and add the responsive tokens |
| **Button placement, two columns** | Inside the two-column text, so the buttons land in the right column | One row below both columns, left-aligned | Move the buttons out of the two-column text |
| **Space between buttons** | 16px (`--rvt-spacing-sm`) | 24px (`spacing/24`), also when stacked on Mobile | Increase the space |

Already matching: the two-column sticker (80px, 24px below), space below the eyebrow (12px), space below the two-column title (40px), the gap between columns (64px), the space between list items (8px), the two-column body text (18 / 28px), subheading and bullet colors, one column on Mobile, and the button height, border and text color.
