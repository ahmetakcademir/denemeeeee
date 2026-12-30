# NARD

## Katalog

NARD, parfümleri, erkek giyimini ve hediye sunumlarını bir araya getiren statik bir katalogdur. Türkçe `/tr/`, İngilizce `/en/`, Almanca `/de/` ve Fransızca `/fr/` altında her dilde ana sayfa, ürünler, kategoriler, koleksiyonlar, setler ve 31 ürünün ayrı detay sayfaları bulunur.

| Grup | Toplam | Bu koleksiyonda eklenen |
| --- | ---: | ---: |
| Parfüm | 7 | 5 |
| Polo | 7 | 6 |
| Gömlek | 4 | 3 |
| Pantolon | 7 | 7 |
| Özel kutu | 5 | 5 |
| Hazır set | 1 | 0 |
| **Toplam** | **31** | **26** |

Bu koleksiyonda 16 giysi, 5 parfüm ve 5 kutu eklendi. `/tr/products/#new` filtresi bu 26 yeni tasarımla birlikte önceki koleksiyondan Sedir ve Kum önizlemelerini de gösterir. Giyim bölümünde toplam 18 parça vardır.

## Ziyaretçinin yolu

1. Ziyaretçi ana sayfadaki üç adımlı rehberden, kategorilerden veya koleksiyonlardan bir ürün seçebilir. Ürünler sayfasında `#scent`, `#wear`, `#polo`, `#shirt`, `#trouser`, `#box` ve `#set` bağlantıları ilgili filtreyi açar.
2. Giyimde “Ürün” ve “Model üzerinde” görünümleri arasından seçim yapar. Örneğin `/tr/kiyi/` giysiyi tek başına, `/tr/kiyi/#model` ilk model fotoğrafını açar. Detayda her fotoğrafı ayrı ayrı inceleyebilir, büyütebilir ve ürün özelliklerini okuyabilir.
3. Setler sayfasında Sovereign hazır setini ve Yamaç eşleşmesini inceleyebilir. `/tr/sets/#pair` bölümünde 7 kokudan biriyle 18 giysiden birini eşleştirir. İsterse ikiliye bölmeli Avlu kutusunu ekler. Beş kutu tasarımı `/tr/sets/#boxes` bölümünde ayrı ayrı yer alır.
4. İletişim düğmesi, seçilen ürün veya eşleşmeyle `hello@akcastudio.com` adresine bir e-posta taslağı açar. Ürün detayındaki isteğe bağlı hediye notu en çok 140 karakterdir. Gönderimi ziyaretçi kendi e-posta uygulamasından yapar.

## İçerik ve veri

- Yeni tasarımlarda lif bileşimi, kesim, koku profili ve kutu bölmeleri tasarım hedefleridir. Üretim, sertifika, kesin formül, stok veya fiyat taahhüdü verilmez. Giyim görsellerinde yapay zekâ ile oluşturulmuş erkek modeller kullanılır.
- Rehber yanıtları, set seçimi ve hediye notu geçicidir. Ambiyans kapalı başlar. Hareket tercihi yerel olarak saklanır. Sitede sipariş veya ödeme alınmaz.
- `src/data/catalog.ts` temel ürünleri, `wardrobe.ts` içindeki giysileri ve `objects.ts` içindeki parfüm ve kutuları birleştirir. Aynı klasördeki `editions.ts` ve `season.ts` vitrin metinlerini, `products.json` ve `messages/` ana sayfa içeriğini sağlar.
