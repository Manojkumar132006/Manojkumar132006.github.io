import { useRef, useState, type CSSProperties } from 'react';
import { FIELDS, RANGE_MONTHS, RANGE_START, type Field } from '../data/content';
import { useSeen } from '../hooks';

const MONTHS = Array.from({ length: RANGE_MONTHS }, (_, i) =>
  new Date(RANGE_START.year, RANGE_START.month - 1 + i, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  }),
);
const JANUARY = 12 - (RANGE_START.month - 1);

const active = (f: Field, month: number) => f.spans.some(([from, to]) => month >= from && month <= to);

const inWords = (f: Field) =>
  f.spans.map(([from, to]) => (from === to ? MONTHS[from] : `${MONTHS[from]} to ${MONTHS[to]}`)).join(', and ');

/** One row per field, one column per month. The shape is the point: new rows keep starting. */
export function RangeGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.25);
  const [month, setMonth] = useState<number | null>(null);

  return (
    <div
      ref={ref}
      className="range-grid"
      data-seen={seen || undefined}
      onPointerOver={(e) => {
        const m = (e.target as HTMLElement).dataset.m;
        if (m && e.pointerType === 'mouse') setMonth(Number(m));
      }}
      onPointerLeave={() => setMonth(null)}
    >
      <ul>
        {FIELDS.map((f) => (
          <li key={f.field}>
            <a href={`#${f.href}`}>
              <span className="range-field">{f.field}</span>
              <span className="range-work">{f.work}</span>
              <span className="sr-only">, {inWords(f)}</span>
              <span className="range-cells" aria-hidden="true">
                {MONTHS.map((_, m) => (
                  <i
                    key={m}
                    data-m={m}
                    data-on={active(f, m) || undefined}
                    data-col={m === month || undefined}
                    style={{ '--m': m } as CSSProperties}
                  />
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="range-axis" aria-hidden="true">
        <span>Mar 2025</span>
        <span style={{ left: `${(JANUARY / RANGE_MONTHS) * 100}%` }}>Jan 2026</span>
        <span>Dec 2026</span>
      </p>
      <p className="range-read">
        {month === null
          ? 'Newest field first. Pick a row to read about it.'
          : `${MONTHS[month]}: ${FIELDS.filter((f) => active(f, month)).map((f) => f.work).join(', ')}`}
      </p>
    </div>
  );
}
