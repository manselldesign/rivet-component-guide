# Rivet 3 handoff

What design hands to development for Rivet 3. Start here, then read `open-questions.md`.

- **Figma:** Rivet 3 Components, https://www.figma.com/design/h8vuH2kAA3FkJlUEitXK9t (read 12/28/26 from the published library)
- **Code compared against:** `@rivet-iu/core` 3.0.0-alpha.13 and `rivet-source` v3-main (3cf566b)
- **Status:** ready to build, except pages marked Working. Design may still add a component; new pages and later changes show in each page's Last updated date.

## Where to start

Build in this order. Each step uses pieces from the steps before it. Each link opens that page on the dochub.

1. **Tokens.** Load `tokens.json`, or the ready-made CSS in `generated/rivet-tokens.css`. Then read [Foundations](https://manselldesign.github.io/rivet-component-guide/#foundations): type, spacing, motion, layering and form fields.
2. **Basic controls.** [Button](https://manselldesign.github.io/rivet-component-guide/#button) and [Link](https://manselldesign.github.io/rivet-component-guide/#link), then the form fields: [Text input](https://manselldesign.github.io/rivet-component-guide/#text-input), [Textarea](https://manselldesign.github.io/rivet-component-guide/#textarea), [Select input](https://manselldesign.github.io/rivet-component-guide/#select-input), [Input group](https://manselldesign.github.io/rivet-component-guide/#input-group), [File input](https://manselldesign.github.io/rivet-component-guide/#file-input), [Checkbox](https://manselldesign.github.io/rivet-component-guide/#checkbox), [Radio](https://manselldesign.github.io/rivet-component-guide/#radio), [Switch](https://manselldesign.github.io/rivet-component-guide/#switch).
3. **Badge, alert and cards.** [Badge](https://manselldesign.github.io/rivet-component-guide/#badge) and [Alert](https://manselldesign.github.io/rivet-component-guide/#alert). Then the pieces cards hold: [Avatar](https://manselldesign.github.io/rivet-component-guide/#avatar), [Calendar tile](https://manselldesign.github.io/rivet-component-guide/#calendar-tile), [List](https://manselldesign.github.io/rivet-component-guide/#list). Then the cards: [Card](https://manselldesign.github.io/rivet-component-guide/#card), [Card-news](https://manselldesign.github.io/rivet-component-guide/#card-news), [Card-event](https://manselldesign.github.io/rivet-component-guide/#card-event), [Card-profile](https://manselldesign.github.io/rivet-component-guide/#card-profile), [Card-contact](https://manselldesign.github.io/rivet-component-guide/#card-contact), [Card-feature](https://manselldesign.github.io/rivet-component-guide/#card-feature).
4. **Bigger sections.**
   - **App parts:** [Breadcrumbs](https://manselldesign.github.io/rivet-component-guide/#breadcrumbs), [Tabs](https://manselldesign.github.io/rivet-component-guide/#tabs), [Accordion](https://manselldesign.github.io/rivet-component-guide/#accordion), [Disclosure](https://manselldesign.github.io/rivet-component-guide/#disclosure), [Dialog](https://manselldesign.github.io/rivet-component-guide/#dialog), [Table](https://manselldesign.github.io/rivet-component-guide/#table), [Pagination](https://manselldesign.github.io/rivet-component-guide/#pagination), [Steps](https://manselldesign.github.io/rivet-component-guide/#steps), [Subnav](https://manselldesign.github.io/rivet-component-guide/#subnav), [Series nav](https://manselldesign.github.io/rivet-component-guide/#series-nav), [Empty state](https://manselldesign.github.io/rivet-component-guide/#empty-state), [Loading indicator](https://manselldesign.github.io/rivet-component-guide/#loading-indicator).
   - **Page sections:** [Section intro – Default](https://manselldesign.github.io/rivet-component-guide/#section-intro-default), [Card grid](https://manselldesign.github.io/rivet-component-guide/#card-grid), [List hub](https://manselldesign.github.io/rivet-component-guide/#list-hub), the heroes ([Hero – Callout](https://manselldesign.github.io/rivet-component-guide/#hero-callout), [Hero – Profile](https://manselldesign.github.io/rivet-component-guide/#hero-profile), [Hero – Feature](https://manselldesign.github.io/rivet-component-guide/#hero-feature), [Hero – Split](https://manselldesign.github.io/rivet-component-guide/#hero-split), [Hero – Statement](https://manselldesign.github.io/rivet-component-guide/#hero-statement)), [Billboard](https://manselldesign.github.io/rivet-component-guide/#billboard), [Callout](https://manselldesign.github.io/rivet-component-guide/#callout), [Text essay](https://manselldesign.github.io/rivet-component-guide/#text-essay), [Stat group](https://manselldesign.github.io/rivet-component-guide/#stat-group), [Quote](https://manselldesign.github.io/rivet-component-guide/#quote), [Image hub](https://manselldesign.github.io/rivet-component-guide/#image-hub), [Timeline](https://manselldesign.github.io/rivet-component-guide/#timeline), [Text block](https://manselldesign.github.io/rivet-component-guide/#text-block) (internal use only), [Footer](https://manselldesign.github.io/rivet-component-guide/#footer).
5. **Working pieces, last.** [Header](https://manselldesign.github.io/rivet-component-guide/#header), [Dropdown](https://manselldesign.github.io/rivet-component-guide/#dropdown), [Sidenav – Drilldown](https://manselldesign.github.io/rivet-component-guide/#sidenav-drilldown) and [Form](https://manselldesign.github.io/rivet-component-guide/#form) (internal use only), then the page layouts: [Index Page](https://manselldesign.github.io/rivet-component-guide/#layout-index-page), [Card Grid Page](https://manselldesign.github.io/rivet-component-guide/#layout-card-grid-page), [Details Page](https://manselldesign.github.io/rivet-component-guide/#layout-details-page), [Profile Details Page](https://manselldesign.github.io/rivet-component-guide/#layout-profile-details-page), [Timeline Page](https://manselldesign.github.io/rivet-component-guide/#layout-timeline-page).

**Working** (the status on those dochub pages) means in user testing. They may still change slightly, so build them after everything else and check each page's "Last updated" date before you start. Every other page is Ready for dev.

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

## If two sources disagree

1. **Figma beats the sandbox build** until handoff. Before/after tables show where the sandbox differs.
2. **Figma beats dochub text.** If a spec table says one thing and the Figma component does another, build what Figma does and tell design so the text gets fixed.
3. **A setting beats its description.** A token's value or a component's actual option wins over the words describing it.
4. **These handoff files beat older name lists.** For tokens, `tokens.json` replaces `token-changes.json`. For components, `component-api.json` and the Naming map page say the same thing; if they ever differ, the JSON is newer.
5. **A component inside another keeps its own states.** A button, link, card or field inside another component looks and behaves exactly as on its own page, including hover, focus, active and disabled. See [Foundations › States](https://manselldesign.github.io/rivet-component-guide/#states).

**One exception: the hero bottom line.** In the Figma page layouts, the line under Hero – Callout stops at the page's side padding. Build it as the dochub says: it starts flush with the content on the left and runs to the right edge of the page. The Default [Hero – Profile](https://manselldesign.github.io/rivet-component-guide/#hero-profile) line works the same way. See [Hero – Callout](https://manselldesign.github.io/rivet-component-guide/#hero-callout).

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

## tokens.json

- 465 tokens: 383 Figma variables, 76 text styles, 6 shadows. Counts by status are at the top of the file. Retired tokens are gone: every token in the file is current.
- Groups follow the Figma names: `text/default` is `text.default`. Text styles sit under `font` (`display/md/strong` is `font.display.md.strong`); shadows under `shadow`.
- `$value` is the Light theme on Desktop. Values for Dark, Crimson and Mobile are in `$extensions["edu.iu.rivet"].modes`, left out when they're all the same.
- Where Figma points one token at another, `$value` is a reference such as `{control.height.medium}`. The final values are in `resolved`, listed by whatever changes them: theme, breakpoint, or `All`.
- Each token also has `figmaName`, `codeName`, `proposedName` (when it differs from the code name) and `status` in the same `edu.iu.rivet` block. `figmaHidden: true` marks building blocks designers don't pick directly, like the type sizes inside text styles.
- Text styles: the format needs `lineHeight` as a ratio, so `resolved` gives the px values. `cssAlsoSet` lists what to declare after the font shorthand (width, font axes, tracking, case).
- Names that exist only in code are listed at the top of the file in `codeOnly`.
- Checked: every reference points at a real token of the right type, and the Terrazzo token parser reads the whole file without errors.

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

- 52 components, one entry each: its tag, the dochub page, the Figma component, and what code ships today (a v3 custom element or v2 classes). For v3 elements, `code.coreAttributes` lists the attributes and values in your `.metadata.js` files.
- `attributes`: each Figma property that becomes an attribute, every option with its code value, and a status. A code value of `null` means leave the attribute off (the default). On To decide rows the names are design's suggestion only.
- `noAttribute`: Figma properties that HTML, CSS or the content handle instead.
- `states`: each Figma State option and the native CSS state it becomes (`:hover`, `:focus-visible`, `:active`, `disabled`).
- `toggles`, `content`, `swapsAndSlots`: the Figma "Has …" options, text and swaps, so you can see what each component holds.
- `items`: the repeated item inside a component, read the same way (Header and Sidenav – Drilldown nav items: states, the current-page attribute, and their label text).
- `parts`: only where code defines `data-rvt-part` names today (Calendar tile; Series nav's `title` is planned in your alignment notes). Design doesn't invent part names.
- Built from the dochub Naming map and checked against live Figma: every property and option on all 52 components is in the file.

## Also on the dochub

- `generated/rivet-tokens.css`: every token as ready-to-use CSS custom properties, all themes and Mobile values
- `generated/rivet-tokens-aliases.css`: old code names pointed at the new ones, for migrating
- `generated/rivet-tokens-fluid.css`: optional smooth scaling (an open question)
- Foundations › Naming map: the same component mapping as a readable page
- Figma vs. code report: every difference found, token by token
- Each component page: guidance, spec table and a Before/after table against the sandbox build
- `examples/<slug>.css` and `.js`: the code behind each component page's example, one file per component. Read it to see how a behavior works; where it differs from Figma, Figma wins. Still inside `index.html` (search for the class name): Card grid (`rvt-card-grid`, styles and script), the Section intro styles and its shared intro block (`rvt-section-intro`), the Text block examples (`rvt-text-block`), the card hover lift, the table's phone rules and the layout pages

## What to ignore

These sit in the dochub folder but aren't specs. Don't build from them.

| File | What it is |
|---|---|
| `sync/` | The nightly Figma snapshot. It can be a day behind; `tokens.json` is current |
| `reports/` | The Figma vs. code report: a generated list of differences. It never sets a value; this folder and the component pages win |
| `token-changes.json` | The older token list behind the dochub's token guide. `tokens.json` replaces it |
| `docs/sidenav-tree.md` | Sidenav – Tree: on hold and not in the component list. Don't build it |
| `layout-builder.html` | A tool for designers to try out page layouts |
| `cms-form.html` | A working copy of the Cascade edit form, used by the CMS suggestions sections. Not part of the build |

## What isn't final

- The Header, Dropdown, Sidenav – Drilldown, Form and the five page layouts are Working (Where to start, step 5). The Figma layouts already use the latest published components.
- Motion: talk to the IU accessibility team before building it. Until then, build every component without motion. Why each motion is there: Foundations › Motion and OQ-16.
