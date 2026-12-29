'use client';
import { useEffect } from 'react';

/**
 * All scroll motion on the site, in one small script:
 *  - [data-reveal] elements fade and slide in the first time they enter the screen
 *  - .timeline gets a --p variable (0 to 1) so its line fills as you scroll through it
 *  - the top progress bar shows how far down the page you are
 * Without JavaScript, or with "reduce motion" turned on, everything is simply visible.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Anything already on screen stays visible, so nothing blinks on first paint.
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.9) el.classList.add('is-in');
    });
    root.classList.add('motion');

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );
    const watch = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    watch();

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty('--page', String(max > 0 ? scrollY / max : 0));
      document.querySelectorAll<HTMLElement>('.timeline').forEach((t) => {
        const r = t.getBoundingClientRect();
        const p = (innerHeight * 0.6 - r.top) / r.height;
        t.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
      });
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);

    // Client-side navigation brings new elements; pick them up.
    const mo = new MutationObserver(() => (watch(), onScroll()));
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      root.classList.remove('motion');
    };
  }, []);

  return <div className="page-progress" aria-hidden />;
}
