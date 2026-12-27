/* Rivet 3 Guide: Section intro – Default example (dochub page #section-intro-default).
   Builds the example's markup (demos['section-intro-default'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: lpSectionIntro (index.html); SECTION_INTRO (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
    /* rvt-section-intro, Default type: Layout is the dropdown (Figma order: Plain, Image, Featured card grid, Default card grid); Alignment is the radio.
       Shown at the content width, like the layouts: the Figma Desktop frames are 1488px (the 1536 page box minus the spacing/24 gutters), so the section's own
       padding is left to the page, as in the Index Page layout. */
    demos['section-intro-default'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      option: {id: 'alignment', label: 'Alignment', choices: [
        {id: 'left', label: 'Left'},
        {id: 'centered', label: 'Centered'}
      ]},
      html: (v, align) => lpSectionIntro({...SECTION_INTRO.plain, align: align || 'left'}), // stands alone: intro only (2026-12-25)
      wire: stage => stage.querySelectorAll('a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
