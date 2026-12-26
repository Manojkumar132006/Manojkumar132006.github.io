import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useReducedMotion, useSeen } from '../hooks';

/** The eight agents in Spindle's LangGraph workflow, in the columns they run in. */
const STAGES = [
  ['Narrative director'],
  ['Canon analyst', 'Character analyst', 'Timeline analyst'],
  ['Causal reasoner'],
  ['Plot architect'],
  ['Constraint validator'],
  ['Narrative critic'],
];

const STEPS: { stage: number; note: string; state?: 'fail' | 'pass' }[] = [
  { stage: 0, note: 'The author asks for a plot point.' },
  { stage: 1, note: 'Three analysts read the vault side by side.' },
  { stage: 2, note: 'What has to happen first, and what it puts at stake.' },
  { stage: 3, note: 'Draft one: the smuggler returns in chapter nine.' },
  { stage: 4, note: 'Rejected. The smuggler died in chapter four.', state: 'fail' },
  { stage: 3, note: 'Draft two: her brother arrives with the map.' },
  { stage: 4, note: 'Every hard rule holds.', state: 'pass' },
  { stage: 5, note: 'Scored for plausibility, then handed to the author to accept or refuse.' },
];

export function SpindleRun() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.5);
  const reduced = useReducedMotion();
  const last = STEPS.length - 1;
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setStep(last);
      return;
    }
    if (step >= last) return;
    const wait = step < 0 ? 300 : STEPS[step].state === 'fail' ? 1900 : 1300;
    const id = window.setTimeout(() => setStep((s) => s + 1), wait);
    return () => window.clearTimeout(id);
  }, [seen, step, reduced, last]);

  const current = STEPS[step];
  const reached = Math.max(-1, ...STEPS.slice(0, step + 1).map((s) => s.stage));

  return (
    <div ref={ref} className="run">
      <ol className="run-stages">
        {STAGES.map((agents, i) => (
          <li
            key={agents[0]}
            data-active={current?.stage === i || undefined}
            data-done={i <= reached || undefined}
            data-state={current?.stage === i ? current.state : undefined}
          >
            {agents.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </li>
        ))}
      </ol>
      <p className="run-loop" data-on={current?.state === 'fail' || undefined}>
        Broken rule: back to the architect, twice at most
      </p>
      <div className="run-note">
        <p>{current?.note ?? 'Waiting for a request.'}</p>
        {!reduced && (
          <button type="button" className="text-button" onClick={() => setStep(-1)} disabled={step < last}>
            <RotateCcw size={16} aria-hidden="true" /> Run it again
          </button>
        )}
      </div>
      <p className="fine">The story is made up. The eight agents and the revision limit are Spindle's.</p>
    </div>
  );
}
