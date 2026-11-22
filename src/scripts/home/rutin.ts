import gsap from 'gsap';

// The section is pinned and the step card changes in place.
export function init(): () => void {
  const routine = document.querySelector<HTMLElement>('.home-routine')!;
  const steps = [...routine.querySelectorAll<HTMLElement>('[data-routine-step]')];
  const dots = [...routine.querySelectorAll<HTMLElement>('.home-routine-dot')];
  const night = routine.querySelector<HTMLElement>('.home-routine-night')!;
  const spray = routine.querySelector<HTMLElement>('.home-routine-spray')!;
  const gel = routine.querySelector<HTMLElement>('.home-routine-gel')!;
  routine.classList.add('is-pinned');
  const routineLength = steps.length - 1 + 0.7;
  const routineTl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: routine,
      start: 'top top',
      end: () => `+=${Math.round(routineLength * 0.7 * window.innerHeight)}`,
      pin: true,
      scrub: 0.4,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => routine.classList.toggle('is-night', self.progress * routineLength >= 3.85),
    },
  });
  steps.slice(0, -1).forEach((step, i) => {
    const at = i + 0.7;
    routineTl
      .fromTo(step, { opacity: 1, y: 0 }, { opacity: 0, y: -22, duration: 0.3, immediateRender: false }, at)
      .fromTo(steps[i + 1], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.3 }, at)
      .fromTo(dots[i + 1], { opacity: 0.22 }, { opacity: 1, duration: 0.3 }, at);
  });
  routineTl
    .fromTo(
      spray,
      { opacity: 1, xPercent: 0, rotation: 0 },
      { opacity: 0, xPercent: -18, rotation: -10, duration: 0.6, immediateRender: false },
      3.5,
    )
    .fromTo(
      gel,
      { opacity: 0, xPercent: 18, rotation: 10 },
      { opacity: 1, xPercent: 0, rotation: 0, duration: 0.6 },
      3.5,
    )
    .to(night, { opacity: 1, duration: 0.6 }, 3.5)
    .to({}, { duration: 0.01 }, routineLength - 0.01);

  return () => routine.classList.remove('is-pinned', 'is-night');
}
