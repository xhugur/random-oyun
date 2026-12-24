# Oyun Sokağı

iPhone ana ekranına eklenip internetsiz oynanabilen, 24 küçük oyunluk Türkçe PWA.

Oyna: https://xhugur.github.io/random-oyun/

| Oyun | Tür | Benzerlerinden farkı |
|---|---|---|
| Simit Tavı | Tıklama | Isıyı tavında tutmak 3 kat kazandırır, taşırınca simit yanar |
| Kasa Kasa | Bulmaca | 2048 düzeni, müşteriye satış ve çürük kasalar |
| Pişti Demi | Kart | Her tur güç veren bir çay seçilir |
| Çatı Kedisi | Kart macerası | Köpekler bekledikçe güçlenir, çapraz zıplama dolar |
| Dam Savaşı | Strateji | Rüzgâr yönü hızı değiştirir, kedi üretimi durdurur |
| Devre | Bulmaca | İkiz karolar birlikte döner, vidalılar dönmez |
| Şerbet Sırası | Bulmaca | Gizli katlar ve tıpalı şişe |
| Bahçe Nöbeti | Strateji | Farklı komşu çiçekler birbirini hızlandırır |
| Çini Ustası | Bulmaca | Tek renk sıra 4 kat puan, sır harcayıp parça döndürme |
| Kat Çık | Refleks | Demirle binayı genişletme, rüzgârda sallanan kule |
| Kayıp Harf | Kelime | Mürekkeple ipucu ya da harf açma, seri çarpanı |
| Misket Halkası | Beceri | Altın, demir ve çatlak misketler |
| Kayıp Ay | 2B macera | Keloğlan masalı, bilmeceler ve eşya takası |
| Dünkü Ben | Platform | Önceki denemelerin yankı olup sana yardım eder |
| Gece Bekçisi | Hayatta kalma | Kendiliğinden saldıran bekçi, her seviyede bir güç |
| Köstebek Madeni | Kazı | Süre yok, enerji var. Taşlar düşer ve itilir |
| Martı Süzülüşü | Süzülme | Dalgalardan hız alıp fırtınadan kaçma |
| Uzay Dolmuşu | Zamanlama | Yörüngeden yörüngeye yolcu taşıma |
| Boğaz Oltası | Balık | Oltayı indir, topla, havada yakala |
| Düm Tek | Ritim | Türk usulleri: Sofyan, Aksak, Devr-i Hindî |
| Dedektif Defteri | Mantık | Her dava anında üretilir, suçlu yalan söyler |
| Simyacı | Keşif | 112 yerli tarif, bilmeceli siparişler |
| Kılık Değiştiren Taş | Satranç macerası | Yediğin taşa dönüşürsün |
| Işık Ustası | Işık bulmacası | Gerçek ışık gibi karışan renkler, elde taşınan aynalar |

## Geliştirme

Derleme adımı yok, düz HTML, CSS ve JavaScript. Yerelde denemek için klasörde `python3 -m http.server` yeterli.

- `js/core.js`: kayıt, ses, oyun ekranı
- `js/art.js`: bütün çizimler (SVG)
- `js/games/`: her oyun bir dosya
- `js/list.js`: sokaktaki oyunların listesi. Bir oyunu çıkarmak için satırını sil, `SURUM`u artır.
- `sw.js`: çevrimdışı önbellek. Dosya değiştirince `SURUM` değerini artır.

Yazı tipleri: Paytone One ve Figtree (SIL Open Font License 1.1).
