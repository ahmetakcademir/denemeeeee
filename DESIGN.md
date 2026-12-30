# NARD · Koku ve doku

1 ve 2 Haziran sürümlerinin ortalanmış marka imzası, iki eylemi, ışık alan kartları ve ürün çerçeveleri başlangıç noktasıydı. 2 Ekim tarihli ilk statik tasarım renk referansıdır. V5’teki ürün fotoğrafları, dört dil, eşleştirme kuralları ve iletişim hedefi korunmuştur.

## Görsel kararlar

- N harfinin çevresinde ince çift kemer, yapraklar ve iki küçük yıldız bulunur. Monogram ve NARD harflerinin eğrileri `src/data/identity.json` dosyasındadır. Başlıklarda Cormorant Garamond, arayüzde Inter kullanılır.
- Giriş için dağ gölü ve sisli vadi kompozisyonunun iki ayrı kadrajı vardır. 4/5 ve daha dar en boy oranlarında dikey görsel yüklenir. Hareket azaltma tercihi sistemden veya alt menüden alınır. Ses kullanıcı açana kadar kapalıdır.
- Spikenard’da sıcak pirinç, Heavyweight Polo’da adaçayı yeşili kullanılır. Detaylar kartın içinde fotoğrafın yerine geçer. Büyütülmüş görseller yerleşik diyalogda açılır.
- Kart yüksekliği görünür alan, menü ve koleksiyon başlığına göre hesaplanır. 1024 piksel ve altında menü düğmesi görünür. Ana sayfa kartları 800 pikselde, ürün listesi 640 pikselde tek sütuna geçer. Kısa yatay ekranlarda ürün görseli ile metin yan yana dizilir.
- Menü ve dil seçimi bölüm bağlantılarını kullanır. Ana bölüm #main, koleksiyon #collection, ürünler #spikenard, #polo ve #sovereign, yeni tasarımlar #season, rehber #guide, iletişim #contact olarak kalır. Eski #scent-story bağlantısı koleksiyona ulaşır.

## Collection

- Dağ gölü, yatay menü düzeni, dil seçimi ve iki ana eylem korunur. Aşağıdaki bağımsız kaydırma oku kaldırıldı. Telefonda manzara sabittir. Masaüstünde yalnızca görünür sahne kaydırmaya tepki verir.
- Kartın yüzeyi ürün detayını açar. Büyüteç ve özellik düğmeleri bağımsız çalışır. Ürün sayfasında üç kare, dokulu çerçeve, yön tuşlarıyla gezinilen tam ekran galeri ve isteğe bağlı hediye notu bulunur.
- Fotoğrafların 480, 768 ve tam boy WebP sürümleri vardır. Küçük önizlemeler için 144 piksel kullanılır. Menü ve kart hareketleri azaltılmış hareket tercihine uyar.
- Koleksiyonlar sayfasında Göl kıyısı ve Taş avlu, setler sayfasında Sovereign ve Yamaç bulunur. Kendi setini oluştur alanı seçilen iki parçanın görsellerini ve e-posta taslağını günceller.

## Doğrulama

Yayın öncesinde `npm run lint -- --max-warnings=0`, `npm run build -- --webpack` ve `git diff --check` çalıştırılır. Statik yayında sadece out klasörünün içeriği kullanılır.
