/* Rivet 3 Guide: Breadcrumbs example (dochub page #breadcrumbs).
   Builds the example's markup (demos['breadcrumbs'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P12 (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-breadcrumbs example: the earlier pages above "Deadlines" on an admissions site. */
  const BREADCRUMB_TRAIL = ['Admissions', 'Undergraduate', 'Apply', 'First year', 'Checklist'];

    /* rvt-breadcrumbs: one trail, Home + five earlier pages + the current page, as in the component. Single variant, so no dropdown.
       The component has no Breakpoint=Desktop frame; the cap is the rvt-breadcrumbs symbol width. On narrower screens the trail wraps. */
    demos.breadcrumbs = {
      maxWidth: 656, // Figma rvt-breadcrumbs symbol width (no Breakpoint=Desktop frame)
      html: () => {
        const sep = `<svg class="rvt-breadcrumbs__sep" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12.chevronRight}"/></svg>`;
        return `<nav class="rvt-breadcrumbs" aria-label="Breadcrumbs"><ol class="rvt-breadcrumbs__list">
          <li class="rvt-breadcrumbs__item"><a class="rvt-breadcrumbs__home" href="#breadcrumbs" aria-label="Home"><svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="${P12.home}"/></svg></a>${sep}</li>
          ${BREADCRUMB_TRAIL.map(t => `<li class="rvt-breadcrumbs__item"><a class="rvt-breadcrumbs__link" href="#breadcrumbs">${esc(t)}</a>${sep}</li>`).join('')}
          <li class="rvt-breadcrumbs__item"><span class="rvt-breadcrumbs__current" aria-current="page">Deadlines</span></li>
        </ol></nav>`;
      },
      /* Sample links stay on the page. */
      wire: stage => stage.querySelectorAll('.rvt-breadcrumbs a').forEach(a => a.addEventListener('click', e => e.preventDefault()))
    };
