/* Rivet 3 Guide: Table example (dochub page #table).
   Builds the example's markup (demos['table'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); loaderEl (examples/loading-indicator.js); esSticker (examples/empty-state.js); badgeEl (examples/badge.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-table example content. Default: a degree comparison for a public page. App: a staff tool listing newsletters the
     admissions office sends, with an owner, subscriber count, status and actions. Icons are rivet-icons 16px (pencil, trash, ellipsis). */
  const TABLE_ICONS = {
    pencil: 'M15.353 2.938 13.06.646a1.5 1.5 0 0 0-2.122 0L1 10.586v4.359h4.413l9.937-9.882a1.5 1.5 0 0 0 .003-2.125Zm-4.439.562L12 2.414l1.584 1.584-1.089 1.083-1.58-1.581ZM9.5 4.914l1.577 1.577-6.49 6.454H3v-1.53l6.5-6.5Z',
    trash: 'M7 7v5h2V7H7Z M11 0H5v3H0v2h1.165l1.553 8.537A3 3 0 0 0 5.669 16h4.662a3 3 0 0 0 2.952-2.463L14.835 5H16V3h-5V0ZM9 3H7V2h2v1ZM4.685 13.179 3.198 5h9.604l-1.487 8.179a1 1 0 0 1-.984.821H5.669a1 1 0 0 1-.984-.821Z',
    ellipsis: 'M4 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'
  };
  const TABLE_DEFAULT = {
    caption: 'Undergraduate degrees compared',
    head: ['Program', 'Degree', 'Credit hours', 'Format', 'Start date'],
    rows: [
      ['Computer Science', 'B.S.', '120', 'On campus', 'Aug. 24, 2026'],
      ['Nursing', 'B.S.N.', '123', 'On campus', 'Aug. 24, 2026'],
      ['Informatics', 'B.S.', '120', 'Online or on campus', 'Jan. 11, 2027'],
      ['Public Health', 'B.S.P.H.', '120', 'Online', 'Jan. 11, 2027']
    ]
  };
  const TABLE_APP = {
    caption: 'Admissions newsletters',
    rows: [
      {title: 'Admit News', name: 'Ava Carter', email: 'acarter@iu.edu', photo: true, count: '2,129', status: {status: 'success', glyph: 'check', label: 'Sending'}},
      {title: 'Family News', name: 'Priya Shah', email: 'pshah@iu.edu', initials: 'PS', count: '1,846', status: {status: 'info', glyph: 'info', label: 'Scheduled'}},
      {title: 'Aid Reminders', name: 'Marcus Lee', email: 'marclee@iu.edu', initials: 'ML', count: '3,402', status: {status: 'warning', glyph: 'minus', label: 'Paused'}},
      {title: 'Transfer Tips', name: 'Ana Ruiz', email: 'anaruiz@iu.edu', initials: 'AR', count: '517', status: {status: 'default', glyph: 'star', label: 'Draft'}}
    ]
  };
  const tableAction = (name, label) => `<button class="rvt-table__action" type="button" aria-label="${esc(label)}"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${TABLE_ICONS[name]}"/></svg></button>`;
  const tablePerson = (r, size) => { const av = size === 'compact' ? 32 : 40; return `<span class="rvt-table__person">${r.photo
      ? `<span class="rvt-avatar rvt-avatar--${av}"><img src="img/avatar-example.jpg" width="600" height="600" alt=""></span>`
      : `<span class="rvt-avatar rvt-avatar--${av}" aria-hidden="true"><span class="rvt-avatar__initials">${esc(r.initials)}</span></span>`}
      <span class="rvt-table__person-text"><span>${esc(r.name)}</span><span>${esc(r.email)}</span></span></span>`; };
  let tableUid = 0;
  /* Empty and loading (2026-12-27): rows = 'empty' or 'loading' swaps the body rows for one row whose cell spans every column. */
  const TABLE_STATE = {
    default: {what: 'programs', title: 'No programs match these filters', body: 'Try different filters, or clear them to see every program.'},
    app: {what: 'newsletters', title: 'No newsletters match these filters', body: 'Try different filters, or clear them to see every newsletter.'}
  };
  const tableStateRow = (type, rows, cols) => {
    const t = TABLE_STATE[type === 'app' ? 'app' : 'default'];
    const inner = rows === 'loading'
      ? `<div class="rvt-table__loading">${loaderEl('md', false, 'Loading ' + t.what)}</div>`
      : `<div class="rvt-empty-state">
          ${esSticker('bell')}
          <div class="rvt-empty-state__content">
            <div class="rvt-empty-state__text">
              <h3 class="rvt-empty-state__title">${esc(t.title)}</h3>
              <p class="rvt-empty-state__body">${esc(t.body)}</p>
            </div>
            <div class="rvt-empty-state__actions"><button class="rvt-button rvt-button--md rvt-button--strong" type="button" data-table-clear>Clear filters</button></div>
          </div>
        </div>`;
    return `<tr><td class="rvt-table__state" colspan="${cols}"><div class="rvt-table__state-inner">${inner}</div></td></tr>`;
  };
  const tableEl = (type, size, striped, rows) => {
    const cls = `rvt-table${type === 'app' ? ' rvt-table--app' : ''}${size === 'compact' ? ' rvt-table--compact' : ''}${striped ? ' rvt-table--striped' : ''}`;
    const id = 'rvt-table-' + (++tableUid);
    const state = rows === 'empty' || rows === 'loading';
    const busy = rows === 'loading' ? ' aria-busy="true"' : '';
    if (type !== 'app') {
      const t = TABLE_DEFAULT;
      return `<div class="rvt-table-wrap" role="region" aria-labelledby="${id}-cap" tabindex="0"><table class="${cls}"${busy}>
        <caption class="sr-only" id="${id}-cap">${esc(t.caption)}${striped ? ', striped' : ''}</caption>
        <thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${state ? tableStateRow(type, rows, t.head.length) : t.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td${i === 2 ? ' class="rvt-table__num"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }
    const t = TABLE_APP;
    return `<div class="rvt-table-wrap" role="region" aria-labelledby="${id}-cap" tabindex="0"><table class="${cls}"${busy}>
      <caption class="sr-only" id="${id}-cap">${esc(t.caption)}${striped ? ', striped' : ''}</caption>
      <thead><tr>
        <th scope="col" class="rvt-table__select"><span class="sr-only">Select</span></th>
        <th scope="col" class="rvt-table__col-title">Newsletter</th>
        <th scope="col" class="rvt-table__col-owner">Owner</th>
        <th scope="col" class="rvt-table__col-count">Subscribers</th>
        <th scope="col" class="rvt-table__col-status">Status</th>
        <th scope="col">Actions</th>
      </tr></thead>
      <tbody>${state ? tableStateRow(type, rows, 6) : t.rows.map(r => `<tr>
        <td class="rvt-table__select"><input class="rvt-checkbox__input" type="checkbox" data-select-row aria-label="Select ${esc(r.title)}"></td>
        <th scope="row">${esc(r.title)}</th>
        <td class="rvt-table__user">${tablePerson(r, size)}</td>
        <td class="rvt-table__num">${esc(r.count)}</td>
        <td>${badgeEl(r.status, 'strong')}</td>
        <td><span class="rvt-table__actions">${tableAction('pencil', `Edit ${r.title}`)}${tableAction('trash', `Delete ${r.title}`)}${tableAction('ellipsis', `More actions for ${r.title}`)}</span></td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  };
  /* No select-all: the header cell over the checkboxes is empty (2026-12-26). Each row checkbox works on its own. Sample actions stay on the page. */
  const wireTable = stage => {
    stage.querySelectorAll('.rvt-table--app').forEach(table => {
      table.querySelectorAll('.rvt-table__action').forEach(b => b.addEventListener('click', e => e.preventDefault()));
    });
    /* Clear filters (No rows): the example goes back to its rows and keyboard focus lands on the table. */
    stage.querySelectorAll('[data-table-clear]').forEach(b => b.addEventListener('click', () => {
      const sel = document.getElementById('demo-select2');
      if (!sel) return;
      sel.value = 'rows'; sel.dispatchEvent(new Event('change'));
      const wrap = stage.querySelector('.rvt-table-wrap'); if (wrap) wrap.focus();
    }));
  };

    /* rvt-table: Type is the dropdown (Default, App, in Figma order) and the Size radio picks Default or Compact.
       The stage stacks the second axis, Striped: the Not striped table, then the Striped one, each with a small label under it.
       Capped at the Figma Desktop frame width (every Breakpoint=Desktop variant is 1232px). On Mobile the header row and the first item stay in place. */
    demos.table = {
      maxWidth: 920, // text width, like the Details Page layout (Figma Desktop frame is 1232px)
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'app', label: 'App'}
      ],
      select2: {label: 'Rows', choices: [ // empty and loading looks (2026-12-27)
        {id: 'rows', label: 'With rows'},
        {id: 'empty', label: 'No rows'},
        {id: 'loading', label: 'Loading'}
      ]},
      option: {id: 'size', label: 'Spacing', choices: [
        {id: 'default', label: 'Normal'},
        {id: 'compact', label: 'Compact'}
      ]},
      html: (type, size, rows) => rows === 'empty' || rows === 'loading'
        ? `<div class="rvt-table-stack"><figure class="rvt-table-example">${tableEl(type || 'default', size || 'default', false, rows)}<figcaption class="rvt-table-example__label" aria-hidden="true">${rows === 'empty' ? 'No rows' : 'Loading'}</figcaption></figure></div>`
        : `<div class="rvt-table-stack">${[false, true].map(striped =>
        `<figure class="rvt-table-example">${tableEl(type || 'default', size || 'default', striped)}<figcaption class="rvt-table-example__label" aria-hidden="true">${striped ? 'Striped' : 'Not striped'}</figcaption></figure>`).join('')}</div>`,
      wire: wireTable
    };
