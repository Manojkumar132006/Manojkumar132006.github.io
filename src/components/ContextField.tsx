import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion, useSeen } from '../hooks';
import data from '../data/latticeLines.json';

/**
 * Every line of Lattice's `lt-ast` crate drawn as one bar, then folded to what
 * `lt skeleton` prints. `latticeLines.json` holds the real source and, per line,
 * 0 (stripped), 1 (kept as is) or the rewritten text when a body was elided.
 */
interface Line {
  file: string;
  text: string;
  shown: string;
  kept: boolean;
  comment: boolean;
  rawIndex: number;
  keptIndex: number;
}

const LINES: Line[] = (() => {
  const out: Line[] = [];
  let kept = 0;
  for (const f of data.files) {
    for (const [text, state] of f.lines as [string, 0 | 1 | string][]) {
      const isKept = state !== 0;
      out.push({
        file: f.file,
        text,
        shown: typeof state === 'string' ? state : text,
        kept: isKept,
        comment: /^\s*\/\//.test(text),
        rawIndex: out.length,
        keptIndex: isKept ? kept++ : -1,
      });
    }
  }
  return out;
})();
const KEPT_COUNT = LINES.filter((l) => l.kept).length;

const COLORS = { body: '#1b5fb4', signature: '#ffffff', comment: '#d9a066', hover: '#fdb913' };
const DURATION = 1500;
const MAX_CHARS = 100;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** Strong ease in and out, for things that move from one place to another. */
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const format = (n: number) => Math.round(n).toLocaleString('en-US');

interface Layout {
  width: number;
  height: number;
  pitch: number;
  rows: number;
  colWidth: number;
}

