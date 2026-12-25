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
- `layouts.json`: the page layouts list (name, summary, status, last updated, Figma link); layout pages live in `docs/layout-<name>.md`
- `index.html`: the site itself
