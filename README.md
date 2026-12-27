# Rivet 3 Component Guide

Component documentation for the Rivet 3 design system, published with GitHub Pages.

**Live site:** https://manselldesign.github.io/rivet-component-guide/

## Start here

Developers: read [`handoff/README.md`](handoff/README.md) first. It covers what design hands to development, which source wins when two disagree, and the other handoff files (`tokens.json`, `component-api.json`, `open-questions.md`).

## Update the site

Run `./publish.sh` from this folder. It commits any changes and pushes them. The site updates in a minute or two.

## Files

- `handoff/`: the handoff package for development; start with `handoff/README.md`
- `components.json`: the A–Z component list (name, summary, status, last updated, Figma link)
- `docs/<slug>.md`: one Markdown file per component
- `token-changes.json`, `generated/rivet-tokens.css`: token guide files (old rename history is archived outside the site)
- `generated/rivet-tokens-fluid.css`: smooth scaling, made from `generated/rivet-tokens.css` by `python3 _setup/smooth-scaling.py` (run it again after any token change; the daily sync does)
- `img/`: images used in the docs
- `layouts.json`: the page layouts list (name, group, description, summary, status, last updated, Figma link); `group` is `site-builder` or `app-starter` and sets which section of the Layouts page the layout shows in; `description` is the one-line "what it is" on its Layouts page card (the `summary` stays the intro on the layout's own page); layout pages live in `docs/layout-<name>.md`
- `index.html`: the site itself: the guide app, shared helpers, and the code still kept in it (card grid, section intro, card lift, table phone rules, layouts)
- `examples/<slug>.css`, `examples/<slug>.js`: the example build on each component page, one file per component. `index.html` loads them in order; when you change one, update its `?v=` date in `index.html` so browsers fetch the new copy
