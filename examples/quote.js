/* Rivet 3 Guide: Quote example (dochub page #quote).
   Builds the example's markup (demos['quote'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-quote example. Impact holds one sentence; Compact can run to two. The photo needs no alt text: the name right under the quote names it. */
  const QUOTE_ICON = '<svg class="rvt-quote__icon" viewBox="0 0 74.67 56" aria-hidden="true" focusable="false"><path d="M10.4 0H29.6L24 25.714H32V56H0V25.714L10.4 0Z"/><path d="M53.067 0H72.267L66.667 25.714H74.667V56H42.667V25.714L53.067 0Z"/></svg>';
  const QUOTES = {
    impact: {text: 'My research lab showed me what a biology degree can really do.', name: 'Ava Carter', title: 'Class of 2026, College of Arts and Sciences'},
    compact: {text: 'My advisor helped me map every semester, so I could add a term abroad and still graduate on time. That plan made all the difference.', name: 'Ava Carter', title: 'Class of 2026, College of Arts and Sciences'}
  };
  const quoteEl = (size, layout) => {
    const q = QUOTES[size] || QUOTES.impact;
    const media = layout === 'avatar'
      ? '<span class="rvt-avatar rvt-quote__avatar"><img src="img/avatar-example.jpg" width="600" height="600" alt=""></span>'
      : QUOTE_ICON;
    return `<figure class="rvt-quote${size === 'impact' ? ' rvt-quote--impact' : ''}" style="margin:0"><div class="rvt-quote__inner">
      ${media}
      <blockquote class="rvt-quote__text">${esc(q.text)}</blockquote>
      <figcaption class="rvt-quote__by"><span class="rvt-quote__name">${esc(q.name)}</span><span class="rvt-quote__title">${esc(q.title)}</span></figcaption>
    </div></figure>`;
  };

    /* rvt-quote: Size is the dropdown (Impact, Compact, in the page's order) and the Layout radio picks Default (quote icon) or Avatar (photo).
       Every Breakpoint=Desktop frame is 1536px wide; the quote text itself stops at 1160px (Impact) or 985px (Compact).
       On its own the quote sits flush left with the main content: Figma's 80px side padding is the layout gutter. */
    demos.quote = {
      maxWidth: 1600, // Figma rvt-quote, Breakpoint=Desktop frame width (all four Desktop variants)
      variantLabel: 'Select size', // the dropdown picks the Size
      variants: [
        {id: 'impact', label: 'Impact'},
        {id: 'compact', label: 'Compact'}
      ],
      option: {id: 'layout', label: 'Layout', choices: [
        {id: 'default', label: 'Default'},
        {id: 'avatar', label: 'Avatar'}
      ]},
      html: (size, layout) => quoteEl(size || 'impact', layout || 'default')
    };
