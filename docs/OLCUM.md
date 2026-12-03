# Ölçüm kurulumu (GTM + GA4)

Kod hazır: çerez bandı (`src/scripts/cerezOnay.ts`), olay modülü (`src/scripts/olcum.ts`). GTM kimliği boşken hiçbir şey yüklenmez. Ziyaretçi analitiğe "Kabul et" demeden GTM istenmez (Consent Mode v2, varsayılan hepsi `denied`).

## Senin yapacakların
1. tagmanager.google.com'da **Web** kapsayıcısı aç. Kimliği (`GTM-XXXXXXX`) `src/data/site.ts` içindeki `olcum: { gtmId: '' }` alanına yaz. Başka yerde kimlik yok. Build + deploy (deploy öncesi `Base.astro` ikon `?v=N` artır).
2. **GA4 Google etiketi:** GA4 mülkü aç, ölçüm kimliğini (`G-...`) kullan. GTM'de etiket türü "Google etiketi", tetikleyici "Initialization - All Pages". Ayarlar: `send_page_view` = `false`. Etiketin Consent Overview'unda "Ek onay gerekli" aç, `analytics_storage` seç.
3. **Sayfa görüntüleme:** Tetikleyici "Özel etkinlik", olay adı `sayfa_goruntuleme`. Etiket: GA4 Etkinliği, ad `page_view`, parametreler `page_location` = `{{DLV - page_location}}`, `page_title` = `{{DLV - page_title}}` (Veri Katmanı Değişkeni olarak oluştur).
4. **Dış bağlantı:** Özel etkinlik `dis_baglanti` → GA4 Etkinliği `dis_baglanti`, parametreler `olay_turu`, `kanal`, `urun`, `yer` (hepsi veri katmanı değişkeni).
5. **Video ve panel:** Özel etkinlik `video_oynat` → GA4 `video_oynat` (`video_id`). Özel etkinlik `satin_al_panel_ac` → GA4 `satin_al_panel_ac` (`urun`).
6. **GA4 ayarları:** Yönetici > Özel tanımlar'da `olay_turu`, `kanal`, `urun`, `yer`, `video_id` özel boyut olarak ekle (olay kapsamı). Etkinlikler'de `dis_baglanti` için, `olay_turu` = `satin_al` koşuluyla ayrı bir etkinlik oluştur ve **anahtar etkinlik** işaretle. Veri saklama **14 ay**; **Google sinyalleri kapalı**.
7. **Test:** GTM "Önizleme" ile siteyi aç, çerez bandında Kabul et, etiketlerin tetiklendiğini gör. GA4 DebugView'da olayları kontrol et. Reddedince etiket tetiklenmemeli.
8. **Search Console:** GA4 > Yönetici > Ürün bağlantıları > Search Console bağlantısı.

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
