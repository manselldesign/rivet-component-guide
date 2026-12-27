/* Rivet 3 Guide: Subnav example (dochub page #subnav).
   Builds the example's markup (demos['subnav'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-subnav example content: the pages inside one IU school's section, most visited first. Icons are the Rivet 3 16px outline glyphs
     (rivet-icons: info-circle, bookmark, calendar, user-group, star, heart, newspaper, envelope), the same ones the Figma Has icons=True variant uses. */
  const SUBNAV_ITEMS = [
    {label: 'About', icon: ['M9 7v5H7V7h2ZM8 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z', 'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6a6 6 0 1 0 0 12A6 6 0 0 0 8 2Z']},
    {label: 'Programs', icon: ['m13 15.563-5-2.308-5 2.308V1h10v14.563ZM11 3H5v9.437l3-1.384 3 1.384V3Z']},
    {label: 'Admissions', icon: ['M7 9.5v2H5v-2h2Zm4 2v-2H9v2h2Z', 'M5 0a1 1 0 0 1 1 1v1h4V1a1 1 0 1 1 2 0v1h3v13H1V2h3V1a1 1 0 0 1 1-1ZM3 4v2h10V4H3Zm10 4H3v5h10V8Z']},
    {label: 'Faculty', icon: ['M11 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-1 3a1 1 0 1 1 2 0 1 1 0 0 1-2 0ZM5 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM4 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm-4 7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3H0v-3Zm3-1a1 1 0 0 0-1 1v1h6v-1a1 1 0 0 0-1-1H3Zm6-5v2h4a1 1 0 0 1 1 1v1h-3v2h5v-3a3 3 0 0 0-3-3H9Z']},
    {label: 'Research', icon: ['m8 .684 2.231 4.66 5.629.266-4.18 4.04 1.336 5.254L8 12.324l-5.016 2.58L4.32 9.65.14 5.61l5.629-.265L8 .684Zm0 4.632-.943 1.97-2.197.104 1.684 1.629-.528 2.077L8 10.076l1.984 1.02-.528-2.077 1.684-1.63-2.197-.103L8 5.316Z']},
    {label: 'Student life', icon: ['M8 5.5 6.32 3.82a2.375 2.375 0 0 0-3.358 3.36L8 12.216l5.038-5.038A2.375 2.375 0 1 0 9.68 3.821L8 5.5Zm0 9.546L1.548 8.594a4.375 4.375 0 0 1 6.187-6.188L8 2.672l.265-.266a4.375 4.375 0 1 1 6.187 6.188L8 15.046Z']},
    {label: 'News', icon: ['M8 5h4v2H8V5Zm4 3H8v2h4V8Z', 'M16 1H4v2H0v9a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V1ZM5.83 13c.11-.313.17-.65.17-1V3h8v9a1 1 0 0 1-1 1H5.83ZM2 12V5h2v7a1 1 0 1 1-2 0Z']},
    {label: 'Contact', icon: ['M0 2v12h16V2H0Zm2 2.023V4h12v.023L8 7.356 2 4.023ZM2 6.31l6 3.333 6-3.333V12H2V6.31Z']}
  ];

    /* rvt-subnav: one type, so no dropdown. The Icons radio shows the optional 16px leading icon on every link (Off first, the default).
       Desktop shows 48px links, Mobile (below 768px) 32px links that scroll sideways to the screen edge.
       Clicking a link moves the selected line to it (a real site would load that page and mark it with aria-current="page"). */
    demos.subnav = {
      maxWidth: 1400, // Figma rvt-subnav, Breakpoint=Desktop frame width
      option: {id: 'icons', label: 'Icons', choices: [
        {id: 'off', label: 'Off'},
        {id: 'on', label: 'On'}
      ]},
      html: (_, icons) => `<nav class="rvt-subnav" aria-label="School of Education">
          <div class="rvt-subnav__scroll"><ul class="rvt-subnav__list">${SUBNAV_ITEMS.map((t, i) =>
            `<li class="rvt-subnav__item"><a class="rvt-subnav__link" href="#"${i === 0 ? ' aria-current="page"' : ''}>${icons === 'on'
              ? `<svg class="rvt-subnav__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${t.icon.map(d => `<path d="${d}"/>`).join('')}</svg>` : ''}<span>${esc(t.label)}</span></a></li>`).join('')}</ul></div>
        </nav>`,
      wire: stage => {
        const links = [...stage.querySelectorAll('.rvt-subnav__link')];
        links.forEach(a => a.addEventListener('click', e => {
          e.preventDefault();
          links.forEach(l => l.removeAttribute('aria-current'));
          a.setAttribute('aria-current', 'page');
        }));
      }
    };
