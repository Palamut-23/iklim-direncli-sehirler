# Genç Klimatologlar — İklime Dirençli Şehirler

İstanbul, Ankara, İzmir, Erzurum, Yozgat ve Kilis için iklim, nüfus ve şehirleşme senaryolarını inceleyen eğitim amaçlı çalışma.

## Simülasyonlar

| Simülasyon | Açıklama | GitHub Pages* |
| --- | --- | --- |
| [İklim Atlası](iklim-atlasi.html) | 2025–2050 sıcaklık, yağış ve nüfus senaryoları; temsili şehirleşme, harita, grafikler ve CSV dışa aktarma. | [Simülasyonu aç](https://palamut-23.github.io/iklim-direncli-sehirler/iklim-atlasi.html) |
| [2050 Gelecek Kırılganlık Simülasyonu](index.html) | Mevcut kırılganlık skoru ve il bazlı göstergeler. | [Simülasyonu aç](https://palamut-23.github.io/iklim-direncli-sehirler/) |

\* GitHub Pages bu reponun `main` dalının kök dizininden etkinleştirilmişse bağlantılar çalışır. Alternatif olarak HTML dosyasını indirip yerel tarayıcınızda açabilirsiniz.

## Veri ve yöntem

İklim Atlası, proje Excel dosyasındaki ortalama sıcaklık ve yağış değerlerini önceki simülasyondaki 2025 nüfus yoğunluğu ve 2050 nüfus eğilimiyle birleştirir. Kullanıcı varsayımları değiştirerek yıllara göre senaryoyu inceleyebilir.

- Yapı alanı endeksi temsili bir hesaplamadır; gerçek yapılaşmış arazi yüzdesi veya uydu gözlemi değildir.
- Sonuçlar eğitim amaçlı senaryolardır, kesin gelecek tahminleri değildir.
- Veri kaynakları, varsayımlar ve hesaplama yöntemi simülasyonların içindeki yöntem bölümünde açıklanmıştır.

## Teknik yapı ve dosyalar

- `iklim-atlasi.html` — İklim Atlası, bütün CSS, JavaScript ve başlangıç verilerini içeren tek dosyalı uygulama.
- `index.html` — Orijinal 2050 kırılganlık simülasyonu; korunmuştur.
- `.nojekyll` — Statik GitHub Pages yapılandırması.

Her iki simülasyon da sunucu, API anahtarı, Google Earth Engine veya harici kütüphane gerektirmeden tarayıcıda çalışır.
