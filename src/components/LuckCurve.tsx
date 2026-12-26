import { useState, type CSSProperties } from 'react';

const RANGE = 3.2;
const STEP = 0.1;
/** Two sided 5% cutoff for a large sample. */
const CUTOFF = 1.96;

/** Standard normal density at the middle of each column, scaled so the peak is 1. */
const COLUMNS = Array.from({ length: Math.round((RANGE * 2) / STEP) }, (_, i) => {
  const t = -RANGE + STEP * (i + 0.5);
  return { t, height: Math.exp((-t * t) / 2) };
});

const at = (t: number) => `${((t + RANGE) / (RANGE * 2)) * 100}%`;

const RESULTS = [
  {
    name: 'Momentum on the S&P 500',
    t: 2.15,
    note: 'Past the line. It made 49 R on the index I built it for, and 100 R across all three.',
  },
  {
    name: 'Learned filter on an hourly strategy',
    t: 1.37,
    note: 'Short of it. Drawdown fell from 11.4% to 4.1% on unseen data, but this was the best of 15 settings, so it stays a lead.',
  },
];

/** Two test results placed on the curve you would get from strategies with no edge at all. */
export function LuckCurve() {
  const [active, setActive] = useState(0);

  return (
    <div className="luck">
      <div className="luck-plot" data-reveal="figure" aria-hidden="true">
        {COLUMNS.map((c) => (
          <i
            key={c.t}
            data-tail={Math.abs(c.t) > CUTOFF || undefined}
            style={{ height: `${c.height * 100}%`, '--wait': `${Math.round(Math.abs(c.t) * 130)}ms` } as CSSProperties}
          />
        ))}
        {RESULTS.map((r, i) => (
          <span
            key={r.name}
            className="luck-mark"
            data-on={i === active || undefined}
            data-side={r.t < CUTOFF ? 'left' : 'right'}
            style={{ left: at(r.t), '--wait': `${620 + i * 130}ms` } as CSSProperties}
            onPointerEnter={() => setActive(i)}
          >
            <b>{r.t}</b>
          </span>
        ))}
      </div>
      <p className="luck-axis">
        <span aria-hidden="true" style={{ left: at(-CUTOFF) }}>
          −1.96
        </span>
        <span>Luck alone lands here 95% of the time</span>
        <span aria-hidden="true" style={{ left: at(CUTOFF) }}>
          1.96
        </span>
      </p>
      <div className="vault-fields luck-results" role="group" aria-label="Results">
        {RESULTS.map((r, i) => (
          <button
            key={r.name}
            type="button"
            aria-pressed={i === active}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span>{r.name}</span>
            <span>t = {r.t}</span>
          </button>
        ))}
      </div>
      <p className="vault-note" aria-live="polite">
        {RESULTS[active].note}
      </p>
      <p className="fine">
        R is the amount risked on one trade. The curve is theory, not my data: it shows how t would spread if a
        strategy had no edge.
      </p>
    </div>
  );
}
