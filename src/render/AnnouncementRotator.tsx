// Announcement Rotator, as prototyped in GM Design System: the three messages (Delivery, Sale, App) change
// every 4 seconds (Figma: After delay 4 s, Dissolve 300 ms). Hovering the bar pauses it (WCAG 2.2.2).
import React, { useEffect, useState } from 'react';
import { Node } from './Renderer';
import type { SpecNode } from './types';
import delivery from '../screens/ann-delivery.json';
import sale from '../screens/ann-sale.json';
import app from '../screens/ann-app.json';

const MESSAGES = [delivery, sale, app] as unknown as SpecNode[];

export function AnnouncementRotator({ n, path }: { n: SpecNode; path: SpecNode[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = window.setInterval(() => setI(v => (v + 1) % MESSAGES.length), 4000); return () => window.clearInterval(t); }, [paused]);
  return (
    <div style={{ position: 'relative', width: n.w, height: n.h, overflow: 'hidden' }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-live="polite">
      {MESSAGES.map((m, j) => (
        <div key={j} className="ann-slide" style={{ position: 'absolute', inset: 0, opacity: j === i ? 1 : 0, pointerEvents: j === i ? 'auto' : 'none' }} aria-hidden={j !== i}>
          <Node n={{ ...m, abs: undefined, x: 0, y: 0, w: n.w }} dir={null} path={[...path, n]} />
        </div>
      ))}
    </div>
  );
}
