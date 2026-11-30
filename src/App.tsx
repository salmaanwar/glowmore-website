import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BehaviorCtx, Node, Screen, ViewportCtx } from './render/Renderer';
import type { SpecNode } from './render/types';
import { ROUTES } from './routes';
import { makeResolver } from './behaviors';
import { openedFrom } from './render/SearchField';
import { initGiftWrap } from './render/giftWrap';
initGiftWrap();

const loaders = import.meta.glob<{ default: SpecNode }>('./screens/*.json');
const cache: Record<string, SpecNode> = {};
// Screens designed as one browser window: they take the window height instead of the 1024 px artboard.
const VIEWPORT: Record<string, number> = { 'signin': 700, 'signin-code': 700, 'minicart': 600, 'giftwrap': 600, 'product-soldout': 600 }; // min height each needs (design px)
// Screens that move on by themselves: [next route, delay ms]
const AUTO: Record<string, [string, number]> = {
  '/gift-quiz/matching': ['/gift-quiz/result', 2500],
  '/loading/home': ['/', 1500], '/loading/collection': ['/serums', 1500], '/loading/product': ['/product', 1500], '/loading/search': ['/search', 1500],
};
async function load(file: string) {
  if (cache[file]) return cache[file];
  const mod = await loaders[`./screens/${file}.json`]();
  return (cache[file] = await withEasterEggs(file, mod.default));
}

// Easter eggs reachable from the normal pages, as designed in Figma:
// 1 Catch the Sparkle: the Sparkle screens are the Serums page with a Hidden Sparkle, so /serums carries it too.
// 2 Secret codeword: 'Secret 1 Help centre' has 'Psst… you made it all the way here?' as the 2nd FAQ, so /help lists it (closed).
const findAll = (n: SpecNode, ok: (m: SpecNode) => boolean, out: SpecNode[] = []) => { if (ok(n)) out.push(n); for (const k of n.k || []) findAll(k, ok, out); return out; };
const isFaq = (m: SpecNode) => (m.c || '').startsWith('Accordion Item');
// Gift wrap is not in the bag by default: the bag's wrap Cart Line becomes 'Gift wrap line' (shown once added, giftWrap.ts)
// and the side cart's 'Add gift wrapping' row is placed after it, as on the Figma Cart screens (2026-11-30).
async function withGiftWrapOption(spec: SpecNode): Promise<SpecNode> {
  const copy: SpecNode = JSON.parse(JSON.stringify(spec));
  const holder = findAll(copy, m => (m.k || []).some(k => k.n === 'Cart Line' && JSON.stringify(k).includes('Gift wrap')))[0];
  const mini = (await loaders['./screens/minicart.json']()).default;
  const item = findAll(mini, m => m.n === 'Gift wrap' && m.t === 'I')[0];
  if (!holder || !item) return copy;
  const kids = holder.k || [];
  const i = kids.findIndex(k => k.n === 'Cart Line' && JSON.stringify(k).includes('Gift wrap'));
  kids[i].n = 'Gift wrap line';
  kids.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(item)), n: 'Gift wrap option', w: kids[i].w });
  return copy;
}
async function withEasterEggs(file: string, spec: SpecNode): Promise<SpecNode> {
  if (file === 'cart' || file === 'giftwrap') return withGiftWrapOption(spec);
  if (file !== 'serums' && file !== 'help') return spec;
  const copy: SpecNode = JSON.parse(JSON.stringify(spec));
  if (file === 'serums') {
    const src = (await loaders['./screens/sparkle-0.json']()).default;
    const sparkle = findAll(src, m => (m.c || '').startsWith('Hidden Sparkle'))[0];
    if (sparkle) copy.k = [...(copy.k || []), JSON.parse(JSON.stringify(sparkle))];
  } else {
    const src = (await loaders['./screens/secret-1.json']()).default;
    const secretQ = findAll(src, isFaq)[1];
    const faq = findAll(copy, isFaq)[1];
    const q = secretQ && findAll(secretQ, m => !!m.txt)[0]?.txt;
    const t = faq && findAll(faq, m => !!m.txt)[0];
    if (q && t) { t.txt = q; faq.n = 'Secret FAQ'; }
  }
  return copy;
}

