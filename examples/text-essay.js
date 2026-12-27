/* Rivet 3 Guide: Text essay example (dochub page #text-essay).
   Builds the example's markup (demos['text-essay'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: TEXT_ESSAY, textEssayEl (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
    /* rvt-stat-group: Type is the dropdown (Default, Grid), each capped at its own Breakpoint=Desktop frame width. Stickers and the note are on, like the Figma default. */
    /* rvt-text-essay: Type is the dropdown (Figma order: Centered = Columns 1, Two columns = Columns 2). Shown at the content width, like the Index Page
       layout: the Figma Breakpoint=Desktop frames are 1488px (the 1536 page box minus the spacing/24 gutters), so the section's own padding is left to
       the page. Centered caps its own column at 920px inside it. */
    demos['text-essay'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select type', // the dropdown picks the Type (Columns)
      variants: [
        {id: 'centered', label: 'Centered'},
        {id: 'two-col', label: 'Two columns'}
      ],
      html: v => textEssayEl(v || 'centered', TEXT_ESSAY[v || 'centered']),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
