import type { Locale, Product } from "./catalog";

type Text = [string, string, string, string];
type Entry = { id:string; name:string; notes:Record<Locale, Text> };
const scents: Entry[] = [
  {id:"incir",name:"İncir",notes:{
    tr:["İncir yaprağı","Neroli","Sedir","Bir incir yaprağını ikiye katladığında elinde kalan o yeşil kokuyla açılır. Neroli bu keskinliği beyaz çiçeklerle yumuşatır. Sedirin kuru çizgisi sonuna kadar duyulur."],
    en:["Fig leaf","Neroli","Cedar","It opens with the green scent left on your fingers after folding a fig leaf. Neroli softens the edge with white blossom. Dry cedar traces a line through the finish."],
    de:["Feigenblatt","Neroli","Zeder","Der grüne Duft eines geknickten Feigenblatts bleibt an den Fingern. Neroli mildert die herbfrische Note mit weißen Blüten. Trockenes Zedernholz klingt nach."],
    fr:["Feuille de figuier","Néroli","Cèdre","On retrouve sur les doigts le parfum vert d’une feuille de figuier pliée en deux. Le néroli en adoucit le trait de ses fleurs blanches. Le cèdre laisse un sillage sec."]
  }},
  {id:"koz",name:"Köz",notes:{
    tr:["Portakal kabuğu","Karanfil","Tarçın kabuğu","Taze soyulmuş portakalın burukluğu, karanfilin sıcaklığıyla buluşur. Tarçın kabuğu geride ince bir odun kokusu bırakır. Koyu renk yünlerle serin akşamlara yakışır."],
    en:["Orange peel","Clove","Cinnamon bark","Fresh orange peel gives a bitter spark before the warmth of clove unfolds. Cinnamon bark leaves a faint woody note. Wear with dark wool on a cool evening."],
    de:["Orangenschale","Gewürznelke","Zimtrinde","Die leichte Bitterkeit frischer Orangenschale trifft auf die Wärme der Nelke. Zimtrinde hinterlässt einen feinen Holzton. Schön zu dunkler Wolle an kühlen Abenden."],
    fr:["Écorce d’orange","Clou de girofle","Écorce de cannelle","L’amertume du zeste d’orange rejoint la chaleur du girofle. La cannelle laisse une fine trace boisée. À porter avec une laine sombre les soirs de fraîcheur."]
  }},
  {id:"meltem",name:"Meltem",notes:{
    tr:["Turunç","Biberiye","Lavanta","İlk izlenim, sabah erkenden kesilmiş bir turunç. Biberiyenin reçineli yeşili belirginleşirken lavanta yavaşça açılır. Açık renk bir keten gömlek kadar ferah."],
    en:["Bitter orange","Rosemary","Lavender","A bitter orange cut open early in the morning. The resinous green of rosemary comes forward, then lavender unfolds. As airy as a pale linen shirt."],
    de:["Bitterorange","Rosmarin","Lavendel","Der erste Eindruck erinnert an eine am Morgen aufgeschnittene Bitterorange. Harziger Rosmarin tritt hervor, dann öffnet sich Lavendel. So luftig wie ein helles Leinenhemd."],
    fr:["Bigarade","Romarin","Lavande","Une bigarade coupée à l’aube ouvre le parfum. Le vert résineux du romarin se précise, puis la lavande s’épanouit. La légèreté d’une chemise de lin clair."]
  }},
  {id:"susen",name:"Süsen",notes:{
    tr:["Menekşe yaprağı","Süsen kökü","Vetiver","Menekşe yaprağının serinliği, süsen kökünün pudralı dokusuna yer açar. Vetiverin topraksı izi bu yumuşaklığa derinlik verir. İnce bir yünle ten arasındaki sıcaklık gibi."],
    en:["Violet leaf","Orris root","Vetiver","Cool violet leaf gives way to the powdery texture of orris root. An earthy trace of vetiver adds depth. It feels like the warmth between fine wool and skin."],
    de:["Veilchenblatt","Iriswurzel","Vetiver","Auf kühles Veilchenblatt folgt die pudrige Textur der Iriswurzel. Ein erdiger Hauch Vetiver gibt ihr Tiefe. Wie die Wärme zwischen feiner Wolle und Haut."],
    fr:["Feuille de violette","Racine d’iris","Vétiver","La fraîcheur de la violette cède le pas au poudré de l’iris. Le vétiver apporte une profondeur terreuse. Une chaleur douce comme celle de la laine sur la peau."]
  }},
  {id:"gul",name:"Gece Gülü",notes:{
    tr:["Kakule","Gül","Paçuli","Kakulenin serin baharatı, kadife dokulu gül yapraklarını öne çıkarır. Paçuli, çiçeğin altına nemli toprak kokusu serer. Gün ışığı çekilirken bordo camda kalan son yansıma gibi."],
    en:["Cardamom","Rose","Patchouli","Cool cardamom brings out the velvet texture of rose petals. Patchouli lays a trace of damp earth beneath the bloom. The colour of the last daylight in burgundy glass."],
    de:["Kardamom","Rose","Patschuli","Die kühle Würze von Kardamom betont die samtigen Rosenblätter. Darunter liegt der feuchte Erdton von Patschuli. Wie das letzte Tageslicht in bordeauxrotem Glas."],
    fr:["Cardamome","Rose","Patchouli","La fraîcheur épicée de la cardamome souligne le velours de la rose. Le patchouli glisse une note de terre humide sous la fleur. Un dernier rayon du jour dans le verre grenat."]
  }}
];

