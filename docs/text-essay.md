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
| Values or a promise you want to stand on its own | The Office of Admissions' promise that every student is more than a number | Centered |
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
- Write a statement with heart, not a notice. Say why this place matters and how it feels to be here, like "Somewhere on this campus is a class that will change your mind"
- Save deadlines, numbers and how-to steps for a callout or a details page
- Lead with the main idea in the title, and keep it under 40 characters
- Keep the eyebrow to one or two words, like a topic or department name
- Keep body text to a few short sentences per section
- Use bold and italics sparingly. When everything stands out, nothing does
- Pick the heading level that fits the page order, like H2 then H3. Don't skip levels or choose one for its look
- Write button text as a short action, like "Apply now". Avoid "Read more" or "Click here"
- Use two buttons at most

## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

> [!default] Write it with heart
> A text essay is a statement, not a notice. Say why this place matters and how it feels to be here. Save deadlines, numbers and how-to steps for a callout or a details page. The Body field's note in the CMS says the same thing.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the Theme field below |
| Theme | Dropdown: Light, Crimson | <span class="rvt-badge">Required</span> | Background color of this section. Suggested: Light |
| Type | Radio: Centered, Two columns | <span class="rvt-badge">Required</span> | Centered for a short statement. Two columns for longer context. Suggested: Centered |
| Eyebrow | Text (one line) | | A topic or department name. Left blank, it's hidden |
| Title | Text (one line) | <span class="rvt-badge">Required</span> | The main idea, under 40 characters |
| Show sticker? | Checkbox | | Only when it reinforces the message |
| ↳ Sticker | Sticker chooser | <span class="rvt-badge">Required</span> | |
| Body | Rich text: subheadings, bold, italics, lists, links | <span class="rvt-badge">Required</span> | Write a statement with heart: why this place matters and how it feels to be here. Save deadlines and numbers for a callout. Add subheadings only when the text has more than one idea |
| Show buttons? | Checkbox | | Adds buttons that link to a next step |
| ↳ Links, 1 to 2 | Repeatable group: Label (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Start labels with a verb, like "Apply now". Add a second only for a real second action |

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
- **Buttons:** `rvt-link` Normal, Extra-large, once below the body. Stacked on Mobile, `spacing/24` apart
- **Parts:** all optional except the title. The author sets the title level (H2–H6); its style never changes. Space between parts is the lower part's top margin, so hiding a part never leaves a wrong gap
- **Space on a page:** none of its own (open component). On a theme change the page adds `layout/section-edge` (128px, 72px Mobile) on that side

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
