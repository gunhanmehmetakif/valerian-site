const reduce = matchMedia('(prefers-reduced-motion: reduce)');
function init() {
  document.documentElement.classList.toggle('js', !reduce.matches);
  const header = document.querySelector<HTMLElement>('[data-header]');
  const onScroll = () => header?.classList.toggle('is-compact', scrollY > 20);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true, signal: controller.signal });
  if (reduce.matches) return;
  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('is-visible');
      observer.unobserve(target);
    });
  }, { threshold: .12 });
  document.querySelectorAll('[data-belir]').forEach((item, index) => {
    (item as HTMLElement).style.transitionDelay = `${index % 4 * 70}ms`;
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
  document.querySelectorAll('[data-count]').forEach((item) => counters.observe(item));
  const visual = document.querySelector<HTMLElement>('[data-routine-visual]');
  const steps = document.querySelectorAll<HTMLElement>('[data-routine-step]');
  if (visual && steps.length) {
    const routineObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        steps.forEach((step) => step.classList.toggle('is-active', step === target));
        const product = (target as HTMLElement).dataset.product;
        if (product) visual.dataset.active = product;
      });
    }, { rootMargin: '-30% 0px -45% 0px' });
    steps.forEach((item) => routineObserver.observe(item));
  }
  if (matchMedia('(hover: hover)').matches) {
    const art = document.querySelector<HTMLElement>('.hero-art');
    art?.addEventListener('pointermove', (event) => {
      const box = art.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      art.querySelectorAll<HTMLElement>('[data-parallax]').forEach((item, index) => {
        item.style.translate = `${x * (index ? -12 : 12)}px ${y * (index ? -12 : 12)}px`;
      });
    }, { signal: controller.signal });
    art?.addEventListener('pointerleave', () => art.querySelectorAll<HTMLElement>('[data-parallax]').forEach((item) => item.style.translate = ''), { signal: controller.signal });
  }
}
let controller = new AbortController();
document.addEventListener('astro:page-load', () => { controller.abort(); controller = new AbortController(); init(); });
if (document.readyState !== 'loading') init();
