# Valerian sitesi

Dağcı Doğal'ın Valerian ayak bakım ürünleri (sprey 35 ml, jel 25 ml, set) için tanıtım sitesi. Satış sitede yapılmaz, Trendyol, Hepsiburada ve dagcidogal.com'a yönlendirilir.

## Oturum başında
1. `docs/DURUM.md`: güncel durum, yarım iş, sıradaki adım. **İlk bu okunur.**
2. Gerektiğinde bölüm bölüm: `docs/PRD.md` (karar kaydı), `docs/BULGULAR.md`, `docs/IFADELER.md` (yasal ifade kuralları), `PRODUCT.md` (ürün ve marka özeti).

## Yapı
- Astro 7 statik site. `src/pages/` (15 sayfa), `src/components/`, `src/layouts/Base.astro`, `src/styles/global.css`.
- İçerik: `src/data/site.ts` (site ve ürünler), `src/data/icerik.ts` (video, yorum, SSS, içerikler, rutin). Sayfalar veriyi buradan okur.
- Ana sayfa animasyonu: `src/scripts/anasayfa.ts` (GSAP + ScrollTrigger, ClientRouter geçişlerinde temizlenir).
- Görseller: `src/assets/sahne/` (yeni tasarım, saydam WebP), `src/assets/urun/` (eski). Tasarım çalışma dosyaları: `tasarim/`. Örnek siteler: `örn/`.
- Komutlar: `npm run build`, `npx astro preview --port 4329`.
- Yayın: Dockerfile + nginx.conf → Coolify (`valerian-site`), `main`e push sonrası deploy. Push yalnız kullanıcı onayıyla.

## Kurallar
- Kozmetik ürün: tedavi, mantar, antibakteriyel gibi iddialar yasak. Her metin ve görsel `docs/IFADELER.md`'ye uyar. Uydurma yorum, fiyat ya da belge kullanılmaz.
- Kod işçisi Claude agent'larıdır (`gelistirici`, `arastirmaci`). Görsel üretimi GPT `gorselci` ile yapılır (kullanıcı kararı 2026-11-21).
- Animasyonlu bölümler ekrana tam sığar. Yazı ve düğmeler üst üste binmez. Telefonda sade sürüm kullanılır. Agent bitirmeden önce Playwright ekran görüntüsüyle (1280/1440/1920/390) kendisi kontrol eder.
