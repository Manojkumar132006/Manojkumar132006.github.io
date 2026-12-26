import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import portrait from './assets/portrait.webp';
import { Avatar } from './components/Avatar';
import { ContextField } from './components/ContextField';
import { GuardianRecovery } from './components/GuardianRecovery';
import { LuckCurve } from './components/LuckCurve';
import { PixelPortrait } from './components/PixelPortrait';
import { SieveDemo } from './components/SieveDemo';
import { SkimView } from './components/SkimView';
import { SpindleRun } from './components/SpindleRun';
import { VaultBytes } from './components/VaultBytes';
import {
  BLIP,
  CREDENTIALS,
  DOPPIO,
  FORT,
  JOBS,
  LATTICE,
  MEDCHAIN,
  NAV,
  PROFILE,
  RESULTS,
  SIEVE,
  SPINDLE,
  TOOLBOX,
  TRADING,
  type Entry,
  type View,
} from './data/content';
import { burst } from './motion/pixels';
import { settle, watchReveals } from './motion/reveal';

const INSTALL = 'brew install Manojkumar132006/tap/lattice';

const readView = (): View =>
  new URLSearchParams(window.location.search).get('view') === 'skim' ? 'skim' : 'full';

/** Counts words in an element, including while it is hidden. */
function countWords(el: Element | null): number {
  if (!el) return 0;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n = 0;
  while (walker.nextNode()) n += (walker.currentNode.textContent ?? '').split(/\s+/).filter(Boolean).length;
  return n;
}

