/* Rivet 3 Guide: Timeline example (dochub page #timeline).
   Builds the example's markup (demos['timeline'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-timeline sample content: applying to an IU Bloomington graduate program. Every step has dates, so the pattern stays the same. */
  const TIMELINE_STEPS = [
    {label: 'Step 1', title: 'Choose your program', desc: 'Browse more than 500 graduate programs at IU Bloomington and find the one that fits your goals.',
      list: ['Compare degree requirements', 'Check prerequisite courses', "Contact the program's graduate advisor"],
      dates: [['Applications open', '2026-09-01', 'September 1, 2026']], links: ['Explore programs', 'Contact an advisor']},
    {label: 'Step 2', title: 'Gather your materials', desc: 'Most programs ask for transcripts, a statement of purpose and letters of recommendation. Start early so your recommenders have time.',
      list: ['Transcripts from every college you attended', 'Statement of purpose', 'Three letters of recommendation'],
      dates: [['Request letters by', '2026-10-15', 'October 15, 2026']], links: ['See the checklist']},
    {label: 'Step 3', title: 'Submit your application', desc: 'Apply online and pay the application fee. You can save your progress and come back anytime.',
      dates: [['Priority deadline', '2026-12-01', 'December 1, 2026'], ['Final deadline', '2027-01-15', 'January 15, 2027']], links: ['Apply now']},
    {label: 'Step 4', title: 'Accept your offer', desc: 'Programs send decisions by email. Accept your offer to save your spot and start planning your move to Bloomington.',
      dates: [['Decisions sent by', '2027-03-15', 'March 15, 2027'], ['Reply deadline', '2027-04-15', 'April 15, 2027']], links: ['Visit campus', 'Find housing']}
  ];
  const TIMELINE_CALENDAR = '<svg viewBox="0 0 16 16" focusable="false"><path d="M7 9.5v2H5v-2h2Zm4 2v-2H9v2h2Z"/><path d="M5 0a1 1 0 0 1 1 1v1h4V1a1 1 0 1 1 2 0v1h3v13H1V2h3V1a1 1 0 0 1 1-1ZM3 4v2h10V4H3Zm10 4H3v5h10V8Z"/></svg>'; // rvt-calendar (outline), rivet-icons
  const timelineStep = t => `
        <li class="rvt-timeline__step">
          <span class="rvt-timeline__marker" aria-hidden="true"></span>
          <div class="rvt-timeline__card">
            <p class="rvt-timeline__label">${esc(t.label)}</p>
            <div class="rvt-timeline__body">
              <h3 class="rvt-timeline__title">${esc(t.title)}</h3>
              <p class="rvt-timeline__desc">${esc(t.desc)}</p>${t.list ? `
              <ul class="rvt-timeline__list">${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${t.dates ? `
              <div class="rvt-timeline__dates">
                <p class="rvt-timeline__dates-heading"><span class="rvt-timeline__dates-icon" aria-hidden="true">${TIMELINE_CALENDAR}</span>Important dates:</p>
                <ul class="rvt-timeline__date-list">${t.dates.map(([n, iso, d]) => `<li><strong>${esc(n)}:</strong> <time datetime="${iso}">${esc(d)}</time></li>`).join('')}</ul>
              </div>` : ''}${t.links ? `
              <div class="rvt-timeline__actions">${t.links.map(l => `<a class="rvt-link rvt-link--lg rvt-link--normal" href="#timeline">${esc(l)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>` : ''}
            </div>
          </div>
        </li>`;

    demos.timeline = {
      maxWidth: 940, // Figma rvt-timeline, Breakpoint=Desktop frame width (Type=Default and Type=Centered are both 940px)
      variantLabel: 'Select type',
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'centered', label: 'Centered'}
      ],
      html: v => `<ol class="rvt-timeline${v === 'centered' ? ' rvt-timeline--centered' : ''}">${TIMELINE_STEPS.map(timelineStep).join('')}
      </ol>`,
      wire: stage => stage.querySelectorAll('a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
