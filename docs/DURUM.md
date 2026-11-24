# DURUM (güncelleme: 2026-11-24, oturum sonu)

## Ne
Valerian (Dağcı Doğal) ayak bakım ürünleri tanıtım sitesi. Satış yok, pazaryerlerine ve dagcidogal.com'a yönlendirme. Astro 7 statik. Canlı: https://valeriankozmetik.com (Coolify `valerian-site`, `main` push → deploy). `tasarim/`, `örn/`, `.impeccable/` repoya girmez.

## Yeni tasarıma geçen sayfalar (canlıda)
- Ana sayfa (2026-11-22/23), ürün sayfaları ×3 (`components/urun/`, c6393ff), 2026-11-24 akşam: **Ürünler** (`components/urunler/`, gündüz/gece bölünmüş sahne), **Nereden alınır** (`components/nereden/`, "Mağazalarımız": dagcidogal önde, diğer platformların mağaza sayfaları), **Kullanım rehberi** (`components/rehber/`, sticky sahne + 6 adım + bekleme halkası), **SSS** (`components/sss/`, arama + kategori + açılır sorular, "merak etmeyin" görseli). Header her sayfada krem.
- Rehber adım görselleri (2026-11-24, kullanıcı seçimi "D3" tarzı): GPT ile sade 3D, yukarıdan bakış, aynı ayak/el; `assets/sahne/adim-1..6.webp`. Eski SVG ikonlar (`RehberIkon`) ve sprey buğusu kaldırıldı; adım resimlerinden ürün sayfasına şişe uçuşu yok (normal geçiş).
- Ürün görseli geçişi: `scripts/gecisUrun.ts` (View Transitions). Ana sayfa, /urunler/, /kullanim-rehberi/ → ürün sayfası; kaynak = tıklanan yere en yakın görünür ürün görseli (`data-gecis-kapsam`/`data-gecis`).
- Doğrulama: build 15 sayfa, check 0 hata; 1440/390 ilk ekranlar ana oturumda bakıldı, diğer genişlikler agent'larda. Gerçek telefonda denenmedi.
- Plan artifact'ı: https://claude.ai/artifact/NJMszVPCZ2MKGDaxMG95Zd. Karşılaştırma sayfaları: ürünler https://claude.ai/artifact/81D1jQCSAwnVLSxzdvK9g7, 1. tur https://claude.ai/artifact/GaLdcTBQe89ztJtnmuJboY.

## Çalışma yöntemi (kullanıcı onaylı)
Her sayfa için iki öneri: biri SADE, biri ÖZGÜN; biri Claude `gelistirici`, biri GPT (`calistir.js --kim gpt --agent gelistirici`). Ortak görev `tasarim/sayfa-ornek/GOREV-ORTAK.md`, görseller `tasarim/sayfa-ornek/img/`. GPT sandbox'ta ekran görüntüsü alamıyor; ana oturum `file://` ile 1440/390 çekip artifact'ta karşılaştırma sunar, kullanıcı seçer, Claude `gelistirici` Astro'ya taşır. Paralel agent'lar `npm run build` çalıştırmaz (dist çakışır), `npx astro dev --port 434x` kullanır.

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
- Her deploy öncesi `Base.astro` ikon `?v=N` artırılır (şu an 6).
