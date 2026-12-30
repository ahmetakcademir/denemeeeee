import type { Locale } from "./catalog";

const tr = {
  polo:"Polo", shirt:"Gömlek", trouser:"Pantolon", box:"Özel kutu",
  onModel:"Model üzerinde", flat:"Ürün", boxList:"Kutuları incele",
  people:"Dört yüz, dört siluet", see:"Koleksiyonlara göz at",
  peopleIntro:"Kıyı’nın açık yakasından Orman’ın ince biyesine, aynı ışıkta dört ayrı kesim.",
  fibre:"Yeni giysilerde %100 doğal lif hedefliyoruz. Kumaş ve kesim bilgileri tasarım aşamasındadır. Görsellerde yapay zekâ ile üretilmiş erkek modeller kullanıldı.",
  scentBrief:"Bu kokuda doğal kökenli hammaddeler hedefleniyor. Notalar koku profilini anlatır. Kesin içerik, formül onaylandığında netleşecek.",
  packageBrief:"Kutu ve bölmeleri tasarım aşamasındadır. Ürünler ayrı gösterilir.",
  intro:"Sabah kıyısından akşam avlusuna, her görünümü tamamlayan bir koku ve bir kutu.",
  select:"Ürün seç", chooseBox:"Kutu seç", bare:"Kutusuz",
  sizeHint:"İkili için bölmeli Avlu kutusunu seçebilirsin. Diğer kutular giysiler ve parfümler için ayrı ayrı tasarlandı.",
  solo:"Giyim ve parfüm için beş farklı kutu",
  trend:["Kıyıda sabah","Zeytin gölgesi","Bakır saat","Gece vapuru"],
  lines:[
    "Kıyı’nın örgüsünden geçen ışık açık renk denimde devam ediyor. Meltem’in turunç ve biberiye notaları sabah serinliğine eşlik ediyor.",
    "Orman’ın yakasındaki ince açık çizgi, Zeytin’in koyu dokumasına karşılık veriyor. İncir yaprağıyla başlayan koku bu yeşilleri birleştiriyor.",
    "Kiremit’in kuru keteni ve Tütün’ün kadife kanalları alçalan güneşte iki ayrı ton alır. Köz’de portakalın ardından karanfil gelir.",
    "Lacivert merinosun ince çizgileri Kömür’ün geniş paçasıyla dengeleniyor. Gece Gülü’nün baharatlı açılışı akşamın ilk katmanı."
  ]
};

