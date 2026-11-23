// Growing content lists: videos, reviews, FAQ, ingredient glossary, routine.
// Add an entry to a list and every page that shows it grows automatically.

export type Video = {
  id: string;
  baslik: string;
  aciklama: string;
  dosya: string;
  kapak: string;
  sure: string; // ISO 8601
  sureGorunen: string;
  yon: 'yatay' | 'dikey';
  genislik: number;
  yukseklik: number;
  yuklemeTarihi: string;
  urunler: string[]; // product slugs this video belongs to
};

export const videolar: Video[] = [
  {
    id: 'tanitim',
    baslik: 'Valerian tanıtım filmi',
    aciklama: 'Valerian ayak bakım spreyi ve jelini tanıtan 29 saniyelik animasyon film.',
    dosya: '/video/valerian-tanitim.mp4',
    kapak: '/video/valerian-tanitim.jpg',
    sure: 'PT29S',
    sureGorunen: '0:29',
    yon: 'yatay',
    genislik: 1280,
    yukseklik: 720,
    yuklemeTarihi: '2026-11-13',
    urunler: ['ayak-bakim-jeli', 'ayak-bakim-seti'],
  },
  {
    id: 'spor-sonrasi',
    baslik: 'Spor sonrası Valerian',
    aciklama: 'Antrenman dönüşü Valerian Ayak Bakım Spreyi kullanımını gösteren 17 saniyelik video.',
    dosya: '/video/valerian-spor-sonrasi.mp4',
    kapak: '/video/valerian-spor-sonrasi.jpg',
    sure: 'PT17S',
    sureGorunen: '0:17',
    yon: 'dikey',
    genislik: 720,
    yukseklik: 1280,
    yuklemeTarihi: '2026-11-13',
    urunler: ['ayak-bakim-spreyi', 'ayak-bakim-seti'],
  },
];

export const rakamlar = [
  { deger: 23, birim: 'yıl', aciklama: 'ürün deneyimi' },
  { deger: 2, birim: 'adım', aciklama: 'önce sprey, sonra jel' },
  { deger: 12, birim: 'içerik', aciklama: 'bitkisel öz ve yağ' },
];

// Brand-level ingredient glossary (source: product guide PDF; wording kept cosmetic).
export const icerikler = [
  { ad: 'Propolis', not: 'Arıların ürettiği doğal bir madde; temizlik ve koruyucu bakım yaklaşımında öne çıkar.' },
  {
    ad: 'Sarı sabır (aloe vera)',
    not: 'Nem verme, cildi yumuşatma ve rahatlık hissi için kozmetik bakımda yaygın kullanılır.',
  },
  {
    ad: 'Ardıç katranı',
    not: 'Geleneksel cilt ve ayak bakımında uzun yıllardır kullanılan yoğun karakterli bir hammadde.',
  },
  { ad: 'Aynısefa', not: 'Geleneksel bakımda hassas ve yıpranmış cilt görünümü için kullanılan bitkisel öz.' },
  { ad: 'Çörek otu yağı', not: 'Cildin yumuşaklık hissine ve koruyucu bakım rutinine katkı için.' },
  { ad: 'Defne tohumu yağı', not: 'Geleneksel ayak ve cilt bakımında tercih edilen bitkisel yağ.' },
  { ad: 'Kekik yağı', not: 'Keskin aromasıyla bilinir; ferahlık hissini destekler.' },
  { ad: 'Limon yağı', not: 'Canlandırıcı kokusu ve temiz his veren aromatik yapısı.' },
  { ad: 'Portakal yağı', not: 'Hoş koku ve ferahlık hissi veren aromatik yağ.' },
  { ad: 'Kayısı çekirdeği yağı', not: 'Cildi yumuşatma ve kuruluk görülen alanların bakımı için.' },
  { ad: 'Kına', not: 'Geleneksel bakım kültüründe uzun yıllardır kullanılan bitkisel bileşen.' },
  { ad: 'Mentol', not: 'Uygulama sonrası ferahlık hissi verir.' },
];

// Two-product routine (source: product guide PDF, "Genel kullanım sırası").
export const rutin = [
  {
    baslik: 'Temizleyin',
    metin: 'Ayaklarınızı ılık suyla yıkayın. Varsa kükürtlü sabun kullanabilirsiniz.',
    urun: null,
  },
  { baslik: 'İyice kurulayın', metin: 'Özellikle parmak aralarında nem bırakmamaya özen gösterin.', urun: null },
  {
    baslik: 'Spreyi uygulayın',
    metin: 'Valerian Spreyi bakım yapılacak bölgeye eşit şekilde püskürtün.',
    urun: 'sprey',
  },
  { baslik: '2–3 dakika bekleyin', metin: 'Spreyin bölgede yayılması için kısa bir süre bırakın.', urun: null },
  { baslik: 'Jeli sürün', metin: 'Valerian Jeli ince bir tabaka hâlinde sürün ve nazikçe yedirin.', urun: 'jel' },
  {
    baslik: 'Temiz çorap giyin',
    metin: 'Akşam uyguladıysanız temiz bir çorapla sabaha kadar bekletebilirsiniz.',
    urun: null,
  },
] as const;

