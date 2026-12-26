import { useState, type CSSProperties } from 'react';
import { noise } from '../motion/pixels';

const GUARDIANS = ['Your mother', 'A close friend', 'Your mentor'];
/** Fort allows up to three guardians and any threshold. Its own tests use two of three. */
const NEEDED = 2;

const KEY = [
  '.####...........',
  '##..##..........',
  '#....###########',
  '#....###########',
  '##..##....##.##.',
  '.####.....##.##.',
];

/** Each pixel of the key, and where it flies in from when a key is made. */
const PIXELS = (() => {
  const random = noise(3);
  return KEY.flatMap((row, y) =>
    [...row].flatMap((c, x) =>
      c === '#'
        ? [
            {
              x,
              y,
              style: {
                '--from-x': `${(random() - 0.5) * 9}px`,
                '--from-y': `${(random() - 0.5) * 8}px`,
                '--wait': `${Math.round(x * 16 + random() * 120)}ms`,
              } as CSSProperties,
            },
          ]
        : [],
    ),
  );
})();

/** The recovery rules from Fort's identity program: one vote per guardian, then the key rotates. */
export function GuardianRecovery() {
  const [lost, setLost] = useState(false);
  const [votes, setVotes] = useState<number[]>([]);
  const restored = votes.length >= NEEDED;
  const holder = restored ? 'New phone' : lost ? 'Nobody' : 'Old phone';
  const identity = restored ? 'Unchanged' : lost ? 'Still there' : 'On Solana';

  const note = !lost
    ? 'Your phone holds the only key to your identity.'
    : restored
      ? 'The new phone takes over. Your address and everything in it stay where they were.'
      : votes.length
        ? 'One approval. Nobody can vote twice, so ask someone else.'
        : 'The key is gone. Ask two of your three guardians to approve a new one.';

  return (
    <div className="guard-demo">
      <div className="guard">
        <div className="guard-id" data-reveal="figure" data-state={restored ? 'restored' : lost ? 'lost' : 'held'}>
          <svg key={restored ? 'new' : 'old'} viewBox="0 0 16 6" shapeRendering="crispEdges" aria-hidden="true">
            {PIXELS.map((p) => (
              <rect key={`${p.x} ${p.y}`} x={p.x} y={p.y} width={1} height={1} style={p.style} />
            ))}
          </svg>
          <dl>
            <div>
              <dt>Key held by</dt>
              <dd>{holder}</dd>
            </div>
            <div>
              <dt>Identity</dt>
              <dd>{identity}</dd>
            </div>
          </dl>
        </div>
        <div className="guard-people" role="group" aria-label="Guardians">
          {GUARDIANS.map((name, i) => {
            const voted = votes.includes(i);
            return (
              <button
                key={name}
                type="button"
                data-voted={voted || undefined}
                disabled={!lost || restored || voted}
                onClick={() => setVotes((v) => [...v, i])}
              >
                <span>{name}</span>
                <span>{voted ? 'Approved' : !lost ? 'On standby' : restored ? 'Not needed' : 'Approve new key'}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="run-note">
        <p aria-live="polite">{note}</p>
        {lost ? (
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setLost(false);
              setVotes([]);
            }}
          >
            Start over
          </button>
        ) : (
          <button type="button" className="button" onClick={() => setLost(true)}>
            Lose the phone
          </button>
        )}
      </div>
    </div>
  );
}
