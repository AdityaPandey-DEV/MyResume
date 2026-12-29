'use client';
import { useEffect, useState } from 'react';

/** Cycles through words every few seconds. Screen readers get the full list once; reduced motion shows the first word. */
export function RotatingWord({ words, ms = 2400 }: { words: string[]; ms?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), ms);
    return () => clearInterval(t);
  }, [words.length, ms]);
  return (
    <span className="rotator">
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden key={i} className="rotator-word">{words[i]}</span>
    </span>
  );
}
