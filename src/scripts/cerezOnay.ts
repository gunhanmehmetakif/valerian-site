import 'vanilla-cookieconsent/dist/cookieconsent.css';
import * as CookieConsent from 'vanilla-cookieconsent';
import { site } from '../data/site';

// Cookie banner + Google Tag Manager loader. GTM (gtm.js) is requested only after the visitor accepts
// analytics and only when site.olcum.gtmId is filled; the Consent Mode defaults live in Base.astro <head>.

let gtmLoaded = false;

function gtag(..._args: unknown[]) {
  // gtag must push the `arguments` object itself, GTM ignores plain arrays.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function grant() {
  gtag('consent', 'update', { analytics_storage: 'granted' });
  const id = site.olcum.gtmId.trim();
  if (!id || gtmLoaded) return;
  gtmLoaded = true;
  (window.dataLayer ??= []).push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

function deny() {
  gtag('consent', 'update', { analytics_storage: 'denied' });
}

// ClientRouter replaces <html> attributes on every swap, which drops the banner's state classes.
const keep = /^(show--|disable--|cc--)/;
let saved: string[] = [];
document.addEventListener('astro:before-swap', () => {
  saved = [...document.documentElement.classList].filter((name) => keep.test(name));
});
document.addEventListener('astro:after-swap', () => {
  saved.forEach((name) => document.documentElement.classList.add(name));
});

// The library binds data-cc buttons only once, so a delegated listener keeps the footer button working after swaps.
document.addEventListener('click', (event) => {
  if ((event.target as Element | null)?.closest?.('[data-cerez-tercih]')) CookieConsent.showPreferences();
});

// Without a GTM container there is nothing to consent to: no banner, no library start.
if (site.olcum.gtmId.trim()) start();

function start() {
  CookieConsent.run({
    root: '#cc-kok',
    cookie: { name: 'cc_cookie', expiresAfterDays: 182 },
    guiOptions: {
      consentModal: { layout: 'box', position: 'bottom right', equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        enabled: false,
        autoClear: { cookies: [{ name: /^_ga/ }] },
      },
    },
    onConsent: () => {
      if (CookieConsent.acceptedCategory('analytics')) grant();
    },
    onChange: () => {
      if (CookieConsent.acceptedCategory('analytics')) grant();
      else deny();
    },
    language: {
      default: 'tr',
      translations: {
        tr: {
          consentModal: {
            title: 'Çerezler',
            description:
              'Siteyi geliştirmek için analitik çerez kullanmak istiyoruz. Siz onay vermeden hiçbir analitik çerez kullanılmaz. <a href="/cerez-politikasi/" class="cc__link">Çerez politikası</a>',
            acceptAllBtn: 'Kabul et',
            acceptNecessaryBtn: 'Reddet',
            showPreferencesBtn: 'Tercihler',
          },
          preferencesModal: {
            title: 'Çerez tercihleri',
            acceptAllBtn: 'Kabul et',
            acceptNecessaryBtn: 'Reddet',
            savePreferencesBtn: 'Seçimi kaydet',
            closeIconLabel: 'Kapat',
            sections: [
              {
                title: 'Çerezler hakkında',
                description:
                  'Tercihinizi istediğiniz zaman bu pencereden değiştirebilirsiniz. Ayrıntı için <a href="/cerez-politikasi/" class="cc__link">çerez politikasına</a> bakın.',
              },
              {
                title: 'Zorunlu çerezler',
                description: 'Tercihinizi saklamak için gerekir. Kapatılamaz.',
                linkedCategory: 'necessary',
              },
              {
                title: 'Analitik çerezler',
                description:
                  'Sitenin nasıl kullanıldığını anonim olarak ölçmemize ve siteyi geliştirmemize yardımcı olur. Yalnız onayınızla çalışır.',
                linkedCategory: 'analytics',
              },
            ],
          },
        },
      },
    },
  });
}
