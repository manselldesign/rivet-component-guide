/* Rivet 3 Guide: Billboard example (dochub page #billboard).
   Builds the example's markup (demos['billboard'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: esc (index.html); P, icon12 (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  const BILLBOARD_LINKS = ['Student tickets', 'Single-game tickets', 'Season tickets', 'Away game travel']; // billboard list hubs: 4 links max suggested (2026-12-11)
  /* Sample content; a layout passes its own (same shape) as the third argument. */
  const BILLBOARD = {img: 'img/billboard-example.jpg', alt: 'An Indiana football player in a crimson number 80 jersey points ahead during a game.', focus: '',
    eyebrow: 'Athletics', title: 'Game day starts at Memorial Stadium', desc: 'Join thousands of Hoosier fans this fall. Student, single-game, and season tickets are on sale now.',
    button: 'Get tickets', links: BILLBOARD_LINKS, level: 3};
  const billboardEl = (reversed, multiple, b = BILLBOARD) => `<div class="rvt-billboard-wrap"><div class="rvt-billboard${reversed ? ' rvt-billboard--reversed' : ''}">
      <div class="rvt-billboard__media"><img src="${esc(b.img)}" width="900" height="900" alt="${esc(b.alt)}"${b.focus ? ` style="--image-focus:${b.focus}"` : ''}></div>
      <div class="rvt-billboard__content">
        <div class="rvt-billboard__text">
          ${b.eyebrow ? `<p class="rvt-billboard__eyebrow">${esc(b.eyebrow)}</p>` : ''}
          <h${b.level} class="rvt-billboard__title">${esc(b.title)}</h${b.level}>
          <p class="rvt-billboard__desc">${esc(b.desc)}</p>
        </div>
        <div class="rvt-billboard__actions">${multiple
          ? `<ul class="rvt-billboard__links">${b.links.map(t => `<li><a class="rvt-billboard__link" href="#billboard"><span class="rvt-billboard__arrow" aria-hidden="true">${icon12('arrowRight')}</span><span class="rvt-billboard__link-text">${esc(t)}</span></a></li>`).join('')}</ul>`
          : `<a class="rvt-billboard__button" href="#billboard">${esc(b.button)}<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="${P.arrowRight}"/></svg></a>`}</div>
      </div>
    </div></div>`;

    /* rvt-billboard: one billboard. Variant = Default or Reversed (image on the right); the "Links" radio switches between one button and multiple links.
       Every Desktop frame (Links Single/Multiple x Reversed False/True) is 1400px wide. */
    demos.billboard = {
      maxWidth: 1400, // Figma rvt-billboard, Breakpoint=Desktop frame width (all four Desktop variants)
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'reversed', label: 'Reversed'}
      ],
      option: {id: 'links', label: 'Links', choices: [
        {id: 'single', label: 'One button'},
        {id: 'multiple', label: 'Multiple links'}
      ]},
      html: (v, links) => billboardEl(v === 'reversed', links === 'multiple'),
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-billboard a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
