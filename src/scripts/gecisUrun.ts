import type { TransitionBeforePreparationEvent, TransitionBeforeSwapEvent } from 'astro:transitions/client';

// Shared-element transition of the product picture between the home page and a product page.
// The same view-transition-name must never sit on two elements of one page, so the home page carries no static
// names: the picture that was clicked (or, when coming back, the one the visitor started from) is named just in time.
// Product page pictures carry static names (UrunSahne.astro): `urun-sprey` and `urun-jel`.

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const pages: Record<string, Array<'sprey' | 'jel'>> = {
  'ayak-bakim-spreyi': ['sprey'],
  'ayak-bakim-jeli': ['jel'],
  'ayak-bakim-seti': ['sprey', 'jel'],
};
const productOf = (url: URL) => {
  const slug = url.pathname.replaceAll('/', '');
  return slug in pages ? slug : undefined;
};

let marked: HTMLElement[] = [];
let active = false;
let backTo: string | undefined;
let token = 0;
const startIndex: Partial<Record<'sprey' | 'jel', number>> = {};

// True once, right after a shared-element arrival at a product page: its intro must not hide or move the pictures again.
export function consumeSharedArrival() {
  const was = active;
  active = false;
  return was;
}

function mark(el: HTMLElement, name: string) {
  el.style.viewTransitionName = `urun-${name}`;
  marked.push(el);
}

function clear() {
  marked.forEach((el) => el.style.removeProperty('view-transition-name'));
  marked = [];
}

// On screen and actually painted: inside the viewport, laid out (not display: none) and not faded out to zero.
function onScreen(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0 || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) {
    return false;
  }
  return el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;
}

// The picture to fly from: the one inside the clicked card/figure when it is on screen, otherwise the visible one
// closest to the clicked element. None on screen means no name (plain page change).
function pickSource(name: string, scope: Element | null | undefined, source: Element | null | undefined) {
  const all = [...document.querySelectorAll<HTMLElement>(`[data-gecis="${name}"]`)];
  const inScope = scope?.querySelector<HTMLElement>(`[data-gecis="${name}"]`);
  if (inScope && onScreen(inScope)) return { el: inScope, all };
  const visible = all.filter(onScreen);
  if (!visible.length) return { el: undefined, all };
  if (!source) return { el: visible[0], all };
  const from = source.getBoundingClientRect();
  const cx = from.left + from.width / 2;
  const cy = from.top + from.height / 2;
  const dist = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy);
  };
  return { el: visible.sort((a, b) => dist(a) - dist(b))[0], all };
}

const supported = () => typeof document.startViewTransition === 'function' && !reduce.matches;

document.addEventListener('astro:before-preparation', (event) => {
  const { from, to, sourceElement } = event as TransitionBeforePreparationEvent;
  clear();
  active = false;
  backTo = undefined;
  if (!supported()) return;
  const target = productOf(to);
  const origin = productOf(from);
  if (origin && !target) backTo = origin;
  if (!target || origin) return;
  // Home -> product: name the picture the visitor clicked (or the nearest visible one).
  const scope = sourceElement?.closest('[data-gecis-kapsam]');
  for (const name of pages[target]) {
    const { el, all } = pickSource(name, scope, sourceElement);
    if (!el) continue;
    startIndex[name] = all.indexOf(el);
    mark(el, name);
    active = true;
  }
});

// The new page is in place but not yet painted: name the picture the visitor came from (product -> home / back button).
document.addEventListener('astro:after-swap', () => {
  if (!backTo || !supported()) return;
  for (const name of pages[backTo]) {
    const all = document.querySelectorAll<HTMLElement>(`[data-gecis="${name}"]`);
    // The remembered picture if it is on screen, else any visible one, else nothing (plain cross-fade).
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight;
    };
    const remembered = all[startIndex[name] ?? 0];
    const el = remembered && visible(remembered) ? remembered : [...all].find(visible);
    if (el) mark(el, name);
  }
  backTo = undefined;
});

document.addEventListener('astro:before-swap', (event) => {
  const { viewTransition } = event as TransitionBeforeSwapEvent;
  const mine = ++token;
  const done = () => {
    if (mine === token) clear();
  };
  // Without the View Transitions API Astro hands over a stand-in whose `finished` still resolves.
  viewTransition?.finished?.then(done, done);
  setTimeout(done, 2000);
});
