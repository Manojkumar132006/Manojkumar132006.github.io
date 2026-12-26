import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useReducedMotion, useSeen } from '../hooks';

const SAMPLE = `# config/prod.env
REGION=ap-south-1
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
WORKERS=4`;

/** Port of `mask_secret` in sieve/cli/src/scanner/mod.rs. */
export function maskSecret(text: string): string {
  const chars = [...text];
  if (chars.length <= 8) return '*'.repeat(chars.length);
  return chars.slice(0, 4).join('') + '*'.repeat(chars.length - 8) + chars.slice(-4).join('');
}

/** Port of `shannon_entropy` in sieve/cli/src/utils.rs. */
export function shannonEntropy(text: string): number {
  const chars = [...text];
  const counts = new Map<string, number>();
  for (const c of chars) counts.set(c, (counts.get(c) ?? 0) + 1);
  let entropy = 0;
  for (const n of counts.values()) {
    const p = n / chars.length;
    entropy -= p * Math.log2(p);
  }
  return entropy;
}

const AWS_KEY = /^AKIA[0-9A-Z]{16}$/;
const looksSecret = (token: string) =>
  AWS_KEY.test(token) || (token.length >= 16 && token.length <= 128 && shannonEntropy(token) >= 4.5);

type Part = { text: string; secret: boolean };

/** Splits on the same delimiters Sieve uses and flags the tokens it would. */
export function scan(source: string): Part[] {
  return source
    .split(/([\s=:"',;]+)/)
    .filter(Boolean)
    .map((text) => ({ text, secret: looksSecret(text) }));
}

export function SieveDemo() {
  const [source, setSource] = useState(SAMPLE);
  /** How much of each secret is masked, 0 to 1. It sweeps across once, then keeps up with typing. */
  const [masked, setMasked] = useState(0);
  const paneRef = useRef<HTMLPreElement>(null);
  const seen = useSeen(paneRef, 0.8);
  const reduced = useReducedMotion();
  const inputId = useId();
  const parts = useMemo(() => scan(source), [source]);
  const found = parts.filter((p) => p.secret).length;

  useEffect(() => {
    if (!seen || masked >= 1) return;
    if (reduced) {
      setMasked(1);
      return;
    }
    const id = window.setTimeout(() => setMasked((m) => m + 1 / 20), masked === 0 ? 450 : 34);
    return () => window.clearTimeout(id);
  }, [seen, masked, reduced]);

  const hide = (text: string) => {
    const done = Math.ceil(Math.min(1, masked) * text.length);
    return maskSecret(text).slice(0, done) + text.slice(done);
  };

  return (
    <div className="sieve">
      <div className="pane">
        <label htmlFor={inputId}>On your disk (edit me)</label>
        <textarea
          id={inputId}
          value={source}
          rows={7}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onChange={(e) => {
            setSource(e.target.value);
            setMasked(1);
          }}
        />
      </div>
      <div className="pane pane-dark">
        <p>After masking</p>
        <pre ref={paneRef} aria-live="off">
          {parts.map((p, i) =>
            p.secret ? <mark key={i}>{hide(p.text)}</mark> : <span key={i}>{p.text}</span>,
          )}
        </pre>
      </div>
      <p className="fine" role="status">
        {found === 0 ? 'No secrets found.' : `${found} ${found === 1 ? 'secret' : 'secrets'} masked.`}{' '}
        This runs Sieve's masking and entropy check in your browser. Nothing you type is sent anywhere.
      </p>
    </div>
  );
}
