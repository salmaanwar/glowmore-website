// "Glowmore picks" Product Stack, as prototyped in Figma: Next / Previous move the three cards through the
// same slots as the component's variants (Front=1 -> 2 -> 3, Smart animate), and the stack can be swiped or dragged.
// Slots and stacking order are read from the exported Front=1 spec: Card A front, Card B back left, Card C back right.
import React, { useRef, useState } from 'react';
import { Node } from './Renderer';
import type { SpecNode } from './types';

const ORDER = ['A', 'B', 'C'];
/* stacking order per state (bottom -> top), as in the Figma variants Front=1 / 2 / 3 */
const Z: Record<number, Record<string, number>> = { 0: { B: 1, C: 2, A: 3 }, 1: { A: 1, C: 2, B: 3 }, 2: { A: 1, B: 2, C: 3 } };

export function ProductStack({ n, path }: { n: SpecNode; path: SpecNode[] }) {
  const kids = n.k || [];
  const card = (l: string) => kids.find(k => k.n === 'Card ' + l)!;
  const slot = { front: card('A'), left: card('B'), right: card('C') };
  const [i, setI] = useState(0);
  const go = (d: number) => setI(v => (v + d + 3) % 3);
  const start = useRef<number | null>(null);

  const place = (l: string) => {
    const front = ORDER[i], left = ORDER[(i + 1) % 3];
    const s = l === front ? slot.front : l === left ? slot.left : slot.right;
    return { x: s.x || 0, y: s.y || 0, rot: s.rot || 0 };
  };
  const inner = [...path, n];

  return (
    <div
      style={{ position: 'relative', width: n.w, height: n.h, touchAction: 'pan-y', userSelect: 'none' }}
      onPointerDown={e => { start.current = e.clientX; }}
      onPointerUp={e => { if (start.current === null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
    >
      {ORDER.map(l => {
        const c = card(l); const p = place(l);
        return (
          <div key={l} className="stack-card" style={{ position: 'absolute', left: 0, top: 0, width: c.w, height: c.h, transformOrigin: '0 0', transform: `translate(${p.x}px, ${p.y}px) rotate(${-p.rot}deg)`, zIndex: Z[i][l] }}>
            <Node n={{ ...c, x: 0, y: 0, rot: undefined }} dir={null} path={inner} />
          </div>
        );
      })}
      {kids.filter(k => !/^Card [ABC]$/.test(k.n)).map((k, j) => {
        const nav = k.n === 'Next' ? 1 : k.n === 'Previous' ? -1 : 0;
        return (
          <div key={j} style={{ position: 'absolute', left: 0, top: 0, zIndex: 4, cursor: nav ? 'pointer' : undefined }} onClick={nav ? (e => { e.stopPropagation(); go(nav); }) : undefined} aria-label={nav ? (nav > 0 ? 'Next product' : 'Previous product') : undefined} role={nav ? 'button' : undefined}>
            <Node n={k} dir={null} path={inner} />
          </div>
        );
      })}
    </div>
  );
}
