/* Rivet 3 Guide: Dropdown example (dochub page #dropdown).
   Builds the example's markup (demos['dropdown'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); TRIDENT (examples/avatar.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-dropdown example. App: an account menu (profile header, two titled link groups, two actions). Header: a header link with its page list. */
  const DD_ICON = {
    gear: ['M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z', 'M5 1.5A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5v1.304l1.13-.652a1.5 1.5 0 0 1 2.048.549l1.5 2.598a1.5 1.5 0 0 1-.549 2.05L14 8l1.13.652a1.5 1.5 0 0 1 .548 2.049l-1.5 2.598a1.5 1.5 0 0 1-2.049.55L11 13.195V14.5A1.5 1.5 0 0 1 9.5 16h-3A1.5 1.5 0 0 1 5 14.5v-1.304l-1.13.652a1.5 1.5 0 0 1-2.048-.549l-1.5-2.598a1.5 1.5 0 0 1 .549-2.05L2 8 .87 7.348A1.5 1.5 0 0 1 .323 5.3l1.5-2.598a1.5 1.5 0 0 1 2.049-.55L5 2.805V1.5ZM7 2v1.67c0 .169-.027.329-.076.476a3.996 3.996 0 0 0-1.722.996 1.513 1.513 0 0 1-.452-.173l-1.446-.835-1 1.732 1.446.835c.146.084.271.188.375.304a4.007 4.007 0 0 0 0 1.99c-.104.116-.229.22-.375.304l-1.446.835 1 1.732 1.446-.835a1.52 1.52 0 0 1 .452-.173 3.995 3.995 0 0 0 1.722.996c.05.147.076.307.076.476V14h2v-1.67c0-.169.027-.329.076-.476a3.995 3.995 0 0 0 1.722-.996c.153.032.305.088.452.173l1.446.835 1-1.732-1.446-.835a1.514 1.514 0 0 1-.375-.304 4.007 4.007 0 0 0 0-1.99c.104-.116.229-.22.375-.304l1.446-.835-1-1.732-1.446.835a1.514 1.514 0 0 1-.452.173 3.996 3.996 0 0 0-1.722-.996A1.513 1.513 0 0 1 9 3.67V2H7Z'], // rvt-gear
    lock: ['M9 10a1 1 0 1 0-2 0v1a1 1 0 1 0 2 0v-1Z', 'M7 0a3 3 0 0 0-3 3v2a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2V3a3 3 0 0 0-3-3H7Zm3 5H6V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2Zm-6 9V7h8v7H4Z'], // rvt-lock-closed
    chevronDown12: 'M11.52 4.426 6 9.096.48 4.427l1.29-1.528L6 6.477l4.23-3.579z', // rvt-chevron-down-12
    chevronUp12: 'M11.52 7.574 6 2.904.48 7.573l1.29 1.528L6 5.523l4.23 3.579z' // rvt-chevron-up-12
  };
  const ddIcon = name => `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">${[].concat(DD_ICON[name]).map(d => `<path d="${d}"/>`).join('')}</svg>`;
  const DD_APP = {
    button: 'My account', name: 'Ava Carter', subtitle: 'acarter@iu.edu',
    groups: [
      {title: 'Classes', items: ['My courses', 'Class schedule']},
      {title: 'Money', items: ['Bursar bill', 'Financial aid']}
    ],
    actions: [{label: 'Account settings', icon: 'gear'}, {label: 'Sign out', icon: 'lock'}]
  };
  const DD_HEADER = {label: 'Academics', selected: 'Schools',
    items: ['Degrees & Majors', 'Schools', 'Experiential Learning', 'Classes & Registration', 'Academic Calendars', 'Student Records & Grades', 'Degree Requirements & Policies']};
  const ddItem = (label, selected) => `<li><a class="rvt-dropdown__item" href="#dropdown" data-label="${esc(label)}"${selected ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`;
  const dropdownEl = type => type === 'header'
    ? `<div class="rvt-dropdown-stage rvt-dropdown-stage--header"><div class="rvt-dropdown rvt-dropdown--header" data-rvt-dropdown>
        <a class="rvt-dropdown__link" href="#dropdown">${esc(DD_HEADER.label)}</a>
        <button class="rvt-dropdown__chevron" type="button" data-dropdown-toggle aria-expanded="false" aria-controls="dd-menu-header">
          <span class="sr-only">${esc(DD_HEADER.label)} menu</span>
          <svg class="is-down" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${DD_ICON.chevronDown12}"/></svg><svg class="is-up" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${DD_ICON.chevronUp12}"/></svg>
        </button>
        <ul class="rvt-dropdown__menu" id="dd-menu-header" aria-label="${esc(DD_HEADER.label)}">${DD_HEADER.items.map(l => ddItem(l, l === DD_HEADER.selected)).join('')}</ul>
      </div></div>`
    : `<div class="rvt-dropdown-stage rvt-dropdown-stage--app"><div class="rvt-dropdown rvt-dropdown--app" data-rvt-dropdown>
        <button class="rvt-button rvt-button--strong rvt-button--lg" type="button" data-dropdown-toggle aria-expanded="false" aria-controls="dd-menu-app">${esc(DD_APP.button)}</button>
        <div class="rvt-dropdown__menu" id="dd-menu-app">
          <div class="rvt-dropdown__user">
            <span class="rvt-avatar rvt-avatar--64" aria-hidden="true"><svg viewBox="7 7 27 34" focusable="false"><path d="${TRIDENT}"/></svg></span>
            <div class="rvt-dropdown__details"><p class="rvt-dropdown__name">${esc(DD_APP.name)}</p><p class="rvt-dropdown__subtitle">${esc(DD_APP.subtitle)}</p></div>
          </div>
          ${DD_APP.groups.map((g, i) => `<div><p class="rvt-dropdown__title" id="dd-group-${i}">${esc(g.title)}</p>
            <ul class="rvt-dropdown__group" aria-labelledby="dd-group-${i}">${g.items.map(l => ddItem(l, false)).join('')}</ul></div>`).join('')}
          <ul class="rvt-dropdown__group" aria-label="Account actions">${DD_APP.actions.map(a => `<li><button class="rvt-dropdown__action" type="button">${ddIcon(a.icon)}<span>${esc(a.label)}</span></button></li>`).join('')}</ul>
        </div>
      </div></div>`;
  const setDropdown = (dd, open) => {
    dd.classList.toggle('is-open', open);
    dd.querySelector('[data-dropdown-toggle]').setAttribute('aria-expanded', String(open));
  };
  /* One page-level listener (added once): a click anywhere outside an open dropdown closes it. */
  document.addEventListener('click', e => {
    document.querySelectorAll('#demo-stage [data-rvt-dropdown].is-open').forEach(dd => { if (!dd.contains(e.target)) setDropdown(dd, false); });
  });
  const wireDropdowns = root => {
    root.querySelectorAll('[data-rvt-dropdown]').forEach(dd => {
      const btn = dd.querySelector('[data-dropdown-toggle]');
      const menu = dd.querySelector('.rvt-dropdown__menu');
      const items = () => [...menu.querySelectorAll('a,button')];
      btn.addEventListener('click', e => {
        const open = !dd.classList.contains('is-open');
        setDropdown(dd, open);
        /* Opened from the keyboard or a screen reader (not a mouse click): focus goes to the first item. */
        if (open && e.detail === 0) items()[0].focus({preventScroll: true});
      });
      dd.addEventListener('keydown', e => {
        const open = dd.classList.contains('is-open');
        if (e.key === 'Escape' && open) { setDropdown(dd, false); btn.focus(); return; }
        const list = items();
        const i = list.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' && document.activeElement === btn) { e.preventDefault(); if (!open) setDropdown(dd, true); list[0].focus({preventScroll: true}); return; }
        if (i < 0) return;
        const next = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1}[e.key];
        if (next === undefined) return;
        e.preventDefault();
        list[(next + list.length) % list.length].focus({preventScroll: true});
      });
      /* Tabbing out of the dropdown closes it. */
      dd.addEventListener('focusout', () => requestAnimationFrame(() => {
        if (!dd.contains(document.activeElement) && document.activeElement !== document.body) setDropdown(dd, false);
      }));
      /* Choosing an item: a link becomes the selected page; then the menu closes and focus returns to the button. */
      menu.addEventListener('click', e => {
        const el = e.target.closest('a,button');
        if (!el) return;
        e.preventDefault();
        if (el.matches('.rvt-dropdown__item')) { menu.querySelectorAll('[aria-current]').forEach(a => a.removeAttribute('aria-current')); el.setAttribute('aria-current', 'page'); }
        setDropdown(dd, false);
        btn.focus({preventScroll: true});
      });
      const link = dd.querySelector('.rvt-dropdown__link');
      if (link) link.addEventListener('click', e => e.preventDefault());
    });
  };

    /* rvt-dropdown: Type is the dropdown (App, Header). Each starts closed; click the button (or press Enter, Space or the down arrow) to open it.
       App is capped at its Figma frame width. Header hugs its longest item, so it is capped at the measured menu width. */
    demos.dropdown = {
      maxWidth: 300, // Figma rvt-dropdown, Type=App frame width
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'app', label: 'App'},
        {id: 'header', label: 'Header', maxWidth: 260} // no fixed frame (hugs its longest item): measured menu width 256px, rounded up
      ],
      html: type => dropdownEl(type === 'header' ? 'header' : 'app'),
      wire: wireDropdowns
    };
