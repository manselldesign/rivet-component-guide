# Rivet 3 handoff

What design hands to development for Rivet 3. Start here, then read `open-questions.md`.

- **Figma:** Rivet 3 Components, https://www.figma.com/design/h8vuH2kAA3FkJlUEitXK9t (read 12/25/26)
- **Code compared against:** `@rivet-iu/core` 3.0.0-alpha.13 and `rivet-source` v3-main (3cf566b)
- **Status:** draft until the handoff freeze. After the freeze, design changes are bug fixes only until you hand back.

## The rule

**Figma sets values. Code sets names.**

| | Who decides | What that covers |
|---|---|---|
| Values | Figma | Colors, sizes, spacing, type, shadows, motion, which options a component has, and how each option looks |
| Names | Code | Token names, tag names, attribute names, option values |

- If code already has a name for something, keep the code name. These files show it next to the Figma name.
- If code has no name yet, the files suggest one: `--rvt-` + the Figma name, with `/` turned into `-` (Figma `text/default` → `--rvt-text-default`). Use it or pick your own.
- If a value in code differs from Figma, Figma's value is the one to build, unless `open-questions.md` lists it as undecided.
- After you hand back, design renames Figma to your final names.

## What's in this folder

| File | What it is |
|---|---|
| `README.md` | This page |
| `tokens.json` | Every Figma variable, text style and shadow, in the W3C design tokens format (2025.10), with its Figma name, code name, status and value in every theme |
| `component-api.json` | Every component: tag, attributes and their options, parts, and the states the browser handles, built from the dochub Naming map |
| `open-questions.md` | Decisions that are yours to make, with design's suggestion where there is one |

## Status words

Both JSON files use the same words.

| Status | Meaning |
|---|---|
| Matches | Same name and same value (or options) in Figma and code |
| Values differ | Same name, but the value or options differ. Build Figma's |
| Different name | Code has it under another name. Both names are listed |
| Proposed | Not in code yet. A name is suggested |
| To decide | Needs your call. Listed in `open-questions.md` |
| No attribute | Handled by HTML, CSS or content, not an attribute |
| Code only | In code, not in Figma |
| Deprecated | Old Figma name kept only so nothing breaks. Don't build it |

## tokens.json

- Groups follow the Figma names: `text/default` is `text.default`.
- `$value` is the Light theme on Desktop. Values for Dark, Crimson and Mobile are in `$extensions["edu.iu.rivet"].modes`.
- Where Figma points one token at another, `$value` is a reference such as `{control.height.medium}`. The final values are in `resolved`.
- Each token also has `figmaName`, `codeName`, `proposedName` (when there's no code name) and `status` in the same `edu.iu.rivet` block.

```json
"text": {
  "default": {
    "$type": "color",
    "$value": "{color.base.body}",
    "$extensions": {
      "edu.iu.rivet": {
        "figmaName": "text/default",
        "codeName": "--rvt-color-theme-text",
        "proposedName": "--rvt-text-default",
        "status": "Different name",
        "modes": { "Dark": "{color.base.ultra-light}", "Crimson": "{color.base.ultra-light}" },
        "resolved": { "Light": "#343c42", "Dark": "#ffffff", "Crimson": "#ffffff" }
      }
    }
  }
}
```

## component-api.json

One entry per component: its tag, each Figma property and the attribute it becomes, the options and their code values, its parts (`data-rvt-part`), the states the browser handles (hover, focus, disabled, open), and a status for each row.

## Also on the dochub

- `generated/rivet-tokens.css`: every token as ready-to-use CSS custom properties, all themes and Mobile values
- `generated/rivet-tokens-aliases.css`: old code names pointed at the new ones, for migrating
- `generated/rivet-tokens-fluid.css`: optional smooth scaling (an open question)
- Foundations › Naming map: the same component mapping as a readable page
- Figma vs. code report: every difference found, token by token
- Each component page: guidance, spec table and a Before/after table against the sandbox build

## What isn't final

- The Figma page layouts (Index, Card Grid, Details, Profile Details, Timeline) pick up the latest components when the library is published, just before the freeze. Components and tokens are what to build from.
- All motion is marked Proposed until the IU accessibility team weighs in.
