const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 901px)');
let controller: AbortController | undefined;

export function initMenu() {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  const dialog = document.querySelector<HTMLDialogElement>('[data-menu-dialog]');
  const opener = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!dialog || !opener) return;
  let closing = false;

  // Match the dialog's top row to the live header so the logo does not jump.
  const syncTop = () => {
    const inner = document.querySelector<HTMLElement>('[data-header] .header-inner');
    const img = document.querySelector<HTMLElement>('[data-header] .logo img');
    if (inner) dialog.style.setProperty('--menu-top-h', `${inner.getBoundingClientRect().height}px`);
    if (img) dialog.style.setProperty('--menu-logo-h', `${img.getBoundingClientRect().height}px`);
  };
  const open = () => {
    if (dialog.open) return;
    syncTop();
    closing = false;
    dialog.classList.remove('is-closing');
    dialog.showModal();
    opener.setAttribute('aria-expanded', 'true');
  };
  const finish = () => {
    closing = false;
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
    opener.setAttribute('aria-expanded', 'false');
  };
  const close = (immediate = false) => {
    if (!dialog.open || closing) return;
    if (immediate || reduce.matches) return finish();
    closing = true;
    dialog.classList.add('is-closing');
    dialog.addEventListener('animationend', finish, { once: true, signal });
    setTimeout(() => closing && finish(), 260);
  };

  opener.addEventListener('click', open, { signal });
  dialog.querySelector('[data-menu-close]')?.addEventListener('click', () => close(), { signal });
  dialog.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      close();
    },
    { signal },
  );
  dialog.addEventListener(
    'click',
    (event) => {
      if ((event.target as HTMLElement).closest('a')) close(true);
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
  desktop.addEventListener('change', (event) => event.matches && close(true), { signal });
  document.addEventListener('astro:before-swap', () => close(true), { signal });
}
