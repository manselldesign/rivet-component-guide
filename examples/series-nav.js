/* Rivet 3 Guide: Series nav example (dochub page #series-nav).
   Builds the example's markup (demos['series-nav'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: icon12 (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
    demos['series-nav'] = {
      maxWidth: 1400, // Figma rvt-series-nav, Breakpoint=Desktop frame width
      variantLabel: 'Select links',
      variants: [{id: 'both', label: 'Previous and Next'}, {id: 'next', label: 'Next only'}, {id: 'prev', label: 'Previous only'}],
      html: (v = 'both') => {
        const item = (kind, title) => `<a class="rvt-series-nav__item" href="#" rel="${kind}">
          <span class="rvt-series-nav__label">${kind === 'prev' ? icon12('arrowLeft') + 'Previous' : 'Next' + icon12('arrowRight')}</span>
          <span class="rvt-series-nav__title">${esc(title)}</span></a>`;
        const links = v === 'next' ? [item('next', 'Maya Okafor, counselor for northern Indiana')]
          : v === 'prev' ? [item('prev', 'Daniel Reyes, counselor for international students')]
          : [item('prev', 'Maya Okafor, counselor for northern Indiana'), item('next', 'Daniel Reyes, counselor for international students')];
        return `<nav class="rvt-series-nav${links.length === 1 ? ' rvt-series-nav--single' : ''}" aria-label="Previous and next counselors">${links.join('')}</nav>`;
      },
      wire: stage => stage.querySelectorAll('a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
