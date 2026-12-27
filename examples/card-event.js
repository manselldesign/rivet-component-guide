/* Rivet 3 Guide: Card-event example (dochub page #card-event).
   Builds the example's markup (demos['card-event'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card-event example: one event per Layout. Image reuses the football photo (decorative beside the title, so its alt text is empty);
     Date shows the calendar tile (hidden from screen readers; the date row below says the same thing); Plain has no media.
     16px glyphs from rivet-icons (calendar, clock, map-pin). */
  const CE_ICON = {
    calendar: 'M7 9.5v2H5v-2h2Zm4 2v-2H9v2h2Z M5 0a1 1 0 0 1 1 1v1h4V1a1 1 0 1 1 2 0v1h3v13H1V2h3V1a1 1 0 0 1 1-1ZM3 4v2h10V4H3Zm10 4H3v5h10V8Z',
    clock: 'M9 7.586V4H7v4.414l2.5 2.5L10.914 9.5 9 7.586Z M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8Z',
    mapPin: 'M10 6.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M7.193 15.162a18.223 18.223 0 0 1-2.666-2.283C3.1 11.386 1.5 9.145 1.5 6.5 1.5 3.245 4.141 0 8 0s6.5 3.245 6.5 6.5c0 2.645-1.6 4.886-3.027 6.379a18.22 18.22 0 0 1-2.666 2.283c-.263.183-.536.351-.807.523-.27-.172-.544-.34-.807-.523ZM8 2C5.359 2 3.5 4.232 3.5 6.5c0 1.855 1.15 3.614 2.473 4.996A16.217 16.217 0 0 0 8 13.28a16.22 16.22 0 0 0 2.027-1.783C11.35 10.114 12.5 8.356 12.5 6.5 12.5 4.232 10.641 2 8 2Z'
  };
  const EVENTS = {
    image: {tag: 'Athletics', title: 'Spring football game and fan fest at Memorial Stadium',
      iso: '2027-04-17', date: 'Apr 17, 2027', month: 'Apr', day: '17', year: '2027', time: '1:00 PM – 4:00 PM', place: 'Memorial Stadium, Bloomington',
      tags: ['Athletics', 'Students', 'Free']},
    date: {tag: 'Bloomington', title: 'Admitted student day for incoming fall freshmen and their families',
      iso: '2027-03-27', date: 'Mar 27, 2027', month: 'Mar', day: '27', year: '2027', time: '9:00 AM – 3:00 PM', place: 'Indiana Memorial Union',
      tags: ['Admissions', 'Families', 'Campus visit']},
    plain: {tag: 'Indianapolis', title: 'FAFSA filing workshop with financial aid advisors',
      iso: '2027-01-21', date: 'Jan 21, 2027', month: 'Jan', day: '21', year: '2027', time: '4:00 PM – 6:00 PM', place: 'Indianapolis Campus Center',
      tags: ['Financial aid', 'Workshop', 'Free']}
  };
  const ceIcon = name => `<span class="rvt-card-event__icon" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${CE_ICON[name]}"/></svg></span>`;
  const cardEventEl = (orientation, layout, style) => {
    const e = EVENTS[layout];
    const media = layout === 'image'
      ? `<div class="rvt-card-event__media"><img class="rvt-card-event__image" src="img/billboard-example.jpg" width="900" height="900" alt=""></div>`
      : layout === 'date'
        ? `<div class="rvt-card-event__media rvt-card-event__date" aria-hidden="true"><span class="rvt-calendar-tile"><span class="rvt-calendar-tile__month">${esc(e.month)}</span><span class="rvt-calendar-tile__day">${esc(e.day)}</span><span class="rvt-calendar-tile__year">${esc(e.year)}</span></span></div>`
        : '';
    return `<article class="rvt-card-event rvt-card-event--${orientation} rvt-card-event--${layout} rvt-card-event--${style}">
      ${media}
      <div class="rvt-card-event__body">
        <div class="rvt-card-event__main">
        <span class="rvt-badge rvt-card-event__featured">Featured</span>
        <p class="rvt-card-event__tag">${esc(e.tag)}</p>
        <div class="rvt-card-event__head">
          <h3 class="rvt-card-event__title"><a class="rvt-card-event__link" href="#card-event"><span class="rvt-card-event__link-text">${esc(e.title)}</span></a></h3>
          <span class="rvt-card-event__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${P.arrowRight}"/></svg></span>
        </div>
        <ul class="rvt-card-event__details">
          <li class="rvt-card-event__detail">${ceIcon('calendar')}<span class="rvt-card-event__text"><span class="sr-only">Date: </span><time datetime="${e.iso}">${esc(e.date)}</time></span></li>
          <li class="rvt-card-event__detail">${ceIcon('clock')}<span class="rvt-card-event__text"><span class="sr-only">Time: </span>${esc(e.time)}</span></li>
          <li class="rvt-card-event__detail">${ceIcon('mapPin')}<span class="rvt-card-event__text"><span class="sr-only">Location: </span>${esc(e.place)}</span></li>
        </ul>
        </div>
        <div class="rvt-card-event__foot">
          <p class="rvt-card-event__label" id="ce-tags">Tags:</p>
          <ul class="rvt-card-event__tags" aria-labelledby="ce-tags">${e.tags.map(t => `<li class="rvt-badge rvt-badge--subtle">${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`;
  };

    /* rvt-card-event: Orientation and Layout share the type dropdown (Figma order: Image, Date, Plain for Vertical, then for Horizontal); Style is the radio.
       Each type is capped at its Breakpoint=Desktop frame width: Vertical 440px, Horizontal 1200px. Under 768px Horizontal stacks like Vertical. */
    demos['card-event'] = {
      maxWidth: 440, // Figma rvt-card-event, Breakpoint=Desktop, Orientation=Vertical frame width
      variants: [
        {id: 'vertical-image', label: 'Vertical, Image'},
        {id: 'vertical-date', label: 'Vertical, Date'},
        {id: 'vertical-plain', label: 'Vertical, Plain'},
        {id: 'horizontal-image', label: 'Horizontal, Image', maxWidth: 1200}, // Figma rvt-card-event, Breakpoint=Desktop, Orientation=Horizontal frame width
        {id: 'horizontal-date', label: 'Horizontal, Date', maxWidth: 1200},
        {id: 'horizontal-plain', label: 'Horizontal, Plain', maxWidth: 1200}
      ],
      option: {id: 'style', label: 'Style', choices: [
        {id: 'outlined', label: 'Outlined'},
        {id: 'raised', label: 'Raised'}
      ]},
      html: (v, style) => {
        const [orientation, layout] = (v || 'vertical-image').split('-');
        return cardEventEl(orientation, layout, style || 'outlined');
      },
      /* Sample link stays on the page. */
      wire: stage => stage.querySelectorAll('.rvt-card-event__link').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
