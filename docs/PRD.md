# PRD: Valerian tanıtım sitesi

## Amaç
Valerian ayak bakım ürünlerini kurumsal ve güvenilir biçimde tanıtmak, Google'da ürün aramalarında görünmek, ziyaretçiyi satış kanallarına yönlendirmek.

## Kullanıcı akışı
Ziyaretçi çoğunlukla telefonda; Google veya Instagram'dan gelir. Ürünü görür, videoyu izler, yorumlara bakar, en fazla iki dokunuşta satış kanalına gider. Ürün sayfalarında telefonda altta sabit "Satın al" çubuğu.

## Kapsam (1. aşama)
- Ana sayfa; Sprey, Jel, Set ürün sayfaları; Nereden alınır; Hakkımızda; İletişim; KVKK ve çerez sayfaları.
- İki video (tanıtım animasyonu, spor sonrası kullanım).
- Pazaryeri yorumları (adlar maskeli).
- SEO: benzersiz başlık/açıklama, canonical, sitemap, Organization / Product / FAQPage / VideoObject / BreadcrumbList işaretlemeleri.

## Kapsam dışı (şimdilik)
Sitede satış ve ödeme, üyelik, yönetim paneli, İngilizce sürüm, rehber yazıları (2. aşama).

## Hedef aramalar
"ayak bakım spreyi", "ayak bakım jeli", "ayak kokusu için sprey", "Valerian ayak spreyi", "Valerian ayak bakım jeli". Tek başına "valerian" hedef değil (kediotu ürünleriyle karışıyor).

## Tasarım
Ambalaj dünyası: yeşil #56A200 (sprey), mavi #34A6DD (jel), lacivert #17324F, beyaz zemin, gradyan yok. Fontlar: Bricolage Grotesque (başlık), Figtree (metin), Caveat (ambalajdaki el yazısı kelimeler). Akılda kalan öğe: ana sayfada iki renkli bölünmüş hero.

## Karar kaydı
- 2026-11-13: Satış sitede yapılmayacak, dış kanallara yönlendirilecek (kullanıcı).
- 2026-11-13: İlk taslak örnek veriyle kurulacak, gerçek veri geldikçe değiştirilecek (kullanıcı).
- 2026-11-13: Statik site, Astro 7 (ana oturum önerisi; kullanıcı itiraz etmedi).
- 2026-11-13: Ana alan adı önerisi `valeriankozmetik.com`; diğer üç alan adı 301 ile yönlenir. **Kullanıcı onayı bekliyor.**
- 2026-11-13: Metinlerde hastalık/tedavi çağrışımlı kelimeler (mantar, antifungal, antibakteriyel, kaşıntı vb.) kullanılmaz (ana oturum, mevzuat bulgusuna dayanarak).
- 2026-11-13: Yorumlar için Review/AggregateRating ve satış için Offer işaretlemesi yapılmaz (Google kuralı).
- 2026-11-14: SEO/pazarlama planı onaylandı; önce yorumlar ve tasarım dili, sonra kalanı (kullanıcı).
- 2026-11-14: "Mantar" aramaları hedeflenmez; ifade kuralları `docs/IFADELER.md` (ana oturum, mevzuat bulgusu 11).
- 2026-11-14: llms.txt eklenecek (kullanıcı; etkisi kanıtsız, bulgu 17).
- 2026-11-15: Barındırma Coolify (sunucu.mehmetakifgunhan.com), kod private GitHub reposu `gunhanmehmetakif/valerian-site`; Dockerfile (Node 22 build + nginx). `video-tanitim/` repoya girmez (kullanıcı).
- 2026-11-15: Ana alan adı `valeriankozmetik.com` (kullanıcı); DNS Cloudflare, www ana adrese yönlenir.
