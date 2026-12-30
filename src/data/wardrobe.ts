import type { Locale, Product } from "./catalog";

const labels = {
  tr: {
    polo: "Polo", shirt: "Gömlek", trouser: "Pantolon",
    fabric: "Kumaş hedefi", fit: "Kesim", detail: "Ayrıntı",
    cotton: "%100 pamuk", linen: "%100 keten", merino: "%100 merinos yünü",
    silk: "%100 ipek", wool: "%100 yün",
  },
  en: {
    polo: "Polo", shirt: "Shirt", trouser: "Trousers",
    fabric: "Proposed fabric", fit: "Cut", detail: "Detail",
    cotton: "100% cotton", linen: "100% linen", merino: "100% merino wool",
    silk: "100% silk", wool: "100% wool",
  },
  de: {
    polo: "Polo", shirt: "Hemd", trouser: "Hose",
    fabric: "Materialidee", fit: "Schnitt", detail: "Detail",
    cotton: "100 % Baumwolle", linen: "100 % Leinen", merino: "100 % Merinowolle",
    silk: "100 % Seide", wool: "100 % Wolle",
  },
  fr: {
    polo: "Polo", shirt: "Chemise", trouser: "Pantalon",
    fabric: "Matière prévue", fit: "Coupe", detail: "Détail",
    cotton: "100 % coton", linen: "100 % lin", merino: "100 % laine mérinos",
    silk: "100 % soie", wool: "100 % laine",
  },
};

type Garment = {
  id: string;
  name: string;
  category: "polo" | "shirt" | "trouser";
  model: "Doruk" | "Ege" | "Atlas" | "Mert";
  fibre: "cotton" | "linen" | "merino" | "silk" | "wool";
  copy: Record<Locale, [subtitle: string, description: string, cut: string, detail: string]>;
};

