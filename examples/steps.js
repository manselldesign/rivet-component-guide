/* Rivet 3 Guide: Steps example (dochub page #steps).
   Builds the example's markup (demos['steps'].html) and its behavior (.wire). A classic script, loaded by index.html after the guide's
   shared helpers and before the guide app starts; it shares their scope (no imports).
   Uses from other files: P (index.html); esc (index.html).
   When you change this file, bump the ?v= on its <script> in index.html. */
  /* rvt-steps example content: an IU undergraduate application, one step per status; the reader is on Essay. Icons: rivet-icons 16px. */
  const STEPS = [
    {label: 'Contact details', status: 'success'},
    {label: 'Test scores', status: 'warning'},
    {label: 'Transcripts', status: 'danger'},
    {label: 'Essay', status: 'default', current: true},
    {label: 'Review and submit', status: 'default'}
  ];
  /* The same application at the start: nothing has a status yet and the reader is on step 1, so every step shows its number. */
  const STEPS_START = STEPS.map((st, i) => ({label: st.label, status: 'default', current: i === 0}));
  const STEP_ICON = {success: P.check, warning: P.minus, danger: P.exclamation};
  const STEP_SR = {success: 'complete', warning: 'needs attention', danger: 'needs a fix', default: 'not started'};
  const stepsEl = (type, list = STEPS) => `<nav class="rvt-steps-nav" aria-label="Application progress"><div class="rvt-steps__scroll"><ol class="rvt-steps${type === 'vertical' ? ' rvt-steps--vertical' : ''}">${list.map((st, i) => `
      <li class="rvt-steps__item rvt-steps__item--${st.status}"${st.current ? ' aria-current="step"' : ''}>
        <span class="rvt-steps__track"><span class="rvt-steps__marker" aria-hidden="true">${STEP_ICON[st.status]
          ? `<svg viewBox="0 0 16 16" focusable="false"><path d="${STEP_ICON[st.status]}"/></svg>` : i + 1}</span></span>
        <span class="rvt-steps__label" data-text="${esc(st.label)}"><span class="sr-only">Step ${i + 1} of ${list.length}: </span>${esc(st.label)}<span class="sr-only">, ${st.current ? 'current step' : STEP_SR[st.status]}</span></span>
      </li>`).join('')}
    </ol></div></nav>`;
  /* Steps scroller: shows the current step on load (without moving the page), and is a keyboard stop only while it scrolls. */
  const wireSteps = root => root.querySelectorAll('.rvt-steps__scroll').forEach(sc => {
    const cur = sc.querySelector('[aria-current="step"]');
    const fit = () => {
      const scrolls = sc.scrollWidth - sc.clientWidth > 1;
      if (scrolls) { sc.tabIndex = 0; sc.setAttribute('role', 'region'); sc.setAttribute('aria-label', 'Steps, scroll sideways'); }
      else { sc.removeAttribute('tabindex'); sc.removeAttribute('role'); sc.removeAttribute('aria-label'); }
      if (scrolls && cur) sc.scrollLeft = Math.max(0, cur.offsetLeft - (sc.clientWidth - cur.offsetWidth) / 2);
    };
    fit(); new ResizeObserver(fit).observe(sc);
  });

    /* rvt-timeline: Type is the variant (Default, Centered, in Figma order). Phones show Default for both. */
    /* rvt-steps: Type is the dropdown (Default, Vertical, Figma order); no Style option (numbers for steps without a status, icons for status steps). One application flow shows every step status.
       Default is capped at the Breakpoint=Desktop, Type=Default frame (710px; Mobile is a 375px frame that scrolls sideways). Vertical hugs its labels (measured). The only wiring is the sideways scroller. */
    demos.steps = {
      maxWidth: 710, // Figma rvt-steps, Breakpoint=Desktop, Type=Default frame width
      variantLabel: 'Select type',
      variants: [
        {id: 'default', label: 'Default'},
        {id: 'vertical', label: 'Vertical', maxWidth: 160} // widest step measured at 159.5px with Roboto Flex (Review and submit), rounded up
      ],
      /* Progress radio: Numbers only (the process at the start) or With status icons (partway through). */
      option: {id: 'progress', label: 'Progress', choices: [
        {id: 'start', label: 'Numbers only'},
        {id: 'status', label: 'With status icons'}
      ]},
      html: (type, progress) => stepsEl(type || 'default', progress === 'status' ? STEPS : STEPS_START),
      wire: wireSteps
    };
