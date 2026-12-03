# Valerian sitesi

Dağcı Doğal'ın Valerian ayak bakım ürünleri (sprey 35 ml, jel 25 ml, set) için tanıtım sitesi. Satış sitede yapılmaz, Trendyol, Hepsiburada ve dagcidogal.com'a yönlendirilir.

## Oturum başında
1. `docs/DURUM.md`: güncel durum, yarım iş, sıradaki adım. **İlk bu okunur.**
2. Gerektiğinde bölüm bölüm: `docs/PRD.md` (karar kaydı), `docs/BULGULAR.md`, `docs/IFADELER.md` (yasal ifade kuralları), `PRODUCT.md` (ürün ve marka özeti).

## Yapı
- Astro 7 statik site. `src/pages/` (15 sayfa), `src/layouts/Base.astro`.
- Bileşenler: `src/components/layout/` (Header, MobilMenu, Footer), `home/` (ana sayfa, Home*), sayfa başına klasör `urun/`, `urunler/`, `nereden/`, `rehber/`, `sss/`, `ui/` (ortak: Video, SSS, KanalDugmeleri, JsonLd, Ayakizi), `legacy/` (eski tasarım; sayfalar yenilendikçe silinir).
- Satış kanalları: `site.ts` `kanalBilgi` (logo, sıra, `bizim`, `magaza`) + `siraliKanallar()`; dagcidogal.com her yerde önde. Ürün görseli geçişi `src/scripts/gecisUrun.ts` (`data-gecis-kapsam` / `data-gecis`).
- Stil: `src/styles/tokens.css` (tek renk/ölçü takımı), `base.css`, `home.css` (ana sayfa ortakları), `legacy.css` (eski 14 sayfa). Bileşene ait stil bileşenin kendi `<style>` bloğunda; alt bileşen içine `:global()`.
- İçerik: `src/data/site.ts` (site ve ürünler), `src/data/icerik.ts` (video, yorum, SSS, içerikler, rutin). Sayfalar veriyi buradan okur.
- Script: `src/scripts/site.ts` (genel), `src/scripts/home/`, `urun/`, `urunler/`, `rehber/`, `sss/` (sayfa başına; `index.ts` ClientRouter geçişlerinde kurar/temizler; modül olmayan dosyaya `export {};` ekle, yoksa check'te global çakışma).
- Görseller: `src/assets/sahne/` (yeni tasarım, saydam WebP), `src/assets/urun/` (eski). Tasarım çalışma dosyaları: `tasarim/`. Örnek siteler: `örn/`.
- Komutlar: `npm run build`, `npm run check` (astro check), `npm run format`, `npx astro preview --port 4329`.
- Yayın: Dockerfile + nginx.conf → Coolify (`valerian-site`), `main`e push sonrası deploy. Push yalnız kullanıcı onayıyla.
- **Her deploy öncesi sürüm artırılır** (kullanıcı kararı 2026-11-24): `src/layouts/Base.astro`'daki ikon bağlantılarında `?v=N` sayısı bir artırılır (`/favicon.svg?v=N`, `/apple-touch-icon.png?v=N`), sonra build + push. Sebep: Cloudflare `public/` dosyalarını 4 saat önbellekte tutuyor, tarayıcı da favicon'u saklıyor; adres değişmezse yeni dosya görünmez. `public/`e sabit adla yeni dosya eklenirse onun bağlantısı da `?v=N` alır.

- **Otomatik fiyat** (2026-12-03): `.github/workflows/fiyat.yml` her gün dagcidogal.com'dan fiyat okur, değişirse `src/data/fiyat.json`'u bot olarak main'e commit eder. Push öncesi `git pull --rebase`. Fiyat elle değiştirilmez.
- **Ölçüm**: GTM yalnız çerez onayından sonra yüklenir (`src/scripts/cerezOnay.ts`, `olcum.ts`); kimlik `site.ts` `olcum.gtmId`. Olay sözlüğü `docs/OLCUM.md`.

## Kurallar
- Kozmetik ürün: tedavi, mantar, antibakteriyel gibi iddialar yasak. Her metin ve görsel `docs/IFADELER.md`'ye uyar. Uydurma yorum, fiyat ya da belge kullanılmaz.
- Kod işçisi Claude agent'larıdır (`gelistirici`, `arastirmaci`). Görsel üretimi GPT `gorselci` ile yapılır (kullanıcı kararı 2026-11-21). Sayfa tasarım önerileri (taslak HTML) Claude ve GPT'ye ayrı ayrı yaptırılır, Astro'ya taşıma Claude `gelistirici` ile (2026-11-24; yöntem DURUM'da).
- Animasyonlu bölümler ekrana tam sığar. Yazı ve düğmeler üst üste binmez. Telefonda sade sürüm kullanılır. Agent bitirmeden önce Playwright ekran görüntüsüyle (1280/1440/1920/390) kendisi kontrol eder.
