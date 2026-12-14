# GEE Şehirleşme Analizi ve 2050 Simülasyonu

İstanbul, İzmir, Ankara, Yozgat, Kilis ve Erzurum illerinin kentsel alan değişimini Google Earth Engine ile inceleyen çalışma ve geleceğe yönelik iklim kırılganlığı simülasyonu.

## 🌍 Simülasyon

**[2050 Gelecek Kırılganlık Simülasyonunu Aç](https://palamut-23.github.io/gee-sehirlesme-analizi/)**

Simülasyon, 2026–2050 arasında farklı yıllar ve altı il için önceden hesaplanmış senaryo sonuçlarını karşılaştırmaya olanak tanır. HTML tek başına çalışır; sunucu, API anahtarı veya kurulum gerektirmez. GitHub Pages etkin değilse `index.html` dosyasını indirip tarayıcıda açabilirsiniz.

Sonuçlar senaryo ve varsayımlara dayanır; kesin gelecek tahminleri değildir. Yöntem ve kaynak açıklamaları simülasyonda yer alır.

## Google Earth Engine analizi

- MODIS MCD12Q1 arazi örtüsü (500 m), sınıf 13: kentsel ve yapılaşmış alanlar
- FAO GAUL 2015 il sınırları
- Analiz dönemi: 2001–2023

### Kullanım

1. [Google Earth Engine Code Editor](https://code.earthengine.google.com/) adresini açın.
2. [sehirlesme_analizi.js](sehirlesme_analizi.js) içeriğini yapıştırın.
3. Run butonuna basın.

Earth Engine kodu ve tarayıcı simülasyonu ayrı bileşenlerdir. Simülasyon canlı Earth Engine verisi çekmez.

## Dosyalar

- `index.html` — Etkileşimli 2050 simülasyonu (GitHub Pages ana sayfası).
- `sehirlesme_analizi.js` — Earth Engine yıllık kentsel alan analizi.
