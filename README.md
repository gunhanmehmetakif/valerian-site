# Valerian

Dağcı Doğal Ürünler için yaptığım site; canlı adres: https://valeriankozmetik.com.

Valerian ayak bakım ürünlerini tanıtan, Mehmet Akif Günhan tarafından geliştirilmiş statik web sitesi.

![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6) ![GSAP](https://img.shields.io/badge/GSAP-0AE448) ![nginx](https://img.shields.io/badge/nginx-009639)

![Ana sayfanın açılışı ve ürün sayfasına geçiş](docs/vitrin/acilis.gif)

![Valerian sitesi telefonda](docs/vitrin/kapak.jpg)

## Ne işe yarar

Sprey, jel ve bakım setinin içeriklerini, kullanım biçimlerini ve sık sorulan sorularını ziyaretçiye sunar. Sitede doğrudan satış yapılmaz; ürün sayfalarındaki bağlantılar Dağcı Doğal'ın mağazasına ve ilgili pazaryerlerine yönlendirir. Kullanım rehberi, videolar ve ürün bilgileri günlük ayak bakımı için bilgi verir.

## Özellikler

- Sprey (35 ml), jel (25 ml) ve set için ayrı ürün sayfaları
- Ürün içeriği, kullanım adımları ve uyarıların gösterimi
- Dağcı Doğal, Trendyol ve uygun ürünlerde Hepsiburada satış bağlantıları
- Kullanım rehberi, videolar, yorumlar ve sık sorulan sorular sayfaları
- Çerez tercihleriyle çalışan ölçüm: Consent Mode v2 varsayılanı ret; analitik onayı verilmeden GTM yüklenmez
- Sayfa görüntüleme, dış bağlantı ve video oynatma olaylarının ölçüm katmanına eklenmesi
- GitHub Actions ile günlük fiyat ve stok kontrolü; değişiklik varsa fiyat verisinin güncellenmesi
- GSAP ve ScrollTrigger ile sayfa içi geçiş ve kaydırma animasyonları
- Kozmetik ürün diline uygun içerik: tedavi iddiası kullanılmaz

## Ekran görüntüleri

### Ana sayfa

![Ana sayfa](docs/vitrin/anasayfa.png)

### Ürünler

![Ürünler](docs/vitrin/urunler.png)

### Nereden alınır

![Nereden alınır](docs/vitrin/nereden-alinir.png)

### Kullanım rehberi

![Kullanım rehberi](docs/vitrin/kullanim-rehberi.png)

### Sık sorulan sorular

![Sık sorulan sorular](docs/vitrin/sss.png)

### Telefonda

![Mobil görünüm](docs/vitrin/mobil.png)

<details>
<summary>Ham ekran görüntüleri</summary>

![Ham ana sayfa](docs/screenshots/1-anasayfa.png)
![Ham ürünler](docs/screenshots/2-urunler.png)
![Ham nereden alınır](docs/screenshots/3-nereden-alinir.png)
![Ham kullanım rehberi](docs/screenshots/4-kullanim-rehberi.png)
![Ham sık sorulan sorular](docs/screenshots/5-sss.png)
![Ham mobil ana sayfa](docs/screenshots/m1-anasayfa.png)
![Ham mobil ürünler](docs/screenshots/m2-urunler.png)
![Ham mobil sık sorulan sorular](docs/screenshots/m3-sss.png)

</details>

## Teknolojiler

- Astro 7 ile statik site ve TypeScript
- GSAP ve ScrollTrigger animasyonları
- `vanilla-cookieconsent` ile çerez tercihleri
- Astro sitemap entegrasyonu
- Docker içinde nginx ile statik dosya sunumu

## Kurulum

Node.js 22 ve npm gerekir.

```bash
npm ci
npm run dev
```

Geliştirme sunucusunun adresi terminalde gösterilir. Üretim çıktısı için `npm run build` komutu `dist/` klasörünü oluşturur.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Yerel geliştirme sunucusu |
| `npm run build` | Statik siteyi derleme |
| `npm run preview` | Derlenmiş siteyi yerelde önizleme |
| `npm run check` | Astro ve TypeScript denetimi |
| `npm run format:check` | Kaynak dosyaların biçimini denetleme |

## Proje yapısı

```text
src/pages/                  Sayfalar ve ürün rotaları
src/components/             Sayfa ve ortak arayüz bileşenleri
src/data/site.ts            Site, ürün ve satış kanalı verileri
src/data/icerik.ts          SSS, yorum ve diğer içerikler
src/data/fiyat.json         Derlemede kullanılan fiyat ve stok verisi
src/scripts/                Çerez onayı, ölçüm ve animasyonlar
scripts/fiyat-guncelle.mjs  Fiyat ve stok güncelleme betiği
.github/workflows/fiyat.yml Günlük otomatik güncelleme iş akışı
Dockerfile, nginx.conf      Statik sitenin sunumu
```

## Yayına alma

Dockerfile, Astro derlemesini Node.js 22 aşamasında üretir ve `dist/` çıktısını nginx ile sunar. Coolify yapılandırmasında `main` dalına push sonrasında dağıtım yapılır. GitHub Actions iş akışı her gün Dağcı Doğal ürün sayfalarındaki yapılandırılmış veriden fiyat ve stok okur; değişiklik olduğunda `src/data/fiyat.json` dosyasını `main` dalına işler. Güncel fiyat ve stok için satış kanalındaki bilgi esas alınır.

## Kullanım hakları

Kod portföy amacıyla paylaşılmıştır. Marka, logo, ürün görselleri, videolar ve metinler Dağcı Doğal Ürünler'e aittir; izinsiz kullanılamaz.
