import {
  BANDIWALA,
  BLIP,
  DOPPIO,
  FORT,
  LATTICE,
  MEDCHAIN,
  PROFILE,
  SIEVE,
  SPINDLE,
  TRADING,
  UPSURE,
  VADA,
  VJ,
  type Entry,
} from '../data/content';

const ENTRIES: Entry[] = [
  LATTICE,
  FORT,
  TRADING,
  DOPPIO,
  SIEVE,
  SPINDLE,
  MEDCHAIN,
  BLIP,
  VADA,
  UPSURE,
  BANDIWALA,
  VJ,
];

interface Props {
  words: { full: number; skim: number } | null;
  onOpen: (id: string) => void;
}

/** The whole site as signatures: one line per thing, for anyone with thirty seconds. */
export function SkimView({ words, onOpen }: Props) {
  return (
    <div className="skim">
      <header className="skim-head">
        <h1>{PROFILE.name}</h1>
        <p>
          Polymath and problem solver. {PROFILE.role} in {PROFILE.location}.
        </p>
      </header>

      <ul className="skim-list">
        {ENTRIES.map((e) => (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              onClick={(ev) => {
                ev.preventDefault();
                onOpen(e.id);
              }}
            >
              <span className="skim-name">{e.name}</span>
              <span className="skim-line">{e.line}</span>
              <span className="skim-stack">{e.stack}</span>
              <span className="skim-body" aria-hidden="true">
                {'{ … }'}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="skim-foot">
        <p className="skim-links">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          {PROFILE.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
        <p className="skim-count">
          {words
            ? `This page, folded the way Lattice folds code: ${words.full.toLocaleString('en-US')} words down to ${words.skim}. `
            : 'This page, folded the way Lattice folds code. '}
          Open any line for the rest.
        </p>
      </footer>
    </div>
  );
}
