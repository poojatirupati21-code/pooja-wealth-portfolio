(() => {
  // A mobile browser can restore a stale horizontal offset after page navigation.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('pageshow', () => {
    if (window.scrollX !== 0) window.scrollTo({ left: 0, top: window.scrollY, behavior: 'instant' });
  });
  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const track = document.querySelector('.testimonial-track');

  // Trigger the page's entrance choreography after the first paint.
  requestAnimationFrame(() => body.classList.add('is-ready'));

  // Shared, deterministic mobile navigation state.
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    nav?.classList.remove('is-open');
    body.classList.remove('menu-open');
    // Clear any stale scroll locks left by interrupted menu transitions.
    body.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow');
    if (restoreFocus) menuButton?.focus({ preventScroll: true });
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu();
      return;
    }
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    nav?.classList.add('is-open');
    body.classList.add('menu-open');
  });

  // Close synchronously before the browser follows an internal page link.
  nav?.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu({ restoreFocus: true });
  });
  document.addEventListener('pointerdown', event => {
    if (nav?.classList.contains('is-open') &&
        !nav.contains(event.target) && !menuButton?.contains(event.target)) {
      closeMenu();
    }
  });
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 761px)').matches) closeMenu();
  }, { passive: true });
  window.addEventListener('pageshow', () => closeMenu());

  // Seamless testimonial marquee: dynamically repeat the card group far enough
  // to cover the entire viewport plus one complete animation cycle.
  const testimonialViewport = document.querySelector('#testimonial-track');
  const testimonialMarquee = document.querySelector('#testimonial-marquee');
  const testimonialGroup = document.querySelector('#testimonial-group');

  if (testimonialViewport && testimonialMarquee && testimonialGroup) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let resizeFrame = 0;
    let dragOffset = 0;
    let dragging = false;

    const getMarqueeGap = () => {
      const styles = window.getComputedStyle(testimonialMarquee);
      return parseFloat(styles.columnGap || styles.gap) || 0;
    };

    const buildContinuousTrack = () => {
      // Rebuild only the decorative clones; the original cards remain untouched.
      testimonialMarquee.querySelectorAll('.testimonial-group-clone').forEach(clone => clone.remove());
      const groupWidth = testimonialGroup.getBoundingClientRect().width;
      if (!groupWidth) return;
      const groupGap = getMarqueeGap();
      const cycleDistance = groupWidth + groupGap;
      const viewportWidth = testimonialViewport.getBoundingClientRect().width;
      let filledWidth = groupWidth;
      // At least two repeats are needed for a seamless hand-off. Add more on
      // wide screens so the viewport is never exposed as an empty trailing gap.
      while (filledWidth < viewportWidth + cycleDistance) {
        const clone = testimonialGroup.cloneNode(true);
        clone.removeAttribute('id');
        clone.classList.add('testimonial-group-clone');
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
        testimonialMarquee.appendChild(clone);
        filledWidth += groupWidth + groupGap;
      }
      testimonialMarquee.style.setProperty('--marquee-distance', `${cycleDistance}px`);
      testimonialMarquee.style.setProperty('--marquee-duration', `${cycleDistance / 32}s`);
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(buildContinuousTrack);
    };
    buildContinuousTrack();
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('orientationchange', scheduleMeasure, { passive: true });

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(scheduleMeasure);
      observer.observe(testimonialViewport);
      observer.observe(testimonialGroup);
    }

    testimonialViewport.addEventListener('pointerdown', event => {
      if (reducedMotion.matches) return;
      dragging = true;
      dragOffset = 0;
      testimonialViewport.classList.add('is-dragging');
      testimonialMarquee.style.setProperty('--marquee-drag', '0px');
      testimonialViewport.setPointerCapture?.(event.pointerId);
    });
    testimonialViewport.addEventListener('pointermove', event => {
      if (!dragging) return;
      dragOffset += event.movementX;
      testimonialMarquee.style.setProperty('--marquee-drag', `${dragOffset}px`);
    });
    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      testimonialViewport.classList.remove('is-dragging');
      testimonialMarquee.style.setProperty('--marquee-drag', '0px');
    };
    testimonialViewport.addEventListener('pointerup', finishDrag);
    testimonialViewport.addEventListener('pointercancel', finishDrag);
    testimonialViewport.addEventListener('lostpointercapture', finishDrag);

    reducedMotion.addEventListener?.('change', scheduleMeasure);
  }

  // Keep unfinished destinations obvious during development instead of navigating to dead links.
  document.querySelectorAll('[data-placeholder-link]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const target = link.getAttribute('href') || 'this destination';
      window.alert(`Development placeholder: replace “${target}” with the verified destination before publishing.`);
    });
  });
})();
