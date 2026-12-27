/* Rivet 3 Guide: Loading indicator example (dochub page #loading-indicator).
   Builds the example's markup (demos['loading-indicator'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-loading-indicator markup: role="status" + a visually hidden "Loading" label; the eight circles are decoration (aria-hidden). */
  const loaderEl = (size = 'md', reduced = false, label = 'Loading') =>
    `<span class="rvt-loading-indicator${size === 'md' ? '' : ' rvt-loading-indicator--' + size}${reduced ? ' rvt-loading-indicator--reduced' : ''}" role="status">` +
    Array.from({length: 8}, (_, i) => `<span class="rvt-loading-indicator__arm" style="--i:${i}" aria-hidden="true"><span class="rvt-loading-indicator__dot"></span></span>`).join('') +
    `<span class="sr-only">${label}</span></span>`;

    /* rvt-loading-indicator: all three sizes side by side (Sm, Md, Lg), each labelled underneath. The "Motion" radio shows the Default wave or the
       Reduced motion version (in the real component the media query picks it). No Breakpoint=Desktop frame: the row is 24 + 48 + 64 plus two
       spacing/responsive/2xl gaps = 264px, so the stage is capped at 270px. */
    demos['loading-indicator'] = {
      maxWidth: 270, // measured row width 264px (Sm 24 + Md 48 + Lg 64 + 2 x spacing/responsive/2xl), rounded up
      option: {id: 'motion', label: 'Motion', choices: [
        {id: 'default', label: 'Default'},
        {id: 'reduced', label: 'Reduced motion'}
      ]},
      html: (_, motion) => `<ul class="rvt-loading-indicator-row">${[['sm', 'X-small'], ['md', 'Large'], ['lg', 'X-large']].map(([sz, lbl]) =>
        `<li class="rvt-loading-indicator-item">${loaderEl(sz, motion === 'reduced')}<span class="rvt-loading-indicator-item__label" aria-hidden="true">${lbl}</span></li>`).join('')}</ul>`
    };
