// Single source of truth for site content.
// Fields marked `ornek: true` are placeholders and must be replaced with real data before launch.

export const site = {
  marka: 'Valerian',
  unvan: 'Valerian Kozmetik',
  sahip: 'Dağcı Doğal',
  url: 'https://valeriankozmetik.com',
  slogan: 'Ayaklarınıza günlük bakım, gün boyu ferahlık.',
  aciklama:
    'Valerian ayak bakım spreyi ve ayak bakım jeli: propolis, aloe vera ve mentol içeren, günlük kullanıma uygun ayak bakım ürünleri. Bir Dağcı Doğal markasıdır.',
  whatsapp: 'https://wa.me/905013778341',
  whatsappGorunen: '0501 377 83 41',
  // Legal owner of the brand (shown in the footer, contact page and Organization schema).
  sirket: {
    unvan: 'DAĞCI DOĞAL ÜRÜNLER GIDA SANAYİ TİCARET LTD. ŞTİ.',
    adres: 'Bağlarçeşme, Doğan Araslı Blv. 139 B, 34517 Esenyurt/İstanbul',
    sokak: 'Bağlarçeşme, Doğan Araslı Blv. 139 B',
    ilce: 'Esenyurt',
    il: 'İstanbul',
    postaKodu: '34517',
    telefon: '+905494502444',
    url: 'https://dagcidogal.com',
    sosyal: [
      'https://www.instagram.com/dagcidogal/',
      'https://www.youtube.com/@dagcidogal',
      'https://www.facebook.com/dagcidogalurunler',
      'https://tr.linkedin.com/company/dagcidogal',
    ],
  },
  // Single place for the Google Tag Manager container ID (GTM-XXXXXXX). While empty, GTM is never loaded.
  olcum: { gtmId: 'GTM-53TXXQWL' },
  sosyal: [
    { ad: 'Instagram', url: 'https://www.instagram.com/valeriankozmetik/' },
    { ad: 'Dağcı Doğal Instagram', url: 'https://www.instagram.com/dagcidogal/' },
    { ad: 'YouTube', url: 'https://www.youtube.com/@dagcidogal' },
    { ad: 'Facebook', url: 'https://www.facebook.com/dagcidogalurunler' },
    { ad: 'LinkedIn', url: 'https://tr.linkedin.com/company/dagcidogal' },
  ],
  hakkinda: [
    'Valerian, 2001 yılında 35 m²’lik bir dükkânda kurulan Dağcı Doğal’ın ayak bakım markasıdır.',
    'Kurucumuz Kemal Günhan’ın başlattığı iş bugün 250 m²’lik işletmede üretim ve paketleme yapıyor; ürünler dagcidogal.com ve pazaryerleri üzerinden satılıyor.',
  ],
};

export type Kanal = { ad: string; url: string; not?: string };

// Per-channel display info, keyed by channel name (Kanal.ad).
// New platform: drop its logo into src/assets/kanal/ and add one line here (logo = file name; omit for a text-only channel).
// `bizim` marks our own store (always listed first and featured); `sira` orders the others.
// `magaza` = our store page URL on that platform (used by /nereden-alinir/); channels without it are not listed there.
export type KanalBilgi = { logo?: string; bizim?: boolean; sira: number; magaza?: string };

export const kanalBilgi: Record<string, KanalBilgi> = {
  'dagcidogal.com': { logo: 'dagcidogal.webp', bizim: true, sira: 0, magaza: 'https://dagcidogal.com' },
  Trendyol: { logo: 'trendyol.svg', sira: 1 },
  Hepsiburada: { logo: 'hepsiburada.svg', sira: 2 },
};

// Own store first, then by `sira`; unknown channels go last in their given order.
export function siraliKanallar(kanallar: Kanal[]): Kanal[] {
  const rank = (k: Kanal) => (kanalBilgi[k.ad]?.bizim ? -1 : (kanalBilgi[k.ad]?.sira ?? 99));
  return [...kanallar].sort((a, b) => rank(a) - rank(b));
}

export type Urun = {
  slug: string;
  tema: 'sprey' | 'jel' | 'set';
  ad: string;
  kisaAd: string;
  elYazisi: string; // handwritten word from the packaging
  miktar: string;
  baslik: string; // <title>
  meta: string; // meta description
  ozet: string;
  paragraflar: string[];
  ozellikler: string[];
  icerik: { ad: string; not: string }[];
  kullanim: string[];
  kimler: string[];
  uyarilar: string[];
  kanallar: Kanal[];
  sss: { soru: string; cevap: string }[];
};

const ortakIcerik = {
  propolis: { ad: 'Propolis', not: 'Arıların ürettiği reçinemsi bitkisel madde.' },
  aloe: { ad: 'Aloe vera', not: 'Cilt bakım ürünlerinde yaygın kullanılan bitki özü.' },
  piroctone: { ad: 'Piroctone Olamine', not: 'Kozmetik bakım ürünlerinde kullanılan bileşen.' },
  susam: { ad: 'Susam yağı', not: 'Bitkisel yağ.' },
  mentol: { ad: 'Mentol', not: 'Uygulama sonrası ferahlık hissi verir.' },
  limon: { ad: 'Limon yağı', not: 'Narenciye kokusu.' },
  portakal: { ad: 'Portakal yağı', not: 'Narenciye kokusu.' },
  b5: { ad: 'Provitamin B5', not: 'Nemlendirici bakım ürünlerinde kullanılan bileşen.' },
};

