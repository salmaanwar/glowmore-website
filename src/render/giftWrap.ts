// Gift wrap in the bag: not added by default. 'Add gift wrapping' (full bag and side cart) opens the Gift wrap drawer,
// 'Add gift wrap' there adds the wrap line to the bag, and the line's remove button takes it out again.
// Shown with a class on <html> (CSS hides the line or the option), remembered for this visit.
const KEY = 'gm-giftwrap';
const apply = (on: boolean) => document.documentElement.classList.toggle('gw-added', on);
export function initGiftWrap() { try { apply(window.sessionStorage.getItem(KEY) === '1'); } catch { apply(false); } }
export function setGiftWrap(on: boolean) {
  apply(on);
  try { if (on) window.sessionStorage.setItem(KEY, '1'); else window.sessionStorage.removeItem(KEY); } catch { /* private mode */ }
}
