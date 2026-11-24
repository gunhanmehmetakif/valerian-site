import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as altCubuk from './altCubuk';
import * as kartlar from './kartlar';
import * as sahne from './sahne';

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
  if (!document.querySelector('[data-u-stage]')) return;
  controller = new AbortController();
  const signal = controller.signal;
  cleanups.push(altCubuk.init(signal));

  // Reduced motion: no tween runs at all and everything is visible from the start.
  media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const undo = [sahne.intro(), kartlar.init()];
    return () => undo.forEach((fn) => fn());
  });
  media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => sahne.parallax(signal));
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true, signal });
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
