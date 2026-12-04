# Ölçüm kurulumu (GTM + GA4)

Kod hazır: çerez bandı (`src/scripts/cerezOnay.ts`), olay modülü (`src/scripts/olcum.ts`). GTM kimliği boşken hiçbir şey yüklenmez. Ziyaretçi analitiğe "Kabul et" demeden GTM istenmez (Consent Mode v2, varsayılan hepsi `denied`).

## Kurulum durumu (2026-12-03)
- **GA4:** hesap "Valerian Kozmetik" (418355173) › mülk valeriankozmetik.com (567050225) › akış "Valerian web", ölçüm kimliği **G-J6HRJSYL0B**. Google hesabı: GTM ile aynı.
  - Veri paylaşımı 4 seçenek kapalı; saklama olay + kullanıcı 2 ay; Google sinyalleri kapalı; ayrıntılı konum/cihaz kapalı; reklam kişiselleştirme 0/307 bölge.
  - Geliştirilmiş ölçüm: giden tıklamalar kapalı (çift sayım), sayfa görüntüleme/geçmiş açık.
  - Özel boyutlar (olay kapsamı): olay_turu, kanal, urun, yer, video_id.
  - **Kalan:** `satin_al_tiklama` anahtar etkinlik (olay listede görününce yıldız; 24 saat). Search Console bağlantısı kuruldu (3.12, GSC alan adı mülkü valeriankozmetik.com → akış Valerian web; koleksiyon yayında).
- **GTM-53TXXQWL sürüm 5** (yayında):
  - `GA4 - Valerian`: Google Analytics etiketi, Initialization - All Pages. "Kullanıcı tarafından sağlanan veri" kapalı.
  - `GA4 olay - site etkileşimleri`: özel etkinlik `^(dis_baglanti|video_oynat|satin_al_panel_ac)$`, ad `{{Event}}`, parametreler olay_turu, kanal, urun, yer, video_id.
  - `GA4 olay - satin_al_tiklama`: `dis_baglanti` + `DLV - olay_turu` = satin_al; parametreler kanal, urun, yer.
  - İçe aktarma JSON'ları: `tasarim/gtm/` (birleştir).
- **Hata kaydı:** sürüm 2–4 yanlışlıkla KodBox mülküne (G-7W8GDTBSET) bağlıydı; sürüm 1 (boş) yeniden yayınlanıp durduruldu, sürüm 5'te düzeltildi. KodBox'a yalnız test ziyaretleri gitti. Ders: kimliği almadan önce mülk adını ve akış URL'sini kontrol et.
- Canlı test (Playwright, `navigator.webdriver` gizli): onaydan önce istek yok; sonra page_view, dis_baglanti, satin_al_tiklama → G-J6HRJSYL0B. Geçişte tek page_view.

## dataLayer olay sözlüğü
| Olay | Ne zaman | Alanlar |
| --- | --- | --- |
| `sayfa_goruntuleme` | İlk yükleme ve her sayfa geçişi | `page_location`, `page_path`, `page_title` |
| `dis_baglanti` | Dış bağlantıya veya e-postaya tıklama | `olay_turu`, `kanal`, `urun`, `yer`, `hedef_url` |
| `video_oynat` | Videonun ilk oynatılışı | `video_id` |
| `satin_al_panel_ac` | Telefonda alt çubuktan satın alma paneli açılınca | `urun` |

`olay_turu`: `satin_al` (satış kanalı, `rel=sponsored` ya da Mağazalar sayfası), `whatsapp`, `eposta`, `sosyal`, `dis_link`.
`kanal`: `kanalBilgi` anahtarından (`dagcidogal`, `trendyol`, `hepsiburada`), diğerlerinde host (ör. `instagram.com`), `whatsapp`, `eposta`.
`urun`: bağlantının `[data-urun]` atası, yoksa ürün sayfasının slug'ı.
`yer`: `[data-olcum-yer]` atası: `satin-al-paneli`, `alt-cubuk`, `urunler`, `ana-sayfa-kart`, `ana-sayfa-kanallar`, `capraz`, `rehber-sonu`, `magazalar`, `sss`, `yorumlar`, `footer`.

Yeni satış kanalı eklenince `site.ts` `kanalBilgi`'ye satır yeterli; `kanal` adı otomatik eşleşir.

## Çerezler
`cc_cookie` (6 ay, zorunlu), `_ga`, `_ga_<kimlik>` (2 yıl, analitik). Onay geri alınınca `_ga*` silinir ve `consent update denied` gönderilir. Çerez politikası sayfası bu listeyle uyumlu tutulmalı; reklam etiketi eklenirse pazarlama kategorisi ve politika güncellenir.
