// What each designed element does on the live site. Matched by DS component and its visible label,
// so the screens stay exactly as exported from Figma and only gain links and actions.
import React from 'react';
import { ProductStack } from './render/ProductStack';
import { AnnouncementRotator } from './render/AnnouncementRotator';
import { HeroCarousel } from './render/HeroCarousel';
import { WishlistHeart } from './render/WishlistHeart';
import { setGiftWrap } from './render/giftWrap';
import { SearchField, SEARCH_ROUTES, openedFrom, closeSearch } from './render/SearchField';
import { TEXT } from './render/Renderer';
import type { SpecNode } from './render/types';
import type { Behavior } from './render/Renderer';
import { MEGA } from './routes';

export const label = (n: SpecNode): string | null => {
  if (n.t === 'T') return n.txt || (n.seg ? n.seg.map(s => s.x).join('') : null);
  for (const k of n.k || []) { const t = label(k); if (t) return t; }
  return null;
};
const set = (n: SpecNode) => (n.c || '').split(' / ')[0];
const inside = (path: SpecNode[], test: (p: SpecNode) => boolean) => path.some(test);

// Screen-specific labels first: [route test, label, target]
const ON_ROUTE: [RegExp, RegExp, string][] = [
  // homepage: Join Glow Club opens the Glow Club page (user)
  [/^\/$/, /^Join Glow Club$/, '/glow-club'],
  // gift quiz
  [/^\/gift-quiz\/6/, /^(Next|Show my match)/, '/gift-quiz/matching'],
  [/^\/gift-quiz\/result/, /^Retake the quiz/, '/gift-quiz'],
  // reviews: first submit shows the errors, the second one sends
  [/^\/product\/write-review$/, /^Submit review/, '/product/write-review/errors'],
  [/^\/product\/write-review\/errors/, /^Submit review/, '/product/write-review/sent'],
  // gift card balance
  [/^\/gifts\/balance$/, /^Check (your )?balance/, '/gifts/balance/result'],
  // Elite membership changes
  [/^\/account\/elite\/cancel\/why/, /^Cancel membership/, '/account/elite/cancel/done'],
  [/^\/account\/elite\/cancel$/, /^Continue to cancel/, '/account/elite/cancel/why'],
  [/^\/elite\/plan/, /^(Continue|Join Elite)/, '/elite/payment'],
  [/^\/elite\/sign-in/, /^(Sign in|Continue)/, '/elite/plan'],
  // addresses
  [/^\/account\/addresses\/edit/, /^(Save address|Cancel)$/, '/account/addresses'],
  // search
  [/^\/search\/typing/, /^Clear$/, '/search/open'],
  [/^\/secret\/help/, /^Search/, '/secret/search'],
];

