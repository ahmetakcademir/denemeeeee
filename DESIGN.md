# NARD · Koku ve doku

1 ve 2 Haziran sürümlerinin ortalanmış marka imzası, iki eylemi, ışık alan kartları ve ürün çerçeveleri başlangıç noktasıydı. 2 Ekim tarihli ilk statik tasarım renk referansıdır. V5’teki ürün fotoğrafları, dört dil, eşleştirme kuralları ve iletişim hedefi korunmuştur.

## Görsel kararlar

- N harfinin iki yanındaki kemerler yukarıda damla biçiminde birleşir. Monogram ve NARD harflerinin eğrileri `src/data/identity.json` dosyasındadır. Başlıklarda Cormorant Garamond, arayüzde Inter kullanılır.
- Giriş için dağ gölü ve sisli vadi kompozisyonunun iki ayrı kadrajı vardır. 4/5 ve daha dar en boy oranlarında dikey görsel yüklenir. Hareket azaltma tercihi sistemden veya alt menüden alınır. Ses kullanıcı açana kadar kapalıdır.
- Spikenard’da sıcak pirinç, Heavyweight Polo’da adaçayı yeşili kullanılır. Detaylar kartın içinde fotoğrafın yerine geçer. Büyütülmüş görseller yerleşik diyalogda açılır.
- Kart yüksekliği görünür alan, menü ve koleksiyon başlığına göre hesaplanır. 800 piksel ve altında menü açılır ve kartlar tek sütuna geçer. Kısa yatay ekranlarda ürün görseli ile metin yan yana dizilir.
- Menü ve dil seçimi bölüm bağlantılarını kullanır. Ana bölüm #main, koleksiyon #collection, ürünler #spikenard, #polo ve #sovereign, rehber #guide, iletişim #contact olarak kalır. Eski #scent-story bağlantısı koleksiyona ulaşır.

## Doğrulama

Yayın öncesinde `npm run lint -- --max-warnings=0`, `npm run build -- --webpack` ve `git diff --check` çalıştırılır. Statik yayında sadece out klasörünün içeriği kullanılır.
