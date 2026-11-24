import gsap from 'gsap';
import { consumeSharedArrival } from '../gecisUrun';

// Entrance of the product stage. Everything is visible without JS; the tweens only animate from a hidden state
// and clear their inline styles at the end, so nothing can stay at opacity 0.
export function intro(): () => void {
  const q = gsap.utils.selector(document);
  const copy = q('[data-u-copy] > *');
  const panel = q('[data-u-panel]');
  // The product pictures arrive through the shared-element transition from the home page; do not animate them again.
  const arrived = consumeSharedArrival();
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from(q('[data-u-word]'), { opacity: 0, duration: 1, clearProps: 'opacity' }, 0);
  if (!arrived) {
    tl.from(q('[data-u-product]'), { y: 56, opacity: 0, duration: 0.9, stagger: 0.12, clearProps: 'opacity,y' }, 0.1);
  }
  tl.from(q('[data-u-float]'), { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.07, clearProps: 'opacity' }, 0.3)
    .from(copy, { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: 'opacity,y' }, 0.25)
    .from(panel, { y: 24, opacity: 0, duration: 0.7, clearProps: 'opacity,y' }, 0.45);
  return () => tl.kill();
}

// Desktop only: pointer parallax and slow scroll drift of the floating ingredients.
export function parallax(signal: AbortSignal): () => void {
  const stage = document.querySelector<HTMLElement>('[data-u-stage]');
  const section = stage?.closest<HTMLElement>('section');
  const floats = gsap.utils.toArray<HTMLElement>('[data-u-float]');
  if (!stage || !section || !floats.length) return () => {};
  const xTo = floats.map((item) => gsap.quickTo(item, 'x', { duration: 0.8, ease: 'power2.out' }));
  const yTo = floats.map((item) => gsap.quickTo(item, 'y', { duration: 0.8, ease: 'power2.out' }));
  stage.addEventListener(
    'pointermove',
    (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      floats.forEach((item, i) => {
        const depth = Number(item.dataset.depth) || 1;
        xTo[i](x * depth * 14);
        yTo[i](y * depth * 14);
      });
    },
    { signal },
  );
  stage.addEventListener(
    'pointerleave',
    () =>
      floats.forEach((_, i) => {
        xTo[i](0);
        yTo[i](0);
      }),
    { signal },
  );
  const drift = gsap.to(floats, {
    yPercent: (_i, el: HTMLElement) => (Number(el.dataset.depth) || 1) * 12,
    ease: 'none',
    scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
  });
  return () => {
    drift.scrollTrigger?.kill();
    drift.kill();
  };
}
