// Homepage Hero Carousel, as built in GM Design System (Hero Carousel, Slide=1 / 2 / 3): moves to the next slide every
// 5 seconds (Figma: After delay 5 s, Dissolve 400 ms), the chevrons and dots change the slide, and it can be swiped.
// Autoplay pauses while the pointer is over it or the tab is hidden (WCAG 2.2.2).
import React, { useContext, useEffect, useRef, useState } from 'react';
import { BehaviorCtx, Node, type Resolve } from './Renderer';
import type { SpecNode } from './types';
import s1 from '../screens/hero-1.json';
import s2 from '../screens/hero-2.json';
import s3 from '../screens/hero-3.json';

const SLIDES = [s1, s2, s3] as unknown as SpecNode[];

export function HeroCarousel({ n, path }: { n: SpecNode; path: SpecNode[] }) {
  const parent = useContext(BehaviorCtx);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef<number | null>(null);
  const go = (d: number) => setI(v => (v + d + SLIDES.length) % SLIDES.length);
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => { if (!document.hidden) go(1); }, 5000);
    return () => window.clearInterval(t);
  }, [paused, i]);
  const click = (f: () => void) => ({ onClick: (e: React.MouseEvent) => { e.stopPropagation(); f(); }, className: 'hero-control' });
  const resolve: Resolve = (node, p) => {
    if (node.n === 'Previous') return click(() => go(-1));
    if (node.n === 'Next') return click(() => go(1));
    const dot = node.n.match(/^Dot-(\d)$/); if (dot) return click(() => setI(+dot[1] - 1));
    return parent(node, p);
  };
  return (
    <BehaviorCtx.Provider value={resolve}>
      <div
        style={{ position: 'relative', width: n.w, height: n.h, overflow: 'hidden', touchAction: 'pan-y' }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onPointerDown={e => { start.current = e.clientX; }}
        onPointerUp={e => { if (start.current === null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
        aria-roledescription="carousel"
      >
        {SLIDES.map((sl, j) => (
          <div key={j} className="hero-slide" style={{ position: 'absolute', inset: 0, opacity: j === i ? 1 : 0, pointerEvents: j === i ? 'auto' : 'none', zIndex: j === i ? 1 : 0 }} aria-hidden={j !== i} aria-label={`Slide ${j + 1} of ${SLIDES.length}`}>
            <Node n={{ ...sl, abs: undefined, x: 0, y: 0, w: n.w }} dir={null} path={[...path, n]} />
          </div>
        ))}
      </div>
    </BehaviorCtx.Provider>
  );
}
