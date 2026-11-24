# DURUM (güncelleme: 2026-11-24)

## Ne
Valerian (Dağcı Doğal) ayak bakım ürünleri tanıtım sitesi. Satış yok, pazaryerlerine yönlendirme var. Astro 7 statik. Canlı: https://valeriankozmetik.com (Coolify `valerian-site`, `main` push → deploy). 2026-11-22 yeni ana sayfa canlıda (commit da9e32e); diğer 14 sayfa eski tasarımda. `tasarim/`, `örn/`, `.impeccable/` repoya girmez (.gitignore).

## Şu an: baştan yeniden tasarım (2026-11-21 başladı)
Kararlar PRD karar kaydında (2026-11-21, 2026-11-22). Örnek siteler `örn/` (Thornfield, Serene, the act, Tarragon, PanPan).
- Yön: krem zemin, dev serif "Valerian" kelimesi, önünde havada ürün, çevresinde uçuşan içerikler (aloe, petek, nane, limon, portakal, damla). GSAP + ScrollTrigger; telefonda sade, hareket azaltma açıksa animasyon kapalı.
- Yazı: Instrument Serif (başlık, latin-ext), Figtree (metin), Caveat (ambalaj el yazısı). Renk: krem #F4F0E8, lacivert #14283C, sprey yeşili #56A200, jel mavisi #34A6DD.
- Görseller `src/assets/sahne/`: GPT'nin gerçek fotoğraf referansıyla ürettiği şişe, tüp ve iki kutu (saydam) + 9 içerik parçası. Üretim görevleri `tasarim/gorsel-gorevleri/`.
- **Ana sayfa (canlıda)**: `src/pages/index.astro`, `src/scripts/anasayfa.ts`, `global.css` (`.home-*`), Header/Footer/Base. Hero: iki ürün birlikte (seçici yok, satış linki yok, ürün görseli ürün sayfasına tıklanır), metin ve düğmeler sahnenin altında. Rutin ve İçerikler masaüstünde pinli ve ekrana tam sığıyor. Telefonda pin yok.
- Doğrulama: build hatasız (15 sayfa). Agent'lar 1280/1440/1920/390/360'ta Playwright ekran görüntüsüyle kontrol etti. Kullanıcı hero ve rutini tarayıcıda gördü, beğendi, düzeltme istedi (yapıldı).
- Diğer 14 sayfa eski tasarımda (yalnız header ve footer yeni).

## 2026-11-22: yapı bölündü (styles/components/scripts), mobil menü `<dialog>`, ana sayfa düzeltmeleri. Canlıda.

## 2026-11-23: Ana sayfa 2. bölümü yenilendi (commit edilmedi)
Kullanıcı kararı (PRD): Rutin ve "Bir günün hikâyesi" iptal. Hero'dan sonra `HomeSohbet` ("Evin grubu": CSS sticky sohbet penceresi, kaydırdıkça mesaj; veri `icerik.ts` `sohbet`) + `HomeFayda` ("Ne işe yarar": ürün, uçuşan içerikler, üç fayda; veri `faydalar`). Script `scripts/home/sohbet.ts`, `fayda.ts`; `HomeRutin`/`rutin.ts` silindi (`rutin` verisi kullanım rehberi için duruyor). Önce telefon, buton yok. Önizleme dosyaları `tasarim/bolum2/` (onizleme.html eski A/C/D, onizleme-2.html seçilen).
- Doğrulama: build (15 sayfa) ve check 0 hata; 360/390/1280/1440/1920 + hareket azaltma ekran görüntüsü kontrolü.
- Canlıda (9c8606d). Ardından: Fayda ürünleri büyüdü + idle float, İçerikler iki ürünlü + ürün rozetleri (site.ts'ten), Fayda→İçerikler ürün geçişi (`scripts/home/gecis.ts`).
- Açık: gerçek telefonda sticky/adres çubuğu ve geçiş testi.

## 2026-11-24: Ürün sayfası yeni tasarımda (canlıya alındı)
Plan artifact'ı: https://claude.ai/artifact/NJMszVPCZ2MKGDaxMG95Zd (kalan sayfalar, sıra, örnek tasarımlar, açık kararlar). `[slug].astro` + `components/urun/*` + `scripts/urun/*`; kanal kaydı `site.ts` (`kanalBilgi`, dagcidogal önde); `Base.astro` productBar yerine `slot="bottom"`; ana sayfa→ürün paylaşılan görsel geçişi `scripts/gecisUrun.ts`. Ekran görüntüleri `tasarim/urun-sayfasi/`, `tasarim/urun-gecis/`.
- Bilinen: telefonda karttan gelip geri dönünce görsel önce hero'ya iner, sonra sayfa karta atlar; masaüstünde karttan geri dönünce sayfa en üstte açılır. `legacy.css` `.mobile-buy` kuralları artık kullanılmıyor.
- Açık kararlar (artifact "Kararlar"): platform listesi ve linkleri, ürünler gündüz/gece düzeni, SSS sohbet görünümü, WhatsApp konuları, "23 yıl", 404 esprisi. Ana sayfa ürün kartı "Satın al" hâlâ Trendyol'a gidiyor.

## Sıradaki
1. Gerçek telefonda 2. bölüm ve geçiş testi; gerekirse ince ayar.
2. Telefonda İçerikler bölümü: yana kaydırmalı büyük kartlar. Ana sayfanın kalanını gözden geçir.
3. Sıradaki adım: Ürünler + Nereden alınır (plan adım 2), sonra kalan sayfalar planın sırasıyla.
4. Lighthouse, gerçek telefon testi. Commit ve canlıya yayın yalnız kullanıcı onayıyla.

## Çalışma düzeni (bu proje)
- Kod ve araştırma işçisi **Claude agent'ları** (kota.js'ye bakılmaz). Görsel üretimi GPT `gorselci` (`calistir.js --agent gorselci`).
- Önizleme: `npm run build`, sonra `npx astro preview --port 4329`. Bu ortamda preview bazen çıktı vermeden kapanıyor; yedek: `node tasarim/serve.cjs` (dist'i 4329'da sunar).
- Ekran görüntüsü: geçici klasörde `npm i playwright-core`; Chrome `C:/Program Files/Google/Chrome/Application/chrome.exe`; örnek `tasarim/shot.cjs`. Agent'lar görevi bitirmeden kendi ekran görüntülerine bakıp kontrol eder.

## Kullanıcıdan beklenenler (eski, hâlâ açık)
INCI listesi, telefon teyidi (0501 377 83 41 / 0549 450 24 44), resmî unvan ve adres, GMP/TİTCK belgeleri, jel ve set için Hepsiburada linkleri.

## Bilinen sorunlar
- Hero'daki dev "Valerian" kelimesi açık yeşil (#D3E1C0); kullanıcı koyusunu isterse etiket yerleşimi değişmeli.
- Sprey şişesi görselinin yan küçük yazısı anlamsız harfler (GPT).
- Videolarda GMP yazısı ve "1 Haftada" ifadesi (eski risk). www yönlendirmesi 302.