const boxes: Entry[] = [
  {id:"kemer",name:"Kemer",notes:{
    tr:["Tek parfüm","Zümrüt yeşili pamuklu cilt","Kitap kapağı","Kapağın üzerindeki ince pirinç kemer, eski bir avlunun girişini hatırlatır. Kapağı kitap gibi yana açtığında tek şişe için ayrılan yuva görünür."],
    en:["One fragrance","Emerald cotton binding","Book cover","A slender brass arch recalls a courtyard entrance. Open the cover like a book to reveal a recess for one bottle."],
    de:["Ein Parfum","Smaragdgrüne Baumwolle","Buchdeckel","Der feine Messingbogen erinnert an den Eingang zu einem Innenhof. Hinter dem Buchdeckel liegt eine Aussparung für einen Flakon."],
    fr:["Un parfum","Toile de coton émeraude","Reliure livre","Une arche en laiton évoque l’entrée d’une cour. La couverture se tourne comme celle d’un livre et révèle l’emplacement d’un flacon."]
  }},
  {id:"kav",name:"Kav",notes:{
    tr:["İki parfüm","Ceviz ağacı","Sürgülü kapak","Cevizin damarları kapağın hareket yönünü izler. Sürgüyü çektiğinde iki ayrı bölme açığa çıkar. Gündüz ve akşam için seçtiğin kokuları yan yana saklayabilirsin."],
    en:["Two fragrances","Walnut","Sliding lid","The grain of the walnut follows the travel of the lid. Slide it back to reveal two compartments for a daytime scent and an evening favourite."],
    de:["Zwei Parfums","Nussbaum","Schiebedeckel","Die Maserung des Nussbaums folgt der Bewegung des Deckels. Darunter liegen zwei Fächer für einen Tagesduft und einen Begleiter für den Abend."],
    fr:["Deux parfums","Noyer","Couvercle coulissant","Le fil du noyer suit la course du couvercle. Faites-le glisser pour découvrir deux compartiments, l’un pour le jour, l’autre pour le soir."]
  }},
  {id:"ilmek",name:"İlmek",notes:{
    tr:["Polo veya gömlek","Ham keten, pamuk şerit","Bağlı kapak","Ham ketenin küçük düğümleri, düz bir pamuk şeridin altında daha belirgin görünür. Bağını çözüp kapağı kaldırdığında katlanmış giysi bütün genişliğiyle karşında."],
    en:["Polo or shirt","Raw linen, cotton ribbon","Ribbon tie","The small slubs of raw linen stand out beneath a flat cotton ribbon. Untie it and lift the lid to reveal the full width of a folded shirt."],
    de:["Polo oder Hemd","Rohleinen, Baumwollband","Schleife","Unter dem glatten Baumwollband tritt das unregelmäßige Leinen hervor. Nach dem Öffnen zeigt sich das gefaltete Hemd in seiner ganzen Breite."],
    fr:["Polo ou chemise","Lin brut, ruban de coton","Lien noué","Les irrégularités du lin se détachent sous un ruban de coton lisse. Défaites le nœud et soulevez le couvercle pour révéler la pièce pliée."]
  }},
  {id:"hilal",name:"Hilal",notes:{
    tr:["Gömlek","Lacivert kâğıt, altın tonlu baskı","Çekmece","Koyu lacivert yüzeydeki hilal ve yıldızlar, kutuya yandan ışık vurduğunda belirir. Çekmece açıldıkça gömleğin yakasından manşetine uzanan çizgisi görünür."],
    en:["Shirt","Navy paper, gold-toned print","Drawer","Side light picks out a crescent and stars across deep navy. The sliding drawer reveals the folded shirt from collar to cuff."],
    de:["Hemd","Nachtblaues Papier, Goldton","Schublade","Im Seitenlicht leuchten Halbmond und Sterne auf tiefem Blau. Die Schublade zeigt das gefaltete Hemd vom Kragen bis zur Manschette."],
    fr:["Chemise","Papier marine, motifs dorés","Tiroir","La lumière rasante dessine un croissant et des étoiles sur le bleu nuit. Le tiroir révèle la chemise pliée du col au poignet."]
  }},
  {id:"avlu",name:"Avlu",notes:{
    tr:["Giysi ve parfüm","Kiremit rengi kabartmalı kâğıt","Çift kanat","Kiremit rengi yüzeyin kabartması avlu taşlarının ritmini taşır. İki kanat yana açılır. Ayrı bölmelerdeki giysi ve parfüm aynı anda görünür."],
    en:["Garment and scent","Embossed terracotta paper","Double doors","Embossed terracotta paper traces the rhythm of courtyard tiles. Two doors open out to reveal a garment and a fragrance in separate compartments."],
    de:["Kleidung und Duft","Geprägtes Papier in Terrakotta","Zwei Flügel","Die Prägung erinnert an die Fliesen eines Innenhofs. Beide Flügel öffnen sich und geben den Blick auf Kleidung und Duft in getrennten Fächern frei."],
    fr:["Vêtement et parfum","Papier gaufré terre cuite","Deux battants","Le papier gaufré évoque le rythme d’une cour pavée. Les deux battants s’ouvrent sur un vêtement et un parfum dans leurs compartiments respectifs."]
  }}
];

const labels = {
  tr:["Açılış","Kalp","Dip","Sunum","Malzeme","Açılış","Kutusu"],
  en:["Opening","Heart","Base","Contents","Material","Opening","Box"],
  de:["Kopf","Herz","Basis","Für","Material","Öffnung","Box"],
  fr:["Tête","Cœur","Fond","Pour","Matière","Ouverture","Écrin"]
};
export function objects(locale:Locale): Product[] {
  return [...scents,...boxes].map(({id,name,notes},i)=>{
    const scent=i<scents.length;
    const [a,b,c,description]=notes[locale], l=labels[locale], offset=scent?0:3;
    return {id, kind:scent?"scent":"set",category:scent?"perfume":"box",concept:true,isNew:true,
      name:scent?name:locale==="fr"?l[6]+" "+name:name+" "+l[6],
      description,subtitle:scent?[a,b,c].join(" · "):a+" · "+c,
      specs:[ [l[offset],a],[l[offset+1],b],[l[offset+2],c] ],
      photos:["","-scene","-close","-open"].map(s=>"/atelier/"+id+s)
    };
  });
}
