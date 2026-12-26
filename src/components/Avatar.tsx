import { useRef, useState } from 'react';
import present from '../assets/present.webp';
import shrug from '../assets/shrug.webp';
import { useSeen } from '../hooks';

/** Eight frames each, side by side. The last frame is the pose it rests in. */
const SHEETS = {
  present: { src: present, width: 2576, height: 666 },
  shrug: { src: shrug, width: 3664, height: 680 },
};

/** The avatar making one gesture: once on arrival, and again when pointed at. */
export function Avatar({ gesture }: { gesture: keyof typeof SHEETS }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, 0.4);
  const [run, setRun] = useState(0);
  const { src, width, height } = SHEETS[gesture];
  return (
    <div
      ref={ref}
      className={`avatar avatar-${gesture}`}
      style={{ aspectRatio: `${width / 8} / ${height}` }}
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setRun((r) => r + 1)}
    >
      <img key={run} src={src} alt="" width={width} height={height} loading="lazy" data-play={seen || undefined} />
    </div>
  );
}