export const season:Record<Locale,typeof tr>={
  tr,
  en:{
    polo:"Polo",shirt:"Shirt",trouser:"Trousers",box:"Gift box",onModel:"On model",flat:"Product",boxList:"Explore boxes",
    people:"Four faces, four silhouettes",see:"Explore collections",peopleIntro:"From the open neck of Kıyı to the fine piping of Orman, four cuts in the same light.",
    fibre:"The new designs call for 100% natural fibres. Fabrics and cuts are proposed specifications. The male models in these images were generated with AI.",
    scentBrief:"This scent is conceived around naturally derived materials. The notes describe its scent profile. Ingredients are subject to final formulation.",
    packageBrief:"Box and compartments are design previews. Products are shown separately.",
    intro:"From morning on the shore to evening in the courtyard, each look has its own scent and box.",
    select:"Choose a product",chooseBox:"Choose a box",bare:"Without a box",sizeHint:"Avlu has a compartment for each piece. Other boxes are for garments or fragrances separately.",
    solo:"Five presentations for clothing and fragrance",
    trend:["Shore at dawn","Olive shade","Copper hour","Night ferry"],
    lines:["Light passes through the knit of Kıyı and settles on pale denim. Bitter orange and rosemary bring the cool air of morning.","Ivory piping on Orman offsets the deep twill of Zeytin. The green scent of fig leaf ties them together.","Late sun draws two tones out of dry linen and ridged corduroy. Clove follows fresh orange in Köz.","Slim merino ribs balance the wide cut of Kömür. The spices in Gece Gülü open the evening."]
  },
  de:{
    polo:"Polo",shirt:"Hemd",trouser:"Hose",box:"Geschenkbox",onModel:"Am Model",flat:"Produkt",boxList:"Boxen entdecken",
    people:"Vier Gesichter, vier Silhouetten",see:"Kollektionen ansehen",peopleIntro:"Vom offenen Kragen von Kıyı bis zur feinen Paspel von Orman. Vier Schnitte im gleichen Licht.",
    fibre:"Für die neuen Entwürfe sind 100 % Naturfasern vorgesehen. Stoffe und Schnitte befinden sich in der Entwicklung. Die männlichen Models wurden mit KI erstellt.",
    scentBrief:"Geplant sind Rohstoffe natürlichen Ursprungs. Die Noten beschreiben das Duftprofil. Die Inhaltsstoffe stehen erst mit der endgültigen Rezeptur fest.",
    packageBrief:"Box und Fächer sind Entwürfe. Die Produkte sind separat abgebildet.",
    intro:"Vom Morgen am Ufer bis zum Abend im Innenhof. Zu jedem Look gehören ein Duft und eine Box.",
    select:"Produkt wählen",chooseBox:"Box wählen",bare:"Ohne Box",sizeHint:"Avlu hat Fächer für beide Stücke. Die weiteren Boxen sind für Kleidung oder Düfte gedacht.",
    solo:"Fünf Boxen für Kleidung und Duft",
    trend:["Morgen am Ufer","Im Olivenschatten","Kupferstunde","Nachtfähre"],
    lines:["Licht fällt durch das Gestrick von Kıyı auf hellen Denim. Bitterorange und Rosmarin erinnern an die Morgenkühle.","Die helle Paspel von Orman hebt sich vom dunklen Köper der Zeytin ab. Feigenblatt verbindet beide Grüntöne.","Die späte Sonne betont trockenes Leinen und feine Cordrippen. Auf Orange folgt die Wärme der Nelke.","Feine Merinorippen ergänzen die weite Kömür. Die Gewürze von Gece Gülü eröffnen den Abend."]
  },
  fr:{
    polo:"Polo",shirt:"Chemise",trouser:"Pantalon",box:"Écrin",onModel:"Sur mannequin",flat:"Produit",boxList:"Voir les écrins",
    people:"Quatre visages, quatre silhouettes",see:"Voir les collections",peopleIntro:"Du col ouvert de Kıyı au fin liseré d’Orman, quatre coupes sous la même lumière.",
    fibre:"Les nouvelles pièces sont prévues en fibres 100 % naturelles. Tissus et coupes sont en cours de développement. Les mannequins masculins ont été créés par IA.",
    scentBrief:"Des matières d’origine naturelle sont envisagées. Les notes décrivent le profil olfactif. La composition dépend de la formule définitive.",
    packageBrief:"L’écrin et ses compartiments sont à l’étude. Les produits sont présentés séparément.",
    intro:"Du rivage au matin à la cour au crépuscule, chaque silhouette trouve son parfum et son écrin.",
    select:"Choisir un produit",chooseBox:"Choisir un écrin",bare:"Sans écrin",sizeHint:"Avlu offre un espace pour chaque pièce. Les autres écrins sont réservés aux vêtements ou aux parfums.",
    solo:"Cinq écrins pour le vêtement et le parfum",
    trend:["Matin sur la rive","Ombre d’olivier","Heure cuivrée","Dernier bateau"],
    lines:["La lumière traverse la maille de Kıyı et se pose sur un denim clair. La bigarade et le romarin rappellent la fraîcheur du matin.","Le liseré clair d’Orman répond au sergé sombre de Zeytin. La feuille de figuier relie les deux verts.","Le soleil rasant relève le lin sec et les côtes du velours. Le girofle succède à l’orange dans Köz.","La fine maille mérinos équilibre la jambe ample de Kömür. Les épices de Gece Gülü ouvrent la soirée."]
  }
};

export const looks = [
  ["kiyi","kirik","meltem","ilmek"],
  ["orman","zeytin","incir","kemer"],
  ["kiremit","tutun","koz","avlu"],
  ["gece","komur","gul","kemer"]
];
