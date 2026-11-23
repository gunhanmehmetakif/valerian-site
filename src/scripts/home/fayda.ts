import gsap from 'gsap';

// Floating ingredient images drift at different speeds; products, labels and benefits enter with scrub.
// `strength` scales the parallax travel (half on phones).
export function init(strength = 1): () => void {
  const section = document.querySelector<HTMLElement>('.home-fayda');
  if (!section) return () => {};
  const vis = section.querySelector<HTMLElement>('.home-fayda-vis')!;
  const copy = section.querySelector<HTMLElement>('.home-fayda-copy')!;

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.it', section).forEach((el) => {
      const speed = Number(el.dataset.speed) * strength;
      const rot = Number(el.dataset.rot);
      gsap.fromTo(
        el,
        { y: -speed * 0.6, rotate: -rot * 0.5 },
        {
          y: speed * 0.6,
          rotate: rot * 0.5,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });
    // products enter through their inner img so the lift does not fight the parallax transform
    gsap.from(section.querySelectorAll('.it[data-product] img'), {
      autoAlpha: 0,
      y: 80,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: { trigger: vis, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
    });
    gsap.from(section.querySelectorAll('.lbl'), {
      autoAlpha: 0,
      x: -16,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: vis, start: 'top 60%', end: 'top 20%', scrub: 0.6 },
    });
    gsap.from('.home-fayda-copy > *, .ben li', {
      autoAlpha: 0,
      y: 30,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: copy, start: 'top 85%', end: 'top 30%', scrub: 0.6 },
    });
  }, section);

  return () => ctx.revert();
}
