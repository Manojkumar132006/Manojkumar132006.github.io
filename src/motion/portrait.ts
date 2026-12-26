import { noise, prefersStill } from './pixels';

interface Block {
  /** Place and size in the drawn portrait, in device pixels. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Where it flies in from, and when, for the entrance. */
  fromX: number;
  fromY: number;
  at: number;
  /** How far it is out of place, and how fast it is moving, once pushed. */
  dx: number;
  dy: number;
  vx: number;
  vy: number;
}

const ENTRANCE = 1350;
/** Share of the entrance one block spends in the air. */
const FLIGHT = 0.46;
const STIFFNESS = 170;
const DAMPING = 17;
/** Speed that carries a block about one block width out of place before the spring turns it round. */
const PER_BLOCK = 24;
const easeOut = (t: number) => 1 - (1 - t) ** 4;

/**
 * The portrait builds itself out of squares. After that the cursor ruffles them as it passes,
 * and a click shakes them loose. They always settle back, so he is never left with a gap.
 * At rest the plain image is on screen and nothing runs.
 */
export function bringToLife(box: HTMLElement): () => void {
  const img = box.querySelector('img');
  const canvas = box.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  const rest = () => {
    box.dataset.pixels = 'rest';
  };
  if (!img || !canvas || !ctx) {
    rest();
    return () => undefined;
  }

  const sheet = document.createElement('canvas');
  let blocks: Block[] = [];
  let built = 0;
  let scale = 1;
  let bleed = 0;
  let frame = 0;
  let entering = false;
  let stopped = false;
  let last = 0;
  let unit = 1;
  const shake = noise(11);
  const pointer = { x: 0, y: 0, on: false };

  const build = () => {
    const width = box.getBoundingClientRect().width;
    if (!width) return false;
    if (width === built) return true;
    built = width;
    scale = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.round(width * scale);
    bleed = Math.round(size * 0.24);
    // Drawn once at final size, so every block is a plain copy with no seams.
    sheet.width = sheet.height = size;
    sheet.getContext('2d')?.drawImage(img, 0, 0, size, size);
    canvas.width = canvas.height = size + bleed * 2;
    canvas.style.width = canvas.style.height = `${canvas.width / scale}px`;
    canvas.style.left = canvas.style.top = `${-bleed / scale}px`;

    const grid = width < 520 ? 44 : 64;
    unit = size / grid;
    const probe = document.createElement('canvas');
    probe.width = probe.height = grid;
    const small = probe.getContext('2d', { willReadFrequently: true });
    if (!small) return false;
    small.drawImage(img, 0, 0, grid, grid);
    const alpha = small.getImageData(0, 0, grid, grid).data;
    const random = noise(7);
    blocks = [];
    for (let gy = 0; gy < grid; gy++) {
      for (let gx = 0; gx < grid; gx++) {
        const r = [random(), random(), random()];
        if (!alpha[(gy * grid + gx) * 4 + 3]) continue;
        const x = Math.round((gx * size) / grid);
        const y = Math.round((gy * size) / grid);
        blocks.push({
          x,
          y,
          w: Math.round(((gx + 1) * size) / grid) - x,
          h: Math.round(((gy + 1) * size) / grid) - y,
          fromX: (r[0] - 0.42) * size * 0.5,
          fromY: -(0.08 + r[1] * 0.34) * size,
          // He stands on the bottom edge, so he builds up from it.
          at: (1 - FLIGHT) * ((1 - gy / grid) * 0.74 + r[2] * 0.26),
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
        });
      }
    }
    return true;
  };

  const draw = (place: (b: Block) => void) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const b of blocks) place(b);
    ctx.globalAlpha = 1;
  };
  const put = (b: Block, dx: number, dy: number) =>
    ctx.drawImage(sheet, b.x, b.y, b.w, b.h, bleed + b.x + Math.round(dx), bleed + b.y + Math.round(dy), b.w, b.h);

  const enter = () => {
    if (!build()) return rest();
    entering = true;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) / ENTRANCE;
      if (t >= 1) {
        entering = false;
        frame = 0;
        rest();
        return;
      }
      draw((b) => {
        const f = (t - b.at) / FLIGHT;
        if (f <= 0) return;
        const left = f >= 1 ? 0 : 1 - easeOut(f);
        ctx.globalAlpha = Math.min(1, f * 5);
        put(b, b.fromX * left, b.fromY * left);
      });
      box.dataset.pixels = 'live';
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };

  const spring = (now: number) => {
    const dt = Math.min(1 / 60, (now - last) / 1000 || 1 / 60);
    last = now;
    let moving = false;
    draw((b) => {
      b.vx -= (b.dx * STIFFNESS + b.vx * DAMPING) * dt;
      b.vy -= (b.dy * STIFFNESS + b.vy * DAMPING) * dt;
      b.dx += b.vx * dt;
      b.dy += b.vy * dt;
      if (Math.abs(b.vx) + Math.abs(b.vy) > 4 || Math.abs(b.dx) + Math.abs(b.dy) > 0.5) moving = true;
      else b.dx = b.dy = b.vx = b.vy = 0;
      put(b, b.dx, b.dy);
    });
    if (moving) {
      frame = requestAnimationFrame(spring);
      return;
    }
    frame = 0;
    rest();
  };
  const wake = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame((now) => {
      spring(now);
      if (frame) box.dataset.pixels = 'live';
    });
  };

  /** Sends blocks near a point off their places by up to `widths` of a block, each its own way. */
  const push = (x: number, y: number, reach: number, widths: number, alongX: number, alongY: number) => {
    const limit = widths * unit * PER_BLOCK;
    for (const b of blocks) {
      const d = Math.hypot(b.x + b.w / 2 - x, b.y + b.h / 2 - y);
      if (d > reach) continue;
      const force = (1 - d / reach) * limit;
      const turn = shake() * Math.PI * 2;
      const loose = 0.35 + shake() * 0.65;
      const vx = b.vx + (Math.cos(turn) * loose + alongX * 0.6) * force;
      const vy = b.vy + (Math.sin(turn) * loose + alongY * 0.6) * force;
      const over = Math.max(1, Math.hypot(vx, vy) / limit);
      b.vx = vx / over;
      b.vy = vy / over;
    }
    wake();
  };
  const locate = (e: MouseEvent) => {
    const r = box.getBoundingClientRect();
    return { x: (e.clientX - r.left) * scale, y: (e.clientY - r.top) * scale };
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || entering || box.dataset.pixels === 'waiting' || prefersStill()) return;
    const { x, y } = locate(e);
    const mx = x - pointer.x;
    const my = y - pointer.y;
    const step = Math.hypot(mx, my);
    const fresh = !pointer.on;
    if (!fresh && step < unit / 2) return;
    pointer.x = x;
    pointer.y = y;
    pointer.on = true;
    const reach = sheet.width * 0.13;
    const near = x > -reach && y > -reach && x < sheet.width + reach && y < sheet.height + reach;
    if (fresh || !near || !build()) return;
    push(x, y, reach, Math.min(1.5, step / unit), mx / step, my / step);
  };
  const onLeave = () => {
    pointer.on = false;
  };
  const onClick = (e: MouseEvent) => {
    if (entering || box.dataset.pixels === 'waiting' || prefersStill() || !build()) return;
    const { x, y } = locate(e);
    push(x, y, sheet.width * 0.75, 7, 0, 0);
  };

  const stage = box.closest('section') ?? box;
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  box.addEventListener('click', onClick);

  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (prefersStill()) return rest();
      img.decode().then(() => !stopped && enter(), rest);
    },
    { threshold: 0.1 },
  );
  if (box.dataset.pixels === 'waiting') io.observe(box);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    io.disconnect();
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    box.removeEventListener('click', onClick);
  };
}
