# NARD · Koku ve doku

## Marka ve giriş

Ortalanmış NARD imzası, sisli dağ gölü, yatay menü, dil seçimi ve iki ana eylem girişin merkezindedir. N harfini çift kemer, yapraklar ve iki küçük yıldız çevreler. Monogram ve harf eğrileri `src/data/identity.json` dosyasındadır. Başlıklarda Cormorant Garamond, arayüzde Inter kullanılır.

Dar ekranlarda manzaranın dikey kadrajı kullanılır. Telefonda arka plan sabit kalır. Masaüstünde kaydırma hareketi yalnızca görünür sahneyi etkiler. Girişin altında ayrı bir aşağı kaydırma oku bulunmaz. Ambiyansı ziyaretçi açar. Menü ve kart geçişleri sistemin ve ziyaretçinin azaltılmış hareket tercihine uyar.

## Üç yüzey dokusu

| Ürün grubu | Renk ve motif |
| --- | --- |
| Parfüm ve giyim | Yeşil defne |
| Özel kutular | Bordo nar |
| Setler | Kehribar |

Fotoğrafın üstü, yanları ve altı kademeli olarak dokuya karışır. Ürün grubunu zemin malzemesi belirtir. Köşelerde çizgi süsü kullanılmaz. Fotoğraf, ürün adı ve eylem düğmeleri dokunun üzerinde okunaklı kalmalıdır. Özel kutular veri modelinde setlerle aynı türü paylaşır. Bu yüzden kutu dokusu seçilirken `category === "box"` ayrımına öncelik verilir.

## Tekil fotoğraf düzeni

Karttan ürünün kendi sayfasına geçilir. Galeride her fotoğraf ayrı bir dosyadır. Ana alanda aynı anda tek kare gösterilir. Küçük önizlemeler, yön tuşları veya kaydırma hareketiyle fotoğraf değişir. Büyütülen kare yerleşik iletişim kutusunda açılır ve Escape ile kapanır.

- 18 giysinin her birinde altı kare bulunur. İlk kare ürünü tek başına gösterir. Ardından dört farklı poz ve bir kumaş yakın planı gelir. Ege, Atlas, Mert ve Doruk koleksiyondaki erkek modellerdir. “Model üzerinde” seçimi detay sayfasını ikinci karede açar.
- Polo ve gömleklerde model fotoğrafları sırasıyla `-model`, `-side`, `-back` ve `-move` eklerini taşır. Heavyweight Polo ve Kum için bu eklerden önce `-cast` gelir.
- Yedi pantolonun kalça ve uyluk bölümü bol, paçası düz veya geniştir. Kumaş kalça hattını belirginleştirmeden dökülür. Model çekimlerinde `-v2-model`, `-v2-side`, `-v2-front` ve `-v2-move` kullanılır. Kumaş ayrıntısı tüm giysilerde `-weave` ile biter.
- Beş yeni parfüm ve beş özel kutunun her birinde dört tekil fotoğraf vardır. Spikenard, Sedir ve Sovereign galerilerinde üçer kare bulunur.

## Görsel yükleme ve kontrol

Görseller `public/` ile `public/atelier/` altında WebP olarak saklanır. `src/components/catalog/pictures.ts` ekran genişliğine ve kaynak boyutuna uygun 480 piksel, varsa 768 piksel ve tam boy seçenekleri sunar. Küçük önizlemeler 144 pikseldir.

Yayın öncesi dört dilde ürün filtrelerini, model seçimini, galeri geçişlerini, büyütmeyi ve set seçimini telefon ve bilgisayar boyutlarında kontrol et. Kısa ekranlarda fotoğrafın ve eylemlerin erişilebilir kaldığını denetle. Kod kontrolleri için `npm run lint -- --max-warnings=0`, `npm run build -- --webpack` ve `git diff --check` çalıştır. Statik yayın için yalnızca `out/` klasörünün içeriğini kullan.
