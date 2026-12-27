/* Rivet 3 Guide: Tabs example (dochub page #tabs).
   Builds the example's markup (demos['tabs'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); segmentedIndicator (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-tabs example content. Contained: four admissions paths, the first selected (readers start with the tab most of them need); International shows the optional list.
     Segmented: an events filter. */
  const TABS_CONTAINER = [
    {id: 'first-year', label: 'First-year', selected: true, title: 'Apply as a first-year student',
      body: 'Apply with the Common App by November 1 for early action or by February 1 for regular decision. Send your high school transcript and a short essay; test scores are optional.'},
    {id: 'transfer', label: 'Transfer', title: 'Transfer from another college',
      body: 'Apply once you have finished at least 12 credit hours at another school. Send official transcripts from every college you have attended so we can show you which credits carry over.'},
    {id: 'graduate', label: 'Graduate', title: 'Apply to a graduate program',
      body: 'Each graduate program sets its own deadlines and requirements, so start on your program’s page. Most programs ask for a statement of purpose, transcripts and two or three letters of recommendation.'},
    {id: 'international', label: 'International', title: 'Apply from outside the United States',
      body: 'International students follow the same deadlines as everyone else and send a few extra documents with their application.',
      list: [{t: 'Academic records, translated into English'}, {t: 'Proof of English proficiency', sub: ['TOEFL or IELTS score', 'Duolingo English Test score']}, {t: 'Proof that you can cover your costs for the first year'}]}
  ];
  const TABS_SEGMENTED = [
    {id: 'today', label: 'Today'},
    {id: 'week', label: 'This week'},
    {id: 'month', label: 'This month'}
  ];
  const tabsList = items => `<ul class="rvt-tabs__list-items">${items.map(it => `<li>${esc(it.t)}${it.sub ? `<ul>${it.sub.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`;
  /* Shared tab behaviour for both types: click selects; Left/Right (and Up/Down when stacked) move focus, Home/End jump, Enter/Space select;
     Tab moves into the selected panel. One tab is always selected. */
  const wireTabs = stage => stage.querySelectorAll('[data-rvt-tabs]').forEach(root => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    segmentedIndicator(root.querySelector('.rvt-tabs--segmented'));
    const select = tab => tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = t.hasAttribute('aria-controls') && document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on; // Segmented example has no panels
    });
    tabs.forEach(t => t.addEventListener('click', () => select(t)));
    root.querySelector('[role="tablist"]').addEventListener('keydown', e => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(tabs[i]); return; }
      const next = {ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      tabs[(next + tabs.length) % tabs.length].focus();
    });
  });

    /* rvt-tabs: Type is the variant (Contained, Segmented), each capped at its own Breakpoint=Desktop frame width. */
    demos.tabs = {
      maxWidth: 1024, // Figma rvt-tabs, Breakpoint=Desktop, Type=Contained frame width
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'contained', label: 'Contained'},
        {id: 'segmented', label: 'Segmented', maxWidth: 375} // Figma rvt-tabs, Breakpoint=Desktop, Type=Segmented frame width
      ],
      html: type => type === 'segmented'
        ? `<div class="rvt-tabs rvt-tabs--seg-example" data-rvt-tabs>
            <span class="rvt-tabs__label" id="seg-tabs-label">Admissions events</span>
            <div class="rvt-tabs--segmented" role="tablist" aria-labelledby="seg-tabs-label">${TABS_SEGMENTED.map((t, i) =>
              `<button class="rvt-tabs__tab" type="button" role="tab" id="seg-tab-${t.id}" data-label="${esc(t.label)}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`).join('')}</div>
          </div>`
        : `<div class="rvt-tabs rvt-tabs--contained" data-rvt-tabs>
            <div class="rvt-tabs__list" role="tablist" aria-label="How to apply">${TABS_CONTAINER.map(t =>
              `<button class="rvt-tabs__item" type="button" role="tab" id="tab-${t.id}" aria-selected="${!!t.selected}" aria-controls="tab-panel-${t.id}" tabindex="${t.selected ? 0 : -1}">${esc(t.label)}</button>`).join('')}</div>
            ${TABS_CONTAINER.map(t => `<div class="rvt-tabs__panel" role="tabpanel" id="tab-panel-${t.id}" aria-labelledby="tab-${t.id}" tabindex="0"${t.selected ? '' : ' hidden'}>
              <h3 class="rvt-tabs__title">${esc(t.title)}</h3>
              <p class="rvt-tabs__body">${esc(t.body)}</p>${t.list ? tabsList(t.list) : ''}
            </div>`).join('')}
          </div>`,
      wire: wireTabs
    };
