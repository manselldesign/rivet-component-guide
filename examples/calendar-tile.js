/* Rivet 3 Guide: Calendar tile example (dochub page #calendar-tile).
   Builds the example's markup (demos['calendar-tile'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* Calendar tile example: IU dates (spring classes begin, a scholarship deadline). Full date (Default) and no year (a date later this year). Month and Day are always shown. Screen readers get the full date. */
  const CALENDAR_TILES = [
    {tag: 'Default', iso: '2027-01-12', full: 'January 12, 2027', month: 'Jan', day: '12', year: '2027'},
    {tag: 'No year', iso: '2026-12-01', full: 'December 1', month: 'Dec', day: '1'}
  ];

    /* rvt-calendar-tile: one variant (no dropdown, no Style). Year is the only optional part (Month and Day are always shown),
       so the row shows the full date and the date without the year, each labelled underneath.
       Tiles are 128px fixed and the component has no Breakpoint=Desktop frame, so the cap is the measured row width
       (2 x 128px + spacing/24 = 280px). */
    demos['calendar-tile'] = {
      maxWidth: 280, // two tiles spacing/24 apart, 280px measured (no Breakpoint=Desktop frame)
      html: () => `<ul class="rvt-calendar-tile-row">${CALENDAR_TILES.map(t => `<li class="rvt-calendar-tile-item">
        <time class="rvt-calendar-tile" datetime="${t.iso}"><span class="sr-only">${esc(t.full)}</span>
          ${t.month ? `<span class="rvt-calendar-tile__month" aria-hidden="true">${esc(t.month)}</span>` : ''}
          <span class="rvt-calendar-tile__day" aria-hidden="true">${esc(t.day)}</span>
          ${t.year ? `<span class="rvt-calendar-tile__year" aria-hidden="true">${esc(t.year)}</span>` : ''}
        </time><span class="rvt-calendar-tile-item__label" aria-hidden="true">${esc(t.tag)}</span></li>`).join('')}</ul>`
    };
