import gsap from 'gsap';

// Pointer parallax on the floating ingredients plus scroll drift; runs inside the pinned media query.
export function init(hero: HTMLElement, signal: AbortSignal): () => void {
  const floats = gsap.utils.toArray<HTMLElement>('.home-float');
  const stage = document.querySelector<HTMLElement>('[data-home-stage]');
  const xTo = floats.map((item) => gsap.quickTo(item, 'x', { duration: 0.8, ease: 'power2.out' }));
  const yTo = floats.map((item) => gsap.quickTo(item, 'y', { duration: 0.8, ease: 'power2.out' }));
  const move = (event: PointerEvent) => {
    const rect = stage!.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    floats.forEach((item, i) => {
      const depth = Number(item.dataset.depth) || 1;
      xTo[i](x * depth * 14);
      yTo[i](y * depth * 14);
    });
  };
  stage?.addEventListener('pointermove', move, { signal });
  stage?.addEventListener(
    'pointerleave',
    () =>
      floats.forEach((_, i) => {
        xTo[i](0);
        yTo[i](0);
      }),
    { signal },
  );
  gsap.to(floats, {
    yPercent: (_i, el: HTMLElement) => (Number(el.dataset.depth) || 1) * 14,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  return () => {};
}
