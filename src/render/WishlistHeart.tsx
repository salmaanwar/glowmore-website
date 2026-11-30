// The wishlist heart on every Product Card: a toggle between the two designed states
// ('Wishlist' outline art, 'Wishlist Saved' filled Cherry art). Saving pops the heart and sends out
// a little burst of sparkles and hearts in the brand colours; removing gives a soft squish.
// Saved products are remembered in this browser (by product name); the page works without storage.
import React, { useEffect, useState } from 'react';

const BASE = import.meta.env.BASE_URL;
const OUTLINE = 'k1qu85wfy';
const FILLED = 'k1y4dtsby';
const KEY = 'gm-wishlist';
const EVT = 'gm-wishlist-change';

const read = (): Record<string, 1 | 0> => { try { return JSON.parse(window.localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
const write = (m: Record<string, 1 | 0>) => { try { window.localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* private mode */ } };

// 8 particles around the heart: alternating mini hearts and sparkles
const PARTS = Array.from({ length: 8 }, (_, i) => ({ a: (i / 8) * Math.PI * 2 - Math.PI / 2, heart: i % 2 === 0 }));

export function WishlistHeart({ product, initial }: { product: string; initial: boolean }) {
  const [saved, setSaved] = useState(() => { const v = read()[product]; return v === undefined ? initial : v === 1; });
  const [anim, setAnim] = useState<'pop' | 'squish' | null>(null);
  const [burst, setBurst] = useState(0);

  useEffect(() => { /* the same product on another card of the page follows along */
    const on = (e: Event) => { const d = (e as CustomEvent).detail; if (d.product === product) setSaved(d.saved); };
    window.addEventListener(EVT, on); return () => window.removeEventListener(EVT, on);
  }, [product]);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation(); e.preventDefault();
    const next = !saved;
    setSaved(next); setAnim(next ? 'pop' : 'squish'); if (next) setBurst(b => b + 1);
    const m = read(); m[product] = next ? 1 : 0; write(m);
    window.dispatchEvent(new CustomEvent(EVT, { detail: { product, saved: next } }));
  };

  return (
    <button
      type="button"
      className="wl-heart"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product} from wishlist` : `Add ${product} to wishlist`}
      onClick={toggle}
    >
      <img
        src={`${BASE}gfx/${saved ? FILLED : OUTLINE}.svg`}
        alt=""
        draggable={false}
        className={anim ? `wl-${anim}` : undefined}
        onAnimationEnd={() => setAnim(null)}
      />
      {burst > 0 && (
        <span className="wl-burst" key={burst} aria-hidden="true">
          <span className="wl-ring" />
          {PARTS.map((p, i) => (
            <span key={i} className={p.heart ? 'wl-p wl-p-heart' : 'wl-p wl-p-spark'}
              style={{ '--dx': `${Math.cos(p.a) * 22}px`, '--dy': `${Math.sin(p.a) * 22}px`, animationDelay: `${(i % 2) * 40}ms` } as React.CSSProperties} />
          ))}
        </span>
      )}
    </button>
  );
}
