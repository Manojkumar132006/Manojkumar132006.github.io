/** Shared pieces for everything on the page that arrives as pixels. */

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Repeatable noise, so a reveal looks the same on every visit. */
export function noise(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The flat colour an element sits on. */
export function backdrop(el: Element | null): string {
  for (let e = el; e; e = e.parentElement) {
    const c = getComputedStyle(e).backgroundColor;
    if (c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c;
  }
  return '#fff';
}

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface CoverOptions {
  host: HTMLElement;
  /** Where to lie, relative to the host. */
  box: Box;
  cell: number;
  color: string;
  /** Colour a square flashes just before it clears. */
  spark?: string;
  duration: number;
  /** When a square clears, 0 to 1, from its place in the box. */
  order: (u: number, v: number) => number;
  /** Squares outside these areas start clear. */
  only?: Box[];
  /** Keep to the host's width if the window changes size. */
  fluid?: boolean;
}

/** Share of the run a square spends lit before it clears. */
const LIT = 0.13;

/**
 * Lies over something in its own background colour, then clears square by square.
 * One canvas pixel per square, so even a full width edge costs a few hundred pixels.
 */
export function cover({ host, box, cell, color, spark, duration, order, only, fluid }: CoverOptions) {
  const cols = Math.max(1, Math.round(box.width / cell));
  const rows = Math.max(1, Math.round(box.height / cell));
  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  canvas.className = 'pixel-cover';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    left: `${box.left}px`,
    top: `${box.top}px`,
    width: fluid ? '100%' : `${box.width}px`,
    height: `${box.height}px`,
  });

  const random = noise(cols * 31 + rows);
  const squares: { x: number; y: number; at: number; lit: boolean }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = box.left + ((x + 0.5) * box.width) / cols;
      const py = box.top + ((y + 0.5) * box.height) / rows;
      const inside =
        !only ||
        only.some((b) => px >= b.left && px <= b.left + b.width && py >= b.top && py <= b.top + b.height);
      const at = LIT + (1 - LIT) * Math.min(1, Math.max(0, order((x + 0.5) / cols, (y + 0.5) / rows) * 0.72 + random() * 0.28));
      const lit = random() < 0.45;
      if (inside) squares.push({ x, y, at, lit });
    }
  }

  const ctx = canvas.getContext('2d');
  const paint = (t: number) => {
    if (!ctx) return;
    ctx.clearRect(0, 0, cols, rows);
    for (const s of squares) {
      if (t >= s.at) continue;
      ctx.fillStyle = spark && s.lit && t >= s.at - LIT ? spark : color;
      ctx.fillRect(s.x, s.y, 1, 1);
    }
  };
  paint(0);
  host.append(canvas);

  let frame = 0;
  const remove = () => {
    cancelAnimationFrame(frame);
    canvas.remove();
  };
  const play = () => {
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) / duration;
      if (t >= 1) return remove();
      paint(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
  return { play, remove };
}

/** A few pixels thrown off a control when it has done its job. */
export function burst(from: Element) {
  if (prefersStill()) return;
  const r = from.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'pixel-burst';
  layer.setAttribute('aria-hidden', 'true');
  const colors = ['#ffffff', '#d9a066', '#ffffff', '#0b0b0d'];
  const count = 18;
  const runs = Array.from({ length: count }, (_, i) => {
    const bit = document.createElement('i');
    const size = 6 + Math.round(Math.random() * 2) * 2;
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
    const reach = 34 + Math.random() * 44;
    Object.assign(bit.style, {
      left: `${r.left + r.width / 2 + (Math.cos(angle) * r.width) / 2 - size / 2}px`,
      top: `${r.top + r.height / 2 + (Math.sin(angle) * r.height) / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: colors[i % colors.length],
    });
    layer.append(bit);
    const x = Math.cos(angle) * reach;
    const y = Math.sin(angle) * reach;
    return bit.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${x}px, ${y - 10}px)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x * 1.1}px, ${y + 10}px)`, opacity: 0 },
      ],
      { duration: 520 + Math.random() * 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' },
    ).finished;
  });
  document.body.append(layer);
  void Promise.allSettled(runs).then(() => layer.remove());
}
