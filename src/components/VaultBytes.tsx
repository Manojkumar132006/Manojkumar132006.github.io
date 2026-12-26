import { useState, type CSSProperties } from 'react';
import { VAULT_FIELDS } from '../data/content';

const BYTES = Array.from({ length: 72 }, (_, i) =>
  VAULT_FIELDS.findIndex((f) => i >= f.start && i < f.end),
);

export function VaultBytes() {
  const [active, setActive] = useState(3);
  const field = VAULT_FIELDS[active];

  return (
    <div className="vault">
      <div className="vault-grid" data-reveal="figure" aria-hidden="true">
        {BYTES.map((f, i) => (
          <span
            key={i}
            data-on={f === active || undefined}
            data-odd={f % 2 === 1 || undefined}
            style={{ '--wait': `${i * 9}ms` } as CSSProperties}
            onPointerEnter={() => setActive(f)}
            onClick={() => setActive(f)}
          />
        ))}
      </div>
      <div className="vault-fields" role="group" aria-label="Fields in a vault account">
        {VAULT_FIELDS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={i === active}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span>{f.name}</span>
            <span>{f.type}</span>
            <span>{f.end - f.start === 1 ? '1 byte' : `${f.end - f.start} bytes`}</span>
          </button>
        ))}
      </div>
      <p className="vault-note" aria-live="polite">
        {field.note}
      </p>
    </div>
  );
}
