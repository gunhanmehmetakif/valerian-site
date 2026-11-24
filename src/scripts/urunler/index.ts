// /urunler/: on desktop (>= 900px, hover devices) the hovered or focused half widens through `--split`,
// the other fades. Phones get the stacked layout with no interaction.

type Hedef = 'gunduz' | 'gece';

const wide = matchMedia('(min-width: 900px)');
const hoverable = matchMedia('(hover: hover)');
let controller: AbortController | undefined;
let cleanups: Array<() => void> = [];

function cleanup() {
  controller?.abort();
  cleanups.forEach((fn) => fn());
  controller = undefined;
  cleanups = [];
}

function init() {
  cleanup();
  const stage = document.querySelector<HTMLElement>('[data-ur-stage]');
  if (!stage) return;
  controller = new AbortController();
  const { signal } = controller;

  const targets = new Map<Hedef, HTMLElement>();
  for (const key of ['gunduz', 'gece'] as const) {
    const el = stage.querySelector<HTMLElement>(`[data-ur-hedef="${key}"]`);
    if (el) targets.set(key, el);
  }

  let hovered: Hedef | null = null;

  const render = () => {
    const focus = wide.matches ? hovered : null;
    if (wide.matches) stage.style.setProperty('--split', focus === 'gunduz' ? '57%' : focus === 'gece' ? '43%' : '50%');
    else stage.style.removeProperty('--split');
    stage.classList.toggle('focus-day', focus === 'gunduz');
    stage.classList.toggle('focus-night', focus === 'gece');
    targets.forEach((el, key) => el.classList.toggle('hot', focus === key));
  };

  targets.forEach((el, key) => {
    const enter = () => {
      if (!wide.matches || !hoverable.matches) return;
      hovered = key;
      render();
    };
    el.addEventListener('mouseenter', enter, { signal });
    el.addEventListener('focusin', enter, { signal });
  });
  const leave = () => {
    hovered = null;
    render();
  };
  stage.addEventListener('mouseleave', leave, { signal });
  stage.addEventListener('focusout', (event) => !stage.contains(event.relatedTarget as Node | null) && leave(), {
    signal,
  });
  wide.addEventListener('change', render, { signal });

  cleanups.push(() => {
    stage.style.removeProperty('--split');
    stage.classList.remove('focus-day', 'focus-night');
    targets.forEach((el) => el.classList.remove('hot'));
  });
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
if (document.readyState !== 'loading') init();

export {};
