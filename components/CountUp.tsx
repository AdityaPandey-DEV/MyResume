'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Counts from 0 to `to` the first time the number scrolls into view.
 * The server renders the final number, so it is correct with JavaScript off,
 * and people who turn off animations see it immediately.
 */
export function CountUp({ to, decimals = 0, ms = 1200 }: { to: number; decimals?: number; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible on load: leave it alone
    setValue(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / ms);
          setValue(to * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, ms]);

  return (
    <span ref={ref} aria-label={to.toFixed(decimals)}>
      <span aria-hidden>{value.toFixed(decimals)}</span>
    </span>
  );
}
