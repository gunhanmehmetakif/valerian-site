import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Floating ingredient images drift at different speeds; products, labels and benefits enter with scrub.
// `strength` scales the parallax travel and the idle float (half on phones).
export function init(strength = 1): () => void {
  const section = document.querySelector<HTMLElement>('.home-fayda');
  if (!section) return () => {};
  const vis = section.querySelector<HTMLElement>('.home-fayda-vis')!;
  const copy = section.querySelector<HTMLElement>('.home-fayda-copy')!;

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.it', section).forEach((el) => {
      // products keep their place so the hand-off to the ingredients section can measure them
      if (el.hasAttribute('data-product')) return;
      const speed = Number(el.dataset.speed) * strength;
      const rot = Number(el.dataset.rot);
      gsap.fromTo(
        el,
        { y: -speed * 0.25, rotate: -rot * 0.4 },
        {
          y: speed * 0.25,
          rotate: rot * 0.4,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });

    // idle float runs on the inner wrapper, so it never fights the parallax or the entrance transforms
    const floats = gsap.utils.toArray<HTMLElement>('.it .fl', section).map((el, i) => {
      const product = !!el.closest('[data-product]');
      const dir = i % 2 ? 1 : -1;
      const amp = (product ? 7 : 10) * strength;
      return gsap.to(el, {
        y: dir * amp,
        x: -dir * amp * 0.4,
        rotation: dir * (product ? 0.8 : 2.5),
        duration: 4.2 + (i % 5) * 0.9,
        delay: -i * 0.7,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: true,
      });
    });
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => floats.forEach((t) => (self.isActive ? t.play() : t.pause())),
    });

    // products enter through their inner img so the lift does not fight the other transforms (desktop only)
    if (strength >= 1)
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

  return () => {
    ctx.revert();
    section.classList.remove('is-handoff');
  };
}
