import { kanalBilgi } from '../data/site';

// Measurement events pushed to window.dataLayer (see docs/OLCUM.md). Nothing is sent anywhere
// unless GTM was loaded after cookie consent (src/scripts/cerezOnay.ts).

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

function push(data: Record<string, unknown>) {
  (window.dataLayer ??= []).push(data);
}

// Page views: astro:page-load fires on the first load and after every ClientRouter navigation.
document.addEventListener('astro:page-load', () => {
  push({
    event: 'sayfa_goruntuleme',
    page_location: location.href,
    page_path: location.pathname,
    page_title: document.title,
  });
});

const socialHosts = ['instagram.com', 'youtube.com', 'youtu.be', 'facebook.com', 'linkedin.com'];
const hostOf = (url: URL) => url.hostname.replace(/^www\./, '');

// Channel key from kanalBilgi: 'Trendyol' -> 'trendyol', 'dagcidogal.com' -> 'dagcidogal'.
const channelKeys = Object.keys(kanalBilgi).map((ad) => ({ ad, key: ad.toLowerCase().replace(/\.[a-z]+$/, '') }));
function channelOf(host: string) {
  return channelKeys.find(({ key }) => host === key || host.startsWith(`${key}.`) || host.includes(`.${key}.`))?.key;
}

function productOf(link: Element) {
  const fromAttr = link.closest<HTMLElement>('[data-urun]')?.dataset.urun;
  if (fromAttr) return fromAttr;
  const first = location.pathname.split('/').filter(Boolean)[0] ?? '';
  return first.startsWith('ayak-bakim-') ? first : '';
}

// One delegated listener for the whole session (the module runs once, ClientRouter swaps the body only).
document.addEventListener('click', (event) => {
  const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!link) return;
  let url: URL;
  try {
    url = new URL(link.href, location.href);
  } catch {
    return;
  }
  const place = link.closest<HTMLElement>('[data-olcum-yer]')?.dataset.olcumYer ?? '';
  const base = { urun: productOf(link), yer: place, hedef_url: link.href };

  if (url.protocol === 'mailto:') {
    push({ event: 'dis_baglanti', olay_turu: 'eposta', kanal: 'eposta', ...base });
    return;
  }
  if (!/^https?:$/.test(url.protocol) || url.origin === location.origin) return;

  const host = hostOf(url);
  const channel = channelOf(host);
  let type = 'dis_link';
  let kanal = channel ?? host;
  if (host === 'wa.me' || host.endsWith('whatsapp.com')) {
    type = 'whatsapp';
    kanal = 'whatsapp';
  } else if (channel && (/\bsponsored\b/.test(link.rel) || place === 'magazalar')) {
    type = 'satin_al';
  } else if (!channel && socialHosts.some((s) => host === s || host.endsWith(`.${s}`))) {
    type = 'sosyal';
  }
  push({ event: 'dis_baglanti', olay_turu: type, kanal, ...base });
});

// First play of each video; `play` does not bubble, so listen in the capture phase.
const played = new WeakSet<EventTarget>();
document.addEventListener(
  'play',
  (event) => {
    const video = event.target as HTMLVideoElement | null;
    if (!(video instanceof HTMLVideoElement) || played.has(video)) return;
    played.add(video);
    push({ event: 'video_oynat', video_id: video.dataset.videoId ?? '' });
  },
  true,
);
