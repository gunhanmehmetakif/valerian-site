# DURUM (güncelleme: 2026-11-15)

## Ne
Valerian (Dağcı Doğal markası) ayak bakım ürünleri için tanıtım sitesi. Satış sitede yok; ziyaretçi pazaryerlerine ve dagcidogal.com'a yönlendirilir. Astro 7 statik site.

## Şu an
- İkinci tasarım turu bitti (GPT işçisi kodladı, ana oturum düzeltti): lacivert hero, renkli ürün kartları, kaydırmayla ilerleyen rutin bölümü, kayan içerik şeridi, video rayı, yorum duvarı, sayfa geçişleri.
- 15 sayfa: ana sayfa, 3 ürün, ürünler, kullanım rehberi, videolar, yorumlar, SSS, nereden alınır, hakkımızda, iletişim, KVKK, çerez, 404.
- İçerik iki dosyada: `src/data/site.ts` (site, ürünler), `src/data/icerik.ts` (videolar, yorumlar, SSS, içerikler, rutin). Listeye eklenen öğe sayfalarda kendiliğinden görünür.
- Ürün rehberi PDF'i okundu: 10 gerçek Trendyol yorumu (adlar maskeli), 21 soru, 12 içerik, 6 adımlı rutin alındı. Yüksek çözünürlüklü ürün görselleri PDF'ten çıkarılıp arka planı temizlendi.
- Kontrol edildi: build (15 sayfa); ana sayfa ve jel sayfası masaüstü 1440 + mobil 390 ekran görüntüsü; görünür metinde yasak kelime yok; JSON-LD'de Review/Offer yok; her sayfada tek H1.
- Kontrol edilmedi: diğer sayfaların görünümü, gerçek telefon, animasyonların canlı akışı (yalnız bitmiş kare görüldü), Lighthouse, Rich Results testi.
- Önizleme: `npx astro preview --port 4329`.
- Yayın: Coolify projesi `valerian`, uygulama `valerian-site` (uuid ufmth4l9gq0lxx6ik3qxvfyv), canlı adres https://valeriankozmetik.com (www → ana adrese yönlenir). Repo: github.com/gunhanmehmetakif/valerian-site (private), `main`e push sonrası Coolify deploy. Dockerfile + nginx.conf kökte.

## Sıradaki
1. Kullanıcı geri bildirimi; kalan sayfaların görsel kontrolü.
2. Örnek kalan veriler: resmî unvan, adres, e-posta (`site.ts`'te `ornek: true`).
3. Logo dosyası gelince metin logonun yerine konacak.
4. Rehber yazıları (Google için), sonra yayın: alan adı yönlendirmeleri, barındırma, Search Console.
5. İngilizce sürüm (ikinci aşama).

## Kullanıcıdan beklenenler
- Kutunun arkasındaki içerik listesi (INCI): `bilgi.txt` ile PDF farklı içerik sayıyor.
- Telefon teyidi: PDF 0501 377 83 41 (sitede bu), önceki WhatsApp 0549 450 24 44.
- Resmî unvan, adres, e-posta; logo (SVG/PNG); saydam arka planlı ürün görselleri; set görseli.
- GMP belgesi, TİTCK bildirimi, üretici firma, marka tescil sahibi.
- Yeni videolar ve yorumlar; jel ve set için Hepsiburada linkleri.
- Kararlar: ana alan adı (`valeriankozmetik.com` önerildi), barındırma, `HOSGELDIN10` ve `dogadanevarsa.com` güncel mi.

## Bilinen sorunlar / riskler
- PDF'in mantar, egzama, sedef, siğil, genital bölge, hayvan kullanımı bölümleri siteye alınmadı (kozmetikte ilaç iddiası riski; bkz. BULGULAR 4). Karar kullanıcıda.
- 3 yorum sağlık sonucu anlattığı için alınmadı.
- Pazaryeri ilan başlıklarında "mantar", "kaşıntı giderici" geçiyor.
- Animasyon videosunda mikrop çağrışımlı sahneler ve "1 Haftada Hızlı Çözüm" yazısı; spor videosunda GMP yazısı.
- Ürün görsellerinin kenarında hafif gölge izi (otomatik kesim).
- Hareket betiği 3 KB (hedef 2 KB idi).
- www yönlendirmesi 302 (Coolify); kalıcı 301 için Cloudflare yönlendirme kuralı düşünülebilir. Search Console henüz eklenmedi.