// Pop-ups drawn in Figma as overlays on the homepage: the cookie banner (first visit, any page), Cookie settings,
// and the newsletter pop-up (once per visit on the homepage, after the cookie choice). Choices are remembered.
type Popup = 'cookie' | 'settings' | 'news' | 'cart' | null;
const POPUP_SRC: Record<string, [string, string]> = { cookie: ['cookie-banner', 'Cookie Banner'], settings: ['cookie-settings', 'Overlay'], news: ['newsletter-popup', 'Overlay'], cart: ['minicart', 'Overlay'] }; /* cart: the side cart (Mini cart drawer), opened from the bag icon */
const store = { get: (s: Storage | null, k: string) => { try { return s ? s.getItem(k) : null; } catch { return null; } }, set: (s: Storage | null, k: string) => { try { if (s) s.setItem(k, '1'); } catch { /* private mode */ } } };
const local = (() => { try { return window.localStorage; } catch { return null; } })();
const session = (() => { try { return window.sessionStorage; } catch { return null; } })();
const POPUP_ROUTES = ['/cookies', '/cookies/settings', '/newsletter'];

// Chatbot: the launcher stays fixed at the bottom right of the window on every page (Figma: 32 px from the edges),
// and opens the Chat / Thread states drawn in the chat screens. Thread bottom sits 105 px above the window bottom.
type ChatState = 'open' | 'conversation' | 'not-helpful' | 'whatsapp' | null;
const CHAT_SRC: Record<string, string> = { open: 'chat-open', conversation: 'chat-conversation', 'not-helpful': 'chat-nothelpful', whatsapp: 'chat-whatsapp' };

// The mega menu panel inside a "Home - Mega menu (…)" screen.
const findMega = (n: SpecNode): SpecNode | null => {
  if ((n.c || '').startsWith('Mega Menu')) return n;
  for (const k of n.k || []) { const m = findMega(k); if (m) return m; }
  return null;
};

