import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
let media: gsap.MatchMedia | undefined;
let controller: AbortController | undefined;
let observer: IntersectionObserver | undefined;

function cleanup() {
  controller?.abort();
  observer?.disconnect();
  media?.revert();
  media = undefined;
  controller = undefined;
  observer = undefined;
}

function init() {
  cleanup();
  const hero = document.querySelector<HTMLElement>('.home-hero');
  if (!hero) return;
  controller = new AbortController();
  const signal = controller.signal;
  const buy = document.querySelector<HTMLElement>('[data-home-buy]');
  if (buy) {
    observer = new IntersectionObserver(([entry]) => buy.classList.toggle('is-visible', !entry.isIntersecting), { threshold: 0 });
    observer.observe(hero);
  }
  const rail = document.querySelector<HTMLElement>('[data-drag-rail]');
  if (rail) {
    let start = 0;
    let left = 0;
    let dragging = false;
    rail.addEventListener('pointerdown', (event) => { dragging = true; start = event.clientX; left = rail.scrollLeft; rail.setPointerCapture(event.pointerId); }, { signal });
    rail.addEventListener('pointermove', (event) => { if (dragging) rail.scrollLeft = left - (event.clientX - start); }, { signal });
    rail.addEventListener('pointerup', () => { dragging = false; }, { signal });
    rail.addEventListener('pointercancel', () => { dragging = false; }, { signal });
  }

  const pinned = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
  media = gsap.matchMedia();
  media.add(pinned, () => {
    const floats = gsap.utils.toArray<HTMLElement>('.home-float');
    const stage = document.querySelector<HTMLElement>('[data-home-stage]');
    const xTo = floats.map((item) => gsap.quickTo(item, 'x', { duration: .8, ease: 'power2.out' }));
    const yTo = floats.map((item) => gsap.quickTo(item, 'y', { duration: .8, ease: 'power2.out' }));
    const move = (event: PointerEvent) => {
      const rect = stage!.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      floats.forEach((item, i) => { const depth = Number(item.dataset.depth) || 1; xTo[i](x * depth * 14); yTo[i](y * depth * 14); });
    };
    stage?.addEventListener('pointermove', move, { signal });
    stage?.addEventListener('pointerleave', () => floats.forEach((_, i) => { xTo[i](0); yTo[i](0); }), { signal });
    gsap.to(floats, { yPercent: (_i, el: HTMLElement) => (Number(el.dataset.depth) || 1) * 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

    // Routine: the section is pinned and the step card changes in place.
    const routine = document.querySelector<HTMLElement>('.home-routine')!;
    const steps = [...routine.querySelectorAll<HTMLElement>('[data-routine-step]')];
    const dots = [...routine.querySelectorAll<HTMLElement>('.home-routine-dot')];
    const night = routine.querySelector<HTMLElement>('.home-routine-night')!;
    const spray = routine.querySelector<HTMLElement>('.home-routine-spray')!;
    const gel = routine.querySelector<HTMLElement>('.home-routine-gel')!;
    routine.classList.add('is-pinned');
    const routineLength = steps.length - 1 + .7;
    const routineTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: routine, start: 'top top', end: () => `+=${Math.round(routineLength * .7 * window.innerHeight)}`,
        pin: true, scrub: .4, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => routine.classList.toggle('is-night', self.progress * routineLength >= 3.85),
      },
    });
    steps.slice(0, -1).forEach((step, i) => {
      const at = i + .7;
      routineTl
        .fromTo(step, { opacity: 1, y: 0 }, { opacity: 0, y: -22, duration: .3, immediateRender: false }, at)
        .fromTo(steps[i + 1], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .3 }, at)
        .fromTo(dots[i + 1], { opacity: .22 }, { opacity: 1, duration: .3 }, at);
    });
    routineTl
      .fromTo(spray, { opacity: 1, xPercent: 0, rotation: 0 }, { opacity: 0, xPercent: -18, rotation: -10, duration: .6, immediateRender: false }, 3.5)
      .fromTo(gel, { opacity: 0, xPercent: 18, rotation: 10 }, { opacity: 1, xPercent: 0, rotation: 0, duration: .6 }, 3.5)
      .to(night, { opacity: 1, duration: .6 }, 3.5)
      .to({}, { duration: .01 }, routineLength - .01);

    // Ingredients: the section is pinned and the cards arrive one by one around the bottle.
    const ingredients = document.querySelector<HTMLElement>('.home-ingredients')!;
    const items = gsap.utils.toArray<HTMLElement>('[data-ingredient]');
    ingredients.classList.add('is-pinned');
    const ingredientsLength = (items.length - 1) * .8 + .6 + .4;
    const ingredientsTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: ingredients, start: 'top top', end: () => `+=${Math.round(ingredientsLength * .6 * window.innerHeight)}`, pin: true, scrub: .4, anticipatePin: 1, invalidateOnRefresh: true },
    });
    items.forEach((item, i) => ingredientsTl.fromTo(item, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .6 }, i * .8));
    ingredientsTl.to({}, { duration: .4 });

    return () => {
      routine.classList.remove('is-pinned', 'is-night');
      ingredients.classList.remove('is-pinned');
    };
  });
  media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.home-ingredient-item', { opacity: .5, y: 20 }, { opacity: 1, y: 0, stagger: .08, scrollTrigger: { trigger: '.home-ingredient-items', start: 'top 85%', once: true } });
  });
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true, signal });
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
if (document.readyState !== 'loading') init();


