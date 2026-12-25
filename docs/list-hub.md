# List hub

## What it is
A section that gathers related links, each with a title and optional details, so readers can scan and pick where to go next.

- Resources for new students
- Requirements before you apply
- An "On this page" list on a long page
- Related pages at the end of a section

## When to use it
- Point readers to several related pages, like all the resources for new students
- A requirements or eligibility list, like what you need before you apply
- At the top of a long page to jump to its sections, like a degree program page

## When not to use it
- Plain bullet points with no links. Use List instead
- One or two links. Use a button or a text link instead
- Content readers need to compare in detail. Use a table instead

## Default or Checklist?
**Does each item take readers somewhere, or is it something they need to have or do?**

| Behind the item | Examples | Use |
| --- | --- | --- |
| A page with more detail | "Apply for campus housing", "Review your financial aid offer" | Default |
| A form or tool to open | "Confirm your enrollment", "Sign up for New Student Orientation" | Default |
| An office or service | "Find your academic advisor", "Visit the IU Health Center" | Default |
| Something to send or upload | "High school transcript", "Immunization records" | Checklist |
| A requirement to meet | "Personal essay", "Application fee or fee waiver" | Checklist |
| Something readers don't need | "SAT or ACT scores" at a test-optional school | Checklist (X) |

## Types

### Layout
- **Single list:** When the links can speak for themselves, like a department's services
- **Image with links:** When a photo helps set the scene, like a campus life section
- **Text with links:** When readers need a headline, a short introduction and one main button first, like an admissions overview
- **Table of contents:** Link to sections on the same page

### Type
- **Default:** Links. Each item has an arrow
- **Checklist:** Things to have or do, like application materials. Items can show a check mark (included) or an X (not included)

### Spacing
- **Normal:** In the main page content
- **Compact:** In narrower spaces or when the list sits beside other content

### Optional parts
- **Eyebrow:** a short section label, like "On this page"
- **Metadata:** a tag, category or date above the title
- **Description:** one or two sentences under the title
- **List items:** short label and value lines, like "Deadline: March 1"
- **Badge:** a status, like "New" or "Online"
- Add only the parts you have. Keep the same parts on every item in a list

## Writing tips
- **Titles:** Say where the link goes, like "Pay your tuition" not "Click here"
- **Title length:** Short, ideally under 40 characters
- **Descriptions:** Two sentences at most
- **Order:** Most-used links first
- **"On this page":** Match the page's section headings

## Animation

> [!warning] Developer review needed
> Can this be built without doing accessibility harm? Please confirm before building it, and flag anything that should change.
> 
> **Why animate?** A little motion brings key parts of the page to life in a simple way. It also gets ahead of stakeholder requests to "make it move" by giving them one approved pattern.

The list hub rises into place once, as it scrolls into view. Proposed until the IU accessibility review.

| Part | Behavior |
| --- | --- |
| Trigger | Starts when it is 10% of a screen from scrolling into view (`IntersectionObserver`, `rootMargin: 0px 0px 10% 0px`). Plays once and never replays on scroll |
| What moves | The whole list hub (intro, photo and list) rises as one block. A tall list starts when its top edge nears the screen |
| Motion | Rises from 24px below and fades in, from `translateY(24px)` and opacity 0 to its resting place, 0.6s, `cubic-bezier(.22, 1, .36, 1)`. Transform and opacity only, so nothing around it shifts |
| Order | Blocks that come into view together follow in reading order, 0.12s apart, at most 3 steps (0.36s) |
| Already on screen | Anything on screen when the page opens just shows, with no motion |
| Jumps and keyboard | After a jump (a link to a section, or find-in-page) and on keyboard focus, it shows at once with no motion |
| Reduced motion | With `prefers-reduced-motion: reduce`: nothing is hidden, and nothing moves or fades |
| Fallbacks | Without JavaScript or `IntersectionObserver`, and when printing, everything shows at once |
| Screen readers | Content is in the page from the start, so screen readers read it whether or not it has come in |

## Accessibility checklist
Check these before the page goes live. Each one names who owns it.