export const rutinNotlari = [
  {
    baslik: 'Gece ya da gündüz',
    metin: 'Uygulamayı gece yapıp temiz çorapla bekletebilir ya da sabah evden çıkmadan önce yapabilirsiniz.',
  },
  {
    baslik: 'Ayakkabının içine de',
    metin:
      'Sprey, yardımcı kullanım olarak ayakkabının içine de sıkılabilir. Sonrasında ayakkabının kurumasını bekleyin.',
  },
  {
    baslik: 'Açık renkli kumaşlara dikkat',
    metin: 'Formülde kına bulunduğu için açık renkli tekstilde iz bırakabilir. Uygulamayı banyoda yapmanızı öneririz.',
  },
  {
    baslik: 'Gerçekçi beklenti',
    metin: 'Her cilt farklıdır; bazı kullanıcılar daha kısa, bazıları daha uzun sürede fark hisseder.',
  },
];

export const sabun = {
  ad: 'Kükürtlü sabun',
  metin:
    'Valerian markasına ait değildir; uygulama öncesi temizlikte tavsiye edilen yardımcı üründür. Bazı siparişlerde hediye olarak gönderilebilir.',
};

export type Soru = { soru: string; cevap: string };

export const sss: { kategori: string; sorular: Soru[] }[] = [
  {
    kategori: 'Kullanım',
    sorular: [
      {
        soru: 'Sprey ve jel hangi sırayla kullanılır?',
        cevap:
          'Temiz ve kuru bölgeye önce sprey uygulanır. Yaklaşık 2–3 dakika beklenir, ardından jel aynı bölgeye ince bir tabaka hâlinde sürülür.',
      },
      {
        soru: 'Günde kaç kez kullanabilirim?',
        cevap: 'Sprey gün içinde ihtiyaç duydukça tekrar edilebilir. Jel günde 1–2 kez uygulanabilir.',
      },
      {
        soru: 'Sabah mı akşam mı uygulamalıyım?',
        cevap:
          'İkisi de olur. Akşam uygulayıp temiz bir çorapla sabaha kadar bekletebilir ya da sabah evden çıkmadan önce uygulayabilirsiniz.',
      },
      {
        soru: 'Sprey ayakkabının içine sıkılır mı?',
        cevap:
          'Evet, yardımcı kullanım olarak ayakkabının içine sıkılabilir. Uygulamadan sonra ayakkabının kurumasını bekleyin.',
      },
      {
        soru: 'Uygulamadan önce ayaklarımı yıkamam gerekir mi?',
        cevap: 'Evet. Ürünler temiz ve tamamen kuru cilde uygulanır; özellikle parmak aralarını iyice kurulayın.',
      },
      {
        soru: 'Yalnızca sprey ya da yalnızca jel kullanabilir miyim?',
        cevap:
          'Kullanabilirsiniz. Sprey gün içinde hızlı uygulama için, jel masajla uygulanan bakım için tasarlanmıştır; birlikte kullanıldıklarında birbirini tamamlarlar.',
      },
      {
        soru: 'Ne kadar sürede fark ederim?',
        cevap:
          'Bu kişiden kişiye değişir. Bazı kullanıcılar daha kısa, bazıları daha uzun sürede fark hisseder; düzenli kullanım önemlidir.',
      },
    ],
  },
  {
    kategori: 'Ürün ve içerik',
    sorular: [
      {
        soru: 'Ürünlerin içinde neler var?',
        cevap:
          'Propolis, aloe vera, mentol, limon ve portakal yağı ile susam yağı gibi bitkisel içerikler; ayrıca Piroctone Olamine. Jelde bunlara ek olarak provitamin B5 bulunur.',
      },
      {
        soru: 'Sprey ile jel arasındaki fark nedir?',
        cevap:
          'Sprey sıvı formdadır; geniş alanlara ve parmak aralarına pratik uygulanır. Jel daha yoğundur; sürüldüğü bölgede kalıcı bir bakım tabakası oluşturur.',
      },
      {
        soru: 'Kokusu nasıl?',
        cevap: 'Mentol ve narenciye yağları nedeniyle ferah, narenciye ağırlıklı bir kokusu vardır.',
      },
      {
        soru: 'Leke bırakır mı?',
        cevap:
          'Formülde kına bulunduğu için açık renkli tekstilde iz bırakma ihtimali vardır. Uygulamayı banyoda yapmanızı ve ürün kuruduktan sonra çorap giymenizi öneririz.',
      },
      {
        soru: 'Kükürtlü sabun nedir, şart mı?',
        cevap:
          'Kükürtlü sabun Valerian markasına ait değildir; uygulama öncesi temizlik için tavsiye edilen yardımcı üründür. Şart değildir, bazı siparişlerde hediye olarak gönderilebilir.',
      },
      { soru: 'Ürünler nerede üretiliyor?', cevap: 'Valerian ürünleri Türkiye’de üretilir.' },
    ],
  },
  {
    kategori: 'Güvenli kullanım',
    sorular: [
      {
        soru: 'Kimler kullanmamalı?',
        cevap:
          'İçeriklerden herhangi birine alerjiniz varsa kullanmayın. Hamilelik, emzirme dönemi ve çocuklarda kullanım için hekiminize danışın.',
      },
      {
        soru: 'Açık yara üzerine uygulanır mı?',
        cevap:
          'Hayır. Ürünler yalnızca sağlam dış cilt yüzeyine uygulanır; açık, derin veya kanayan bölgelere uygulanmaz.',
      },
      {
        soru: 'Ciltte yanma ya da kızarıklık olursa ne yapmalıyım?',
        cevap: 'Uygulamayı sonlandırın ve bölgeyi suyla yıkayın. Şikâyet sürerse bir sağlık kuruluşuna başvurun.',
      },
      {
        soru: 'Hassas cildim var, nasıl başlamalıyım?',
        cevap:
          'Önce küçük bir alanda az miktarla deneyin. Göz ile temasından kaçının; ürünler harici kullanım içindir.',
      },
    ],
  },
  {
    kategori: 'Sipariş',
    sorular: [
      {
        soru: 'Valerian ürünlerini nereden alabilirim?',
        cevap:
          'Trendyol, Hepsiburada ve dagcidogal.com üzerinden sipariş verebilirsiniz. Güncel linkler “Nereden alınır” sayfasında.',
      },
      {
        soru: 'Bu siteden sipariş verebilir miyim?',
        cevap: 'Bu site tanıtım sitesidir; satış, satış kanallarımız üzerinden yapılır.',
      },
      {
        soru: 'Fiyat ve kargo bilgisi nerede?',
        cevap:
          'Fiyat, kampanya ve kargo koşulları satış kanalına göre değişir; güncel bilgi ilgili satış sayfasında yer alır.',
      },
      { soru: 'Size nasıl ulaşabilirim?', cevap: 'WhatsApp hattımızdan ya da Instagram hesabımızdan yazabilirsiniz.' },
    ],
  },
];

