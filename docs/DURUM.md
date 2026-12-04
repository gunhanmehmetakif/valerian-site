# DURUM (güncelleme: 2026-12-03)

## Ne
Valerian (Dağcı Doğal) ayak bakım ürünleri tanıtım sitesi. Satış yok, pazaryerlerine ve dagcidogal.com'a yönlendirme. Astro 7 statik. Canlı: https://valeriankozmetik.com (Coolify `valerian-site`, `main` push → deploy). `tasarim/`, `örn/`, `.impeccable/` repoya girmez.

## 2026-12-03: SEO, ölçüm, fiyat (canlıda, 45d764a)
- SEO/ölçüm planı: https://claude.ai/artifact/EYmPTCeJ5i9nAzTHsDKkZq (sürüm 2). Reklam şimdilik yok; öncelik marka araması + bilgi paneli sinyalleri.
- Search Console: sitemap gönderildi, başarılı, 12 sayfa. Kullanıcı URL denetiminden dizine ekleme istiyor. Video sitemap / izleme sayfaları Videolar yenilenirken (kullanıcı: "videolar kalsın").
- Ölçüm: GTM + vanilla-cookieconsent (Consent Mode v2 basic). Kimlik GTM-53TXXQWL bağlı (2026-12-03); bant canlıda, GTM yalnız Kabul et sonrası yüklenir. GA4 Valerian mülkü G-J6HRJSYL0B, GTM sürüm 5 yayında, canlıda doğrulandı (ayrıntı `docs/OLCUM.md`). GSC bağlı. Kalan: satin_al_tiklama anahtar etkinlik (olay GA4 listesine düşünce, ~24 saat). Otomatik tarayıcı (webdriver) bandı görmez, testte `navigator.webdriver` gizlenir.
- Fiyat: `src/data/fiyat.json`, `scripts/fiyat-guncelle.mjs`, `.github/workflows/fiyat.yml` (her gün 06:17 TR). Fiyat değişince bot main'e commit atar → deploy. Push öncesi `git pull --rebase`.

## Sıradaki (SEO/ölçüm)
1. **GA4 anahtar etkinlik:** GA4 › Yönetici › Etkinlikler › Son etkinlikler'de `satin_al_tiklama` görününce yıldızla (hesap Valerian Kozmetik › valeriankozmetik.com; mülk adını önce oku). GA MCP kurulu (2026-12-04, salt okunur, `analytics-mcp` user scope, Cloud projesi `ga-mcp-11598`); Valerian mülkü `properties/567050225`, kodbox mülküyle karıştırma.
2. Marka bilgi paneli: "Valerian, Dağcı Doğal'ın ayak bakım markasıdır" cümlesi (Hakkımızda). Şirket bilgisi/schema/Instagram canlıda (1957bd1).
3. Kalan teknik: http→https 301 (Cloudflare 307), www 302, AI bot ayarı (karar bekliyor), Lighthouse.
4. KVKK aydınlatma metni ve çerez politikası kurumsal dille yeniden yazıldı, "taslak" notu kaldırıldı (2026-12-04, kullanıcı kararı). Hukukçu okuması hâlâ önerilir. KVKK başvurusu için e-posta/KEP adresi yok, yalnız posta adresi yazılı. Rehber yazıları (karar bekliyor).

## Yeni tasarım (canlıda)
Ana sayfa, ürün ×3, Ürünler, Nereden alınır, Kullanım rehberi, SSS (2026-11-22/24). Ürün görseli geçişi `scripts/gecisUrun.ts`. Tasarım planı https://claude.ai/artifact/NJMszVPCZ2MKGDaxMG95Zd. Gerçek telefonda denenmedi.

## Çalışma yöntemi
Sayfa başına SADE + ÖZGÜN öneri (Claude ve GPT), artifact karşılaştırması, kullanıcı seçer, Claude `gelistirici` taşır. Ortak görev `tasarim/sayfa-ornek/GOREV-ORTAK.md`. Paralel agent build çalıştırmaz.

## Sıradaki
1. **2. tur:** Videolar, Yorumlar, Hakkımızda, İletişim için yukarıdaki yöntemle 8 öneri (sayfa başına sade+özgün). Planda konuşulan fikirler: Videolar "sinema salonu", Yorumlar büyük alıntı, Hakkımızda ölçekli 35 m²→250 m², İletişim WhatsApp penceresi (zorunlu değil).
2. **3. tur:** KVKK, Çerez, 404 (tek sade öneri yeter). Sonra `components/legacy/` ve `legacy.css` silinir (`.mobile-buy` artık kullanılmıyor).
3. Lighthouse ve gerçek telefon testi.

## Kullanıcıdan beklenenler
- **Trendyol ve Hepsiburada mağaza sayfası linkleri** (ve başka platformlar). `site.ts` `kanalBilgi[...].magaza`; boşken Nereden alınır'da görünmez.
- INCI listesi, telefon teyidi (0501 377 83 41 / 0549 450 24 44), resmî unvan ve adres, GMP/TİTCK belgeleri, jel ve set için Hepsiburada ürün linkleri. Hakkımızda "23 yıl" rakamı (2001'den 25 yıl).

## Bilinen sorunlar
- Geri tuşu: telefonda karttan gelip dönünce görsel önce üste iner sonra sayfa atlar; masaüstünde /'a dönünce en üstte açılır.
- Ürünler sayfasında set kartı kutu görseli (geçişte kutu→şişe). 1280×800'de ürünler yarılarındaki düğmeler ilk ekran sınırında.
- Ana sayfa ürün kartı "Satın al" hâlâ Trendyol'a gidiyor (kanallar[0]).
- Eski sayfalar (videolar, yorumlar, hakkımızda, iletişim, kvkk, çerez, 404) beyaz gövde; header krem olduğu için hafif fark.
- Sprey şişesi görselindeki küçük yazı anlamsız (GPT). Videolarda GMP yazısı ve "1 Haftada" (eski risk). www yönlendirmesi 302.

## Ortam
- Önizleme: `npm run build`, sonra `node tasarim/serve.cjs` (dist'i 4329'da sunar; `astro preview` bazen kapanıyor).
- Ekran görüntüsü: geçici klasörde `npm i playwright-core`, Chrome `C:/Program Files/Google/Chrome/Application/chrome.exe`, örnek `tasarim/shot.cjs`.
- Her deploy öncesi `Base.astro` ikon `?v=N` artırılır (şu an 9). Bot fiyat commit'lerinde artırılmaz (public/ değişmiyor).
