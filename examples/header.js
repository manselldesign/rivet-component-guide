/* Rivet 3 Guide: Header example (dochub page #header).
   Builds the example's markup (demos['header'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); DD_ICON, wireDropdowns (examples/dropdown.js); BTN_ICON (examples/button.js); icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-header example (see demos.header). Default: Bloomington campus site. App: a sign-in app from a unit (Office of the Registrar).
     Nav items with a menu use the rvt-dropdown Header type (the label is the section link, the 20px boxed chevron opens the menu). */
  const HDR_MARK = `<svg class="rvt-lockup__mark" viewBox="0 0 37 44" width="37" height="44" aria-hidden="true" focusable="false"><path class="rvt-lockup__tab" d="M0 0h37v44H0z"/><path class="rvt-lockup__trident" d="M23 10.5V13h1.5v13.5H21v-18h2V6h-9v2.5h2v18h-3.5V13H14v-2.5H6V13h1.5v15l3.5 3.5h5V35h-2v3h9v-3h-2v-3.5h5l3.5-3.5V13H31v-2.5z"/></svg>`;
  const HDR_USER12 = 'M7 3a1 1 0 1 0-2 0 1 1 0 0 0 2 0m2 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1zm2 2H1v-2a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3z'; // rvt-user-12
  const HDR_MENU16 = 'M15 4H1V2H15V4ZM15 9H1V7H15V9ZM1 14H15V12H1V14Z'; // rvt-menu
  const HDR = {
    default: {
      home: 'Indiana University Bloomington, home', current: 'Campus Life',
      nav: [
        {label: 'Academics', items: ['Degrees & Majors', 'Schools', 'Experiential Learning', 'Classes & Registration', 'Academic Calendars']},
        {label: 'Admissions', items: ['How to Apply', 'Visit IU', 'Admission Counselors', 'Class Profile', 'Steps to Enroll']},
        {label: 'Cost & Aid', items: ['Cost of Attendance', 'Financial Aid', 'Scholarships', 'Pay Your Bill']},
        {label: 'Campus Life', items: ['Housing & Dining', 'Student Organizations', 'Athletics & Recreation', 'Arts and Culture', 'Campus Safety']},
        {label: 'Research', items: ['Research Centers', 'Student Research', 'Innovation & Entrepreneurship']},
        {label: 'Alumni & Giving', items: ['IU Alumni Association', 'Give to IU', 'Homecoming']},
        {label: 'About', items: ['Leadership', 'Campus Map', 'Jobs at IU', 'Contact Us']}
      ]
    },
    app: {
      home: 'Indiana University Office of the Registrar, home', current: 'Registration', name: 'Office of the Registrar', initials: 'AC', person: 'Ava Carter',
      nav: [
        {label: 'Registration', items: ['Search classes', 'Add or drop classes', 'Waitlists', 'Registration holds']},
        {label: 'My schedule'},
        {label: 'Grades'},
        {label: 'Transcripts', items: ['Order a transcript', 'Track an order']},
        {label: 'Forms'}
      ]
    }
  };
  const hdrNavItem = (type, n, i, current) => {
    const cur = n.label === current ? ' aria-current="true"' : '';
    if (!n.items) return `<li><a class="rvt-header__link" href="#header"${cur}>${esc(n.label)}</a></li>`;
    const id = `hdr-menu-${type}-${i}`;
    return `<li><div class="rvt-dropdown rvt-dropdown--header" data-rvt-dropdown>
        <a class="rvt-header__link rvt-dropdown__link" href="#header"${cur}>${esc(n.label)}</a>
        <button class="rvt-dropdown__chevron" type="button" data-dropdown-toggle aria-expanded="false" aria-controls="${id}">
          <span class="sr-only">${esc(n.label)} menu</span>
          <svg class="is-down" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${DD_ICON.chevronDown12}"/></svg><svg class="is-up" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${DD_ICON.chevronUp12}"/></svg>
        </button>
        <ul class="rvt-dropdown__menu" id="${id}" aria-label="${esc(n.label)}">${n.items.map(l => `<li><a class="rvt-dropdown__item" href="#header" data-label="${esc(l)}">${esc(l)}</a></li>`).join('')}</ul>
      </div></li>`;
  };
  /* Logo name lengths for the example (2026-12-14): Campus, then Unit names that take one line, two lines, and over 52 characters (Unit long: the name only). */
  const HDR_LOCKUPS = [
    {id: 'campus', label: 'Campus'},
    {id: 'unit-1', label: 'Unit, 1 line', name: 'Kelley School of Business'},
    {id: 'unit-2', label: 'Unit, 2 lines', name: "O'Neill School of Public and Environmental Affairs"},
    {id: 'unit-long', label: 'Unit, long name', name: 'Office of the Vice President for Diversity, Equity, and Multicultural Affairs'}
  ];
  const headerEl = (type, lockupId) => {
    const h = HDR[type] || HDR.default;
    const app = type === 'app';
    const L = HDR_LOCKUPS.find(x => x.id === lockupId) || HDR_LOCKUPS[0];
    const isLong = !!L.name && L.name.length > 52; // over 52 characters: Unit long, the name only
    const lockup = !L.name
      ? `<a class="rvt-lockup rvt-lockup--campus" href="#header" aria-label="Indiana University Bloomington, home">${HDR_MARK}<span class="rvt-lockup__text"><span class="rvt-lockup__iu">Indiana University</span><span class="rvt-lockup__campus">Bloomington</span></span></a>`
      : `<a class="rvt-lockup rvt-lockup--unit${isLong ? ' rvt-lockup--long' : ''}" href="#header" aria-label="Indiana University ${esc(L.name)}, home">${HDR_MARK}<span class="rvt-lockup__text">${isLong ? '' : '<span class="rvt-lockup__iu">Indiana University</span>'}<span class="rvt-lockup__name">${esc(L.name)}</span></span></a>`;
    const search = `<button class="rvt-header__button rvt-header__search" type="button"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${BTN_ICON.search}"/></svg><span class="sr-only">Search</span></button>`;
    const menu = `<button class="rvt-header__button rvt-header__menu" type="button"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${HDR_MENU16}"/></svg><span class="sr-only">Menu</span></button>`;
    const tools = app
      ? `${search}<button class="rvt-header__button rvt-header__account" type="button"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${HDR_USER12}"/></svg><span aria-hidden="true">${esc(h.initials)}</span><span class="sr-only">Account for ${esc(h.person)}</span></button><button class="rvt-header__button rvt-header__logout" type="button">Log out</button>${menu}`
      : `<div class="rvt-header__ctas">${['Visit', 'Apply'].map(t => `<a class="rvt-header__cta" href="#header">${t}${icon12('arrowRight')}</a>`).join('')}</div>${search}${menu}`;
    return `<div class="rvt-header-wrap"><header class="rvt-header rvt-header--${app ? 'app' : 'default'}">
      <div class="rvt-header__top">${lockup}<div class="rvt-header__tools">${tools}</div></div>
      <nav class="rvt-header__nav" aria-label="Main"><ul class="rvt-header__list">${h.nav.map((n, i) => hdrNavItem(app ? 'app' : 'default', n, i, h.current)).join('')}</ul></nav>
    </header></div>`;
  };

    /* rvt-empty-state: Type is the dropdown (Empty, With files). Remove a file chip to see the count change; removing the last one shows Empty,
       and Browse files there adds the sample files back. */
    /* rvt-footer: one footer. Its Color (Light, Crimson, Dark) is the theme, so the theme tabs pick it; no dropdown.
       It switches between the Desktop and Mobile layouts by its own width (880px), so it shows the Desktop layout in the dochub column.
       Same flush rules as the heroes: no side padding of its own, content flush left with the main content, borders running to the right page edge. "Indiana University" links to the home page.
       Every optional part is shown (Resource links, Social badges). Headings are h3 here because they sit under the "Example" heading;
       on a real page they are h2. Social glyphs: the 12px rvt-link Social icons (CC_SOCIAL plus Instagram, from the footer). */
    /* rvt-header: Type is the dropdown (Default, App). Capped at the Figma Desktop frame (rvt-header, Breakpoint=Desktop, 1536px);
       the layout follows the header's own width (container query), so a narrower column shows the tablet or Mobile layout. */
    demos.header = {
      maxWidth: 1536, // Figma rvt-header, Breakpoint=Desktop frame width
      variantLabel: 'Select type',
      variants: [{id: 'default', label: 'Default'}, {id: 'app', label: 'App'}],
      option: {id: 'lockup', label: 'Logo name', choices: HDR_LOCKUPS.map(l => ({id: l.id, label: l.label}))},
      html: (type, lockup) => headerEl(type || 'default', lockup || 'campus'),
      wire: stage => {
        wireDropdowns(stage);
        /* Sample links stay on the page. */
        stage.querySelectorAll('.rvt-header a').forEach(a => a.addEventListener('click', e => e.preventDefault()));
      }
    };
