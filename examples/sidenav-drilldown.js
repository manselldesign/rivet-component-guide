/* Rivet 3 Guide: Sidenav – Drilldown example (dochub page #sidenav-drilldown).
   Builds the example's markup (demos['sidenav-drilldown'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P12, icon12 (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-sidenav, drilldown: one builder for the component example AND every layout's side menu, so layouts always use the build (2026-12-14).
     opts: label (nav name), up (back link text, or '' for none), title (section name), items [{name, count?}] (count = pages under it: a button with a chevron),
     current (index of the page you are on, or -1). */
  const sidenavMarkup = ({label, up, title, items, current = -1}) => {
    const chev = `<svg class="rvt-sidenav__chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12.chevronRight}"/></svg>`;
    const cur = i => i === current ? ' aria-current="page"' : '';
    return `<nav class="rvt-sidenav" aria-label="${esc(label)}">
      ${up ? `<button type="button" class="rvt-sidenav__back">${icon12('arrowLeft')}<span><span class="sr-only">Back to </span>${esc(up)}</span></button>` : ''}
      <div class="rvt-sidenav__menu">
        <h2 class="rvt-sidenav__title" tabindex="-1">${esc(title)}</h2>
        <ul class="rvt-sidenav__list">${items.map((n, i) => n.count
          ? `<li><button type="button" class="rvt-sidenav__item" data-i="${i}"${cur(i)}><span class="rvt-sidenav__label">${esc(n.name)}</span><span class="sr-only">, ${n.count} pages</span>${chev}</button></li>`
          : `<li><a class="rvt-sidenav__item" href="#" data-i="${i}"${cur(i)}><span class="rvt-sidenav__label">${esc(n.name)}</span></a></li>`).join('')}</ul>
      </div></nav>`;
  };

    /* rvt-series-nav: profiles in a "Meet your admissions counselors" series (fake names). The dropdown picks which links show (the optional parts):
       both on a middle page, Next only on the first page, Previous only on the last; a lone link fills the width. */
    /* rvt-sidenav, drilldown: one working menu, one level at a time. No type dropdown (Levels: One is the only type).
       Starts in Admissions > Visit IU with Admissions Counselors as the page you are on. Items with a chevron open their own pages;
       Back goes up one level. Focus moves to the new section title after each move, so screen readers announce it.
       The component has no Breakpoint=Desktop frame and is a fixed 280px menu, so the stage is capped at 280px. */
    demos['sidenav-drilldown'] = {
      maxWidth: 280, // Figma rvt-sidenav width
      html: () => '<div class="sidenav-drilldown-host"></div>',
      wire: stage => {
        const T = {name: 'IU Bloomington', kids: [
          {name: 'Admissions', kids: [
            {name: 'Apply'}, {name: 'Admissions Paths'},
            {name: 'Visit IU', kids: [
              {name: 'Campus Tours'}, {name: 'Visit Days'}, {name: 'Virtual Tour'},
              {name: 'Admissions Counselors', kids: [{name: 'Find Your Counselor'}, {name: 'Indiana Counselors'}, {name: 'Out-of-State Counselors'}, {name: 'International Counselors'}]},
              {name: 'Precollege Programs'},
              {name: 'Planning Your Trip', kids: [{name: 'Directions and Parking'}, {name: 'Where to Stay'}, {name: 'Dining on Campus'}]},
              {name: 'Class Profile'},
              {name: 'After Admission', kids: [{name: 'Accept Your Offer'}, {name: 'New Student Orientation'}, {name: 'Housing'}]}
            ]},
            {name: 'Tuition and Costs'}, {name: 'Scholarships'}
          ]}
        ]};
        const host = stage.querySelector('.sidenav-drilldown-host');
        const visit = T.kids[0].kids[2];
        let path = [T, T.kids[0], visit];   // ancestors, last one is the section shown
        let current = visit.kids[3];        // Admissions Counselors
        const draw = focusTitle => {
          const sec = path[path.length - 1], up = path[path.length - 2];
          host.innerHTML = sidenavMarkup({label: `${sec.name} pages`, up: up ? up.name : '', title: sec.name,
            items: sec.kids.map(n => ({name: n.name, count: n.kids ? n.kids.length : 0})), current: sec.kids.indexOf(current)});
          const back = host.querySelector('.rvt-sidenav__back');
          if (back) back.addEventListener('click', () => { path = path.slice(0, -1); draw(true); });
          host.querySelectorAll('.rvt-sidenav__item').forEach(el => el.addEventListener('click', e => {
            e.preventDefault();
            const n = sec.kids[+el.dataset.i];
            if (n.kids) { path = [...path, n]; draw(true); }
            else { current = n; draw(false); host.querySelector(`.rvt-sidenav__item[data-i="${el.dataset.i}"]`).focus(); }
          }));
          if (focusTitle) host.querySelector('.rvt-sidenav__title').focus();
        };
        draw(false);
      }
    };
