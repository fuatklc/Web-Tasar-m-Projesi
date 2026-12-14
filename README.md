# Marmara Örme — Web Projesi

İstanbul İkitelli OSB'de faaliyet gösterdiği kurgulanan **Marmara Örme** markası için hazırlanmış, HTML5, CSS3 ve saf JavaScript (Vanilla JS) tabanlı çok sayfalı kurumsal tanıtım ve ön teklif web sitesidir.

## Projenin Çalışma Mantığı

Site üç temel sayfa etrafında kurgulanmıştır ve tüm sayfalarda ortak `style.css` ve `script.js` dosyaları kullanılır:

1. **Ana Sayfa (`index.html`)**
   * Marka tanıtımı, üretim yaklaşımı ve `01–02–03` adımlı süreç anlatımını içerir.
   * **Canlı Metraj Hesaplayıcı (`metrajHesapla`):** Gramaj (`g/m²`), kumaş eni (`cm`) ve ağırlık (`kg`) girildiğinde `oninput` olayıyla yaklaşık metre uzunluğunu anlık hesaplar.
   * Sağ altta sabit duran yüzen buton üzerinden seçilen kumaş sayacını gösterir.

2. **Kumaş Kataloğu (`katalog.html`)**
   * `script.js` içindeki `kumaslar` veri dizisinden ürün kartlarını (`MRM-101` – `MRM-501`) dinamik olarak oluşturur.
   * **Kategori Filtreleme (`kategoriSec` / `urunleriListele`):** *Tüm Kumaşlar*, *Süprem*, *Üç İplik*, *Ribana* ve *İnterlok* seçeneklerine göre listeyi anlık filtreler.
   * **Seçim Hafızası (`localStorage`):** *"Projeme Ekle"* butonuna basıldığında kumaş kodları `marmaraSepet` anahtarıyla tarayıcı hafızasına kaydedilir; sayfa yenilense veya başka sayfaya geçilse bile seçimler korunur.

3. **İletişim ve Teklif Sayfası (`iletisim.html`)**
   * Katalogda seçilen kumaş kodlarını `secilenListesiniYaz` ile özet kutusunda gösterir.
   * **Özel Form Doğrulama (`iletisimKontrolVeGonder`):** `novalidate` ile tarayıcı uyarıları kapatılıp özel kontroller çalıştırılır (ad-soyad en az 2 kelime, telefon en az 10 rakam, geçerli e-posta formatı ve onay kutusu).
   * Hatalar kırmızı uyarı kutusunda listelenir; doğrulama başarılı olursa seçilen kumaş kodları ve form bilgileriyle `mailto:` üzerinden e-posta taslağı hazırlanır.

## Klasör ve Dosya Yapısı

```text
marmara-orme-projesi/
├── index.html                    # Ana sayfa ve metraj hesaplayıcı
├── katalog.html                  # Filtrelenebilir kumaş kataloğu
├── iletisim.html                 # Teklif ve iletişim formu
├── style.css                     # Ortak stil dosyası (Grid, Flexbox, responsive)
├── script.js                     # Katalog, filtreleme, metraj, localStorage ve form mantığı
├── Marmara Orme - Proje Raporu.docx
├── Ekran Kaydı/                  # Sesli proje ve kod anlatım kaydı
├── images/                       # Kumaş görselleri
└── media/                        # Tanıtım görseli ve ses dosyası
