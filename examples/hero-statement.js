/* Rivet 3 Guide: Hero – Statement example (dochub page #hero-statement).
   Builds the example's markup (demos['hero-statement'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html); MEGAPHONE (examples/callout.js).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-hero-statement example: an IU Bloomington admissions landing page with every optional part on (metadata, body, both buttons, card).
     Layout Single, Double or Triple image. The extra photos are crops of the same game-day photo.
     On a real page the headline is the page's h1; here it is an h3 so the dochub page keeps its own heading order. */
  const HERO_STATEMENT = {
    meta: 'IU Bloomington',
    title: 'Your Hoosier story starts here',
    body: 'Explore more than 200 majors, a campus built for discovery and a community ready to welcome you in fall 2027.',
    actions: ['Explore programs', 'Plan a visit'],
    card: {tag: 'Deadline', title: 'Apply by November 1 for early action and full scholarship consideration'},
    photos: [
      {src: 'img/billboard-example.jpg', w: 900, alt: 'An Indiana football player in a crimson number 80 jersey points ahead during a game.'},
      {src: 'img/hero-statement-helmet.jpg', w: 450, alt: 'Close-up of an Indiana football player in a crimson helmet with a white face mask.'},
      {src: 'img/hero-statement-jersey.jpg', w: 450, alt: 'An Indiana football player’s crimson jersey and white glove as he points down the field.'}
    ]
  };
  const heroStatementEl = layout => {
    const h = HERO_STATEMENT, c = h.card, n = {single: 1, double: 2, triple: 3}[layout] || 1;
    return `<div class="rvt-hero-statement-wrap"><div class="rvt-hero-statement rvt-hero-statement--${layout}">
      <div class="rvt-hero-statement__text">
        <p class="rvt-hero-statement__meta">${esc(h.meta)}</p>
        <h3 class="rvt-hero-statement__title">${esc(h.title)}</h3>
        <p class="rvt-hero-statement__body">${esc(h.body)}</p>
        <div class="rvt-hero-statement__actions">${h.actions.map((t, i) => `<a class="rvt-hero-statement__button${i === 0 ? ' rvt-hero-statement__button--strong' : ''}" href="#hero-statement">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
      </div>
      <div class="rvt-hero-statement__media">
        <ul class="rvt-hero-statement__photos" role="list">${h.photos.slice(0, n).map(p => `<li><figure class="rvt-hero-statement__photo"><img src="${p.src}" width="${p.w}" height="${p.w}" alt="${esc(p.alt)}"></figure></li>`).join('')}</ul>
        <article class="rvt-hero-statement__card">
          <span class="rvt-hero-statement__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${MEGAPHONE.fill}"/><path class="art" d="${MEGAPHONE.art}"/></svg></span>
          <div class="rvt-hero-statement__card-body">
            <p class="rvt-hero-statement__card-tag">${esc(c.tag)}</p>
            <div class="rvt-hero-statement__card-head">
              <h4 class="rvt-hero-statement__card-title"><a class="rvt-hero-statement__card-link" href="#hero-statement"><span class="rvt-hero-statement__card-link-text">${esc(c.title)}</span></a></h4>
              <span class="rvt-hero-statement__card-arrow" aria-hidden="true">${icon12('arrowRight')}</span>
            </div>
          </div>
        </article>
      </div>
    </div></div>`;
  };

    /* rvt-hero-statement: Layout is the dropdown (Single image, Double image, Triple image). Under 768px of room the hero switches to Mobile (container query). */
    demos['hero-statement'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select layout', // the dropdown picks the Layout
      variants: [
        {id: 'single', label: 'Single image'},
        {id: 'double', label: 'Double image'},
        {id: 'triple', label: 'Triple image'}
      ],
      html: layout => heroStatementEl(['single', 'double', 'triple'].includes(layout) ? layout : 'single'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-hero-statement a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
