# Genç Klimatologlar — İklime Dirençli Şehirler

İstanbul, Ankara, İzmir, Erzurum, Yozgat ve Kilis'in iklim ve şehirleşme kaynaklı kırılganlığını 2050'ye kadar senaryolarla karşılaştıran karar destek çalışması.

## Problem

Isınma, aşırı yağış, nüfus yoğunluğu ve altyapı açıkları her ilde farklıdır. Bu çalışma, hangi ilde hangi konuya öncelik verilebileceğini tartışmak için göstergeleri yan yana koyar.

## Simülasyonlar

| Simülasyon | Ne yapar? |
| --- | --- |
| [İklim Atlası](iklim-atlasi.html) | Sıcaklık, yağış, nüfus ve kompakt planlama varsayımlarını değiştirme; harita, aylık grafikler, il karşılaştırması ve CSV indirme. |
| [2050 Kırılganlık Simülasyonu](index.html) | İl bazlı kırılganlık skoru, göstergeler ve 2030/2050 hedef karşılaştırması. |

**Çalıştırma:** İlgili HTML dosyasını indirip tarayıcıda açın. Kurulum, sunucu veya API anahtarı gerekmez.

İki simülasyon farklı yöntem ve ağırlık kullanır; skorları birbiriyle karşılaştırılmamalıdır.

## Veri ve yöntem

**İklim Atlası**
- Sıcaklık ve yağış referansı: takımın `Iklim_Istatistikleri_Tamamlanmis-v2.xlsx` dosyası (ölçüm dönemi dosyada belirtilmemiştir).
- Nüfus yoğunluğu (2025 ve 2050 eğilimi): önceki simülasyonun TÜİK tabanlı tablosu.
- Gelecek değerler, kullanıcının seçtiği varsayımların yıllara kademeli uygulanmasıyla hesaplanır.

**2050 Kırılganlık Simülasyonu**
- TÜİK göstergeleri ve 1996–2025 il merkezi iklim yeniden analiz verisi.
- Son 8 yılın Theil-Sen eğilimi ileri taşınır; iklim için 1996–2025 eğilimi kullanılır.

Türkiye sınırı: Natural Earth. Ayrıntılar her simülasyonun "yöntem" bölümündedir.

## Sınırlılıklar

- Sonuçlar senaryodur, kesin gelecek tahmini değildir.
- Atlastaki yapı alanı endeksi ve kent görünümü temsilidir; uydu ölçümü değildir.
- Kaynakların özgün ölçümleri ayrıca doğrulanmamıştır; Ankara atıksu arıtma verisindeki 2020 sonrası düşüş temkinli okunmalıdır.

## Yapay zekâ kullanımı

Çalışmada yapay zekâ araçlarından yararlanılmıştır (bu README'nin düzenlenmesinde Claude).

## Lisans

Kod ve belgeler [MIT lisansı](LICENSE) ile açık kaynaktır. TÜİK, Natural Earth ve diğer üçüncü taraf verileri kendi kullanım koşullarına tabidir.

## Dosyalar

- `iklim-atlasi.html` — İklim Atlası
- `index.html` — 2050 Kırılganlık Simülasyonu
- `.nojekyll` — statik yayın ayarı
