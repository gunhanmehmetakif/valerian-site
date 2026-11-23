import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

type Mover = {
  from: HTMLElement;
  slot: HTMLElement;
  prod: HTMLElement;
  dx: number;
  dy: number;
  s0: number;
  r0: number;
  r1: number;
};

// The spray and gel slide from the benefits section into the ingredients section.
// Each copy in the ingredients section starts on top of its original (document coordinates) and eases to
// its slot as the scroll runs from the section entering the viewport to the pin start (phones: the slot settling).
// Measurements are cached on every ScrollTrigger refresh, so scroll updates never touch layout.
export function init(pinned: boolean): () => void {
  const fayda = document.querySelector<HTMLElement>('.home-fayda');
  const ingredients = document.querySelector<HTMLElement>('.home-ingredients');
  if (!fayda || !ingredients) return () => {};
  const movers: Mover[] = (['spray', 'gel'] as const).flatMap((key) => {
    const from = fayda.querySelector<HTMLElement>(`.it-${key}`);
    const slot = ingredients.querySelector<HTMLElement>(`.ic-${key}`);
    const prod = slot?.querySelector<HTMLElement>('.ic-prod');
    return from && slot && prod ? [{ from, slot, prod, dx: 0, dy: 0, s0: 1, r0: 0, r1: Number(prod.dataset.rot) }] : [];
  });
  if (!movers.length) return () => {};

  let progress = 0;

  const measure = () => {
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const sectionRect = ingredients.getBoundingClientRect();
    // the ingredients section follows the benefits section directly, so its document top is the benefits bottom
    const ingredientsTop = fayda.getBoundingClientRect().bottom + scrollY;
    movers.forEach((m) => {
      const a = m.from.getBoundingClientRect();
      const b = m.slot.getBoundingClientRect();
      m.dx = a.left + a.width / 2 + scrollX - (b.left + b.width / 2 + scrollX);
      m.dy = a.top + a.height / 2 + scrollY - (ingredientsTop + (b.top + b.height / 2 - sectionRect.top));
      m.s0 = m.from.offsetWidth / m.slot.offsetWidth;
      const rotate = parseFloat(getComputedStyle(m.from).rotate);
      m.r0 = Number.isFinite(rotate) ? rotate : 0;
    });
  };

  const apply = (p: number) => {
    progress = p;
    const k = 1 - p;
    fayda.classList.toggle('is-handoff', p > 0);
    movers.forEach((m) =>
      gsap.set(m.prod, {
        visibility: p > 0 ? 'visible' : 'hidden',
        x: m.dx * k,
        y: m.dy * k,
        scale: 1 + (m.s0 - 1) * k,
        rotation: m.r1 + (m.r0 - m.r1) * k,
      }),
    );
  };

  const onRefresh = () => {
    measure();
    apply(progress);
  };

  measure();
  const trigger = ScrollTrigger.create({
    trigger: ingredients,
    start: 'top bottom',
    end: pinned
      ? 'top top'
      : () =>
          `top+=${Math.round(movers[0].slot.getBoundingClientRect().top - ingredients.getBoundingClientRect().top)} 62%`,
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => apply(self.progress),
  });
  apply(trigger.progress);
  ScrollTrigger.addEventListener('refresh', onRefresh);

  return () => {
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    trigger.kill();
    fayda.classList.remove('is-handoff');
    movers.forEach((m) => gsap.set(m.prod, { clearProps: 'all' }));
  };
}
