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
  // Home -> product: name the clicked picture (inside the clicked card/figure), else the first one on the page.
  const scope = sourceElement?.closest('[data-gecis-kapsam]');
  for (const name of pages[target]) {
    const all = [...document.querySelectorAll<HTMLElement>(`[data-gecis="${name}"]`)];
    const inScope = scope?.querySelector<HTMLElement>(`[data-gecis="${name}"]`);
    const el = inScope ?? all[0];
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