- **Design:** Text, arrows and check marks pass contrast in Light, Dark and Crimson
- **Design:** Checklist items show included or not by icon and word, not color alone
- **Content:** Link titles make sense on their own
- **Developer:** Items are a list (`ul`), and each item is one link
- **Developer:** Check and X icons have hidden text, like "Included" and "Not included"

---

## Developer spec checklist

Reduced motion: when the reader's device asks for less motion (`prefers-reduced-motion: reduce`), hover and focus changes (colors, underlines and shadows) happen instantly, with no 150ms fade.

**Shared rules**

- **Dividers:** 1px `border/default` between items. The last item has no line and no padding below. TOC has no lines
- **Hover (links only):** title turns `text/accent` and underlines, arrow turns `icon-color/accent`, 150ms. Size never changes. Checklist titles aren't links
- **Focus (links only):** 2px `focus/ring-color` ring (`focus/ring-width`), 2px outside the whole item (`focus/ring-offset`)
- **Tag and eyebrow:** `tag/sm/regular` and `tag/sm/caps` (12 / 16px), `text/brand`
- **Text with links intro:** the shared intro block, also used by Section intro – Default and the Card grid intro. A change to one changes all three
- **Two columns:** Image with links and Text with links use two equal columns. Under 768px wide they stack, intro or image first
- **Parts:** badges `rvt-badge` (Normal intent, Strong tone); main button `rvt-link` (Normal, Large); images 3:2, `object-fit: cover`

### Hub

| Element | Desktop | Mobile |
| --- | --- | --- |
| Intro tag | `tag/sm/caps` (12 / 16px), `text/brand`, `spacing/4` (4px) below | Same |
| Headline | `display/md/strong` (36 / 40px, weight 700, width 100% `font/width/normal`, `YTAS 720 / YTLC 530`), tracking `font/tracking/tight` (−0.5px), `text/brand` | `display/md/strong` (23 / 28px), `text/brand` |
| Gap, headline to intro text | `spacing/12` (12px), above | Same |
| Intro text | `body/base/regular` (18 / 28px, weight 350, width 110% `font/width/semi-expanded`), `text/default`, up to 800px wide (`layout/reading-width`) | `body/base/regular` (16 / 24px), full width |
| Gap, intro text to button | `spacing/responsive/xs` (32px) | `spacing/responsive/xs` (24px) |
| Image | 3:2, fills its column | 3:2, full width |
| Gap, introduction or image to list | `spacing/responsive/lg` (48px), side by side, two equal columns | `spacing/responsive/xs` (24px), stacked |
| List column, space above | `spacing/4` (4px), Image with links and Text with links only | Same |
| Eyebrow, space below | `spacing/12` (12px); Compact `spacing/8` (8px) | `spacing/8` (8px) |
| TOC border | 1px `border/default`, all sides, drawn inside | Same |
| TOC eyebrow padding | `spacing/16` (16px) top and bottom, `spacing/24` (24px) sides; Compact `spacing/8` (8px) below | `spacing/12` (12px) top and bottom, `spacing/24` (24px) sides; Compact `spacing/8` (8px) below |
| TOC list padding | 1px `border/default` line above, `spacing/20` (20px) top and bottom, `spacing/24` (24px) sides | `spacing/16` (16px) top and bottom, `spacing/24` (24px) sides |
| TOC items | Compact item, title only, no lines (both spacings) | Same |

### Item

