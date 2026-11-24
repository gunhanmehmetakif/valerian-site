import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as altCubuk from './altCubuk';
import * as fayda from './fayda';
import * as gecis from './gecis';
import * as hero from './hero';
import * as icerikler from './icerikler';
import * as rail from './rail';
import * as sohbet from './sohbet';

gsap.registerPlugin(ScrollTrigger);
let media: gsap.MatchMedia | undefined;
let controller: AbortController | undefined;
let cleanups: Array<() => void> = [];

function cleanup() {
  controller?.abort();
  cleanups.forEach((fn) => fn());
  media?.revert();
  media = undefined;
  controller = undefined;
  cleanups = [];
}

function init() {
  cleanup();
  const heroEl = document.querySelector<HTMLElement>('.home-hero');
  if (!heroEl) return;
  controller = new AbortController();
  const signal = controller.signal;
  cleanups.push(altCubuk.init(heroEl), rail.init(signal));

  const pinned = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
  media = gsap.matchMedia();
  media.add(pinned, () => {
    const undo = [hero.init(heroEl, signal), icerikler.init(), gecis.init(true)];
    return () => undo.forEach((fn) => fn());
  });
  media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => icerikler.initMobile());
  // Phones skip the hand-off: both sections show their own products in place (the moving copies covered the text).
  media.add('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (max-height: 619px)', () =>
    gecis.init(false),
  );
  media.add('(prefers-reduced-motion: no-preference)', () => sohbet.init());
  media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => fayda.init(1));
  media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => fayda.init(0.5));
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true, signal });
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
if (document.readyState !== 'loading') init();
