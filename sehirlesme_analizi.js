// 1. İncelenecek iller ve analiz zaman aralığı
var illerAdi = ['Istanbul', 'Izmir', 'Ankara', 'Yozgat', 'Kilis', 'Erzurum'];
var baslangicYili = 2001;
var bitisYili = 2023; // MCD12Q1 veri setinin güncel son yıllarına göre ayarlayabilirsiniz

// FAO GAUL il sınırları veri setinden illeri filtrele
var ilSinirlari = ee.FeatureCollection('FAO/GAUL/2015/level1')
  .filter(ee.Filter.eq('ADM0_NAME', 'Turkey'))
  .filter(ee.Filter.inList('ADM1_NAME', illerAdi));

Map.centerObject(ilSinirlari, 6);

// 2. MODIS Yıllık Arazi Örtüsü (MCD12Q1) - Sınıf 13: Urban and Built-up Lands
var modisLC = ee.ImageCollection('MODIS/061/MCD12Q1')
  .select('LC_Type1');

var yillar = ee.List.sequence(baslangicYili, bitisYili);

// Her yıl ve her il için kentsel alan (km2) hesaplayan fonksiyon
var yillikTablo = yillar.map(function(yil) {
  yil = ee.Number(yil);
  var baslangic = ee.Date.fromYMD(yil, 1, 1);
  var bitis = baslangic.advance(1, 'year');

  // İlgili yılın kentsel piksel maskesi (Sınıf 13 = 1)
  var kentselMaske = modisLC
    .filterDate(baslangic, bitis)
    .first()
    .eq(13);

  // Piksel alanını m2'den km2'ye çevir
  var kentselAlanKm2 = kentselMaske.multiply(ee.Image.pixelArea()).divide(1e6);

  // Her il için toplam kentsel alanı hesapla
  var ilBazliKayitlar = ilSinirlari.map(function(il) {
    var toplamKm2 = kentselAlanKm2.reduceRegion({
      reducer: ee.Reducer.sum(),
      geometry: il.geometry(),
      scale: 500,
      maxPixels: 1e10
    }).get('LC_Type1');

    return ee.Feature(null, {
      'il': il.get('ADM1_NAME'),
      'yil': yil,
      'kentsel_alan_km2': toplamKm2
    });
  });

  return ilBazliKayitlar;
});

var sonucFC = ee.FeatureCollection(yillikTablo).flatten();

// 3. Konsola tablo olarak yazdır
print('Yıllık Kentsel Alan Tablosu (km²):', sonucFC);

// 4. İllere göre yıllık değişim grafiği çizdir
var grafik = ui.Chart.feature.groups({
  features: sonucFC,
  xProperty: 'yil',
  yProperty: 'kentsel_alan_km2',
  seriesProperty: 'il'
})
.setChartType('LineChart')
.setOptions({
  title: 'İllere Göre Yıllık Şehirleşme Değişimi (km²)',
  hAxis: {title: 'Yıl', format: '####'},
  vAxis: {title: 'Kentsel Alan (km²)'},
  interpolateNulls: true,
  lineWidth: 2,
  pointSize: 3
});

print(grafik);

// 5. Haritada ilk ve son yıl kentsel alanlarını göster
var ilkYilKent = modisLC.filterDate(baslangicYili + '-01-01', (baslangicYili + 1) + '-01-01')
  .first().eq(13).selfMask().clip(ilSinirlari);

var sonYilKent = modisLC.filterDate(bitisYili + '-01-01', (bitisYili + 1) + '-01-01')
  .first().eq(13).selfMask().clip(ilSinirlari);

Map.addLayer(ilSinirlari, {color: '333333'}, 'İl Sınırları', false);
Map.addLayer(ilkYilKent, {palette: ['FFA500']}, 'Kentsel Alan (' + baslangicYili + ')');
Map.addLayer(sonYilKent, {palette: ['E60000']}, 'Kentsel Alan (' + bitisYili + ')');