// Button / link label -> route
const BUTTONS: [RegExp, string][] = [
  // bag + checkout
  [/^Add to bag/, '/bag/added'], [/^Add 2 to bag/, '/bag/added'], [/^Add bundle to bag/, '/bag/added'], [/^Add$/, '/bag/added'],
  [/^Buy now$/, '/checkout'], [/^Checkout$/, '/checkout'], [/^View bag/, '/bag'],
  [/^Continue to payment$/, '/checkout/payment'], [/^Place order/, '/order/confirmed'], [/^(Try again|Pay again|Retry)/, '/checkout/payment'],
  [/^Add gift wrapping$/, '/bag/gift-wrap'], [/^Add gift wrap/, '/bag'],
  [/^Have an account\? Sign in/, '/sign-in'], [/^Signed in as/, '/account'], [/^Sign out/, '/sign-in'],
  [/^Sign in or create account$/, '/sign-in'], [/^Sign in$/, '/sign-in'],
  // shopping
  [/^(Shop now|Continue shopping|Keep shopping|See trending items|Start shopping|Back to home|Shop with my balance)/, '/'],
  [/^(Shop skincare|Shop all skincare)$/, '/skincare'],
  [/^(Shop all deals|View all offers|All offers|Shop all offers)$/, '/offers'], [/^Shop the sale$/, '/offers/white-friday'],
  [/^Shop (brightening serums|lips|masks & oils|lotions|perfumes)$/, '/serums'], /* category page offer strips */
  [/^Shop all makeup$/, '/makeup'], [/^Shop all hair$/, '/hair'], [/^Shop all body & wellbeing$/, '/body'], [/^Shop all fragrance$/, '/fragrance'],
  [/^(Browse all products|Browse|Shop the edit|Shop K-Beauty|Shop bestsellers|Shop the deal|Shop beauty kits|View all|Shop all.*)$/, '/serums'],
  [/^Shop the bundle$/, '/product/bundle'], [/^(View details|View product|Back to the product)$/, '/product'],
  [/^See all .* reviews$/, '/product/reviews'], [/^Notify me$/, '/product/notify-me'],
  [/^Write a review/, '/product/write-review'], [/^Edit review$/, '/product/write-review'], [/^See my reviews$/, '/account/reviews'],
  // orders
  [/^(Buy again|Reorder all)$/, '/account/orders/reordered'], [/^View order$/, '/account/orders/detail'],
  [/^(See all orders|Back to orders|Go to my orders)$/, '/account/orders'], [/^Track my order$/, '/track/on-the-way'],
  [/^(Start a return|Return items|Request a return)/, '/help/returns'],
  // account
  [/^(Go to my account)$/, '/account'], [/^(Add address|\+ Add a new address|Edit)$/, '/account/addresses/edit'],
  [/^Invite friends/, '/account/refer'], [/^(Copy link|Share on WhatsApp)$/, '/account/refer/reward'], [/^Keep sharing$/, '/account/refer'],
  [/^Complete profile/, '/account/beauty-profile'], [/^Add my birthday/, '/account/profile'],
  // Glow Club + Elite
  [/^Shop (White|Black) Friday$/, '/offers/white-friday'], [/^Shop COSRX$/, '/brands/cosrx'], /* hero carousel slides */
  [/^View Elite$/, '/elite'], /* Glow Club: Want even more? Go Elite */
  [/^Join Glow Club$/, '/sign-in'], [/^Join now/, '/glow-club'], [/^(See my points|Open my Glow Club|See all rewards)/, '/account/glow-club'],
  [/^How points work$/, '/help/glow-club'], [/^See all tiers and benefits$/, '/glow-club'],
  [/^(Join Elite|See plans|Join Elite to buy)/, '/elite/plan'], [/^Join to save$/, '/elite'], [/^About Elite$/, '/elite'],
  [/^Pay EGP/, '/elite/welcome'], [/^(Go to My Elite|Keep my Elite|Back)$/, '/account/elite'],
  [/^(Shop Elite offers|Elite offers)$/, '/elite/offers'], [/^See all secret offers$/, '/secret/offers'],
  [/^Change plan$/, '/account/elite/change-plan'], [/^Confirm change$/, '/account/elite/plan-changed'], [/^Cancel membership$/, '/account/elite/cancel'],
  // gifts
  [/^Take the gift quiz$/, '/gift-quiz'], [/^Start the quiz$/, '/gift-quiz/1'], [/^Back to gifts$/, '/gifts'],
  [/^(Buy a gift card|Gift cards)$/, '/gifts/gift-card'], [/^(Check balance|Check your balance)$/, '/gifts/balance'], [/^How to use it$/, '/gifts/balance/how-to-use'],
  [/^Gift sets & bundles$/, '/gifts'], [/^(Shop under|Gifts for|Gift sets|Under .*EGP|Shop luxury|Ramadan|Mother|Valentine|Birthday$)/, '/gifts/results'],
  // help + system
  [/^(Chat with us|Chat on WhatsApp)$/, '/chat/open'], [/^Keep asking$/, '/chat/conversation'],
  [/^Manage preferences$/, '/cookies/settings'], [/^(Accept all|Decline|Save my choices)$/, '/'],
  [/^(Read the article|Read more)$/, '/journal/article'],
  [/^Brands A–Z$/, '/brands'], [/^(View all brands|Shop all brands|Featured brands)$/, '/brands'], [/^(All local brands|Made in Egypt)$/, '/brands/made-in-egypt'],
];

