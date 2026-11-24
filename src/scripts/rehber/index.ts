// Sequenced stage of the usage guide: the step that crosses the middle of the viewport becomes the active one.
// Without JS (or before this runs) every step is fully visible and the stage is not used.
let observer: IntersectionObserver | undefined;
let flow: HTMLElement | null = null;

function cleanup() {
  observer?.disconnect();
  observer = undefined;
  flow?.removeAttribute('data-ready');
  flow = null;
}

function init() {
  cleanup();
  flow = document.querySelector<HTMLElement>('[data-r-flow]');
  if (!flow) return;
  const steps = [...flow.querySelectorAll<HTMLElement>('[data-r-step]')];
  const scenes = [...flow.querySelectorAll<HTMLElement>('[data-r-scene]')];
  const dots = [...flow.querySelectorAll<HTMLElement>('[data-r-dot]')];
  const stage = flow.querySelector<HTMLElement>('[data-r-stage]');
  const num = flow.querySelector<HTMLElement>('[data-r-num]');
  const of = flow.querySelector<HTMLElement>('[data-r-of]');
  if (!steps.length || !stage) return;

  let current = -1;
  const set = (i: number) => {
    if (i === current) return;
    current = i;
    steps.forEach((el, k) => el.classList.toggle('is-on', k === i));
    scenes.forEach((el, k) => el.classList.toggle('is-on', k === i));
    dots.forEach((el, k) => el.classList.toggle('is-on', k === i));
    stage.dataset.u = steps[i].dataset.u ?? 'none';
    if (num) num.textContent = String(i + 1).padStart(2, '0');
    if (of) of.textContent = `Adım ${i + 1} / ${steps.length}`;
  };

  flow.setAttribute('data-ready', '');
  set(0);
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) set(steps.indexOf(entry.target as HTMLElement));
      });
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  steps.forEach((el) => observer!.observe(el));
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
