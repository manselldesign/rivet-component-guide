/* Rivet 3 Guide: Card-feature example (dochub page #card-feature).
   Builds the example's markup (demos['card-feature'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card-feature example: one topic per Layout. Image reuses the football photo (decorative beside the title, so its alt text is empty);
     Sticker shows the bare pencil-ruler sticker (rivet-stickers, art only); Plain has no picture. The arrow box is decorative. */
  const PENCIL_RULER = 'm30 19.113 6 9.6V61a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V28.713l6-9.6ZM26 31.38V57h3V31.713a3.667 3.667 0 0 1-1.008.185A3.654 3.654 0 0 1 26 31.38Zm5 .333V57h3V31.38a3.654 3.654 0 0 1-1.992.518A3.667 3.667 0 0 1 31 31.713Zm2.796-2.753L30 22.887l-3.796 6.073c.187.218.429.454.712.636.313.202.645.317.999.303.347-.013.83-.154 1.445-.667l.64-.534.64.534c.616.513 1.098.654 1.445.667.355.014.686-.101 1-.303.282-.181.524-.418.71-.636ZM34 59h-8v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2Zm8-43h14v48H42V16Zm2 2v3h10v-3H44Zm10 5H44v34h10v-4h-6v-2h6v-4h-6v-2h6v-4h-6v-2h6v-4h-6v-2h6v-3h-6v-2h6v-5Zm0 36H44v3h10v-3Z';
  const FEATURES = {
    image: {eyebrow: 'Athletics', title: 'Tickets and game days',
      desc: 'Find student passes, single-game tickets and what to know before you head to the stadium.'},
    sticker: {eyebrow: 'Academics', title: 'Majors and degrees',
      desc: 'Browse undergraduate majors, minors and certificates by interest, school or campus.'},
    plain: {eyebrow: 'Paying for college', title: 'Types of financial aid',
      desc: 'See how scholarships, grants, loans and work-study fit together, and which ones you apply for.'}
  };
  const cardFeatureEl = (orientation, layout) => {
    const f = FEATURES[layout];
    const media = layout === 'image'
      ? `<div class="rvt-card-feature__media"><img class="rvt-card-feature__image" src="img/billboard-example.jpg" width="900" height="900" alt=""></div>`
      : layout === 'sticker'
        ? `<div class="rvt-card-feature__media rvt-card-feature__sticker" aria-hidden="true"><svg viewBox="0 0 80 80" focusable="false"><path d="${PENCIL_RULER}"/></svg></div>`
        : '';
    return `<article class="rvt-card-feature rvt-card-feature--${orientation} rvt-card-feature--${layout}">
      ${media}
      <div class="rvt-card-feature__body">
        <span class="rvt-badge rvt-card-feature__badge">Featured</span>
        <p class="rvt-card-feature__eyebrow">${esc(f.eyebrow)}</p>
        <h3 class="rvt-card-feature__title"><a class="rvt-card-feature__link" href="#card-feature"><span class="rvt-card-feature__link-text">${esc(f.title)}</span><span class="rvt-card-feature__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${P.arrowRight}"/></svg></span></a></h3>
        <p class="rvt-card-feature__desc">${esc(f.desc)}</p>
      </div>
    </article>`;
  };

    /* rvt-card-feature: Orientation and Layout share the type dropdown (Figma order: Image, Sticker, Plain for Vertical, then for Horizontal). No Style axis, so no radio.
       Each type is capped at its Breakpoint=Desktop frame width: Vertical 444px, Horizontal 1400px. Under 768px Horizontal stacks like Vertical. */
    demos['card-feature'] = {
      maxWidth: 444, // Figma rvt-card-feature, Breakpoint=Desktop, Orientation=Vertical frame width
      variants: [
        {id: 'vertical-image', label: 'Vertical, Image'},
        {id: 'vertical-sticker', label: 'Vertical, Sticker'},
        {id: 'vertical-plain', label: 'Vertical, Plain'},
        {id: 'horizontal-image', label: 'Horizontal, Image', maxWidth: 1400}, // Figma rvt-card-feature, Breakpoint=Desktop, Orientation=Horizontal frame width
        {id: 'horizontal-sticker', label: 'Horizontal, Sticker', maxWidth: 1400},
        {id: 'horizontal-plain', label: 'Horizontal, Plain', maxWidth: 1400}
      ],
      html: v => {
        const [orientation, layout] = (v || 'vertical-image').split('-');
        return cardFeatureEl(orientation, layout);
      },
      /* Sample link stays on the page. */
      wire: stage => stage.querySelectorAll('.rvt-card-feature__link').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
