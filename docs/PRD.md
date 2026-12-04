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
- 2026-11-21: Baştan yeniden tasarım (kullanıcı). Yön: dev yazı + havada ürün + uçuşan içerikler, içerik bölümlerinde doğa sahnesi (örnekler `örn/`). Animasyon: masaüstünde zengin (GSAP, kaydırmaya bağlı), telefonda sade, hareket azaltma ayarında kapalı. Görsel: ürün gerçek kalır; şişe/tüp/kutu ayrı görselleri GPT'ye gerçek fotoğraf referansıyla, etiket bozulmadan üretilir, kullanıcı onayından sonra kullanılır. Sıra: önce ana sayfa, onaydan sonra diğer sayfalar.
- 2026-11-22: Hero tanıtım içindir, satış linki yok; ürün görselleri ürün sayfasına tıklanır. Sprey/jel/set seçici kaldırıldı, hero'da iki ürün birlikte (kullanıcı).
- 2026-11-22: Rutin bölümü "bir günün hikâyesi"ne dönüşür: bütün gün ayakkabıda kalan ayak → ayakkabıdan koku → Valerian sprey + jel → gün boyu ferahlık. Spor sahnesi yok. Görsel: yüzü olan ayak maskotları (yorgun/kokan ↔ mutlu/ferah), hastalık belirtisi yok. Mobilde dikey kaydırmalı sahneler (kullanıcı).
- 2026-11-22: Pinlenen bölümler ekrana tam sığar, içerik yerinde değişir (kullanıcı). Bu projede kod işçisi Claude agent'ları, görsel GPT (kullanıcı).
- 2026-11-22: "Bir günün hikâyesi" maskotsuz ve gerçekçi olur (kullanıcı): kamera yer seviyesinde, yalnız diz altı görünür. Ayakkabı giyilir, gün boyu yürünür, akşam çıkarılır, kadraj dışından şikâyet balonları gelir, Valerian sprey + jel, ertesi gün "Bugün kimse bir şey demedi." Yöntem: GPT fotogerçekçi kareler + kaydırmaya bağlı geçiş (video değil). Şikâyetler dolaylı ve esprili ("Bu koku nereden geliyor?", "Cam açalım mı biraz?"), kişiye hitap yok. Maskot fikri iptal.
- 2026-11-22: Kod yapısı yeniden düzenlendi (kullanıcı onayı): stiller `tokens/base/legacy/home.css` + bileşen içi scoped `<style>`; bileşenler `layout/`, `home/`, `ui/`, `legacy/`; ana sayfa animasyonu `scripts/home/` modülleri. Prettier + `astro check` eklendi. Eski sayfalar yenilendikçe `legacy.css` ve `components/legacy/` küçülür.
- 2026-11-22: Mobil menü native `<dialog>` ile tam ekran, her sayfada aynı krem tasarım. Rutin altındaki tekrar eden ürün kartları telefonda kaldırıldı (kullanıcı onayı).
- 2026-11-23: Ana sayfa 2. bölümü (kullanıcı): Rutin ve "Bir günün hikâyesi" iptal. Yerine "Evin grubu" (aile mesaj grubu canlandırması, kaydırdıkça mesaj gelir, "Canlandırmadır." notu) + "Ne işe yarar" (ürün + uçuşan içerikler + üç fayda; içerik çipleri yok, ayrıntı İçerikler bölümünde). Buton yok, yalnız kaydırmaya bağlı animasyon; önce telefon. Önizleme `tasarim/bolum2/onizleme-2.html`.
- 2026-11-24: Favicon (kullanıcı seçimi G2b): krem daire, gerçek logodaki dalga + V, turkuaz #12A0C2. GPT çizdi, düz renkli vektöre çevrildi (`public/favicon.svg`). Telefon için `public/apple-touch-icon.png` (180 px). Eski lacivert ayak izi ikonunun yerine.
- 2026-11-24: Kalan sayfaların yeni tasarım planı (artifact https://claude.ai/artifact/NJMszVPCZ2MKGDaxMG95Zd, sürüm 2). Kullanıcı: bazı taslaklar "çok klasik", daha özgün düzen. Sıra: ürün sayfası → ürünler/nereden alınır → rehber → SSS/videolar/yorumlar → hakkımızda/iletişim → yasal/404 → legacy temizliği.
- 2026-11-24: Satın alma düzeni (kullanıcı): ürünler birçok platformda satılıyor, liste büyüyecek. dagcidogal.com (kendi sitemiz) her yerde ilk ve öne çıkan ("Önerilen", lacivert kart); diğerleri logolarıyla ızgarada. Kanal kaydı `site.ts` `kanalBilgi` + `siraliKanallar()`.
- 2026-11-24: Ürün sayfası yeni tasarımda (kullanıcı onayı): tek ürünlük sahne (dev el yazısı ad tam görünür, telefonda 4 büyük içerik parçası), satın al paneli, telefonda alt "Satın al" çubuğu + alttan açılan liste. Ana sayfadan ürün sayfasına ürün görseli kayarak geçer (View Transitions; isim tıklama anında verilir, `scripts/gecisUrun.ts`).
- 2026-11-24: Ürünler sayfası (kullanıcı seçimi, 4 öneri arasından): "Gündüz ve gece" bölünmüş sahne; ürün görseli/adı/İncele ürün sayfasına kayarak geçer. "Sabah / Akşam / İkisi de" seçim şeridi eklendi, sonra kullanıcı "saçma" dedi, kaldırıldı.
- 2026-11-24: Kalan sayfalar için yöntem (kullanıcı): her sayfaya bir SADE bir ÖZGÜN öneri, Claude ve GPT ayrı ayrı; artifact'ta karşılaştırma, kullanıcı seçer. "Bazen sadelik de iyidir."
- 2026-11-24: Nereden alınır (kullanıcı): ürün bazlı değil, bütün satış kanallarımızdaki mağazalarımız linkleriyle ("Mağazalarımız"); ürün bazlı linkler ürün sayfalarında. Kullanım rehberi: özgün öneri (sticky sahne), hero'daki çip ve adım listesi kaldırıldı, ürün görselleri ürün sayfasına geçişli. SSS: sade öneri + özgün önerinin üst görseli (soru işareti, sprey, "merak etmeyin").
- 2026-11-24: Header her sayfada krem zemin (kullanıcı: beyaz header tutarsız).
- 2026-12-03: Reklam şimdilik yok (kullanıcı). Öncelik marka araması: "valerian" aramasında site bağlantılarıyla üstte çıkmak, bilgi paneli sinyalleri (WebSite/Organization/Brand işaretlemesi, tutarlı profiller, sameAs). Plan: https://claude.ai/artifact/EYmPTCeJ5i9nAzTHsDKkZq
- 2026-12-03: Ölçüm yapısı (kullanıcı): tek Google Tag Manager kapsayıcısı, GA4 onun içinden; çerez bandı vanilla-cookieconsent 3.3.0, Kabul/Reddet/Tercihler eşit; Consent Mode v2 basic, GTM yalnız analitik onayından sonra yüklenir. GTM kimliği en son bağlanacak. Umami gerekmez.
- 2026-12-03: Fiyat dagcidogal.com ürün sayfasındaki JSON-LD'den günlük otomatik okunacak, ürün sayfasında görünür + Product Offer (kullanıcı). Mekanizma onaylandı: GitHub Actions günlük 06:17, değişince bot main'e commit atar.
- 2026-12-03: Video sitemap ve video izleme sayfaları şimdilik yok, Videolar sayfası yenilenirken (kullanıcı).
- 2026-12-03: Yapay zekâ botları (kullanıcı, öneri kabul): arama/kullanıcı botlarına izin (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot…), eğitim botları engelli (Cloudflare yönetilen robots bloğu). Rehber yazıları şimdi başlar (kullanıcı, öneri kabul); konu listesi plan artifact'ında.
- 2026-12-03: Riskli pazaryeri yorumları (kesin sonuç, "en iyi", sağlık çağrışımı) metni değiştirilmeden listeden çıkarılır (ana oturum, IFADELER).
- 2026-12-03: Şirket bilgisi (kullanıcı): unvan DAĞCI DOĞAL ÜRÜNLER GIDA SANAYİ TİCARET LTD. ŞTİ., adres Esenyurt; alt bilgi, İletişim, KVKK ve Organization şemasında (parentOrganization). Sitedeki WhatsApp 0501 377 83 41 kalır; 0549 450 24 44 yalnız şemada şirket telefonu. Örnek e-posta kaldırıldı. valeriankozmetik Instagram gerçek. GTM-53TXXQWL bağlandı; telefonda bant açıkken alt çubuk gizlenir.
- 2026-12-03: GTM'yi Claude tarayıcı eklentisiyle kurdu ve yayınladı (kullanıcı isteği). GA4 G-J6HRJSYL0B (Valerian mülkü; ilk bağlanan G-7W8GDTBSET KodBox'undu, düzeltildi; kullanıcı: KodBox tarafında temizlik gerekmez). "Kullanıcı tarafından sağlanan veri" kapalı, GA hesap bağlantısı eklenmedi. GA4 verisi resmî Google Analytics MCP'si ile okunacak (kullanıcı bağlar).
- 2026-12-03: GA4 için ayrı "Valerian Kozmetik" hesabı (kullanıcı kararı; şartları Claude kabul etti). Saklama 2 ay (kullanıcı). Paylaşım/sinyal/ayrıntılı konum/reklam kişiselleştirme kapalı. Satın al = ayrı `satin_al_tiklama` olayı + anahtar etkinlik; giden tıklamalar kapalı.
