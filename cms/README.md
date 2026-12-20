# CMS form examples

Each `cms/<slug>.json` drives a working copy of that page's Cascade edit form at `cms-form.html#<slug>`.
When the file exists, the page's **CMS suggestions** section shows an **Open example** button.

## File shape

```json
{ "title": "Accordion", "intro": "One sentence.", "fields": [ ...fields ] }
```

## Field types

| type | Cascade field | Extra keys |
| --- | --- | --- |
| `text` | Text | `maxChars` (shows a counter), `placeholder`, `default` |
| `textarea` | Text area | `maxChars`, `default` |
| `wysiwyg` | WYSIWYG | `tools`: any of `bold italic ul ol link unlink h code`, `"|"` for a gap |
| `checkbox` | Checkbox ("Yes") | `reveals`: fields shown when checked (the ↳ rows) |
| `dropdown` | Dropdown | `options`, `default`, `reveals`: `{ "Option": [fields], "A|B": [fields] }` |
| `radio` | Radio | `options`, `default`, `reveals` like dropdown |
| `file` | File chooser | `sample` (file shown once picked) |
| `link` | Link chooser (File, Page or External Link) | `sample` |
| `block` | Block chooser (shared content, like a contact) | `sample` |
| `sticker` | File chooser limited to the stickers folder (closest Cascade option). Shows a preview once picked. Open developer question | `default` (sticker name) |
| `group` | Group | `fields`, `help`, `collapsed` |
| `multiple` | Group, multiple | `fields`, `itemLabel`, `min`, `max`, `defaults` (sample items), `help`, `collapsed` |
| `note` | No field: a line of help text | `text` |
| `heading` | No field: a bold heading that splits the form, like "Page basics" | `text` |

Every field: `id` (camelCase, matches the Developer notes identifier), `label`, `required`, `help`. Add `summary: true` to show a field's value when its group is folded.

Dropdown options can be `{ "value": "News", "note": "A story or announcement, with its date" }`: the note shows under the dropdown when that option is picked.

Page-level files (the layouts) set `"flat": true` so the form isn't wrapped in one outer box.

## Help text rules

- Optional fields start with "Optional."
- Say limits plainly: "Limit to 1–2 words", "Under 78 characters"
- Give a short example in quotes where it helps

## Cascade-only rules

Forms use only what Cascade can do, so the examples match the real thing:

- **One help line per field:** `[Optional.] What it's for. Suggested: [choice].` About 15 words
- **Notes live in dropdown choices:** use `label` for what editors see and `value` for what's saved, like `"Compact (suggested): smaller card for highlights"`. Layout forms write this from `note` automatically
- **The suggested choice is the default,** so pages start on-pattern
- **Groups have no help text in Cascade.** Put group notes on the group's first field
- **No free-floating notes.** Anything automatic (breadcrumbs, footer, spacing) is documented on the page, not in the form