// Real Trendyol reviews taken from the owner's product guide (PDF, pages 17-21).
// Names are masked. Reviews describing medical outcomes are intentionally left out.
// Do NOT emit Review/AggregateRating structured data for these (third-party reviews).
export type Yorum = { ad: string; tarih: string; puan: number; metin: string; kaynak: string; one?: boolean };

export const yorumKaynak = {
  ad: 'Trendyol',
  url: 'https://www.trendyol.com/valerian/ayak-koku-ve-mantar-spreyi-propolis-aloe-vera-icerikli-bitkisel-ferahlik-p-624781327/yorumlar',
};

export const yorumlar: Yorum[] = [
  {
    ad: 'G** D.',
    tarih: '25 Ağustos 2026',
    puan: 5,
    kaynak: 'Trendyol',
    metin:
      'Bak ben influencer falan değilim. Yalan dolan palavra olmadan söyleyeyim. Kocamın geçmek bilmeyen ayak kokusu vardı, denenmedik şey kalmadı. Bu ürünü bir keşfettik, Allah razı olsun, ne ayak kokusu ne bir şey; mis gibi kokuyor ayakları artık.',
  },
  {
    ad: 'S** D**',
    tarih: '9 Mayıs 2025',
    puan: 5,
    kaynak: 'Trendyol',
    metin:
      'Satıcıya teşekkür ediyorum, hızlı kargo, güzel paketleme. Ürünü kullandıktan 1 hafta sonra yorum yapıyorum; kesinlikle alın, hele ki bu yaz aylarında.',
  },
  {
    ad: 'R** Ş**',
    tarih: '1 Kasım 2025',
    puan: 5,
    kaynak: 'Trendyol',
    one: true,
    metin: 'İşe yarıyor. Türlü ürün denedim, asla işe yaramamıştı; son bir umut aldım, kesinlikle etkili ve doğal.',
  },
  {
    ad: 'Ö** T**',
    tarih: '26 Şubat 2026',
    puan: 4,
    kaynak: 'Trendyol',
    metin: 'Beğendik, kardeşimin ayak kokusu yok oldu.',
  },
  {
    ad: 'S** Ç.',
    tarih: '8 Haziran 2024',
    puan: 5,
    kaynak: 'Trendyol',
    metin: 'Mükemmel bir şey. Eşim çok memnun; herkese övdüm ve aldırttım.',
  },
  {
    ad: '**** ****',
    tarih: '27 Nisan 2024',
    puan: 5,
    kaynak: 'Trendyol',
    one: true,
    metin:
      'Bu ürünü yıllar önce bir aktardan alıp kullanmıştım, çok memnun kalmıştım. Bu siparişimi de tanıdıklarım için aldım.',
  },
  {
    ad: 'Y** K**',
    tarih: '13 Nisan 2024',
    puan: 4,
    kaynak: 'Trendyol',
    metin: '10 numara, 5 yıldız bir ürün. Tavsiye ederim.',
  },
  {
    ad: 'Y** T**',
    tarih: '22 Kasım 2023',
    puan: 5,
    kaynak: 'Trendyol',
    metin: 'Babama ve abime de aldım. Çok fayda gördük.',
  },
  {
    ad: 'S** D**',
    tarih: '17 Kasım 2023',
    puan: 5,
    kaynak: 'Trendyol',
    metin: 'Hediye için teşekkür ederim. Ürün hızlı bir şekilde elime ulaştı, güzel bir ürün.',
  },
  {
    ad: '**** ****',
    tarih: '12 Kasım 2023',
    puan: 5,
    kaynak: 'Trendyol',
    metin: 'Gördüğüm en iyi ürün. İlk kullanımda süper ötesi, teşekkürler.',
  },
];

