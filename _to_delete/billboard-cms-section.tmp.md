
## CMS suggestions

Suggestions for how this component's fields could work in the WCMS (Cascade CMS), top to bottom. Fields marked ↳ only appear after the choice above them is turned on.

| Field | Type | Required | Note for editors |
| --- | --- | --- | --- |
| **Themeable?** | <span class="rvt-badge">Yes</span> | | Pick its theme in the Theme field below |
| Theme | Dropdown: Light, Dark, Crimson | <span class="rvt-badge">Required</span> | Background color of this section. Suggested: Crimson |
| Image | File chooser | <span class="rvt-badge">Required</span> | JPG or WEBP, 1600 × 1600px. |
| Alt text | Text (one line) | <span class="rvt-badge">Required</span> | Say what the photo shows, not the title |
| Reversed? | Checkbox | | Moves the photo to the right. Alternate sides when a page has more than one billboard |
| Eyebrow | Text (one line) | | The section or topic, 1–2 words, like "Admissions". Left blank, it's hidden |
| Title | Text (one line), 40 characters | <span class="rvt-badge">Required</span> | Short and easy to read at a glance |
| Description | Text area, 200 characters | | One or two short sentences. Left blank, it's hidden |
| Links | Dropdown: Single, Multiple | <span class="rvt-badge">Required</span> | A button or a list, never both. Suggested: Single |
| ↳ Button label | Text (one line) | <span class="rvt-badge">Required</span> | Single only. Say what happens next, like "Get tickets" |
| ↳ Button link | Link chooser (page, file or external) | <span class="rvt-badge">Required</span> | Single only |
| ↳ Links, 2 to 4 | Repeatable group: Title (text), Link (link chooser) | <span class="rvt-badge">Required</span> | Multiple only. Titles say where each link goes, like "Financial aid" |

**Links dropdown.**

| Option | Note in the dropdown |
| --- | --- |
| Single | One button for one clear next step |
| Multiple | A short list of 2 to 4 related links |

### On layouts

| Layout | What changes |
| --- | --- |
| Index Page | Suggested theme: Crimson. No more than 3 billboards in a row |

### Set by the template (no fields)

- Side by side or stacked: set by the billboard's width (stacked under 800px)
- The photo crop: square beside the text, 3:2 above it, keeping the top-middle of the photo
- Link styles: Single is an extra-large button, Multiple is a compact list with arrows
- Hover and focus
- Spacing

### Developer notes

| Field | Cascade field | Identifier |
| --- | --- | --- |
| Theme | Dropdown | `theme` |
| Image | File | `image` |
| Alt text | Text | `alt` |
| Reversed? | Checkbox | `reversed` |
| Eyebrow | Text. Empty hides the eyebrow (`hasEyebrow` off) | `eyebrow` |
| Title | Text, max 40 characters | `title` |
| Description | Text area, max 200 characters. Empty hides it (`hasDescription` off) | `description` |
| Links | Dropdown (Single, Multiple) | `linkType` |
| Button label | Text | `buttonLabel` |
| Button link | Link | `buttonLink` |
| Links | Group, multiple, min 2, max 4 | `links` |
| Title | Text | `title` |
| Link | Link | `link` |
