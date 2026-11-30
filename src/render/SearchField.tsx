// The Top Bar search field on the search screens: a real text input in place of the designed Value text.
// Typing moves between the designed states (Search open -> Search typing); the codeword GLOWSECRET shows
// 'Secret 2 Search codeword' and Enter opens the secret sale. Escape or a click outside closes the search.
import React, { useEffect, useRef } from 'react';

export const CODEWORD = 'GLOWSECRET';
export const SEARCH_ROUTES = ['/search/open', '/search/typing', '/secret/search'];
const state = { value: '', from: '/' };

/** Remember the page the search was opened from (where a click outside returns to). */
export function openedFrom(route: string) { if (!SEARCH_ROUTES.includes(route)) { state.from = route; state.value = ''; } }
export function closeSearch(go: (to: string) => void) { state.value = ''; go(state.from || '/'); }

export function SearchField({ route, go, placeholder, designed, className }: {
  route: string; go: (to: string) => void; placeholder: string; designed?: string; className: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const initial = state.value || (route === '/secret/search' ? designed || CODEWORD : '');
  useEffect(() => {
    const el = ref.current; if (!el) return;
    state.value = initial;
    el.focus(); el.setSelectionRange(el.value.length, el.value.length);
  }, [route]); // eslint-disable-line react-hooks/exhaustive-deps

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value; state.value = v;
    const t = v.trim();
    const to = t.toUpperCase() === CODEWORD ? '/secret/search' : t ? '/search/typing' : '/search/open';
    if (to !== route) go(to);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') return closeSearch(go);
    if (e.key !== 'Enter') return;
    const t = state.value.trim();
    if (t.toUpperCase() === CODEWORD) { state.value = ''; go('/secret/offers'); }
    else if (t) { state.value = ''; go('/search'); }
  };
  return (
    <input
      ref={ref}
      type="search"
      aria-label="Search products, brands"
      defaultValue={initial}
      placeholder={placeholder}
      onChange={onChange}
      onKeyDown={onKeyDown}
      onClick={e => e.stopPropagation()}
      className={`search-field ${className}`}
      style={{ width: '100%', height: '100%', border: 0, outline: 0, padding: 0, margin: 0, background: 'transparent', color: 'var(--color-text-primary)' }}
    />
  );
}
