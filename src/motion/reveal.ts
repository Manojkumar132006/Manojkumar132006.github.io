import { backdrop, cover, prefersStill } from './pixels';

/**
 * Everything that arrives as you scroll, driven by attributes:
 *   data-reveal="pixels"  a heading that clears out of squares
 *   data-reveal="rise"    supporting text that fades up a little
 *   data-reveal="figure"  a figure whose own parts animate, in motion.css
 *   data-edge             a colour change between sections that builds from squares
 * Each one plays once. data-seen is set to "" when it plays, "still" when it should just be there.
 */

/** Gaps shrink, so a group lands as one wave and nobody waits for the last row. */
const waitFor = (i: number) => Math.round(260 * (1 - 0.76 ** i));
/** Text that arrives with a heading lets the heading start first. */
const AFTER_HEADING = 140;

const PIXEL_FONT = '1em "Geist Pixel"';
const pause = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

function resolveHeading(el: HTMLElement) {
  const base = el.getBoundingClientRect();
  const range = document.createRange();
  range.selectNodeContents(el);
  const lines = [...range.getClientRects()].map((r) => ({
    left: r.left - base.left - 4,
    top: r.top - base.top,
    width: r.width + 8,
    height: r.height,
  }));
  if (!lines.length) return;
  const left = Math.min(...lines.map((l) => l.left));
  const top = Math.min(...lines.map((l) => l.top));
  const width = Math.max(...lines.map((l) => l.left + l.width)) - left;
  const height = Math.max(...lines.map((l) => l.top + l.height)) - top;
  const style = getComputedStyle(el);
  const size = parseFloat(style.fontSize);
  cover({
    host: el,
    box: { left, top, width, height },
    only: lines,
    cell: Math.max(6, size / 9),
    color: backdrop(el),
    spark: style.getPropertyValue('--spark').trim() || undefined,
    // Longer headings take longer to cross.
    duration: Math.min(900, Math.max(520, 420 + width * 0.55)),
    order: (u, v) => u * 0.72 + v * 0.28,
  }).play();
}

/** Counts a leading number up. The digits keep their places, so nothing moves. */
function tally(el: HTMLElement, wait: number) {
  const node = el.firstChild;
  const final = node?.nodeValue;
  const shape = final?.match(/^[\d,]+/)?.[0];
  if (!node || !final || !shape) return;
  const digits = shape.replace(/,/g, '');
  const write = (n: number) => {
    const padded = String(n).padStart(digits.length, '0');
    let i = 0;
    node.nodeValue = shape.replace(/\d/g, () => padded[i++]) + final.slice(shape.length);
  };
  write(0);
  let start = 0;
  const tick = (now: number) => {
    start ||= now + wait;
    const t = Math.min(1, Math.max(0, (now - start) / 1000));
    if (t >= 1) {
      node.nodeValue = final;
      return;
    }
    write(Math.round(Number(digits) * (1 - (1 - t) ** 4)));
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function reveal(batch: HTMLElement[]) {
  const still = prefersStill();
  const base = batch.some((el) => el.dataset.reveal === 'pixels') ? AFTER_HEADING : 0;
  let i = 0;
  for (const el of batch) {
    if (el.dataset.seen !== undefined) continue;
    if (still) {
      el.dataset.seen = 'still';
      continue;
    }
    if (el.dataset.reveal === 'rise') {
      const wait = base + waitFor(i++);
      el.style.setProperty('--wait', `${wait}ms`);
      const number = el.querySelector<HTMLElement>('[data-count]');
      if (number) tally(number, wait);
    }
    el.dataset.seen = '';
    if (el.dataset.reveal === 'pixels') resolveHeading(el);
  }
}

const inOrder = (a: Element, b: Element) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

/** Watches everything marked under `root`. Returns a function that stops. */
export function watchReveals(root: HTMLElement): () => void {
  let stopped = false;
  const observers: IntersectionObserver[] = [];

  const watch = (
    selector: string,
    options: IntersectionObserverInit,
    run: (els: HTMLElement[]) => void,
  ) => {
    const io = new IntersectionObserver((entries) => {
      const els = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      if (!els.length) return;
      els.forEach((el) => io.unobserve(el));
      run(els.sort(inOrder));
    }, options);
    root.querySelectorAll(selector).forEach((el) => io.observe(el));
    observers.push(io);
  };

  // Headings are measured line by line, so wait for their font, but never for long.
  void Promise.race([document.fonts.load(PIXEL_FONT), pause(600)])
    .catch(() => undefined)
    .then(() => {
      if (stopped) return;
      const waiting = ':not([data-seen])';
      watch(`[data-reveal='pixels']${waiting}, [data-reveal='rise']${waiting}`, { rootMargin: '0px 0px -72px' }, reveal);
      watch(`[data-reveal='figure']${waiting}`, { threshold: 0.75 }, reveal);

      const edges = new Map<HTMLElement, ReturnType<typeof cover>>();
      // Laid down just below the fold, so the new colour never shows early.
      watch('[data-edge]', { rootMargin: '0px 0px 320px' }, (sections) => {
        if (prefersStill()) return;
        for (const el of sections) {
          const top = el.getBoundingClientRect().top;
          if (top < window.innerHeight - 64) continue;
          const cell = window.innerWidth < 600 ? 12 : 16;
          edges.set(
            el,
            cover({
              host: el,
              box: { left: 0, top: -1, width: el.clientWidth, height: cell * 4 + 1 },
              cell,
              color: backdrop(el.previousElementSibling),
              duration: 620,
              fluid: true,
              order: (_, v) => 1 - v,
            }),
          );
        }
      });
      watch('[data-edge]', { rootMargin: '0px 0px -40px' }, (sections) => {
        for (const el of sections) edges.get(el)?.play();
      });
    });

  return () => {
    stopped = true;
    observers.forEach((io) => io.disconnect());
  };
}

/** Shows whatever is on screen right now without playing it, when the page itself just made an entrance. */
export function settle(root: HTMLElement | null) {
  root?.querySelectorAll<HTMLElement>("[data-reveal='pixels'], [data-reveal='rise']").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (el.dataset.seen === undefined && r.height && r.bottom > 0 && r.top < window.innerHeight) el.dataset.seen = 'still';
  });
}