export function ContextField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const layoutRef = useRef<Layout | null>(null);
  const progress = useRef(0);
  const hovered = useRef(-1);
  const frame = useRef(0);

  const [folded, setFolded] = useState(false);
  const [touched, setTouched] = useState(false);
  const [hoverLine, setHoverLine] = useState<Line | null>(null);
  const reduced = useReducedMotion();
  const seen = useSeen(wrapRef, 0.6);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const L = layoutRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !L || !ctx) return;

    const p = progress.current;
    const place = (i: number) => ({
      x: Math.floor(i / L.rows) * L.colWidth,
      y: (i % L.rows) * L.pitch,
    });
    const unit = (L.colWidth - Math.max(5, L.colWidth * 0.12)) / MAX_CHARS;
    const bar = Math.max(1, L.pitch - 1.25);

    ctx.clearRect(0, 0, L.width, L.height);
    for (const line of LINES) {
      if (!line.text) continue;
      const order = line.rawIndex / LINES.length;
      const indent = line.text.length - line.text.trimStart().length;
      const from = place(line.rawIndex);
      let { x, y } = from;
      let width = Math.min(MAX_CHARS - indent, line.text.length - indent) * unit;

      if (line.kept) {
        // Signatures wait for the bodies around them to clear, then close ranks.
        const t = ease(clamp((p - 0.28 - order * 0.24) / 0.48));
        const to = place(line.keptIndex);
        x += (to.x - from.x) * t;
        y += (to.y - from.y) * t;
        ctx.globalAlpha = 1;
        ctx.fillStyle = line.comment ? COLORS.comment : COLORS.signature;
      } else {
        const t = ease(clamp((p - order * 0.34) / 0.3));
        if (t >= 1) continue;
        width *= 1 - t;
        ctx.globalAlpha = 1 - t * 0.6;
        ctx.fillStyle = COLORS.body;
      }
      if (line.rawIndex === hovered.current) ctx.fillStyle = COLORS.hover;
      ctx.fillRect(x + indent * unit, y, Math.max(width, line.kept ? 1 : 0), bar);
    }
    ctx.globalAlpha = 1;

    if (countRef.current) {
      const t = ease(clamp(p / 0.8));
      countRef.current.textContent = format(data.raw + (data.skeleton - data.raw) * t);
    }
  }, []);

  // Size the grid so the raw crate fills the box exactly.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ro = new ResizeObserver(() => {
      const width = wrap.clientWidth;
      const height = wrap.clientHeight;
      if (!width || !height) return;
      const pitch = width < 600 ? 3 : 4;
      const rows = Math.floor(height / pitch);
      const colWidth = width / Math.ceil(LINES.length / rows);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
      layoutRef.current = { width, height, pitch, rows, colWidth };
      draw();
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  // Move towards the chosen state from wherever we are, so it can be reversed midway.
  useEffect(() => {
    const target = folded ? 1 : 0;
    if (reduced) {
      progress.current = target;
      draw();
      return;
    }
    let last = performance.now();
    const tick = (now: number) => {
      const step = (now - last) / DURATION;
      last = now;
      const p = progress.current;
      progress.current = target > p ? Math.min(target, p + step) : Math.max(target, p - step);
      draw();
      if (progress.current !== target) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [folded, reduced, draw]);

  // Fold once by itself the first time it is properly on screen.
  useEffect(() => {
    if (!seen || touched) return;
    const id = window.setTimeout(() => setFolded(true), reduced ? 0 : 900);
    return () => window.clearTimeout(id);
  }, [seen, touched, reduced]);

  const choose = (next: boolean) => {
    setTouched(true);
    setFolded(next);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const L = layoutRef.current;
    if (!L || e.pointerType === 'touch') return;
    if (progress.current !== 0 && progress.current !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const index =
      Math.floor((e.clientX - rect.left) / L.colWidth) * L.rows +
      Math.floor((e.clientY - rect.top) / L.pitch);
    const line = progress.current === 1 ? LINES.find((l) => l.keptIndex === index) : LINES[index];
    const next = line?.text ? line : null;
    if ((next?.rawIndex ?? -1) === hovered.current) return;
    hovered.current = next?.rawIndex ?? -1;
    setHoverLine(next);
    draw();
  };

  const onLeave = () => {
    hovered.current = -1;
    setHoverLine(null);
    draw();
  };

  return (
    <div className="field">
      <div className="field-bar">
        <div className="segmented" role="group" aria-label="What the agent reads">
          <button type="button" aria-pressed={!folded} onClick={() => choose(false)}>
            cat *.rs
          </button>
          <button type="button" aria-pressed={folded} onClick={() => choose(true)}>
            lt skeleton *.rs
          </button>
        </div>
        <p className="field-count">
          <span ref={countRef} className="field-number">
            {format(data.raw)}
          </span>{' '}
          tokens
        </p>
      </div>

      <div ref={wrapRef} className="field-canvas">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${LINES.length} lines of Rust from the lt-ast crate, folded to ${KEPT_COUNT} lines of signatures, types and doc comments. ${format(data.raw)} tokens become ${format(data.skeleton)}.`}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        />
        <p className="field-free" data-on={folded || undefined}>
          All of this is room for the actual problem.
        </p>
      </div>

      <div className="field-read" aria-hidden="true">
        {hoverLine ? (
          <>
            <span>{hoverLine.file}:{hoverLine.rawIndex - firstLineOf(hoverLine.file) + 1}</span>
            <code>{(folded ? hoverLine.shown : hoverLine.text).trim()}</code>
          </>
        ) : (
          <>
            <span className="key" data-tone="signature">Signature</span>
            <span className="key" data-tone="comment">Doc comment</span>
            <span className="key" data-tone="body">Function body</span>
            <span className="hint">One bar per line. Hover to read it.</span>
          </>
        )}
      </div>
    </div>
  );
}

const FIRST = new Map<string, number>();
for (const l of LINES) if (!FIRST.has(l.file)) FIRST.set(l.file, l.rawIndex);
function firstLineOf(file: string) {
  return FIRST.get(file) ?? 0;
}
