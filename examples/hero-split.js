/* Rivet 3 Guide: Hero – Split example (dochub page #hero-split).
   Builds the example's markup (demos['hero-split'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-hero-split example: a Student Financial Assistance page hero with every optional part on (metadata, body, both buttons) and, for the
     With list hub type, an "On this page" list hub. On a real page the headline is the page's h1; here it is an h3 so the dochub page keeps its own heading order. */
  const HERO_SPLIT = {
    meta: 'Student Financial Assistance',
    title: 'Pay for college at IU',
    body: 'Explore scholarships, grants, loans and work-study, and learn how to apply for aid for the 2027–28 school year.',
    actions: ['Apply for aid', 'Estimate your costs'],
    listTitle: 'On this page',
    links: ['Scholarships', 'Grants', 'Loans', 'Work-study', 'Aid deadlines']
  };
  const heroSplitEl = type => {
    const h = HERO_SPLIT, list = type !== 'none';
    return `<div class="rvt-hero-split-wrap"><div class="rvt-hero-split${list ? '' : ' rvt-hero-split--none'}">
      <div class="rvt-hero-split__text">
        <p class="rvt-hero-split__meta">${esc(h.meta)}</p>
        <h3 class="rvt-hero-split__title">${esc(h.title)}</h3>
        <p class="rvt-hero-split__body">${esc(h.body)}</p>
        <div class="rvt-hero-split__actions">${h.actions.map((t, i) => `<a class="rvt-hero-split__button${i === 0 ? ' rvt-hero-split__button--strong' : ''}" href="#hero-split">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
      </div>
      <div class="rvt-hero-split__media">
        <figure class="rvt-hero-split__photo"><img src="img/billboard-example.jpg" width="900" height="900" alt="An Indiana football player in a crimson number 80 jersey points ahead during a game."></figure>
      </div>
      ${list ? `<nav class="rvt-hero-split__list" aria-labelledby="hs-list-title">
        <p class="rvt-hero-split__list-title" id="hs-list-title">${esc(h.listTitle)}</p>
        <ul class="rvt-hero-split__links">${h.links.map(t => `<li><a class="rvt-hero-split__link" href="#hero-split"><span class="rvt-hero-split__arrow" aria-hidden="true">${icon12('arrowRight')}</span><span class="rvt-hero-split__link-text">${esc(t)}</span></a></li>`).join('')}</ul>
      </nav>` : ''}
    </div></div>`;
  };

    /* rvt-hero-split: Type is the dropdown (With list hub, Without list hub). Under 768px of room the hero switches to Mobile (container query). */
    demos['hero-split'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      variantLabel: 'Select type', // the dropdown picks the Type
      variants: [
        {id: 'list', label: 'With list hub'},
        {id: 'none', label: 'Without list hub'}
      ],
      html: type => heroSplitEl(type === 'none' ? 'none' : 'list'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-hero-split a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
