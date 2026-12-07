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
| `group` | Group | `fields`, `help`, `collapsed` |
| `multiple` | Group, multiple | `fields`, `itemLabel`, `min`, `max`, `defaults` (sample items), `help`, `collapsed` |
| `note` | No field: a line of help text | `text` |

Every field: `id` (camelCase, matches the Developer notes identifier), `label`, `required`, `help`.

## Help text rules

- Optional fields start with "Optional."
- Say limits plainly: "Limit to 1–2 words", "Under 78 characters"
- Give a short example in quotes where it helps