| Element | Normal, Desktop | Normal, Mobile | Compact |
| --- | --- | --- | --- |
| Item padding | `spacing/20` (20px) top and bottom, 0 sides: items sit flush with their divider lines | `spacing/16` (16px) top and bottom, 0 sides | `spacing/12` (12px) top and bottom, 0 sides |
| Last item | No divider line below it and no padding below it (`padding-bottom: 0`) | Same | Same |
| Tag | `tag/sm/regular` (12 / 16px), `text/brand`, `spacing/4` (4px) below, indented like the description | Same | Same |
| Arrow | `rvt-arrow-right` (16px), `icon-color/strong`, in a 16 × 24px box | `rvt-arrow-right` (16px), in a 16 × 24px box | `rvt-arrow-right-12` (12px), centered in the same 16 × 24px box |
| Checklist marker | 32px circle, `component/list-hub/check-background`, 16px `rvt-check` in `component/list-hub/icon` | 24px circle, same tokens, 12px check | 24px circle, same tokens, 12px check |
| X marker | 32px circle, `component/list-hub/x-background`, 16px `rvt-close` in `component/list-hub/icon` | 24px circle, same tokens, 12px close | 24px circle, same tokens, 12px close |
| Icon alignment (arrow, check, X) | Top-aligned to the first line of the title (`align-items: flex-start`), never centered on the whole title. The arrow sits in a 24px-tall box (the title's line height), centered. The 32px marker is taller than the 24px line, so the title gets `spacing/4` (4px) top padding to center line one on the marker | Top-aligned to the first line of the title. Arrow and 24px marker sit in a 24px-tall box (the title's line height), centered | Top-aligned to the first line of the title. Arrow and 24px marker sit in a 24px-tall box (the title's line height), centered |
| Gap, arrow to title | `spacing/8` (8px) | `spacing/8` (8px) | `spacing/4` (4px) |
| Gap, marker to title | `spacing/12` (12px) | `spacing/8` (8px) | `spacing/8` (8px) |
| Gap, metadata to title | `spacing/4` (4px), below | `spacing/4` (4px), below | `spacing/4` (4px), below |
| Title | `action/xl/strong-fixed` (20 / 24px, weight 600, width 110% `font/width/semi-expanded`), `text/strong`, up to 800px wide | `action/xl/strong-fixed` (20 / 24px), `text/strong` | `action/lg/strong` (16 / 24px, weight 600, width 110%), `text/strong` |
| Hover (links only) | Title `text/accent` + underline, arrow `icon-color/accent`, 150ms; same size | Same | Same |
| Arrow text indent | `spacing/24` (24px), left | `spacing/24` (24px), left | `spacing/20` (20px), left |
| Checklist text indent | `component/list-hub/indent` (44px: 32px marker + 12px gap), left | `component/list-hub/indent` (32px: 24px marker + 8px gap), left | `spacing/32` (32px: 24px marker + 8px gap), left |
| Gap, title to description | `spacing/12` (12px), above; Checklist `spacing/8` (8px) | `spacing/8` (8px), above | `spacing/4` (4px), above |
| Description | `body/base/regular` (18 / 28px, width 110%), `text/default`, text max width `layout/reading-width` (800px) plus the indent (compact: max width `layout/reading-width-sm` (640px)) | `body/base/regular` (16 / 24px) | `body/xs/regular` (14 / 20px) |
| Gap, description to list items | `spacing/12` (12px), above; Checklist `spacing/8` (8px) | `spacing/12` (12px), above | `spacing/8` (8px), above |
| List item lines | Label `body/sm/strong`, value `body/sm/regular` (16 / 24px), `text/default` | Same | Label `body/xs/strong`, value `body/xs/regular` (14 / 20px) |
| Gap between list item lines | `spacing/4` (4px) | `spacing/4` (4px) | `spacing/4` (4px) |
| Gap, above badge | `spacing/16` (16px); badges `spacing/12` (12px) apart | `spacing/16` (16px) | `spacing/16` (16px) |

### Before and after: sandbox vs. design

Checked against the [sandbox build](https://kind-glacier-097b57a10.7.azurestaticapps.net/components/list-hub) on December 18, 2026, in Light, at 1440px and 375px wide. [How to read this table](#before-after)

| Element | Before (sandbox build) | After (design spec) | What to change |
| --- | --- | --- | --- |
| **Section title tracking** | 1.44px | 2px (`tag/sm/caps`) | Add a 2px tracking token: affects every eyebrow |
| **Row padding (Normal spacing)** | 16px on all sides | 20px top/bottom (`spacing/20`), 0 sides; Compact 12px | Remove side padding, adjust top/bottom |
| **Link title** | 20/28, 600, 125%; mobile 18.2/24.4 | `action/xl/strong-fixed` 20/24, 600, 110%, same at every width | Fixed 20/24 |
| **Compact spacing** | Not shown | `action/lg/strong` 16/24 title, 14/20 description, 12px rows | Add Compact example (the Billboard uses it) |
| **Layouts** | Plain list | Single list, TOC, Text with links, Image with links, and Checklist (check/X icons) | Add the other four layouts |