// Family group chat re-enactment on the home page. Messages appear as the section scrolls.
export type SohbetKisi = 'Ayşe' | 'Annem' | 'Babam';

export type SohbetOge =
  | { tur: 'ayrac'; metin: string }
  | { tur: 'mesaj'; kisi: SohbetKisi; metin: string; saat: string }
  | { tur: 'ben'; metin: string; saat: string }
  | { tur: 'foto'; kisi: SohbetKisi; metin: string; saat: string }
  | { tur: 'kart'; kisi: SohbetKisi; baslik: string; alt: string; metin: string; saat: string }
  | { tur: 'yaziyor' };

export const sohbet: SohbetOge[] = [
  { tur: 'ayrac', metin: 'Salı' },
  { tur: 'mesaj', kisi: 'Ayşe', metin: 'Eve girdim, antrede beni bir koku karşıladı.', saat: '19:02' },
  { tur: 'mesaj', kisi: 'Annem', metin: 'Kerem geldi.', saat: '19:02' },
  { tur: 'foto', kisi: 'Annem', metin: 'Ayakkabılar balkona çıkarıldı.', saat: '19:03' },
  { tur: 'mesaj', kisi: 'Babam', metin: 'Balkon kapısını da kapatın. Komşu da duydu.', saat: '19:04' },
  { tur: 'ben', metin: 'On iki saat ayaktaydım ama…', saat: '19:05' },
  { tur: 'yaziyor' },
  {
    tur: 'kart',
    kisi: 'Ayşe',
    baslik: 'Valerian Sprey + Jel',
    alt: 'Ayak bakım seti',
    metin: 'Sana bunu aldım. Sabah ayağa ve ayakkabının içine sprey, akşam jel.',
    saat: '19:07',
  },
  { tur: 'ben', metin: 'Tamam, bu akşam başlıyorum.', saat: '19:08' },
  { tur: 'ayrac', metin: 'Cumartesi' },
  { tur: 'mesaj', kisi: 'Annem', metin: 'Ayakkabılar içeri alındı.', saat: '11:20' },
  { tur: 'mesaj', kisi: 'Babam', metin: 'Balkon yine çamaşırların.', saat: '11:21' },
  { tur: 'mesaj', kisi: 'Ayşe', metin: 'Komşu da bugün bir şey duymadı 🙂', saat: '11:24' },
];

// Benefits next to the floating product scene on the home page.
export const faydalar = [
  {
    ikon: 'koku',
    baslik: 'Koku azalır',
    metin: 'Sprey, ayakta ve ayakkabıda oluşan kokuyu azaltmaya yardımcı olur. Ayakkabının içine de sıkılabilir.',
  },
  {
    ikon: 'ferahlik',
    baslik: 'Ferahlık hissi',
    metin: 'İçindeki mentol, uygulamadan sonra serin ve ferah bir his bırakır.',
  },
  {
    ikon: 'gece',
    baslik: 'Gece jel, sabah rahat',
    metin: 'Jel ince bir tabaka hâlinde sürülür; kuru görünümlü cildi nemlendirir ve yumuşatır.',
  },
] as const;
