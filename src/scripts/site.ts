import { initMenu } from './menu';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let controller = new AbortController();
let observers: IntersectionObserver[] = [];

// Items inside a horizontally scrolling rail must not wait for a reveal.
function inHorizontalRail(item: Element) {
  for (let el = item.parentElement; el && el !== document.body; el = el.parentElement) {
    const { overflowX } = getComputedStyle(el);
    if ((overflowX === 'auto' || overflowX === 'scroll') && el.scrollWidth > el.clientWidth) return true;
  }
  return false;
}

function init() {
  observers.forEach((observer) => observer.disconnect());
  observers = [];
  document.documentElement.classList.toggle('js', !reduce.matches);
  const header = document.querySelector<HTMLElement>('[data-header]');
  const onScroll = () => header?.classList.toggle('is-compact', scrollY > 20);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true, signal: controller.signal });
  if (reduce.matches) return;
  const reveal = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target);
      });
    },
    { threshold: 0.12 },
  );
  observers.push(reveal);
  document.querySelectorAll('[data-belir]').forEach((item, index) => {
    if (inHorizontalRail(item)) {
      item.classList.add('is-visible');
      return;
    }
    (item as HTMLElement).style.transitionDelay = `${(index % 4) * 70}ms`;
    reveal.observe(item);
  });
  const counters = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      const end = Number((target as HTMLElement).dataset.count);
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min(1, (now - start) / 1000);
        target.textContent = String(Math.round(end * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(target);
    });
  });
  observers.push(counters);
  document.querySelectorAll('[data-count]').forEach((item) => counters.observe(item));
  const visual = document.querySelector<HTMLElement>('[data-routine-visual]');
  const steps = document.querySelectorAll<HTMLElement>('[data-routine-step]');
  if (visual && steps.length) {
    const routineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          steps.forEach((step) => step.classList.toggle('is-active', step === target));
          const product = (target as HTMLElement).dataset.product;
          if (product) visual.dataset.active = product;
        });
      },
      { rootMargin: '-30% 0px -45% 0px' },
    );
    observers.push(routineObserver);
    steps.forEach((item) => routineObserver.observe(item));
  }
}
document.addEventListener('astro:page-load', () => {
  controller.abort();
  controller = new AbortController();
  init();
  initMenu();
});