const garments: Garment[] = [
  {
    id: "kiyi", name: "Kıyı", category: "polo", model: "Ege", fibre: "cotton",
    copy: {
      tr: [
        "Fildişi pamukta saç örgüsü",
        "Kıyı’nın fildişi tonunda en çok da ilmeklerin arasına düşen gölgeleri seviyoruz. Düğmesiz yakanın oluşturduğu V, gövdedeki kabartılı saç örgülerinin arasında açılıyor.",
        "Rahat gövde, kısa kol", "Saç örgüsü ve açık Johnny yaka",
      ],
      en: [
        "Cables in ivory cotton",
        "A thread of shade follows each cable down the front of Kıyı. An open Johnny collar cuts a clean V into the textured ivory knit.",
        "Relaxed body, short sleeves", "Cable knit with an open Johnny collar",
      ],
      de: [
        "Zopfmuster in Elfenbein",
        "Im elfenbeinfarbenen Baumwollstrick von Kıyı zeichnen feine Schatten jeden Zopf nach. Der offene Polokragen lässt am Hals ein klares V entstehen.",
        "Locker geschnitten, Kurzarm", "Zopfmuster und offener Johnny-Kragen",
      ],
      fr: [
        "Torsades de coton ivoire",
        "Une ligne d’ombre souligne chaque torsade sur le devant de Kıyı. Le col ouvert dessine un V très net dans la maille ivoire.",
        "Coupe souple, manches courtes", "Maille torsadée et col Johnny sans boutons",
      ],
    },
  },
  {
    id: "gece", name: "Gece", category: "polo", model: "Atlas", fibre: "merino",
    copy: {
      tr: [
        "Mürekkep laciverti, ince fitiller",
        "Gece’nin ince fitilleri, ışığa döndükçe koyu lacivertin içinden bir ton daha açık bir mavi çıkarıyor. Üç düğmeli kısa pat ve bedeni izleyen kesim, ince bir ceketin altında da kendini gösteriyor.",
        "Bedene yakın, kısa kol", "İnce fitilli örgü ve üç düğmeli pat",
      ],
      en: [
        "Fine ribs in inky navy",
        "Each narrow rib catches a little light, drawing blue out of the inky merino knit. Gece sits close to the body, with a short row of three buttons that shows neatly beneath a jacket.",
        "Slim fit, short sleeves", "Fine rib knit and three-button placket",
      ],
      de: [
        "Feine Rippen in Tintenblau",
        "Auf den schmalen Rippen schimmert das tiefe Nachtblau der Merinowolle etwas heller. Gece liegt nah am Körper, sodass unter einem Sakko vor allem der Kragen und die drei Knöpfe ins Auge fallen.",
        "Schmal geschnitten, Kurzarm", "Feinripp und kurze Leiste mit drei Knöpfen",
      ],
      fr: [
        "Fines côtes bleu encre",
        "Sur le relief des côtes, la lumière fait ressortir le bleu du mérinos presque noir. Gece suit la ligne du corps et laisse deviner sous une veste sa courte patte à trois boutons.",
        "Coupe ajustée, manches courtes", "Maille finement côtelée et trois boutons",
      ],
    },
  },
  {
    id: "kiremit", name: "Kiremit", category: "polo", model: "Doruk", fibre: "linen",
    copy: {
      tr: [
        "Pişmiş toprağın sıcaklığı ketende",
        "Keten ipliğinin yer yer kalınlaşan çizgileri Kiremit’in yüzeyine hareket katıyor. Güneşte ısınmış toprağı andıran bu rengin üzerinde koyu kahverengi düğmeler hemen seçiliyor.",
        "Düz kesim, kısa kol", "Keten örgü ve koyu kahverengi düğmeler",
      ],
      en: [
        "Sun-baked terracotta in linen",
        "The occasional slub in the linen yarn breaks up the terracotta surface of Kiremit. Dark brown buttons stand out against a colour borrowed from clay tiles in the afternoon sun.",
        "Straight cut, short sleeves", "Linen knit and dark brown buttons",
      ],
      de: [
        "Leinen in warmem Terrakotta",
        "Die kleinen Verdickungen im Leinengarn beleben die Oberfläche von Kiremit. Vor dem warmen Ton sonnenbeschienener Dachziegel heben sich die dunkelbraunen Knöpfe deutlich ab.",
        "Gerader Schnitt, Kurzarm", "Leinenstrick und dunkelbraune Knöpfe",
      ],
      fr: [
        "Le lin couleur terre cuite",
        "Les petites irrégularités du fil de lin animent la maille de Kiremit. Les boutons brun foncé se détachent sur une teinte empruntée aux tuiles chauffées par le soleil.",
        "Coupe droite, manches courtes", "Maille de lin et boutons brun foncé",
      ],
    },
  },
  {
    id: "orman", name: "Orman", category: "polo", model: "Mert", fibre: "cotton",
    copy: {
      tr: [
        "Orman yeşiline fildişi bir çizgi",
        "İlk bakışta gözün yakayı ve kol uçlarını dolaşan ince fildişi şeride takılıyor. Yakından bakınca Orman’ın koyu yeşilinde küçük karelerden oluşan kabartılı bir pamuk örgü beliriyor.",
        "Düz gövde, kısa kol", "Petek örgü, yaka ve kol uçlarında fildişi biye",
      ],
      en: [
        "A line of ivory on forest green",
        "A fine line of ivory traces the collar and sleeve edges of Orman. Look closer and the dark green cotton breaks into the tiny squares of a waffle knit.",
        "Straight body, short sleeves", "Waffle knit with ivory piping at collar and cuffs",
      ],
      de: [
        "Elfenbein auf tiefem Waldgrün",
        "Eine schmale Paspel in Elfenbein zeichnet Kragen und Ärmelabschlüsse von Orman nach. Erst aus der Nähe zeigen sich im tiefen Waldgrün die kleinen Quadrate des Waffelstricks.",
        "Gerader Schnitt, Kurzarm", "Waffelstrick mit heller Paspel an Kragen und Ärmeln",
      ],
      fr: [
        "Un filet ivoire sur vert forêt",
        "Un fin passepoil ivoire suit le contour du col et le bord des manches d’Orman. De près, le vert profond laisse apparaître les petits carrés de la maille gaufrée.",
        "Coupe droite, manches courtes", "Coton gaufré, passepoil ivoire au col et aux manches",
      ],
    },
  },
  {
    id: "pus", name: "Pus", category: "polo", model: "Atlas", fibre: "silk",
    copy: {
      tr: [
        "İpek örgüde puslu bir mavi",
        "Pus, sabah sisi dağıldığında görünen o soluk maviyi ipek örgüye taşıyor. Düğmesiz yakanın iki yanı göğse doğru dökülüyor, ışık en çok bu kıvrımlarda toplanıyor.",
        "Dökümlü gövde, kısa kol", "İpek triko ve düğmesiz polo yaka",
      ],
      en: [
        "Powder blue in knitted silk",
        "Pus takes its pale blue from the sky as a morning mist lifts. The buttonless collar falls open, and a soft glint of silk follows the folds down to the chest.",
        "Soft drape, short sleeves", "Silk knit and a buttonless polo collar",
      ],
      de: [
        "Puderblauer Seidenstrick",
        "Das helle Blau von Pus erinnert an den Himmel, wenn sich der Morgennebel hebt. Der knopflose Kragen fällt weich auf die Brust, und in den Falten schimmert die Seide.",
        "Fließender Schnitt, Kurzarm", "Seidenstrick mit knopflosem Polokragen",
      ],
      fr: [
        "Maille de soie bleu poudré",
        "Pus emprunte son bleu pâle au ciel qui se découvre dans la brume du matin. Les pans du col sans boutons retombent sur la poitrine et la soie accroche la lumière au creux des plis.",
        "Coupe fluide, manches courtes", "Maille de soie et col polo sans boutons",
      ],
    },
  },
  {
    id: "bag", name: "Bağ", category: "polo", model: "Ege", fibre: "cotton",
    copy: {
      tr: [
        "Bordo pike, iki sedef düğme",
        "Bağ’ın koyu bordosu, dalından yeni kopmuş bir üzümün kabuğunu hatırlatıyor. Pamuklu pikenin küçük gözenekleri yüzeye mat bir görünüm verirken iki sedef düğme ışığı yakalıyor.",
        "Klasik kesim, kısa kol", "Pamuklu pike ve iki sedef düğme",
      ],
      en: [
        "Burgundy piqué and two pearl buttons",
        "The deep burgundy of Bağ recalls the skin of a grape fresh from the vine. Tiny hollows give the cotton piqué a matte finish, picking out the lustre of two mother-of-pearl buttons.",
        "Classic fit, short sleeves", "Cotton piqué and two mother-of-pearl buttons",
      ],
      de: [
        "Bordeaux und zwei Perlmuttknöpfe",
        "Das tiefe Bordeaux von Bağ erinnert an die Schale einer frisch gepflückten Traube. Die feine Wabenstruktur des Baumwollpiqués wirkt matt und lässt die beiden Perlmuttknöpfe umso heller schimmern.",
        "Klassischer Schnitt, Kurzarm", "Baumwollpiqué und zwei Perlmuttknöpfe",
      ],
      fr: [
        "Piqué bordeaux et deux boutons de nacre",
        "Le bordeaux de Bağ rappelle la peau d’un raisin tout juste cueilli. Le grain mat du piqué de coton fait ressortir les reflets des deux boutons de nacre.",
        "Coupe classique, manches courtes", "Piqué de coton et deux boutons de nacre",
      ],
    },
  },
  {
    id: "ada", name: "Ada", category: "shirt", model: "Doruk", fibre: "linen",
    copy: {
      tr: [
        "Kırık beyaz keten, ince hâkim yaka",
        "Ada’nın dar hâkim yakası boynun çevresinde ince bir çizgi bırakıyor. Kırık beyaz ketenin hafifçe kırışan dokusu, açık bir ceketin önünden de kendini gösteriyor.",
        "Rahat kesim", "Dar hâkim yaka",
      ],
      en: [
        "Off-white linen with a narrow band collar",
        "The slim band collar of Ada traces the curve of the neck. Worn beneath an open jacket, it leaves a panel of softly creased off-white linen in view.",
        "Relaxed fit", "Narrow band collar",
      ],
      de: [
        "Naturweißes Leinen mit Stehkragen",
        "Der schmale Stehkragen von Ada folgt der Rundung des Halses. Unter einem offenen Sakko kommen die leichten Falten des naturweißen Leinens besonders schön zur Geltung.",
        "Lockerer Schnitt", "Schmaler Stehkragen",
      ],
      fr: [
        "Lin blanc cassé, col officier",
        "Le col officier d’Ada suit la courbe du cou. Portée sous une veste ouverte, la chemise laisse voir le froissé léger du lin blanc cassé.",
        "Coupe souple", "Col officier étroit",
      ],
    },
  },
  {
    id: "cizgi", name: "Çizgi", category: "shirt", model: "Mert", fibre: "cotton",
    copy: {
      tr: [
        "Beyaz poplinde ince kobalt çizgiler",
        "Çizgi’nin beyaz zemininde ince kobalt mavisi çizgiler omuzdan aşağı iniyor. Geniş açılan yakanın uçlarında yön değiştiren bu çizgiler, pürüzsüz pamuklu popline ritim katıyor.",
        "Düz kesim", "Açık yaka ve kobalt mavisi dikey çizgiler",
      ],
      en: [
        "Cobalt lines on white poplin",
        "Fine cobalt stripes run down the white cotton poplin of Çizgi. At the points of the spread collar they turn on the diagonal, a small change of direction against the long vertical lines.",
        "Straight cut", "Spread collar and narrow vertical stripes",
      ],
      de: [
        "Kobaltblaue Linien auf weißer Popeline",
        "Hauchfeine Streifen in Kobaltblau ziehen sich senkrecht über die weiße Baumwollpopeline von Çizgi. An den Spitzen des weit gespreizten Kragens verlaufen die Linien schräg.",
        "Gerader Schnitt", "Haifischkragen und feine Längsstreifen",
      ],
      fr: [
        "Fines rayures cobalt sur popeline blanche",
        "Des traits bleu cobalt descendent le long de la popeline de coton blanche de Çizgi. Sur les pointes du col italien, les rayures changent de direction et dessinent deux obliques.",
        "Coupe droite", "Col italien et fines rayures verticales",
      ],
    },
  },
  {
    id: "hurma", name: "Hurma", category: "shirt", model: "Ege", fibre: "silk",
    copy: {
      tr: [
        "Çikolata kahvesi ipek, açık yaka",
        "Hurma’nın kısa kolları hareket ettikçe ipeğin koyu kahvesi bakır tonlarına dönüyor. Geniş kamp yaka göğsün iki yanına yatıyor. Altına açık taş rengi bir pantolon yakışır.",
        "Dökümlü kesim, kısa kol", "Kamp yaka ve çikolata kahvesi ipek",
      ],
      en: [
        "Chocolate silk with a camp collar",
        "The deep brown silk of Hurma takes on a copper glint as the short sleeves move. Its camp collar lies open across the chest. Try it with light stone trousers.",
        "Fluid cut, short sleeves", "Open camp collar and chocolate brown silk",
      ],
      de: [
        "Schokoladenbraune Seide mit Reverskragen",
        "Bei jeder Bewegung schimmert die schokoladenbraune Seide an den kurzen Ärmeln von Hurma kupferfarben. Der offene Reverskragen liegt flach auf der Brust. Dazu passt eine Hose in hellem Steingrau.",
        "Fließender Schnitt, Kurzarm", "Offener Reverskragen und braune Seide",
      ],
      fr: [
        "Soie chocolat et col requin",
        "La soie brun chocolat de Hurma prend des reflets cuivrés quand les manches courtes bougent. Le col requin repose à plat sur la poitrine. Un pantalon couleur pierre en souligne la profondeur.",
        "Coupe fluide, manches courtes", "Col requin ouvert et soie brun chocolat",
      ],
    },
  },
  {
    id: "tas", name: "Taş", category: "trouser", model: "Atlas", fibre: "linen",
    copy: {
      tr: [
        "Sıcak taş grisinde çift pile",
        "Taş’ın çift pilesi, sıcak gri ketenin kalça üzerinden serbestçe dökülmesini sağlıyor. Uyluktan itibaren bol inen paçalar, ayakkabının hemen üzerinde geniş bir dubleyle bitiyor.",
        "Kalça ve uylukta bol, geniş paça", "Çift pile ve duble paça",
      ],
      en: [
        "Twin pleats in warm stone linen",
        "Twin pleats give the warm stone-grey linen of Taş room to fall clear of the hips. Each leg hangs full through the thigh and ends in a deep turn-up just above the shoe.",
        "Roomy seat and thighs, wide leg", "Double pleats and turned-up hems",
      ],
      de: [
        "Zwei Bundfalten in warmem Steingrau",
        "Die doppelten Bundfalten von Taş lassen das steingraue Leinen locker über die Hüften fallen. Das am Oberschenkel großzügig geschnittene Bein endet mit einem breiten Umschlag über dem Schuh.",
        "An Hüfte und Oberschenkeln locker, weites Bein", "Doppelte Bundfalten und Saumumschlag",
      ],
      fr: [
        "Deux pinces dans un lin gris pierre",
        "Les doubles pinces de Taş laissent le lin gris pierre tomber librement sur les hanches. Ample dès la cuisse, la jambe se termine par un large revers juste au-dessus de la chaussure.",
        "Ample aux hanches et aux cuisses, jambe large", "Doubles pinces et bas à revers",
      ],
    },
  },
  {
    id: "murekkep", name: "Mürekkep", category: "trouser", model: "Mert", fibre: "wool",
    copy: {
      tr: [
        "Lacivert kamgarnda yalın bir hat",
        "Mürekkep’in lacivert kamgarnı, belden paçaya kesintisiz bir hat çiziyor. Kalça ve uyluktaki geniş pay, kumaşın bedene yapışmadan paçaya kadar rahatça dökülmesini sağlıyor.",
        "Kalça ve uylukta bol, düz paça", "Düz paça ve kamgarn yün",
      ],
      en: [
        "A clean line in navy worsted",
        "Mürekkep is cut in navy worsted for a clean, unbroken line. A generous cut through the seat and thighs lets the cloth hang freely all the way down the straight leg.",
        "Roomy seat and thighs, straight leg", "Straight leg in worsted wool",
      ],
      de: [
        "Klare Linie in marineblauem Kammgarn",
        "Die glatte Vorderseite von Mürekkep betont den ruhigen Fall des marineblauen Kammgarns. Viel Weite an Hüfte und Oberschenkel lässt den Stoff locker und gerade bis zum Saum fallen.",
        "An Hüfte und Oberschenkeln locker, gerades Bein", "Gerades Bein aus Kammgarnwolle",
      ],
      fr: [
        "Ligne nette en laine peignée marine",
        "La ligne de Mürekkep souligne le tombé net de la laine peignée marine. L’ampleur aux hanches et aux cuisses laisse le tissu tomber librement en ligne droite jusqu’à l’ourlet.",
        "Ample aux hanches et aux cuisses, jambe droite", "Jambe droite, laine peignée",
      ],
    },
  },
  {
    id: "tutun", name: "Tütün", category: "trouser", model: "Doruk", fibre: "cotton",
    copy: {
      tr: [
        "Tütün kahvesi fitilli kadife",
        "Tütün’ün pamuklu kadifesi, ışığın gelişine göre bal renginden koyu kahveye dönüyor. Kalça ve uylukta bol duran kumaşın fitilleri, düz paça boyunca kesintisiz uzanıyor.",
        "Kalça ve uylukta bol, düz paça", "Boyuna fitilli pamuklu kadife",
      ],
      en: [
        "Tobacco brown cotton corduroy",
        "Tütün shifts from honey to deep tobacco brown as the light moves across the pile. With plenty of room at the seat and thighs, the raised cords fall in long, straight lines to the hem.",
        "Roomy seat and thighs, straight leg", "Vertical wales in cotton corduroy",
      ],
      de: [
        "Baumwollcord in Tabakbraun",
        "Je nachdem, wie das Licht auf den Flor fällt, wechselt Tütün von Honigbraun zu dunklem Tabak. Durch die großzügige Weite an Hüfte und Oberschenkeln verlaufen die Cordrippen locker und gerade bis zum Saum.",
        "An Hüfte und Oberschenkeln locker, gerades Bein", "Baumwollcord mit Längsrippen",
      ],
      fr: [
        "Velours côtelé brun tabac",
        "Du miel au brun tabac, la couleur de Tütün varie selon la lumière qui effleure le velours. La coupe généreuse aux hanches et aux cuisses laisse filer les côtes en ligne droite jusqu’à l’ourlet.",
        "Ample aux hanches et aux cuisses, jambe droite", "Velours de coton à côtes verticales",
      ],
    },
  },
  {
    id: "sis", name: "Sis", category: "trouser", model: "Ege", fibre: "wool",
    copy: {
      tr: [
        "İnci grisi flanelde tek pile",
        "Sis’in inci grisi flanelinde, belden inen tek pile ince bir gölge bırakıyor. Yumuşak yün kalçayı sarmadan dökülüyor, uylukta geniş tutulan kesim düz paçayla devam ediyor.",
        "Kalça ve uylukta bol, düz paça", "Tek pile ve yün flanel",
      ],
      en: [
        "Pearl grey flannel with a single pleat",
        "A single pleat casts a fine shadow down the pearl grey flannel of Sis. The soft wool drapes clear of the seat, with a full cut at the thigh and a straight line to the hem.",
        "Roomy seat and thighs, straight leg", "Single pleat and wool flannel",
      ],
      de: [
        "Perlgrauer Flanell mit einer Bundfalte",
        "Eine einzelne Bundfalte legt einen feinen Schatten auf den perlgrauen Flanell von Sis. Die weiche Wolle fällt locker über die Hüften und mit viel Platz am Oberschenkel gerade bis zum Saum.",
        "An Hüfte und Oberschenkeln locker, gerades Bein", "Eine Bundfalte je Seite, Wollflanell",
      ],
      fr: [
        "Flanelle gris perle à une pince",
        "Une pince dessine un trait d’ombre sur la flanelle gris perle de Sis. La laine souple tombe sans mouler les hanches, avec de l’ampleur aux cuisses et une jambe droite.",
        "Ample aux hanches et aux cuisses, jambe droite", "Une pince de chaque côté, flanelle de laine",
      ],
    },
  },
  {
    id: "zeytin", name: "Zeytin", category: "trouser", model: "Atlas", fibre: "cotton",
    copy: {
      tr: [
        "Zeytin yeşili pamuklu dimi",
        "Zeytin’in belini iki yandaki küçük bantlarla ayarlayabilirsin. Kalça ve uylukta geniş bırakılan zeytin yeşili dimi, düz paçaya kadar serbestçe iniyor.",
        "Kalça ve uylukta bol, düz paça", "Yan ayar bantları ve pamuklu dimi",
      ],
      en: [
        "Olive green cotton twill",
        "Small side tabs let you adjust the waist of Zeytin without a belt. The olive cotton twill is cut full through the seat and thighs, falling loosely into a straight leg.",
        "Roomy seat and thighs, straight leg", "Side adjusters and cotton twill",
      ],
      de: [
        "Olivgrüner Baumwollköper",
        "Mit den seitlichen Riegeln lässt sich die Bundweite von Zeytin ohne Gürtel einstellen. Der olivgrüne Baumwollköper ist an Hüfte und Oberschenkeln großzügig geschnitten und fällt locker und gerade bis zum Saum.",
        "An Hüfte und Oberschenkeln locker, gerades Bein", "Seitliche Riegel und Baumwollköper",
      ],
      fr: [
        "Sergé de coton vert olive",
        "Deux pattes latérales permettent de régler la taille de Zeytin sans ceinture. Le sergé de coton vert olive garde de l’ampleur aux hanches et aux cuisses avant de tomber droit jusqu’au bas de la jambe.",
        "Ample aux hanches et aux cuisses, jambe droite", "Pattes de serrage latérales et sergé de coton",
      ],
    },
  },
  {
    id: "kirik", name: "Kırık Beyaz", category: "trouser", model: "Mert", fibre: "cotton",
    copy: {
      tr: [
        "Beş cepli, düz paçalı denim",
        "Kırık Beyaz’da denimin dokusunu en iyi cep ağızlarında ve kat yerlerinde görürsün. Beş cepli kesim kalçayı sarmıyor. Uylukta bol tutulan denim, paçaya kadar düz iniyor.",
        "Kalça ve uylukta bol, düz paça", "Beş cep ve kırık beyaz pamuklu denim",
      ],
      en: [
        "Five-pocket denim in off-white",
        "The grain of Kırık Beyaz is clearest at the pockets and seams. This five-pocket cut leaves ample room at the seat and thighs, so the off-white denim hangs straight and free to the hem.",
        "Roomy seat and thighs, straight leg", "Five pockets and off-white cotton denim",
      ],
      de: [
        "Naturweißer Denim mit fünf Taschen",
        "An Tascheneingriffen und Nähten zeigt sich die Struktur von Kırık Beyaz besonders deutlich. Bei diesem Five-Pocket-Schnitt hat der naturweiße Denim an Hüfte und Oberschenkeln viel Spielraum und fällt gerade bis zum Saum.",
        "An Hüfte und Oberschenkeln locker, gerades Bein", "Fünf Taschen und naturweißer Baumwolldenim",
      ],
      fr: [
        "Denim blanc cassé à cinq poches",
        "Le grain du denim de Kırık Beyaz se lit au bord des poches et le long des coutures. Cette coupe cinq poches laisse de l’aisance aux hanches et aux cuisses pour un tombé droit et souple.",
        "Ample aux hanches et aux cuisses, jambe droite", "Cinq poches et denim de coton blanc cassé",
      ],
    },
  },
  {
    id: "komur", name: "Kömür", category: "trouser", model: "Doruk", fibre: "wool",
    copy: {
      tr: [
        "Antrasit yünde ince tebeşir çizgileri",
        "Kömür’ün antrasit yününde, terzi tebeşiriyle çekilmiş gibi ince çizgiler uzanıyor. Beldeki pileler kalçada ve uylukta kumaşa bolca yer açıyor. Adım attıkça çizgiler geniş paçada yelpaze gibi açılıyor.",
        "Kalça ve uylukta bol, geniş paça", "Antrasit yün üzerinde ince tebeşir çizgisi",
      ],
      en: [
        "Fine chalk stripes on charcoal wool",
        "Fine lines run down the charcoal wool of Kömür like strokes of tailor’s chalk. Pleats at the waist release the cloth into a generous drape over the hips and thighs. With each step the stripes fan out along the wide leg.",
        "Roomy seat and thighs, wide leg", "Fine chalk stripes on charcoal wool",
      ],
      de: [
        "Feine Kreidestreifen auf Anthrazit",
        "Wie mit Schneiderkreide gezogen verlaufen feine Streifen über die anthrazitfarbene Wolle von Kömür. Die Bundfalten geben dem Stoff an Hüfte und Oberschenkeln viel Spielraum. Beim Gehen fächern sich die Linien am weiten Bein auf.",
        "An Hüfte und Oberschenkeln locker, weites Bein", "Feine Kreidestreifen auf anthrazitfarbener Wolle",
      ],
      fr: [
        "Fines rayures craie sur laine anthracite",
        "Sur la laine anthracite de Kömür, de fins traits clairs évoquent le geste du tailleur à la craie. Les plis à la taille donnent une belle ampleur aux hanches et aux cuisses. À chaque pas, les rayures s’ouvrent en éventail sur la jambe large.",
        "Ample aux hanches et aux cuisses, jambe large", "Fines rayures craie sur laine anthracite",
      ],
    },
  },
];

const views = ["", "-model", "-side", "-back", "-move", "-weave"];
const trouserViews = ["", "-v2-model", "-v2-side", "-v2-front", "-v2-move", "-weave"];

export function wardrobe(locale: Locale): Product[] {
  const t = labels[locale];
  return garments.map(({ id, name, category, model, fibre, copy }) => {
    const [subtitle, description, cut, detail] = copy[locale];
    const type = t[category];
    return {
      id, category, model,
      kind: "wear",
      isNew: true,
      concept: true,
      name: locale === "fr" ? `${type} ${name}` : `${name} ${type}`,
      subtitle,
      description,
      specs: [[t.fabric, t[fibre]], [t.fit, cut], [t.detail, detail]],
      photos: (category === "trouser" ? trouserViews : views).map(view => `/atelier/${id}${view}`),
    };
  });
}
