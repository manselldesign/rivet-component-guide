/* Rivet 3 Guide: Hero – Callout example (dochub page #hero-callout).
   Builds the example's markup (demos['hero-callout'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: heroCrumbs (examples/hero-profile.js); esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-hero-callout example: an Office of Admissions page hero with every optional part on (metadata, body, both buttons, hero card).
     The card is the Card example's rvt-card, Compact, Plain, Raised; the whole card is the link. On a real page the headline is the page's h1;
     here it is an h3 so the dochub page keeps its own heading order. */
  const HERO_CALLOUT = {
    crumbs: [['Admissions'], 'Apply'],
    title: 'Apply to IU Bloomington',
    body: 'Find deadlines, application steps and scholarship details for students starting college in fall 2027.',
    actions: ['Apply now', 'Visit campus'],
    card: {eyebrow: 'Deadline', title: 'Early action closes November 1', desc: 'Apply early to be considered for merit scholarships.'}
  };
  const heroCalloutEl = (layout, data) => {
    const h = data || HERO_CALLOUT, c = h.card;
    return `<div class="rvt-hero-callout-wrap"><div class="rvt-hero-callout rvt-hero-callout--${layout}">
      <div class="rvt-hero-callout__inner">
        <div class="rvt-hero-callout__text">
          ${heroCrumbs(...h.crumbs)}
          <h3 class="rvt-hero-callout__title">${esc(h.title)}</h3>
          <p class="rvt-hero-callout__body">${esc(h.body)}</p>
          <div class="rvt-hero-callout__actions">${h.actions.map((t, i) => `<a class="rvt-hero-callout__button${i === 0 ? ' rvt-hero-callout__button--strong' : ''}" href="#hero-callout">${esc(t)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`).join('')}</div>
        </div>
        <div class="rvt-hero-callout__card">
          <article class="rvt-card rvt-card--vertical rvt-card--plain rvt-card--raised rvt-card--compact">
            <div class="rvt-card__body">
              <p class="rvt-card__eyebrow">${esc(c.eyebrow)}</p>
              <div class="rvt-card__head">
                <h4 class="rvt-card__title"><a class="rvt-card__link" href="#hero-callout"><span class="rvt-card__link-text">${esc(c.title)}</span></a></h4>
                <span class="rvt-card__arrow" aria-hidden="true">${icon12('arrowRight')}</span>
              </div>
              <p class="rvt-card__desc">${esc(c.desc)}</p>
            </div>
          </article>
        </div>
      </div>
    </div></div>`;
  };

    /* rvt-hero-callout: one layout, so no dropdown and no Style radio. The card sits beside the text when there is room (1200px or more)
       and wraps under it otherwise; under 768px the hero switches to Mobile (container query, so it follows the room it has). */
    demos['hero-callout'] = {
      maxWidth: 1488, // full content width: the 1536 page box minus the spacing/24 gutters (2026-12-20)
      html: () => heroCalloutEl('side'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-hero-callout a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
