/* Rivet 3 Guide: Hero – Feature example (dochub page #hero-feature).
   Builds the example's markup (demos['hero-feature'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-hero-feature example: an Office of Admissions page hero with every optional part on (metadata, body, both buttons) and, for the
     With list hub type, an "On this page" list hub. On a real page the headline is the page's h1; here it is an h3 so the dochub page keeps its own heading order. */
  const HERO_FEATURE = {
    meta: 'Office of Admissions',
    title: 'Find your place at IU',
    body: 'From game days at Memorial Stadium to more than 200 majors, see what life is like on the Bloomington campus and how to apply for fall 2027.',
    actions: ['Apply now', 'Plan a visit'],
    listTitle: 'On this page',
    links: ['Admissions', 'Tuition and aid', 'Campus visits', 'Housing', 'Student life']
  };
  const heroFeatureEl = type => {
    const h = HERO_FEATURE, list = type !== 'none';
    return `<div class="rvt-hero-feature-wrap"><div class="rvt-hero-feature${list ? ' rvt-hero-feature--list' : ''}">
      <div class="rvt-hero-feature__head">
        <p class="rvt-hero-feature__meta">${esc(h.meta)}</p>
        <h3 class="rvt-hero-feature__title">${esc(h.title)}</h3>
        <p class="rvt-hero-feature__body">${esc(h.body)}</p>
        <div class="rvt-hero-feature__actions">${h.actions.map((t, i) => `<a class="rvt-hero-feature__button${i === 0 ? ' rvt-hero-feature__button--strong' : ''}" href="#hero-feature">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
      </div>
      <div class="rvt-hero-feature__media">
        <figure class="rvt-hero-feature__photo"><img src="img/billboard-example.jpg" width="900" height="900" alt="An Indiana football player in a crimson number 80 jersey points ahead during a game."></figure>
        ${list ? `<nav class="rvt-hero-feature__list" aria-labelledby="hf-list-title">
          <p class="rvt-hero-feature__list-title" id="hf-list-title">${esc(h.listTitle)}</p>
          <ul class="rvt-hero-feature__links">${h.links.map(t => `<li><a class="rvt-hero-feature__link" href="#hero-feature"><span class="rvt-hero-feature__arrow" aria-hidden="true">${icon12('arrowRight')}</span><span class="rvt-hero-feature__link-text">${esc(t)}</span></a></li>`).join('')}</ul>
        </nav>` : ''}
      </div>
    </div></div>`;
  };

    /* rvt-hero-feature: Type is the dropdown (With list hub, Without list hub). Under 768px of room the hero switches to Mobile (container query). */
    demos['hero-feature'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'list', label: 'With list hub'},
        {id: 'none', label: 'Without list hub'}
      ],
      html: type => heroFeatureEl(type === 'none' ? 'none' : 'list'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-hero-feature a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
