const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 901px)');

// Phone buy bar: appears once the buy panel has scrolled away (and not over the footer);
// tapping it opens a bottom sheet with the same channels.
export function init(signal: AbortSignal): () => void {
  const bar = document.querySelector<HTMLElement>('[data-u-bar]');
  const panel = document.querySelector<HTMLElement>('[data-u-panel]');
  const footer = document.querySelector<HTMLElement>('.site-footer');
  const opener = document.querySelector<HTMLButtonElement>('[data-u-bar-open]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-u-sheet]');
  if (!bar || !panel || !opener || !dialog) return () => {};

  let panelSeen = true;
  let footerSeen = false;
  const update = () => {
    const show = !panelSeen && !footerSeen;
    bar.classList.toggle('is-visible', show);
    bar.inert = !show;
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (target === panel) panelSeen = isIntersecting;
      else footerSeen = isIntersecting;
    });
    update();
  });
  observer.observe(panel);
  if (footer) observer.observe(footer);

  let closing = false;
  const finish = () => {
    closing = false;
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
  };
  const close = (immediate = false) => {
    if (!dialog.open || closing) return;
    if (immediate || reduce.matches) return finish();
    closing = true;
    dialog.classList.add('is-closing');
    dialog.addEventListener('animationend', finish, { once: true, signal });
    setTimeout(() => closing && finish(), 300);
  };
  opener.addEventListener(
    'click',
    () => {
      if (dialog.open) return;
      (window.dataLayer ??= []).push({ event: 'satin_al_panel_ac', urun: bar.dataset.urun ?? '' });
      closing = false;
      dialog.classList.remove('is-closing');
      dialog.showModal();
      opener.setAttribute('aria-expanded', 'true');
    },
    { signal },
  );
  dialog.querySelector('[data-u-sheet-close]')?.addEventListener('click', () => close(), { signal });
  dialog.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      close();
    },
    { signal },
  );
  // A tap on the backdrop (the dialog element itself) closes the sheet.
  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) close();
    },
    { signal },
  );
  dialog.addEventListener(
    'close',
    () => {
      opener.setAttribute('aria-expanded', 'false');
      opener.focus({ preventScroll: true });
    },
    { signal },
  );
  wide.addEventListener('change', (event) => event.matches && close(true), { signal });
  update();
  return () => {
    observer.disconnect();
    close(true);
  };
}
