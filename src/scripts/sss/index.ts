// /sss/: live search over the question list (Turkish-aware, highlights matches, opens the first 3),
// plus active-category tracking for the sticky chips. Without JS every question stays visible.
export {};

let controller: AbortController | undefined;
let observer: IntersectionObserver | undefined;

function cleanup() {
  controller?.abort();
  observer?.disconnect();
  controller = undefined;
  observer = undefined;
}

// Lowercase with Turkish rules and drop combining marks (1:1 length for Turkish letters, so indexes align).
const norm = (s: string) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '');

function escape(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function highlight(text: string, words: string[]) {
  if (!words.length) return escape(text);
  const low = norm(text);
  if (low.length !== text.length) return escape(text);
  const marks = new Array<number>(text.length).fill(0);
  for (const word of words) {
    let from = 0;
    let at: number;
    while ((at = low.indexOf(word, from)) > -1) {
      marks.fill(1, at, at + word.length);
      from = at + word.length;
    }
  }
  let out = '';
  let i = 0;
  while (i < text.length) {
    let j = i;
    while (j < text.length && marks[j] === marks[i]) j++;
    const part = escape(text.slice(i, j));
    out += marks[i] ? `<mark>${part}</mark>` : part;
    i = j;
  }
  return out;
}

function init() {
  cleanup();
  const input = document.querySelector<HTMLInputElement>('[data-ss-input]');
  if (!input) return;
  controller = new AbortController();
  const { signal } = controller;

  const form = document.querySelector<HTMLFormElement>('[data-ss-form]')!;
  const clear = document.querySelector<HTMLButtonElement>('[data-ss-temizle]')!;
  const status = document.querySelector<HTMLElement>('[data-ss-durum]')!;
  const empty = document.querySelector<HTMLElement>('[data-ss-yok]')!;
  const cats = [...document.querySelectorAll<HTMLElement>('[data-ss-kat]')];
  const chips = [...document.querySelectorAll<HTMLAnchorElement>('[data-ss-cip]')];
  const items = [...document.querySelectorAll<HTMLDetailsElement>('[data-ss-q]')].map((el) => {
    const title = el.querySelector<HTMLElement>('[data-ss-baslik]')!;
    const answer = el.querySelector<HTMLElement>('[data-ss-cevap]')!;
    return { el, title, answer, ts: title.textContent ?? '', ta: answer.textContent ?? '' };
  });
  const idle = status.dataset.varsayilan ?? '';

  const run = () => {
    const raw = input.value.trim();
    const words = norm(raw).split(/\s+/).filter(Boolean);
    let shown = 0;
    clear.hidden = !raw;
    for (const item of items) {
      const hay = norm(`${item.ts} ${item.ta}`);
      const ok = words.every((w) => hay.includes(w));
      item.el.hidden = !ok;
      item.title.innerHTML = highlight(item.ts, ok ? words : []);
      item.answer.innerHTML = highlight(item.ta, ok ? words : []);
      if (ok) shown++;
      item.el.open = words.length > 0 && ok && shown <= 3;
    }
    for (const cat of cats) cat.hidden = !cat.querySelector('[data-ss-q]:not([hidden])');
    for (const chip of chips) chip.style.display = document.getElementById(chip.dataset.ssCip!)?.hidden ? 'none' : '';
    empty.hidden = !(words.length && !shown);
    status.textContent = words.length ? (shown ? `${shown} sonuç bulundu` : 'Sonuç yok') : idle;
  };

  input.addEventListener('input', run, { signal });
  form.addEventListener('submit', (event) => event.preventDefault(), { signal });
  clear.addEventListener(
    'click',
    () => {
      input.value = '';
      run();
      input.focus();
    },
    { signal },
  );

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const chip of chips) chip.classList.toggle('on', chip.dataset.ssCip === entry.target.id);
        }
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    cats.forEach((cat) => observer!.observe(cat));
  }
}

document.addEventListener('astro:before-swap', cleanup);
document.addEventListener('astro:page-load', init);
