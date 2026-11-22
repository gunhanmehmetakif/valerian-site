# DURUM (güncelleme: 2026-11-22)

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

## 2026-11-22 (akşam): yapı düzenleme + hata düzeltme (commit edilmedi)
- Kod yapısı bölündü (PRD karar kaydı): `styles/tokens|base|legacy|home.css`, `components/layout|home|ui|legacy/`, `scripts/home/`, `scripts/menu.ts`. Prettier + `astro check` (0 hata). Taşıma piksel karşılaştırmasıyla doğrulandı (15 sayfa × 390/1440, fark 0).
- Mobil menü `<dialog>` ile yeniden yazıldı (kaydırınca çökme, alt çubuğun üste binmesi, kaydırma kilidi, Esc düzeldi; her sayfada aynı krem tasarım). 390/360/820'de 12 senaryo testi geçti.
- Ana sayfa: rutin altındaki tekrar eden ürün kartları kaldırıldı (her genişlikte), içerik kartları telefonda düzeldi, set kartı taşması, SSS zemini, 44px dokunma alanları, footer tekrar cümlesi. `site.ts` çift init ve observer sızıntısı düzeldi.
- Açık: gerçek iPhone'da menü testi; değişiklikler commit/deploy bekliyor (kullanıcı onayı).

## Yarım kalan iş: "Bir günün hikâyesi" (Rutin bölümünün yerine)
Kullanıcı kararı 2026-11-22 (son): video ve mekân arka planı İPTAL. Saydam kesik ayak fotoğrafları sitenin krem zemininde yürür (yandan, soldan sağa, ayak ortada); kaydırmaya bağlı kare değişimi + hafif animasyon (saat, duraklar, zemin kararır, yağmur, ayakkabı belirir, şikâyet balonları, gerçek sprey görseli, "Bugün kimse bir şey demedi.").
- Deneme: `tasarim/hikaye-site/onizleme.html` (çalışıyor, ekran görüntüsüyle kontrol edildi, kullanıcı onayı bekliyor). Kareler `kareler/` (GPT, saydam PNG: y1-y4 yürüme, d1 ayakkabılı, d2 çoraplı, d3 çıplak, a1 ayakkabı çifti), `hazirla.py` hizalar → `kareler-hazir/*.webp`, `uret.py`+`calistir.sh` üretir.
- Yürüme 4 kare, biraz kesik; akıcılık için 8 kare olabilir. Eski Flow planı (`tasarim/hikaye/`) kullanılmıyor.

## Sıradaki
1. Kullanıcı `tasarim/hikaye-site/onizleme.html`'i onaylarsa: yürüme karelerini 8'e çıkar, gelistirici ile ana sayfanın Rutin bölümüne taşı.
2. Onaydan sonra `gelistirici` (Claude): Rutin bölümünü hikâyeye çevir (masaüstünde pin, ekrana tam sığar; mobilde dikey sahneler).
3. Telefonda İçerikler bölümü: yana kaydırmalı büyük kartlar. Ana sayfanın kalanını gözden geçir.
4. Ana sayfa onayı → ürün sayfaları → kalan 11 sayfa.
5. Lighthouse, gerçek telefon testi. Commit ve canlıya yayın yalnız kullanıcı onayıyla.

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
