/* Rivet 3 Guide: Callout example (dochub page #callout).
   Builds the example's markup (demos['callout'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-callout example. One callout per Layout, each with IU admissions or student-life copy. Sticker = megaphone (rivet-stickers),
     Avatar reuses the avatar example photo; it sits beside text that already names the person, so its alt text is empty. */
  const MEGAPHONE = {
    fill: 'M52 19h6v8.252c3.026 2.177 5 5.732 5 9.748 0 4.016-1.974 7.57-5 9.748V55h-6v-1.774l-18-5.87v5.463l1.923 5.128c.735 1.96-.714 4.053-2.809 4.053h-4.807L25 53.181V46h-3a3 3 0 0 1-3-3v-.1a5.002 5.002 0 0 1-4-4.9v-2a5.002 5.002 0 0 1 4-4.9V31a3 3 0 0 1 3-3h7.841L52 20.774V19Z',
    art: 'M52 19h6v8.252c3.026 2.177 5 5.732 5 9.748 0 4.016-1.974 7.57-5 9.748V55h-6v-1.774l-18-5.87v5.463l1.923 5.128c.735 1.96-.714 4.053-2.809 4.053h-4.807L25 53.181V46h-3a3 3 0 0 1-3-3v-.1a5.002 5.002 0 0 1-4-4.9v-2a5.002 5.002 0 0 1 4-4.9V31a3 3 0 0 1 3-3h7.841L52 20.774V19Zm2 2v32h2V21h-2Zm-2 1.878-21 6.848v14.548l21 6.848V22.878ZM29 44V30h-7a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h7Zm.841 2H27v6.819L29.693 60h3.421a1 1 0 0 0 .936-1.351L32 53.18v-6.477L29.841 46ZM19 33.17A3.001 3.001 0 0 0 17 36v2c0 1.306.835 2.417 2 2.83v-7.66Zm39 10.971A9.968 9.968 0 0 0 61 37a9.969 9.969 0 0 0-3-7.142v14.283ZM27 34h-4v-2h4v2Zm0 4h-4v-2h4v2Zm0 4h-4v-2h4v2Z'
  };
  const CALLOUTS = {
    sticker: {eyebrow: 'Admissions', title: 'Fall 2027 applications are open',
      desc: 'Apply by November 1 for early action and the best chance at merit scholarships. Most students finish the application in about an hour.',
      links: ['Start your application', 'See deadlines']},
    avatar: {eyebrow: 'Advising', title: 'Meet your admissions counselor',
      desc: 'Ava Carter works with students from central Indiana. Ask about campus visits, deadlines or what to send with your application.',
      links: ['Book a meeting', 'Email Ava']}
  };
  const calloutMedia = layout => {
    if (layout === 'avatar') return `<span class="rvt-avatar rvt-avatar--80"><img src="img/avatar-example.jpg" width="600" height="600" alt=""></span>`;
    return `<span class="rvt-callout__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${MEGAPHONE.fill}"/><path class="art" d="${MEGAPHONE.art}"/></svg></span>`;
  };
  const calloutEl = (variant, tone) => {
    const [orientation, layout] = variant.split('-');
    const c = CALLOUTS[layout];
    return `<div class="rvt-callout-wrap"><div class="rvt-callout rvt-callout--${tone} rvt-callout--${orientation} rvt-callout--${layout}">
      <div class="rvt-callout__media">${calloutMedia(layout)}</div>
      <div class="rvt-callout__body">
        <p class="rvt-callout__eyebrow">${esc(c.eyebrow)}</p>
        <h3 class="rvt-callout__title">${esc(c.title)}</h3>
        <p class="rvt-callout__desc">${esc(c.desc)}</p>
        <div class="rvt-callout__actions">${c.links.map(t => `<a class="rvt-callout__button" href="#callout">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
      </div>
    </div></div>`;
  };

    /* rvt-callout: Orientation and Layout share the type dropdown (Figma order: Horizontal Sticker, Horizontal Avatar, Vertical Sticker, Vertical Avatar); Tone (Strong, Normal) is the radio, like Style.
       Horizontal fills the full content width (1488px: the 1536 page box minus the spacing/24 gutters, like Figma since 2026-12-23); Vertical is capped at its 950px Breakpoint=Desktop frame. Under 800px wide the callout switches to its Mobile (stacked) layout. */
    demos.callout = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (Figma rvt-callout Orientation=Horizontal, 2026-12-23)
      variants: [
        {id: 'left-sticker', label: 'Horizontal, Sticker'},
        {id: 'left-avatar', label: 'Horizontal, Avatar'},
        {id: 'top-sticker', label: 'Vertical, Sticker', maxWidth: 950}, // Figma rvt-callout, Breakpoint=Desktop, Orientation=Vertical frame width
        {id: 'top-avatar', label: 'Vertical, Avatar', maxWidth: 950}
      ],
      option: {id: 'tone', label: 'Tone', choices: [
        {id: 'strong', label: 'Strong'},
        {id: 'normal', label: 'Normal'}
      ]},
      html: (v, tone) => calloutEl(v || 'left-sticker', tone || 'strong'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-callout a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
