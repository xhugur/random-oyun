# Oyun Sokağı

iPhone ana ekranına eklenip internetsiz oynanabilen, 12 küçük oyunluk Türkçe PWA.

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

## Geliştirme

Derleme adımı yok, düz HTML, CSS ve JavaScript. Yerelde denemek için klasörde `python3 -m http.server` yeterli.

- `js/core.js`: kayıt, ses, oyun ekranı
- `js/art.js`: bütün çizimler (SVG)
- `js/games/`: her oyun bir dosya
- `sw.js`: çevrimdışı önbellek. Dosya değiştirince `SURUM` değerini artır.

Yazı tipleri: Paytone One ve Figtree (SIL Open Font License 1.1).
