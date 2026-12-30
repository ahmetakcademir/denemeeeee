import type {Locale} from "./catalog";

const tr = {
  products:"Ürünler", categories:"Kategoriler", collections:"Koleksiyonlar", sets:"Setler",
  all:"Tümü", new:"Yeni tasarımlar", scent:"Parfüm", wear:"Giyim", set:"Hediye seti",
  detail:"İncele", concept:"Tasarım önizlemesi", more:"Tüm ürünler", related:"Birlikte keşfet",
  productsIntro:"Kokuları notalarına, giysileri dokularına göre yakından incele.",
  categoriesIntro:"Bir koku, hafif bir katman ya da ikisini bir araya getiren bir hediye.",
  collectionsIntro:"Göl kıyısında gün doğumu, taş bir avluda akşamüstü. İki farklı ışıkta NARD.",
  setsIntro:"Bir kokuyla bir giysiyi eşleştir. Hazır seti incele ya da sana yakın iki parçayı seç.",
  lake:"Göl kıyısı", coast:"Taş avlu",
  lakeText:"Su henüz kıpırtısız. Spikenard’ın serin bergamotu ve adaçayı yeşili polonun tok örgüsü sabah ışığında buluşuyor.",
  coastText:"Isınmış taşın üzerinde ketenin kırışıkları belirginleşiyor. Sedir’in yeşil mandalina ve ardıç notaları, Kum’un açık rengine eşlik ediyor.",
  customize:"Kendi setini oluştur", choose:"Parfüm ve giysiyi seçerek birlikte gör.", pickScent:"Parfüm seç", pickWear:"Giysi seç",
  inquire:"Set hakkında bilgi al", ask:"Bu iki parçayı birlikte değerlendirmek istiyorum.", pairTitle:"Yamaç", edit:"Seti oluştur", home:"Ana sayfa",
  newTitle:"Sedir ve Kum", newText:"Ormanın serin kokusu, güneşte kuruyan ketenle yan yana.", browse:"Koleksiyonları gör",
  model:"Görsellerde yapay zekâ ile oluşturulmuş bir model kullanılmıştır."
};

export const editions: Record<Locale,typeof tr> = {
  tr,
  en:{
    products:"Products", categories:"Categories", collections:"Collections", sets:"Sets",
    all:"All", new:"New designs", scent:"Fragrance", wear:"Clothing", set:"Gift set",
    detail:"Explore", concept:"Design preview", more:"All products", related:"Explore together",
    productsIntro:"Discover the notes behind each fragrance and the feel of each garment.",
    categoriesIntro:"A fragrance, a light layer or a gift that brings them together.",
    collectionsIntro:"Sunrise by the lake, late afternoon in a stone courtyard. NARD in two different lights.",
    setsIntro:"Pair a fragrance with a garment. Explore the signature set or choose your own two pieces.",
    lake:"By the lake", coast:"Stone courtyard",
    lakeText:"The water is still. Morning light brings together the cool bergamot of Spikenard and the close knit of a sage green polo.",
    coastText:"The folds of linen catch the light on sun-warmed stone. Green mandarin and juniper in Sedir complement the pale colour of Kum.",
    customize:"Compose your set", choose:"Select a scent and a garment to see them together.", pickScent:"Choose a scent", pickWear:"Choose a garment",
    inquire:"Enquire about this set", ask:"I would like to know more about these two pieces together.", pairTitle:"Yamaç", edit:"Compose the set", home:"Home",
    newTitle:"Sedir and Kum", newText:"Cool woodland notes meet sun-dried linen.", browse:"View collections",model:"The model in these images was created using AI."
  },
  de:{
    products:"Produkte", categories:"Kategorien", collections:"Kollektionen", sets:"Sets",
    all:"Alle", new:"Neue Entwürfe", scent:"Parfum", wear:"Kleidung", set:"Geschenkset",
    detail:"Ansehen", concept:"Designvorschau", more:"Alle Produkte", related:"Passend dazu",
    productsIntro:"Entdecke die Duftnoten der Parfums und die Struktur der Stoffe.",
    categoriesIntro:"Ein Duft, ein leichtes Kleidungsstück oder beides als Geschenk.",
    collectionsIntro:"Sonnenaufgang am See, spätes Licht im steinernen Hof. NARD in zwei Stimmungen.",
    setsIntro:"Entdecke das fertige Set oder kombiniere einen Duft mit einem Kleidungsstück deiner Wahl.",
    lake:"Am See", coast:"Im Innenhof",
    lakeText:"Das Wasser ist noch still. Im Morgenlicht trifft die kühle Bergamotte von Spikenard auf das dichte Gestrick des salbeigrünen Polos.",
    coastText:"Auf dem warmen Stein zeichnen sich die Falten des Leinens ab. Grüne Mandarine und Wacholder in Sedir ergänzen den hellen Sandton von Kum.",
    customize:"Dein eigenes Set",choose:"Wähle einen Duft und ein Kleidungsstück für deine Kombination.",pickScent:"Duft wählen",pickWear:"Kleidung wählen",
    inquire:"Set anfragen",ask:"Ich interessiere mich für diese beiden Stücke als Set.",pairTitle:"Yamaç",edit:"Set zusammenstellen",home:"Startseite",
    newTitle:"Sedir und Kum",newText:"Kühle Waldnoten treffen auf sonnengetrocknetes Leinen.",browse:"Kollektionen ansehen",model:"Das abgebildete Model wurde mit KI erstellt."
  },
  fr:{
    products:"Produits",categories:"Catégories",collections:"Collections",sets:"Coffrets",
    all:"Tout",new:"Nouveautés",scent:"Parfum",wear:"Vêtements",set:"Coffret cadeau",
    detail:"Découvrir",concept:"Aperçu de création",more:"Tous les produits",related:"À associer",
    productsIntro:"Explorez les notes de chaque parfum et le grain de chaque étoffe.",
    categoriesIntro:"Une fragrance, une pièce légère ou les deux réunies dans un coffret.",
    collectionsIntro:"L’aube au bord du lac, la fin du jour dans une cour de pierre. Deux lumières pour NARD.",
    setsIntro:"Découvrez notre coffret ou composez votre duo en associant un parfum à un vêtement.",
    lake:"Au bord du lac",coast:"La cour de pierre",
    lakeText:"L’eau est encore immobile. Dans la lumière du matin, la fraîcheur de la bergamote de Spikenard rencontre la maille dense du polo vert sauge.",
    coastText:"Les plis du lin se dessinent sur la pierre chaude. La mandarine verte et le genévrier de Sedir accompagnent la teinte claire de Kum.",
    customize:"Composez votre coffret",choose:"Choisissez un parfum et un vêtement pour les voir ensemble.",pickScent:"Choisir un parfum",pickWear:"Choisir un vêtement",
    inquire:"Demander des précisions",ask:"J’aimerais en savoir plus sur ces deux créations réunies.",pairTitle:"Yamaç",edit:"Composer le duo",home:"Accueil",
    newTitle:"Sedir et Kum",newText:"La fraîcheur des sous-bois et le lin séché au soleil.",browse:"Voir les collections",model:"Le mannequin de ces visuels a été créé par intelligence artificielle."
  }
};