export default function App() {
  const loc = useLocation();
  const nav = useNavigate();
  const route = ROUTES[loc.pathname] ? loc.pathname : '/';
  const { file, title } = ROUTES[route];
  const [spec, setSpec] = useState<SpecNode | null>(cache[file] || null);
  const [mega, setMega] = useState<SpecNode | null>(null);
  const [megaFile, setMegaFile] = useState<string | null>(null); /* the open mega menu: opens and closes on click only */
  const closeMega = () => { setMega(null); setMegaFile(null); };
  useEffect(() => { const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { closeMega(); setPopup(p => (p === 'cart' ? null : p)); } }; window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc); }, []);
  const [popup, setPopup] = useState<Popup>(null);
  const [layers, setLayers] = useState<Record<string, SpecNode>>({});
  const [cookiesDone, setCookiesDone] = useState(!!store.get(local, 'gm-cookies'));
  useEffect(() => { Promise.all(Object.entries(POPUP_SRC).map(async ([k, [f, name]]) => { const s = await load(f); const n = (s.k || []).find(c => c.n === name); return [k, n] as const; })).then(list => setLayers(Object.fromEntries(list.filter(([, n]) => n) as [string, SpecNode][]))); }, []);
  useEffect(() => { if (!cookiesDone && !POPUP_ROUTES.includes(route)) setPopup(p => p || 'cookie'); }, [cookiesDone, route]);
  useEffect(() => { setPopup(p => (p === 'news' || p === 'cart' ? null : p)); }, [route]); /* the newsletter pop-up and the side cart belong to the page they opened on */
  useEffect(() => { if (!cookiesDone || popup || route !== '/' || store.get(session, 'gm-news')) return; const t = window.setTimeout(() => { store.set(session, 'gm-news'); setPopup('news'); }, 5000); return () => window.clearTimeout(t); }, [cookiesDone, popup, route]);
  const ui = useMemo(() => ({
    popup,
    close: () => setPopup(null),
    open: (k: Popup) => setPopup(k),
    decideCookies: () => { store.set(local, 'gm-cookies'); setCookiesDone(true); setPopup(null); },
  }), [popup]);
  const [chat, setChat] = useState<ChatState>(null);
  const [chatLayers, setChatLayers] = useState<Record<string, SpecNode>>({});
  useEffect(() => { Promise.all([['launcher', 'chat-collapsed', 'Chat Launcher'], ['launcher-open', 'chat-open', 'Chat Launcher'], ...Object.entries(CHAT_SRC).map(([k, f]) => [k, f, 'Chat'])].map(async ([k, f, name]) => { const s = await load(f); return [k, (s.k || []).find(c => c.n === name)] as const; })).then(list => setChatLayers(Object.fromEntries(list.filter(([, n]) => n) as [string, SpecNode][]))); }, []);
  const chatUi = useMemo(() => ({ chat, setChat }), [chat]);
  const [scale, setScale] = useState(1);
  const [winH, setWinH] = useState(window.innerHeight);

  useEffect(() => { let on = true; load(file).then(s => on && setSpec(s)); setMega(null); setMegaFile(null); window.scrollTo(0, 0); document.title = `${title} · Glowmore`; return () => { on = false; }; }, [file, title]);
  useEffect(() => { const to = AUTO[route]; if (!to) return; const t = window.setTimeout(() => nav(to[0], { replace: true }), to[1]); return () => window.clearTimeout(t); }, [route, nav]);
  useEffect(() => { const fit = () => { setScale(Math.min(1, document.documentElement.clientWidth / 1440)); setWinH(window.innerHeight); }; fit(); window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit); }, []);

  useEffect(() => { openedFrom(route); }, [route]); /* the last page outside search: where closing the search returns to */
  const resolver = useMemo(() => makeResolver(
    to => nav(to),
    () => (window.history.length > 1 ? nav(-1) : nav('/')),
    f => { if (!f || f === megaFile) return closeMega(); setMegaFile(f); load(f).then(s => setMega(findMega(s))); },
    route,
    ui,
    chatUi,
  ), [nav, route, megaFile, ui, chatUi]);

  // the mega menu opens under the top bar of the current screen
  const menuTop = useMemo(() => { if (!spec?.k) return 0; let y = 0; for (const k of spec.k) { y += k.h; if ((k.c || '').startsWith('Top Bar')) return y; } return 0; }, [spec]);

  return (
    <BehaviorCtx.Provider value={resolver}>
      <div className="site" style={{ zoom: scale }}>
        {spec ? (
          <ViewportCtx.Provider value={VIEWPORT[file] ? { H: spec.h, vh: Math.max(VIEWPORT[file], winH / scale) } : null}>
            <Screen spec={spec} />
          </ViewportCtx.Provider>
        ) : <div style={{ height: '100vh' }} />}
        {mega && (
          <div className="mega" style={{ top: menuTop }}>
            <Node n={{ ...mega, abs: undefined }} dir={null} path={[]} />
            <div className="mega-scrim" onClick={closeMega} />
          </div>
        )}
        {!route.startsWith('/chat') && chatLayers.launcher && (
          <div className="chat-layer" style={{ position: 'fixed', right: 32, bottom: 32, zIndex: 90 }}>
            {chat && chatLayers[chat] && (
              <div style={{ position: 'absolute', right: 0, bottom: 1024 - 919 - 32, width: 400 }}>
                <Node n={{ ...chatLayers[chat], abs: undefined, x: 0, y: 0 }} dir={null} path={[]} />
              </div>
            )}
            <Node n={{ ...(chat && chatLayers['launcher-open'] ? chatLayers['launcher-open'] : chatLayers.launcher), abs: undefined, x: 0, y: 0 }} dir={null} path={[]} />
          </div>
        )}
        {popup && layers[popup] && (
          <div className="popup-layer" style={{ position: 'fixed', left: 0, top: 0, width: 1440, height: winH / scale, zIndex: 100, pointerEvents: popup === 'cookie' ? 'none' : undefined }}>
            {popup === 'cookie' ? (
              <div style={{ position: 'absolute', left: layers.cookie.x, top: winH / scale - (1024 - (layers.cookie.y || 0)), pointerEvents: 'auto' }}>
                <Node n={{ ...layers.cookie, abs: undefined, x: 0, y: 0 }} dir={null} path={[]} />
              </div>
            ) : (
              <ViewportCtx.Provider value={{ H: 1024, vh: winH / scale }}>
                <Node n={{ ...layers[popup], abs: undefined, x: 0, y: 0 }} dir={null} path={[]} />
              </ViewportCtx.Provider>
            )}
          </div>
        )}
      </div>
    </BehaviorCtx.Provider>
  );
}