export function App() {
  const [view, setView] = useState<View>(readView);
  const [words, setWords] = useState<{ full: number; skim: number } | null>(null);
  const fullRef = useRef<HTMLDivElement>(null);
  const skimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setWords({
      full: countWords(fullRef.current),
      skim: countWords(skimRef.current?.querySelector('.skim-list') ?? null),
    });
  }, []);

  useLayoutEffect(() => (fullRef.current ? watchReveals(fullRef.current) : undefined), []);

  useEffect(() => {
    const sync = () => setView(readView());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const show = useCallback((next: View, anchor?: string) => {
    const apply = () => {
      flushSync(() => setView(next));
      const url = new URL(window.location.href);
      if (next === 'skim') url.searchParams.set('view', 'skim');
      else url.searchParams.delete('view');
      url.hash = anchor ?? '';
      window.history.pushState(null, '', url);
      const target = anchor ? document.getElementById(anchor) : null;
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      // The page folding open is the entrance, so what it opens on is already there.
      settle(fullRef.current);
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.dataset.fold = next;
    if (document.startViewTransition && !still) document.startViewTransition(apply);
    else apply();
  }, []);

  const skim = view === 'skim';

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="bar">
        <nav aria-label="Main">
          <a
            className="bar-home"
            href="#overview"
            onClick={(e) => {
              if (!skim) return;
              e.preventDefault();
              show('full');
            }}
          >
            <img src={portrait} alt="" width={32} height={32} />
            <span>Manoj</span>
          </a>
          {!skim && (
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          )}
          <div className="segmented" role="group" aria-label="Page length">
            <button type="button" aria-pressed={!skim} onClick={() => skim && show('full')}>
              Full
            </button>
            <button type="button" aria-pressed={skim} onClick={() => !skim && show('skim')}>
              Skim
            </button>
          </div>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <div ref={skimRef} hidden={!skim}>
          <SkimView words={words} onOpen={(id) => show('full', id)} />
        </div>

        <div ref={fullRef} hidden={skim}>
          <section id="overview" className="hero">
            <div className="hero-copy">
              <h1 data-reveal="pixels">I take problems from idea to launch.</h1>
              <p data-reveal="rise">
                I'm {PROFILE.name}, a polymath and problem solver in Hyderabad. My work has cut what AI
                agents read by 77%, won two hackathons, passed 1,700 downloads and been presented at an
                IEEE conference.
              </p>
              <div className="actions" data-reveal="rise">
                <a className="button" href="#results">
                  See the results
                </a>
                <CopyButton className="button button-light" text={PROFILE.email} label="Copy my email" />
              </div>
            </div>
            <PixelPortrait
              src={portrait}
              alt="Pixel art portrait of Manoj in headphones, black hoodie and pixel sunglasses"
            />
          </section>

          <section id="results" className="results" data-edge>
            <div className="wrap results-layout">
              <div className="results-head">
                <h2 data-reveal="pixels">Problems I've solved</h2>
                <p className="lede" data-reveal="rise">
                  Different fields, same habit. I find the real problem, build the answer and put it in
                  front of people.
                </p>
              </div>
              <Avatar gesture="present" />
              <ul>
                {RESULTS.map((r) => (
                  <li key={r.entry.id}>
                    <a href={`#${r.entry.id}`} data-reveal="rise">
                      <span className="result-problem">{r.problem}</span>
                      <span className="result-name">{r.entry.name}</span>
                      <span className="result-outcome" data-count={/^\d/.test(r.result) || undefined}>
                        {r.result}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id={LATTICE.id} className="lattice" data-edge>
            <div className="wrap">
              <div className="lattice-head">
                <h2 data-reveal="pixels">Lattice</h2>
                <p className="lede" data-reveal="rise">
                  Ask an agent to fix one function and it reads the whole file. Most of that is function
                  bodies it never needed. Lattice hands over the signatures instead.
                </p>
              </div>
              <ContextField />
              <div className="lattice-foot">
                <p>
                  Those are the four files that make up Lattice's own parser. The public benchmark
                  covers 36 files and cuts them by 77%, from 61,583 tokens to 14,314. Several agents can
                  work at once: formatting changes never conflict, and code that fails its checks is
                  blocked.
                </p>
                <div>
                  <div className="install">
                    <code tabIndex={0}>{INSTALL}</code>
                    <CopyButton text={INSTALL} label="Copy" iconOnly />
                  </div>
                  <Links entry={LATTICE} />
                </div>
              </div>
            </div>
          </section>

          <div className="paper" data-edge>
            <div className="wrap">
              <Project
                entry={FORT}
                body={
                  <>
                    <p>
                      Lose a seed phrase and the wallet is gone for good. Fort has no seed phrase. You sign
                      in with your face or fingerprint, and people you trust can move your identity to a
                      new key.
                    </p>
                    <p>It has 57 integration tests and runs on Solana's test network.</p>
                  </>
                }
              >
                <GuardianRecovery />
              </Project>

              <Project
                entry={TRADING}
                body={
                  <>
                    <p>
                      I built an intraday momentum strategy on the S&P 500, then ran it unchanged on the
                      Nasdaq 100 and the Dow. Over 1,305 backtested trades it made 100 R after slippage.
                    </p>
                    <p>Backtests flatter whoever wrote them, so I hold each result up against plain luck.</p>
                  </>
                }
              >
                <LuckCurve />
              </Project>

              <Project
                entry={DOPPIO}
                body={
                  <>
                    <p>
                      Deposit staked SOL, spend up to 70% of its value, and let the yield clear the
                      balance.
                    </p>
                    <p>
                      The program is under 20 KB with 28 tests passing. This is one customer's entire
                      account: 72 bytes, read in place.
                    </p>
                  </>
                }
              >
                <VaultBytes />
              </Project>

              <Project
                entry={SIEVE}
                body={
                  <>
                    <p>
                      A scanner for folders, Docker images and web pages. It looks for leaked keys, and
                      it would be a poor joke if it leaked them too.
                    </p>
                    <p>
                      So secrets are masked on your machine first, and every request is signed. It won the
                      TCS Tech Hackathon 2026.
                    </p>
                  </>
                }
              >
                <SieveDemo />
              </Project>

              <Project
                entry={SPINDLE}
                body={
                  <>
                    <p>
                      Novelists keep their world in Obsidian. Spindle reads the vault, proposes what
                      could happen next, and cites the notes it used.
                    </p>
                    <p>
                      The rules are checked by plain Python, not by the model. Dead characters stay dead.
                    </p>
                  </>
                }
              >
                <SpindleRun />
              </Project>
            </div>
          </div>

          <section id="shipped-work" className="work" data-edge>
            <div className="wrap">
              <h2 data-reveal="pixels">Work</h2>
              {JOBS.map(({ entry, roles }) => (
                <article key={entry.id} id={entry.id} className="job">
                  <div>
                    <h3 data-reveal="pixels">{entry.name}</h3>
                    <p className="stack">{entry.stack}</p>
                    <Links entry={entry} />
                  </div>
                  <div className="job-roles">
                    {roles.map((r) => (
                      <div key={r.title} data-reveal="rise">
                        <h4>{r.title}</h4>
                        <p className="job-dates">{r.dates}</p>
                        <p>{r.text}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
              <dl className="credentials">
                {CREDENTIALS.map((c) => (
                  <div key={c.label} data-reveal="rise">
                    <dt>{c.label}</dt>
                    <dd>{c.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <div className="paper" data-edge>
            <div className="wrap">
              <div className="briefs">
                <Brief entry={MEDCHAIN}>
                  I co-wrote it and presented it in Hyderabad in November 2026, guided by Dr. Ankit Gangwal
                  of IIIT Hyderabad. Members vote on insurance claims, and approved ones are paid
                  automatically.
                </Brief>
                <Brief entry={BLIP}>
                  Built with one teammate. It matches students by how they answer its questions, then the
                  group votes on where to meet.
                </Brief>
              </div>

              <dl className="toolbox" aria-label="What I work with">
                {TOOLBOX.map((t) => (
                  <div key={t.label} data-reveal="rise">
                    <dt>{t.label}</dt>
                    <dd>{t.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <section id="contact" className="contact" data-edge>
            <div className="wrap">
              <h2 data-reveal="pixels">Have a problem worth solving?</h2>
              <CopyButton className="email" text={PROFILE.email} label={PROFILE.email} />
              <ul>
                {PROFILE.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Avatar gesture="shrug" />
          </section>
        </div>
      </main>
    </>
  );
}

function Project({ entry, body, children }: { entry: Entry; body: ReactNode; children: ReactNode }) {
  return (
    <section id={entry.id} className="project">
      <div className="project-copy">
        <h2 data-reveal="pixels">{entry.name}</h2>
        {body}
        <p className="stack">{entry.stack}</p>
        <Links entry={entry} />
      </div>
      <div className="project-demo">{children}</div>
    </section>
  );
}

function Brief({ entry, children }: { entry: Entry; children: ReactNode }) {
  return (
    <section id={entry.id} className="brief">
      <h2 data-reveal="pixels">{entry.name}</h2>
      <p className="brief-line">{entry.line}</p>
      <p>{children}</p>
      <p className="stack">{entry.stack}</p>
      <Links entry={entry} />
    </section>
  );
}

function Links({ entry }: { entry: Entry }) {
  if (!entry.links.length) return null;
  return (
    <p className="links">
      {entry.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
          {l.label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
    </p>
  );
}

interface CopyProps {
  text: string;
  label: string;
  className?: string;
  iconOnly?: boolean;
}

function CopyButton({ text, label, className = 'icon-button', iconOnly }: CopyProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const id = window.setTimeout(() => setState('idle'), 2000);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
      burst(button);
    } catch {
      setState('failed');
    }
  };

  const said = state === 'copied' ? 'Copied' : state === 'failed' ? text : label;
  return (
    <button type="button" className={className} onClick={copy} aria-label={iconOnly ? `${label} ${text}` : undefined}>
      {iconOnly ? null : (
        // Both labels share one grid cell, so the button never changes width.
        <span className="swap">
          <span aria-hidden={state !== 'idle'} data-on={state === 'idle' || undefined}>{label}</span>
          <span aria-hidden={state === 'idle'} data-on={state !== 'idle' || undefined}>{state === 'idle' ? 'Copied' : said}</span>
        </span>
      )}
      {state === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span className="sr-only" role="status">
        {state === 'copied' ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}
