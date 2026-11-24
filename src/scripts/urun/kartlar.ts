import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Cards and steps appear one after another as they scroll into view (no pinning).
// Only items still below the fold are hidden up front, and every tween clears its inline styles when done.
export function init(): () => void {
  const items = gsap.utils.toArray<HTMLElement>('[data-u-card], [data-u-step]');
  const below = items.filter((item) => item.getBoundingClientRect().top > innerHeight * 0.92);
  if (!below.length) return () => {};
  gsap.set(below, { opacity: 0, y: 36 });
  const batches = ScrollTrigger.batch(below, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        overwrite: true,
        clearProps: 'opacity,transform',
      }),
  });
  return () => {
    batches.forEach((trigger) => trigger.kill());
    gsap.set(below, { clearProps: 'opacity,transform' });
  };
}