// Footer and policy links
const FOOTER: Record<string, string> = {
  'Delivery': '/help/delivery', 'Shipping': '/help/delivery', 'Returns': '/help/returns', 'Refund policy': '/help/returns', 'Warranty': '/help/warranty',
  'Payment methods': '/help/payment-methods', 'Track order': '/track', 'Contact us': '/help/contact', 'Our story': '/about', 'Careers': '/about',
  'The Glow Journal': '/journal', 'Glow points': '/glow-club', 'Glow Club': '/glow-club', 'Privacy policy': '/help/privacy', 'Terms & conditions': '/help/terms',
  'Terms of service': '/help/terms', 'Cookie settings': '/cookies/settings', 'Help centre': '/help', 'Skincare': '/skincare', 'Makeup': '/serums', 'Hair': '/serums', 'Offers': '/offers',
};
// Top navigation item -> page (hover still opens its mega menu)
const NAV: Record<string, string> = { 'Offers': '/offers', 'Skincare': '/skincare', 'Brands': '/brands', 'Gifts & Sets': '/gifts', 'Shop by': '/shop-by/concern' };
const BREADCRUMB: Record<string, string> = {
  'Makeup': '/makeup', 'Hair': '/hair', 'Body & Wellbeing': '/body', 'Fragrance': '/fragrance',
  'Home': '/', 'Skincare': '/skincare', 'Serums & ampoules': '/serums', 'Bag': '/bag', 'Details': '/checkout', 'Payment': '/checkout/payment',
  'Brands': '/brands', 'Gifts': '/gifts', 'Offers': '/offers', 'Help centre': '/help', 'The Glow Journal': '/journal', 'Journal': '/journal',
  'My account': '/account', 'Account': '/account', 'Orders': '/account/orders', 'Glow Club': '/glow-club', 'GlowMore Elite': '/elite', 'Shop by': '/shop-by/concern',
};
const ACCOUNT_NAV: Record<string, string> = {
  'Shop': '/', 'Overview': '/account', 'Orders': '/account/orders', 'Profile': '/account/profile', 'Glow Club': '/account/glow-club',
  'My reviews': '/account/reviews', 'Wishlist': '/account/wishlist', 'Gift cards & credit': '/account/gift-cards', 'My Elite': '/account/elite',
  'Referrals': '/account/refer', 'Addresses': '/account/addresses', 'Beauty profile': '/account/beauty-profile',
};
const CATEGORY_PAGE: Record<string, string> = { Skincare: "/skincare", Makeup: "/makeup", Hair: "/hair", Fragrance: "/fragrance", Body: "/body", "Body & Wellbeing": "/body" };
const BY_PAGE: Record<string, string> = { 'concern': '/shop-by/concern', 'skin type': '/shop-by/skin-type', 'budget': '/shop-by/budget' };
/** 'By concern' / 'By skin type' / 'By budget' heading of a mega menu column (or a 'Shop by …' section title). */
const byKind = (t: string | null | undefined) => { const m = (t || '').trim().match(/^(?:Shop )?by (concern|skin type|budget)$/i); return m ? m[1].toLowerCase() : null; };
const SHOP_BY: Record<string, string> = { 'Concern': '/shop-by/concern', 'Skin type': '/shop-by/skin-type', 'Budget': '/shop-by/budget' };
const SKIN = /^(Dry|Oily|Combination|Normal|Sensitive)$|^Shop (dry|oily|combination|normal|sensitive) skin$/;

// next step of the gift quiz
const quizNext = (route: string) => {
  if (route === '/gift-quiz') return '/gift-quiz/1';
  const m = route.match(/^\/gift-quiz\/(\d)$/);
  if (m) return +m[1] >= 6 ? '/gift-quiz/matching' : `/gift-quiz/${+m[1] + 1}`;
  if (route === '/gift-quiz/6/goods') return '/gift-quiz/matching';
  return null;
};