export const urunler: Urun[] = [
  {
    slug: 'ayak-bakim-spreyi',
    tema: 'sprey',
    ad: 'Valerian Ayak Bakım Spreyi',
    kisaAd: 'Ayak Bakım Spreyi',
    elYazisi: 'sprey',
    miktar: '35 ml',
    baslik: 'Valerian Ayak Bakım Spreyi 35 ml | Propolis ve Aloe Vera',
    meta: 'Valerian Ayak Bakım Spreyi 35 ml: propolis, aloe vera, mentol ve narenciye yağları içeren, gün içinde pratik kullanılan ferahlatıcı ayak bakım spreyi.',
    ozet: 'Gün içinde birkaç saniyede uygulanan, mentol ve narenciye yağlarıyla ferahlık hissi veren sprey.',
    paragraflar: [
      'Valerian Ayak Bakım Spreyi, gün içinde pratik kullanım için geliştirilmiş sprey formda bir ayak bakım ürünüdür. Uzun süre ayakkabı kullanımı ve yoğun tempo, ayaklarda bakım ihtiyacı oluşturabilir.',
      'Sprey formu sayesinde günün farklı anlarında kolayca uygulanabilir. Ayak yüzeyi ve tırnak çevresine yönelik bakım rutini oluşturmak isteyenler için uygun bir alternatiftir.',
      'Mentol ve narenciye yağları içeren formülü ile uygulama sonrası ferah bir kullanım hissi sunar.',
    ],
    ozellikler: [
      'Sprey formda pratik kullanım',
      'Günlük kullanıma uygun yapı',
      'Ferahlatıcı kullanım hissi',
      'Ayak ve tırnak çevresine uygun bakım',
      'Taşınabilir, 35 ml',
      'Bitkisel içeriklerle hazırlanmış formül',
    ],
    icerik: [
      ortakIcerik.propolis,
      ortakIcerik.aloe,
      ortakIcerik.piroctone,
      ortakIcerik.susam,
      ortakIcerik.mentol,
      ortakIcerik.limon,
      ortakIcerik.portakal,
    ],
    kullanim: [
      'Ayaklarınızı yıkayıp kurulayın.',
      'Yaklaşık 10 cm mesafeden ayak yüzeyine ve tırnak çevresine püskürtün.',
      'Kurumasını bekleyin. Gün içinde ihtiyaç duydukça tekrarlayabilirsiniz.',
    ],
    kimler: [
      'Gün boyu kapalı ayakkabı giyenler',
      'Spor sonrası pratik bakım arayanlar',
      'Sprey form ürün tercih edenler',
    ],
    uyarilar: ['Harici kullanım içindir.', 'Göz ile temasından kaçınınız.'],
    kanallar: [
      {
        ad: 'Trendyol',
        url: 'https://www.trendyol.com/valerian/ayak-koku-ve-mantar-spreyi-propolis-aloe-vera-icerikli-bitkisel-ferahlik-p-624781327',
      },
      {
        ad: 'Hepsiburada',
        url: 'https://www.hepsiburada.com/valerian-ayak-bakim-spreyi-propolis-ve-aloe-vera-icerigi-ile-35-ml-hizli-etki-saglar-pm-HBC00003VCBY9',
      },
      {
        ad: 'dagcidogal.com',
        url: 'https://dagcidogal.com/valerian-ayak-spreyi-35-ml-ferahlatici-ayak-bakim-urunu-1',
      },
    ],
    sss: [
      {
        soru: 'Sprey ile jel birlikte kullanılabilir mi?',
        cevap:
          'Evet. Sprey gün içinde pratik uygulama için, jel ise masajla uygulanan bakım için tasarlanmıştır. İkisi set olarak da satılır.',
      },
      {
        soru: 'Çantada taşınır mı?',
        cevap: '35 ml’lik şişesi spor çantasına ve el çantasına sığar.',
      },
    ],
  },
  {
    slug: 'ayak-bakim-jeli',
    tema: 'jel',
    ad: 'Valerian Ayak Bakım Jeli',
    kisaAd: 'Ayak Bakım Jeli',
    elYazisi: 'jel',
    miktar: '25 ml',
    baslik: 'Valerian Ayak Bakım Jeli 25 ml | Provitamin B5 ve Aloe Vera',
    meta: 'Valerian Ayak Bakım Jeli 25 ml: propolis, aloe vera, provitamin B5 ve mentol içeren, masajla uygulanan nemlendirici ve ferahlatıcı ayak bakım jeli.',
    ozet: 'Topuk, taban, parmak araları ve tırnak çevresine masajla uygulanan, kolay yayılan bakım jeli.',
    paragraflar: [
      'Valerian Ayak Bakım Jeli, ayak bakım rutini oluşturmak isteyenler için bitkisel içeriklerle hazırlanmış bir üründür. Gün içinde uzun süre ayakkabı kullanımı ve yoğun tempo, ayaklarda bakım ihtiyacını artırabilir.',
      'Ayak yüzeyi ve tırnak çevresine yönelik bakım uygulamalarında tercih edilebilen bir alternatif sunar. Jel formu sayesinde cilde kolay yayılır ve pratik kullanım imkânı sağlar.',
      'Mentol ve bitkisel yağlar içeren yapısı ile uygulama sonrası ferah bir kullanım hissi sunar.',
    ],
    ozellikler: [
      'Jel formda bakım ürünü',
      'Günlük kullanıma uygun',
      'Nemlendirme amaçlı kullanım',
      'Ferahlatıcı kullanım hissi',
      'Kolay yayılır, pratik uygulanır',
      'Bitkisel içeriklerle hazırlanmış formül',
    ],
    icerik: [
      ortakIcerik.propolis,
      ortakIcerik.aloe,
      ortakIcerik.susam,
      ortakIcerik.b5,
      ortakIcerik.mentol,
      ortakIcerik.limon,
      ortakIcerik.portakal,
      ortakIcerik.piroctone,
    ],
    kullanim: [
      'Ayaklarınızı yıkayıp kurulayın.',
      'Jeli ayak tabanı, topuk, parmak araları ve tırnak çevresine nazikçe masaj yaparak sürün.',
      'Günde 1–2 kez uygulayabilirsiniz.',
    ],
    kimler: [
      'Günlük ayak bakım ürünü arayanlar',
      'Topuk ve taban için nemlendirici bakım isteyenler',
      'Ferahlatıcı bakım hissini tercih edenler',
    ],
    uyarilar: ['Harici kullanım içindir.', 'Göz ile temasından kaçınınız.'],
    kanallar: [
      {
        ad: 'Trendyol',
        url: 'https://www.trendyol.com/valerian/ayak-bakim-jeli-25-ml-ayak-kokusu-mantar-ve-tirnak-mantarina-karsi-bitkisel-bakim-destegi-p-639830276',
      },
      {
        ad: 'dagcidogal.com',
        url: 'https://dagcidogal.com/valerian-ayak-bakim-jeli-25-ml-nemlendirici-ayak-bakim-urunu-1',
      },
    ],
    sss: [
      {
        soru: 'Jel hangi bölgelere sürülür?',
        cevap: 'Ayak tabanı, topuk, parmak araları ve tırnak çevresine sürülebilir.',
      },
      {
        soru: 'Sprey ile farkı nedir?',
        cevap: 'Jel masajla uygulanır ve provitamin B5 içerir; sprey ise gün içinde hızlı uygulama içindir.',
      },
    ],
  },
  {
    slug: 'ayak-bakim-seti',
    tema: 'set',
    ad: 'Valerian Ayak Bakım Seti',
    kisaAd: 'Ayak Bakım Seti',
    elYazisi: 'set',
    miktar: 'Sprey 35 ml + Jel 25 ml',
    baslik: 'Valerian Ayak Bakım Seti | Sprey 35 ml + Jel 25 ml',
    meta: 'Valerian Ayak Bakım Seti, 35 ml sprey ve 25 ml jeli bir araya getirir; gün içinde pratik uygulama ve akşam masajla bakım için iki adımlı rutin sunar.',
    ozet: 'Gündüz sprey, akşam jel: iki ürün tek rutinde.',
    paragraflar: [
      'Set, Valerian Ayak Bakım Spreyi (35 ml) ile Valerian Ayak Bakım Jeli’ni (25 ml) bir araya getirir.',
      'Sprey gün içinde ve spor sonrası hızlı uygulama için, jel ise akşam masajla uygulanan bakım için kullanılabilir.',
    ],
    ozellikler: [
      'Sprey 35 ml ve jel 25 ml bir arada',
      'Gündüz ve akşam için iki adımlı rutin',
      'İki üründe de propolis, aloe vera ve mentol',
    ],
    icerik: [],
    kullanim: [
      'Gün içinde: temiz ve kuru ayağa spreyi yaklaşık 10 cm mesafeden püskürtün.',
      'Akşam: jeli taban, topuk, parmak araları ve tırnak çevresine masajla sürün.',
    ],
    kimler: ['İki ürünü birlikte denemek isteyenler', 'Hediye arayanlar'],
    uyarilar: ['Harici kullanım içindir.', 'Göz ile temasından kaçınınız.'],
    kanallar: [
      {
        ad: 'Trendyol',
        url: 'https://www.trendyol.com/valerian/el-ayak-tirnak-mantar-spreyi-ve-koku-kasinti-giderici-jel-p-259343043',
      },
      {
        ad: 'dagcidogal.com',
        url: 'https://dagcidogal.com/valerian-ayak-bakim-jeli-ve-spreyi-seti-gunluk-ayak-bakim-urunu-1',
      },
    ],
    sss: [],
  },
];
