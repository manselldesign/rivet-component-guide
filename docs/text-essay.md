# Text Essay

## What it is
A text essay presents a mission, vision or editorial statement: a strong title, a few short sentences of supporting text and up to two buttons. It gives an index page a clear message in your own words.

- A mission or vision statement
- A school's values on its home page
- An intro to a research center
- A short message with one or two next steps

## When to use it
- Use it for a mission, vision or values statement, like a school's commitment to student success
- Use it to introduce a section with some context, like what a research center does and why it matters
- Use it to pair a short statement with one or two next steps, like "Explore programs" and "Plan a visit"

## When not to use it
- Don't use it for someone else's words. Use a quote instead
- Don't use it to call out a single deadline or key fact. Use a callout instead
- Don't use it to link to a group of pages. Use a list hub instead
- Don't use it for a one-line section introduction. Use a section intro instead

## Centered or Two columns?
**How much are you saying, and does it need the reader's full attention?**

| Behind the text essay | Examples | Use |
| --- | --- | --- |
| One short statement you want people to stop and read | A school's mission statement on its home page | Centered |
| A short message that leads to one or two next steps | "A big university that feels like home" with Visit campus and Take a virtual tour | Centered |
| Values or a promise you want to stand on its own | The Office of Admissions' commitment to a personal review of every application | Centered |
| Longer context split into two related ideas | Academic advising and health and wellness on a student services page | Two columns |
| An intro that needs to line up with other content on the page | What a research center studies and who it partners with | Two columns |
| Several short sections with lists | Housing options and dining plans on a campus life page | Two columns |

## Types
- **Centered:** One focused column in the middle of the page. Use it for a short statement you want people to stop and read
- **Two columns:** The text flows into two columns that line up with other content on the page. On phones it becomes one column. Use it for longer context or two related ideas
- **Space around it on a page:** the page always gives the text essay `layout/section-edge` (128px, 72px on mobile) above it and above the section after it, whatever the themes around it, so it never feels squished

### Optional parts
- Always keep the title. It's the one required part
- Add a sticker only when it reinforces the message, like a cap for admissions
- Add an eyebrow only when a topic or department name helps people find their place
- Add subheadings only when the text has more than one idea
- Add a bulleted list only when the points are short and parallel
- Add buttons only when there's a clear next step, two at most
- Leave out parts you don't need instead of filling them with placeholder text. The spacing adjusts on its own
- In two columns, write the text in reading order. It fills the left column first, then continues in the right

## Writing tips
- Lead with the main idea in the title, and keep it under 40 characters
- Keep the eyebrow to one or two words, like a topic or department name
- Keep body text to a few short sentences per section
- Use bold and italics sparingly. When everything stands out, nothing does
- Pick the heading level that fits the page order, like H2 then H3. Don't skip levels or choose one for its look
- Write button text as a short action, like "Apply now". Avoid "Read more" or "Click here"
- Use two buttons at most

## Animation

> [!warning] Developer review needed
> Can this fade be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.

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

Shared rules: Background `background/default`. All text uses `text/brand`: sticker, eyebrow, title, subheadings, body and list. One column centers the sticker, eyebrow, title, subheadings and body text; the list stays left-aligned. Everything sits in one container, centered and capped at 640px (`layout/reading-width-sm`); no part inside has its own width cap. Two columns are left-aligned. The body is one stream of rich text (subheadings, paragraphs, lists) that flows into two columns on wide screens and one column on Mobile; keep a subheading with the text after it and don't split a list item across columns. Buttons sit once, below the body. List items use the same text style as the body text around them. Bullets are squares in `component/list/marker` (Light `color/brand/main` #990000, Dark and Crimson `color/brand/light` #edddc4), centered on the first line of text in a fixed 16px column. Buttons are `rvt-link`, Normal style, Extra-large. On Mobile the buttons stack, `spacing/24` apart. Centered keeps everything in one 640px container, centered in the section; on narrow screens it fills the width. In two columns each paragraph stops at `layout/reading-width` (800px). Every part except the title is optional. The author sets the title's heading level (H2 to H6) to fit the page order; its text style stays the same at every level. Space between parts belongs to the part below it (a top margin), so hiding any part never leaves a doubled or missing gap. The text essay has no outside space (top and bottom 0): the page sets the space around it, and where its theme differs from the section next to it, the page adds `layout/section-edge` on its side of the change (128px, 72px on Mobile), because the text essay is an open component.

| Element | Desktop one column | Desktop two columns | Mobile one column | Mobile two columns |
| --- | --- | --- | --- | --- |
| Padding | None top and bottom (0); the page sets the space around it. Left and right is the page gutter | Same | Same | Same |
| Gap between columns | None | `spacing/responsive/2xl` (64px) | None | One column on Mobile |
| Sticker | 96px, `spacing/responsive/xs` below (32px) | 80px, `spacing/24` below (24px) | 64px, `spacing/20` below (20px) | 64px, `spacing/20` below (20px) |
| Eyebrow | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) | `tag/md/caps` (14 / 20px), `spacing/12` below (12px) |
| Title | `display/lg/strong` (48 / 52px, weight 700, width 110% `--rvt-font-width-semi-expanded`), `spacing/responsive/lg` below (48px) | `display/lg/strong` (48 / 52px, weight 700, width 110%), up to 960px wide, `spacing/responsive/md` below (40px) | `display/lg/strong` (29 / 32px), `spacing/responsive/md` below (32px) | `display/lg/strong` (29 / 32px), `spacing/responsive/md` below (32px) |
| Subheading | `heading/2xl/strong` (29 / 36px), `spacing/24` below (24px) | `display/xs/strong` (26 / 32px), `spacing/16` below (16px) | `heading/lg/strong` (20 / 24px), `spacing/24` below (24px) | `heading/md/strong` (20 / 24px), `spacing/16` below (16px) |
| Body text | `body/lg/regular` (23 / 32px, weight 350, width 110% `--rvt-font-width-semi-expanded`), `spacing/24` between paragraphs, centered | `body/base/regular` (18 / 28px, weight 350, width 110%), `spacing/24` between paragraphs | `body/lg/regular` (20 / 28px), `spacing/24` between paragraphs, centered | `body/base/regular` (16 / 24px), `spacing/24` between paragraphs |
| Space above list | `spacing/responsive/xs` (32px) | `spacing/24` (24px) | `spacing/responsive/xs` (24px) | `spacing/24` (24px) |
| List item text | `body/lg/regular` (23 / 32px) | `body/base/regular` (18 / 28px) | `body/lg/regular` (20 / 28px) | `body/base/regular` (16 / 24px) |
| Gap between list items | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/8` (8px) |
| Bullet | 8 × 8px square, `spacing/8` gap to text (8px) | 6 × 6px square, `spacing/4` gap to text (4px) | 8 × 8px square, `spacing/8` gap to text (8px) | 6 × 6px square, `spacing/4` gap to text (4px) |
| Space above second subheading | `spacing/responsive/lg` (48px) | `spacing/responsive/md` (40px) | `spacing/responsive/lg` (36px) | `spacing/responsive/md` (32px) |
| Buttons | `rvt-link` Normal, Extra-large (48px tall, `action/lg/strong` 16 / 24px, weight 600, width 110%), `spacing/responsive/lg` above (48px), `spacing/24` between (24px), centered | Below both columns, `spacing/responsive/xs` above (32px), `spacing/24` between (24px), left-aligned | `spacing/responsive/md` above (32px), stacked `spacing/24` apart, centered | Below the body, `spacing/responsive/xs` above (24px), stacked `spacing/24` apart, left-aligned |