const HELP_TOPIC: Record<string, string> = {
  'Orders & delivery': '/help/delivery', 'Returns & refunds': '/help/returns', 'Payment': '/help/payment-methods',
  'Gift cards': '/help/gift-cards', 'Glow Club & Elite': '/help/glow-club', 'My account': '/help/account',
};
export interface PopupUi { popup: string | null; close: () => void; open: (k: 'cookie' | 'settings' | 'news' | 'cart') => void; decideCookies: () => void }
export function makeResolver(go: (to: string) => void, back: () => void, openMega: (file: string | null) => void, route: string, ui?: PopupUi, chatUi?: { chat: string | null; setChat: (s: any) => void }) {
  return (n: SpecNode, path: SpecNode[]): Behavior | undefined => {
    const s = set(n);
    const click = (to: string) => ({ onClick: (e: React.MouseEvent) => { e.stopPropagation(); go(to); } });
    const l = () => (label(n) || '').trim();

    // chatbot: the page's own launcher is replaced by the fixed one (App); the fixed launcher and thread drive the chat states
    if (n.n === 'Chat Launcher' && path.length === 1) return { hidden: true };
    if (chatUi) {
      const act = (f: () => void) => ({ onClick: (e: React.MouseEvent) => { e.stopPropagation(); f(); } });
      const inChat = path.length === 0 || inside(path, p => set(p).startsWith('Chat'));
      if (set(n) === 'Chat' && path.length === 0 && (n.c || '').includes('Launcher')) return { ...act(() => chatUi.setChat(chatUi.chat ? null : 'open')), className: 'chat-launch' };
      if ((n.c || '').startsWith('Chat / Launcher') && path.length === 0) return { ...act(() => chatUi.setChat(chatUi.chat ? null : 'open')), className: 'chat-launch' };
      if (inChat && chatUi.chat && path.length > 0) {
        const t = l();
        if (n.n === 'Close') return act(() => chatUi.setChat(null));
        if (s === 'Chip' && chatUi.chat === 'open') return act(() => chatUi.setChat('conversation'));
        if (s === 'Button' && /^Chat on WhatsApp$/.test(t)) return act(() => chatUi.setChat('whatsapp'));
        if (s === 'Button' && /^Keep asking$/.test(t)) return act(() => chatUi.setChat('conversation'));
        if (s === 'Icon Button' && n.n === 'Icon Button' && chatUi.chat === 'conversation') return act(() => chatUi.setChat('not-helpful')); /* send */
      }
    }

    // pop-ups shown over the page (cookie banner, Cookie settings, newsletter)
    if (ui && ui.popup) {
      const act = (f: () => void) => ({ onClick: (e: React.MouseEvent) => { e.stopPropagation(); f(); } });
      if (n.n === 'Overlay' && path.length === 0) return { onClick: (e: React.MouseEvent) => { if (e.target === e.currentTarget) (ui.popup === 'settings' ? ui.decideCookies : ui.close)(); } };
      if (ui.popup === 'cart' && n.n === 'Gift wrap' && s === 'Menu') return act(() => { ui.close(); go('/bag/gift-wrap'); }); /* side cart: Add gift wrapping */
      if (ui.popup === 'cart') { /* side cart: View bag / Checkout leave the drawer for their page; Close, the scrim and Escape close it */
        const t = l();
        if (s === 'Button' && /^View bag/.test(t)) return act(() => { ui.close(); go('/bag'); });
        if (s === 'Button' && /^Checkout/.test(t)) return act(() => { ui.close(); go('/checkout'); });
        if (s === 'Button' && /^Add plan/.test(t)) return act(() => { ui.close(); go('/elite/plan'); });
        if (n.n === 'Close' && s === 'Icon Button') return { ...act(ui.close), className: 'popup-close' };
        if (s === 'Icon Button') return act(() => {}); /* quantity and remove: designed states only */
      }
      if (s === 'Button' || s === 'Link Button') {
        const t = l();
        if (/^(Accept all|Decline|Save my choices)$/.test(t)) return act(ui.decideCookies);
        if (/^Manage preferences$/.test(t)) return act(() => ui.open('settings'));
        if (/^Get my 10% code/.test(t)) return act(ui.close);
      }
      if (n.n === 'Close' || (s === 'Icon Button' && /Close/.test(JSON.stringify(n).slice(0, 400)))) return { ...act(ui.popup === 'settings' ? () => ui.open('cookie') : ui.close), className: 'popup-close' };
    }

    // Glowmore picks: the Product Stack works like the Figma prototype (arrows and swipe move the cards)
    if (s === 'Announcement Rotator' && !inside(path, p => set(p) === 'Announcement Rotator')) return { render: React.createElement(AnnouncementRotator, { n, path }) };
    if (s === 'Hero Carousel' && !inside(path, p => set(p) === 'Hero Carousel')) return { render: React.createElement(HeroCarousel, { n, path }) };
    if (s === 'Product Stack') return { render: React.createElement(ProductStack, { n, path }) };

    // Glowmore logo -> home: every wordmark, and any logo in a header, footer or drawer (not the bank "Payment Logo")
    if (s === 'Logo' && (/Type=Word/.test(n.c || '') || inside(path, p => /Top Bar|Header|Footer|Drawer/.test(p.c || p.n))))
      return { ...click('/'), className: 'logo-home' };
    // checkout top bars: Figma exported the logo group as one graphic ('Left'), or the whole bar as one graphic
    if (n.t === 'G' && n.n === 'Left' && inside(path, p => set(p) === 'Top Bar')) return { ...click('/'), className: 'logo-home' };
    if (n.t === 'G' && set(n) === 'Top Bar') return {
      onClick: (e: React.MouseEvent) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * n.w; /* design px: the logo sits at 64..194 */
        if (x >= 56 && x <= 202) { e.stopPropagation(); go('/'); }
      },
    };

    // search: a click outside the open search (the scrim) closes it and returns to the page it was opened from
    if (n.n === 'Scrim' && path.length === 1 && SEARCH_ROUTES.includes(route)) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); closeSearch(go); } };
    // bag: + on the first product reaches the mystery sticker threshold -> 'Cart - Sticker won' (/bag/sticker); the other steppers are display only
    if (route === '/bag' && s === 'Icon Button' && (n.n === 'Plus' || n.n === 'Minus')) {
      const i = path.findIndex(p => p.n === 'Cart Line');
      const line = path[i], parent = path[i - 1];
      const first = parent && (parent.k || []).find(k => k.n === 'Cart Line');
      if (n.n === 'Plus' && line && line === first) return { ...click('/bag/sticker'), className: 'qty-plus' };
      return undefined;
    }
    // Shop by: 'By concern / skin type / budget' headings (mega menus, 'Shop by concern' section titles) open their landing page;
    // the links under such a mega menu heading open that page's results
    if (n.t === 'T' && byKind(n.txt) && (inside(path, p => set(p) === 'Mega Menu') || inside(path, p => set(p) === 'Section Header'))) { /* text layers take no clicks in TextNode: draw this one as a clickable heading */
      const fill = (n.f as any)?.[0];
      return { ...click(BY_PAGE[byKind(n.txt)!]), render: React.createElement('span', { className: `shopby-head ${(n.s && TEXT[n.s]) || ''}`, style: { color: fill ? (fill.c ? `var(--${fill.c.replace(/\//g, '-')}, ${fill.h})` : fill.h) : undefined, whiteSpace: 'pre' } }, n.txt) };
    }
    if (s === 'Link Button' && inside(path, p => set(p) === 'Mega Menu')) {
      const col = [...path].reverse().find(p => (p.c || '').startsWith('Mega Menu / Column'));
      const head = col && (function f(m: SpecNode): string | null { if (m.t === 'T' && byKind(m.txt)) return byKind(m.txt); for (const k of m.k || []) { const r = f(k); if (r) return r; } return null; })(col);
      if (head) return click(BY_PAGE[head] + '/results');
    }
    // gift wrap: optional, not in the bag by default (giftWrap.ts)
    if (n.n === 'Gift wrap line') return { className: 'gw-line' };
    if (n.n === 'Gift wrap option') return { ...click('/bag/gift-wrap'), className: 'gw-option' };
    if (s === 'Icon Button' && n.n === 'Remove' && inside(path, p => p.n === 'Gift wrap line')) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); setGiftWrap(false); } };
    if (route === '/bag/gift-wrap' && inside(path, p => p.n === 'Overlay')) {
      if (s === 'Button' && /^Add gift wrap/.test(l())) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); setGiftWrap(true); go('/bag'); } };
      if (s === 'Icon Button' && (n.n === 'Back' || n.n === 'Close')) return click('/bag');
    }
    // wishlist heart on every product card: a toggle with a micro interaction (WishlistHeart)
    if ((n.n === 'Wishlist' || n.n === 'Wishlist Saved') && n.t === 'G') {
      const card = [...path].reverse().find(p => set(p) === 'Product Card');
      if (card) {
        const name = (function find(m: SpecNode): string | null { if (m.t === 'T' && m.n === 'Name') return m.txt || null; for (const k of m.k || []) { const r = find(k); if (r) return r; } return null; })(card) || label(card) || 'product';
        return { render: React.createElement(WishlistHeart, { product: name, initial: n.n === 'Wishlist Saved' }) };
      }
      const box = [...path].reverse().find(p => p.n === 'Buy box'); /* product page: the Secondary heart button next to Add to bag */
      if (box && n.n === 'Wishlist') {
        const name = (function find(m: SpecNode): string | null { if (m.t === 'T' && m.n === 'Name') return m.txt || null; for (const k of m.k || []) { const r = find(k); if (r) return r; } return null; })(box) || 'product';
        return { render: React.createElement(WishlistHeart, { product: name, initial: false, outline: n.g, filled: `${n.g}-saved` }) };
      }
    }
    // footer legal row: 'Cookie settings' became 'Help centre' in the DS Footer (2026-11-30); screens exported before that still say Cookie settings
    if (n.t === 'T' && n.txt === 'Cookie settings' && inside(path, p => set(p) === 'Footer')) return { text: 'Help centre' };
    if (n.t === 'T' && n.txt === 'Glow points' && inside(path, p => set(p) === 'Footer')) return { text: 'Glow Club' }; /* DS Footer 'Link-Glow' renamed 2026-11-30 */
    if (s === 'Link Button' && n.n === 'Link-Cookies' && inside(path, p => set(p) === 'Footer')) return click('/help');
    // easter eggs
    if (s === 'Hidden Sparkle') return click(route === '/sparkle' || route === '/serums' ? '/sparkle/1' : route === '/sparkle/1' ? '/sparkle/2' : '/sparkle/caught');
    if (s === 'Feature Item' && (route === '/help' || route === '/secret/help') && inside(path, p => p.n === 'Topic grid')) { /* help centre topics open their help page */
      const to = HELP_TOPIC[l()]; if (to) return click(to);
    }
    if (n.n === 'Secret FAQ' && route === '/help') return click('/secret/help'); /* Psst… opens the codeword answer */
    if (s === 'Accordion Item' && route === '/secret/help' && /^Psst/.test(l())) return click('/help'); /* closes it again */
    if (route === '/sparkle/caught' && s === 'Button') return click('/sparkle/after');
    if (route === '/secret/search' && s === 'Search Suggestions') return click('/secret/offers');

    // top navigation: a click on a category (label or chevron) opens its mega menu; no hover
    if (s === 'Nav Item') {
      const t = l();
      if (ACCOUNT_NAV[t] && inside(path, p => set(p) === 'Sidebar' || set(p) === 'Menu')) return click(ACCOUNT_NAV[t]);
      if (MEGA[t]) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); openMega(MEGA[t]); } }; /* label or chevron: opens / closes its mega menu (Shop all ... inside the menu goes to the page) */
      if (ACCOUNT_NAV[t]) return click(ACCOUNT_NAV[t]);
      return undefined; /* in-page anchors on help pages */
    }
    if (inside(path, p => set(p) === 'Top Bar')) {
      if (n.n === 'Bag') return ui ? { onClick: (e: React.MouseEvent) => { e.stopPropagation(); ui.open('cart'); } } : click('/bag'); /* bag icon opens the side cart */
      if (n.n === 'Account') return click(route.startsWith('/account') ? '/account' : '/sign-in');
      if (n.n === 'Wishlist') return click('/account/wishlist');
      if (s === 'Search') { /* opens the search; on the search screens the field itself is a real input (SearchField) */
        if (SEARCH_ROUTES.includes(route)) return undefined;
        return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); openedFrom(route); go(route.startsWith('/secret') ? '/secret/search' : '/search/open'); } };
      }
      if (n.n === 'Value' && n.t === 'T' && SEARCH_ROUTES.includes(route) && inside(path, p => set(p) === 'Search')) return {
        render: React.createElement(SearchField, { route, go, placeholder: 'Search products, brands', designed: n.txt, className: (n.s && TEXT[n.s]) || '' }),
      };
    }
    if (s === 'Breadcrumb' || s === 'Breadcrumb / Item') { const t = l(); if (BREADCRUMB[t]) return click(BREADCRUMB[t]); }

    if (s === 'Button' || s === 'Link Button' || s === 'Chip') {
      const t = l();
      if (inside(path, p => set(p) === 'Footer') && FOOTER[t]) return click(FOOTER[t]);
      if (/^Track order$/.test(t)) return click(s === 'Link Button' ? '/track' : '/track/on-the-way');
      if (/^View all$/.test(t) && inside(path, p => /Glow Journal/.test(p.n))) return click('/journal'); /* homepage: From the Glow Journal */
      if (s === 'Button' && /^Shop all /.test(t) && inside(path, p => set(p) === 'Hero Banner')) return click('/serums'); /* category page heroes open the product listing */
      if (/^Previous step$/.test(t)) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); back(); } };
      if (/^Next$/.test(t) && quizNext(route)) return click(quizNext(route)!);
      for (const [r, re, to] of ON_ROUTE) if (r.test(route) && re.test(t)) return click(to);
      for (const [re, to] of BUTTONS) if (re.test(t)) return click(to);
      // shop by
      if (s === 'Chip' && SHOP_BY[t]) return click(SHOP_BY[t]);
      if (route.startsWith('/shop-by/skin-type') && SKIN.test(t)) return click('/shop-by/skin-type/results');
      if (route.startsWith('/search/open') && s === 'Chip') return click('/search');
      if (route.startsWith('/gifts') && s === 'Chip' && /^(For |All gifts|Under)/.test(t)) return click('/gifts/results');
      if (route.startsWith('/chat') && s === 'Chip') return click('/chat/conversation');
      // brand names and mega menu links
      if (s === 'Link Button' && inside(path, p => set(p) === 'Brand Directory')) return click('/brands/cosrx');
      if (s === 'Link Button' && inside(path, p => set(p) === 'Mega Menu')) return click(t === 'COSRX' ? '/brands/cosrx' : t === 'Skincare' ? '/skincare' : t === 'Gift sets & bundles' ? '/gifts' : '/serums');
      if (s === 'Link Button' && /^Search for/.test(t)) return click('/search');
    }

    // cards and tiles
    if (s === 'Product Card') return click('/product');
    if (s === 'Quick View') return undefined;
    if (s === 'Blog Card') return click('/journal/article');
    if (s === 'Order Card') return click('/account/orders/detail');
    if (s === 'Gift Card') return click('/gifts/gift-card');
    if (s === 'Search Suggestions') return click(route === '/search/typing' ? '/search' : '/search/typing');
    if (s === 'Chat' && route === '/chat') return click('/chat/open');
    if ((s === 'Option Card' || s === 'Image Tile' || s === 'Category Tile') && quizNext(route)) return click(quizNext(route)!);
    if (s === 'Category Tile') { /* Home 'Shop by category': each sticker opens its category page (user); stickers on the category pages open the product listing */
      const home = inside(path, p => p.n === 'Shop by category');
      return { ...click(home ? (CATEGORY_PAGE[label(n) || ''] || '/skincare') : '/serums'), className: 'cat-tile' };
    } /* hover: see site.css (Figma: On hover -> State=Hover, Smart animate 200 ms ease out) */
    if (s === 'Image Tile' && route.startsWith('/shop-by/concern')) return click('/shop-by/concern/results');
    if (s === 'Brand Tile' || s === 'Brand Card') return click(route === '/brands' && /Egypt/.test(label(n) || '') ? '/brands/made-in-egypt' : '/brands/cosrx');
    if (s === 'Image Tile') return click('/serums');
    if (s === 'Color Swatch' && route === '/product') return click('/product/shades');

    // sign in: the email field and the code cells move the flow forward
    if (route === '/sign-in' && (s === 'Input' || s.startsWith('Input'))) return click('/sign-in/code');
    if (route === '/sign-in/code' && (s === 'OTP' || s.startsWith('OTP'))) return click('/account');
    if (route === '/gifts/balance' && s.startsWith('Input')) return undefined;

    // overlays (mini bag, gift wrap, pop-ups): the dimmed page and close buttons go back
    if (n.n === 'Overlay' && path.length === 1) return { onClick: () => back() };
    if (s === 'Icon Button' && /Close/.test(JSON.stringify(n).slice(0, 400))) return { onClick: (e: React.MouseEvent) => { e.stopPropagation(); back(); } };
    return undefined;
  };
}
