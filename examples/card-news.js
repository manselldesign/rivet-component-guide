/* Rivet 3 Guide: Card-news example (dochub page #card-news).
   Builds the example's markup (demos['card-news'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: BIKE (examples/card.js); esc (index.html); P (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-card-news example: one story per Layout. Image reuses the football photo (decorative beside the title, so its alt text is empty);
     Sticker reuses the rivet-stickers bike (contained); Plain has no media. Every optional part is shown: Featured badge, top category, arrow, date and tags. */
  const NEWS = {
    image: {tag: 'Athletics', title: 'Students set a record for season ticket sales ahead of the home opener',
      iso: '2026-08-28', date: 'Aug 28, 2026', tags: ['Athletics', 'Students', 'Campus life']},
    sticker: {tag: 'Transportation', title: 'Campus adds 300 bike racks near residence halls and the library',
      iso: '2026-10-14', date: 'Oct 14, 2026', tags: ['Transportation', 'Sustainability', 'Students']},
    plain: {tag: 'Financial aid', title: 'New scholarship helps first-generation students cover housing costs',
      iso: '2026-11-05', date: 'Nov 5, 2026', tags: ['Financial aid', 'Scholarships', 'First-gen']}
  };
  /* One open style (2026-12-25): the last two words of the title and the arrow sit in a no-wrap span, so the arrow ends the title and never sits alone. */
  const cardNewsEl = (orientation, layout) => {
    const n = NEWS[layout];
    const words = n.title.trim().split(/\s+/), last = words.splice(-2).join(' '), lead = words.length ? words.join(' ') + ' ' : '';
    const media = layout === 'image'
      ? `<div class="rvt-card-news__media"><img class="rvt-card-news__image" src="img/billboard-example.jpg" width="900" height="900" alt=""></div>`
      : layout === 'sticker'
        ? `<div class="rvt-card-news__media"><span class="rvt-card-news__sticker"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path class="fill" d="${BIKE.fill}"/><path class="art" d="${BIKE.art}"/></svg></span></div>`
        : '';
    return `<article class="rvt-card-news rvt-card-news--${orientation} rvt-card-news--${layout}">
      ${media}
      <div class="rvt-card-news__body">
        <div class="rvt-card-news__main">
        <span class="rvt-badge rvt-card-news__featured">Featured</span>
        <p class="rvt-card-news__tag">${esc(n.tag)}</p>
        <div class="rvt-card-news__head">
          <h3 class="rvt-card-news__title"><a class="rvt-card-news__link" href="#card-news"><span class="rvt-card-news__link-text">${esc(lead)}<span class="rvt-card-news__keep">${esc(last)}<span class="rvt-card-news__arrow" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false"><path d="${P.arrowRight}"/></svg></span></span></span></a></h3>
        </div>
        </div>
        <div class="rvt-card-news__foot">
          <p class="rvt-card-news__meta"><time datetime="${n.iso}">${esc(n.date)}</time></p>
          <ul class="rvt-card-news__tags" aria-label="Tags">${n.tags.map(t => `<li class="rvt-badge rvt-badge--subtle">${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`;
  };

    /* rvt-card-news: Orientation and Layout share the type dropdown (Figma order: Image, Sticker, Plain for Vertical, then for Horizontal). One open style, so no Style radio (2026-12-25).
       Each type is capped at its Breakpoint=Desktop frame width: Vertical 440px, Horizontal 1200px. Under 768px Horizontal stacks like Vertical. */
    demos['card-news'] = {
      maxWidth: 440, // Figma rvt-card-news, Breakpoint=Desktop, Orientation=Vertical frame width
      variants: [
        {id: 'vertical-image', label: 'Vertical, Image'},
        {id: 'vertical-sticker', label: 'Vertical, Sticker'},
        {id: 'vertical-plain', label: 'Vertical, Plain'},
        {id: 'horizontal-image', label: 'Horizontal, Image', maxWidth: 1200}, // Figma rvt-card-news, Breakpoint=Desktop, Orientation=Horizontal frame width
        {id: 'horizontal-sticker', label: 'Horizontal, Sticker', maxWidth: 1200},
        {id: 'horizontal-plain', label: 'Horizontal, Plain', maxWidth: 1200}
      ],
      html: v => {
        const [orientation, layout] = (v || 'vertical-image').split('-');
        return cardNewsEl(orientation, layout);
      },
      /* Sample link stays on the page. */
      wire: stage => stage.querySelectorAll('.rvt-card-news__link').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
