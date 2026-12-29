'use client';
import { useState } from 'react';
import type { Milestone } from '@/data/timeline';

const FILTERS = [
  { v: 'all', label: 'Everything' },
  { v: 'web', label: 'Web' },
  { v: 'ai', label: 'AI' },
  { v: 'dsa', label: 'DSA' },
] as const;

/** Vertical journey. The line fills as you scroll (see Motion.tsx); filters dim the other kinds instead of hiding them, so the story stays in order. */
export function Timeline({ items }: { items: Milestone[] }) {
  const [f, setF] = useState<(typeof FILTERS)[number]['v']>('all');
  return (
    <>
      <div className="chips" role="radiogroup" aria-label="Show milestones for">
        {FILTERS.map((x) => (
          <button key={x.v} role="radio" aria-checked={f === x.v} className={`chip chip-${x.v}`} onClick={() => setF(x.v)}>
            {x.label}
          </button>
        ))}
      </div>
      <ol className="timeline">
        <span className="timeline-line" aria-hidden><span /></span>
        {items.map((m, i) => (
          <li
            key={m.title}
            className={`milestone k-${m.kind} ${i % 2 ? 'right' : 'left'} ${f !== 'all' && f !== m.kind ? 'dim' : ''}`}
            data-reveal
          >
            <span className="dot" aria-hidden />
            <div className="milestone-card">
              <p className="milestone-date"><time>{m.date}</time> · <span className="kind">{m.kind === 'life' ? 'Milestone' : m.kind.toUpperCase()}</span></p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              {m.link && <a href={m.link.href} className="more">{m.link.label} →</a>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
