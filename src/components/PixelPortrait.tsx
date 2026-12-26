import { useEffect, useRef } from 'react';
import { bringToLife } from '../motion/portrait';

/** The hero portrait. The canvas is only on screen while its pixels are moving. */
export function PixelPortrait({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => (box.current ? bringToLife(box.current) : undefined), []);
  return (
    <div ref={box} className="hero-portrait" data-pixels="waiting">
      <img src={src} alt={alt} width={1024} height={1024} fetchPriority="high" />
      <canvas aria-hidden="true" />
    </div>
  );
}
