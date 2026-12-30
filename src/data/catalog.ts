import { objects } from "./objects";
import { wardrobe } from "./wardrobe";

export type Locale = "tr" | "en" | "de" | "fr";

export interface Product {
  id: string;
  kind: "scent" | "wear" | "set";
  category?: "polo" | "shirt" | "trouser" | "box" | "perfume";
  model?: string;
  name: string;
  subtitle: string;
  description: string;
  specs: [string, string][];
  photos: string[];
  isNew: boolean;
  concept: boolean;
}

type Copy = Pick<Product, "name" | "subtitle" | "description" | "specs">;
type Design = Omit<Product, keyof Copy> & { copy: Record<Locale, Copy> };

const designs: Design[] = [
  {
    id: "spikenard",
    kind: "scent",
    isNew: false,
    concept: false,
    photos: ["/perfume", "/atelier/spikenard-dawn", "/atelier/spikenard-close"],
    copy: {
      tr: {
        name: "Spikenard Parfüm",
        subtitle: "Kuru gülün ardında sıcak kehribar",
        description: "İlk anda bergamot kabuğunu parmaklarının arasında ezmiş gibi bir ferahlık duyarsın. Adaçayının keskin yeşili hafifledikçe nard kökünün topraksı kokusu belirir. Kuru gülün ince, pudralı iziyle mermerin serinliği bir süre yan yana kalır. Günün sonunda bileğini burnuna yaklaştırdığında sandal ağacı, kehribar ve yumuşak bir misk bulursun.",
        specs: [
          ["Açılış", "Himalaya esintisi, adaçayı, bergamot"],
          ["Kalp", "Nard kökü, kuru gül, mermer tozu"],
          ["Dip", "Sıcak kehribar, sandal ağacı, misk"],
        ],
      },
      en: {
        name: "Spikenard Perfume",
        subtitle: "Dried rose over warm amber",
        description: "The first breath has the bright, bitter edge of bergamot peel crushed between your fingers. As the green sharpness of clary sage softens, earthy spikenard comes through. Dried rose lends a powdery softness to the cool marble note. Close to the skin, sandalwood settles into warm amber and musk.",
        specs: [
          ["Opening", "Himalayan breeze, clary sage, bergamot"],
          ["Heart", "Spikenard root, dried rose, marble dust"],
          ["Base", "Warm amber, sandalwood, musk"],
        ],
      },
      de: {
        name: "Spikenard Parfüm",
        subtitle: "Getrocknete Rosenblätter und warmer Amber",
        description: "Der erste Eindruck erinnert an Bergamotteschale, die man zwischen den Fingern zerreibt. Wenn das herbe Grün des Muskatellersalbeis nachlässt, tritt die erdige Narde hervor. Der feine Puderduft getrockneter Rosenblätter trifft auf die Kühle von Marmor. Auf der Haut bleiben Sandelholz, warmer Amber und weicher Moschus.",
        specs: [
          ["Kopf", "Himalajabrise, Muskatellersalbei, Bergamotte"],
          ["Herz", "Nardenwurzel, getrocknete Rose, Marmorstaub"],
          ["Basis", "Warmer Amber, Sandelholz, Moschus"],
        ],
      },
      fr: {
        name: "Parfum Spikenard",
        subtitle: "La rose séchée sur un fond d’ambre chaud",
        description: "D’abord, l’amertume vive d’un zeste de bergamote froissé entre les doigts. La sauge sclarée s’estompe et laisse affleurer la note terreuse du nard. Une rose séchée dépose un voile poudré sur la fraîcheur du marbre. Au creux du poignet, le santal se mêle à l’ambre chaud et au musc.",
        specs: [
          ["Tête", "Brise de l’Himalaya, sauge sclarée, bergamote"],
          ["Cœur", "Racine de nard, rose séchée, poudre de marbre"],
          ["Fond", "Ambre chaud, santal, musc"],
        ],
      },
    },
  },
  {
    id: "polo", category: "polo", model:"Atlas",
    kind: "wear",
    isNew: false,
    concept: false,
    photos: ["/polo", "/atelier/polo-cast-model", "/atelier/polo-cast-side", "/atelier/polo-cast-back", "/atelier/polo-cast-move", "/atelier/polo-weave"],
    copy: {
      tr: {
        name: "Heavyweight Polo",
        subtitle: "Adaçayı yeşili ve tok bir örgü",
        description: "Polonun karakteri en iyi yan ışıkta ortaya çıkar. Keten ve organik pamuğun sık örgüsü, adaçayı yeşilinin içinde küçük gölgeler bırakır. Yakada ve kısa kollardaki ince çizgiler gövdenin tok dokusunu çerçeveler. İlk düğmeyi açtığında yaka kendiliğinden iki yana düşer. Bu yeşile en çok kırık beyaz keten pantolon yakışır.",
        specs: [
          ["Gramaj", "280 g/m²"],
          ["Örgü", "Teknik keten ve organik pamuk"],
          ["Renk", "Adaçayı yeşili, antrasit"],
        ],
      },
      en: {
        name: "Heavyweight Polo",
        subtitle: "Sage green in a substantial knit",
        description: "Side light brings out the tiny shadows in this dense knit of linen and organic cotton. In sage green, you can trace the change in texture from the body to the finely ribbed collar and cuffs. Leave the top button open and wear it with pale linen trousers.",
        specs: [
          ["Weight", "280 g/m²"],
          ["Knit", "Technical linen and organic cotton"],
          ["Colour", "Sage green, anthracite"],
        ],
      },
      de: {
        name: "Heavyweight Polo",
        subtitle: "Salbeigrün in dichter Masche",
        description: "Im seitlichen Licht werfen die dichten Maschen aus Leinen und Bio-Baumwolle winzige Schatten. Gerade in Salbeigrün lässt sich der Wechsel vom kräftigen Gestrick zu den feinen Rippen an Kragen und Ärmelbündchen gut erkennen. Zur hellen Leinenhose wirkt das Polo mit offenem oberstem Knopf besonders lässig.",
        specs: [
          ["Grammatur", "280 g/m²"],
          ["Gestrick", "Technisches Leinen und Bio-Baumwolle"],
          ["Farbe", "Salbeigrün, Anthrazit"],
        ],
      },
      fr: {
        name: "Polo Heavyweight",
        subtitle: "Vert sauge et maille dense",
        description: "Une lumière rasante révèle les ombres minuscules de la maille de lin et de coton biologique. Dans le vert sauge, l’œil suit le passage de la maille dense aux fines côtes du col et des manches. À porter avec un pantalon de lin clair, le premier bouton ouvert.",
        specs: [
          ["Grammage", "280 g/m²"],
          ["Maille", "Lin technique et coton biologique"],
          ["Coloris", "Vert sauge, anthracite"],
        ],
      },
    },
  },
  {
    id: "sedir",
    kind: "scent",
    isNew: true,
    concept: true,
    photos: ["/atelier/sedir", "/atelier/sedir-stone", "/atelier/sedir-close"],
    copy: {
      tr: {
        name: "Sedir",
        subtitle: "Yeşil mandalinadan sedir ağacına",
        description: "Sedir’in koyu yeşil camı ve yivli pirinç kapağı, güneşin dalların arasından süzüldüğü bir ormanı hatırlatıyor. Kokunun çıkış noktası da güneşte ısınmış sedir kabuğu. Yeşil mandalinanın buruk kabuğu ve ardıç, ilk anda serin bir etki bırakıyor. Ardından sedirin sıcaklığı beliriyor. Vetiver ve yosun, son notalara yağmurdan sonra orman tabanından yükselen nemli toprak kokusunu taşıyor.",
        specs: [
          ["Açılış", "Yeşil mandalina, ardıç"],
          ["Kalp", "Sedir ağacı"],
          ["Dip", "Vetiver, yosun"],
        ],
      },
      en: {
        name: "Sedir",
        subtitle: "Green mandarin and sun-warmed cedar",
        description: "Dark green glass and fluted brass catch the light like leaves in the canopy. Sedir takes its cue from sun-warmed cedar bark. A twist of green mandarin and the sharpness of juniper give the opening a cool edge. As the wood warms through, vetiver and moss recall the damp forest floor just after rain.",
        specs: [
          ["Opening", "Green mandarin, juniper"],
          ["Heart", "Cedarwood"],
          ["Base", "Vetiver, moss"],
        ],
      },
      de: {
        name: "Sedir",
        subtitle: "Grüne Mandarine und sonnenwarme Zeder",
        description: "Dunkelgrünes Glas und geriffeltes Messing erinnern an Licht im Blätterdach. Die Idee zu Sedir entstand aus dem harzigen Duft sonnenwarmer Zedernrinde. Die herbe Schale grüner Mandarinen und ein Hauch von Wacholder eröffnen den Duft mit einer kühlen Note. Hinter dem warmen Zedernholz erinnern Vetiver und Moos an feuchten Waldboden nach einem Regenschauer.",
        specs: [
          ["Kopf", "Grüne Mandarine, Wacholder"],
          ["Herz", "Zedernholz"],
          ["Basis", "Vetiver, Moos"],
        ],
      },
      fr: {
        name: "Sedir",
        subtitle: "Mandarine verte et cèdre chauffé au soleil",
        description: "Verre vert et laiton cannelé rappellent la lumière du sous-bois. Sedir s’inspire de l’odeur résineuse du cèdre au soleil. L’amertume d’un zeste de mandarine verte et le piquant du genévrier donnent au départ sa fraîcheur. La chaleur du cèdre s’installe, puis le vétiver et la mousse évoquent le sol humide des sous-bois après la pluie.",
        specs: [
          ["Tête", "Mandarine verte, genévrier"],
          ["Cœur", "Bois de cèdre"],
          ["Fond", "Vétiver, mousse"],
        ],
      },
    },
  },
  {
    id: "kum", category: "shirt", model:"Doruk",
    kind: "wear",
    isNew: true,
    concept: true,
    photos: ["/atelier/kum", "/atelier/kum-cast-model", "/atelier/kum-cast-side", "/atelier/kum-cast-back", "/atelier/kum-cast-move", "/atelier/kum-weave"],
    copy: {
      tr: {
        name: "Kum Keten Gömlek",
        subtitle: "Ketenin üzerinde kumun sıcak tonu",
        description: "Kum, ketenin hafif kırışıklığını ve ipliğin doğal düzensizliğini gösteren sıcak bir ekru tonunda. Geniş açılan yaka, boynun iki yanında yumuşak bir çizgi oluşturuyor. Açık renk düğmelerin sedefli parıltısı kumaşın mat yüzeyinde belli belirsiz seçiliyor. Uzun kolları dirseğine kadar kıvırıp gömleği koyu renk bir pantolonun üzerine bırakabilirsin.",
        specs: [
          ["Kumaş", "Keten"],
          ["Renk", "Kum tonunda sıcak ekru"],
          ["Kesim", "Açık yaka, uzun kol, sedef görünümlü düğmeler"],
        ],
      },
      en: {
        name: "Kum Linen Shirt",
        subtitle: "Warm ecru in the grain of linen",
        description: "A warm shade of ecru brings out the uneven grain of linen and the small creases that form as you move. The open spread collar falls softly on either side of the neck. Pale buttons catch the light against the matte cloth. Roll up the sleeves and wear it loose over dark trousers.",
        specs: [
          ["Fabric", "Linen"],
          ["Colour", "Warm sandy ecru"],
          ["Details", "Spread collar, long sleeves, pearly buttons"],
        ],
      },
      de: {
        name: "Kum Leinenhemd",
        subtitle: "Leinen in einem warmen Sandton",
        description: "Das warme Ecru betont die feinen Unregelmäßigkeiten des Leinengarns und die kleinen Falten, die beim Tragen entstehen. Der offene, weit gespreizte Kragen fällt weich. Auf dem matten Stoff schimmern die hellen Knöpfe wie Perlmutt. Mit hochgekrempelten Ärmeln lässt sich das Hemd locker über einer dunklen Hose tragen.",
        specs: [
          ["Stoff", "Leinen"],
          ["Farbe", "Warmes, sandfarbenes Ecru"],
          ["Details", "Spreizkragen, lange Ärmel, Knöpfe in Perlmuttoptik"],
        ],
      },
      fr: {
        name: "Chemise en lin Kum",
        subtitle: "Le grain du lin dans un écru sable",
        description: "Un écru aux reflets de sable souligne les irrégularités du fil de lin et les plis qui se dessinent au fil des gestes. Les pointes du col ouvert retombent souplement. Les boutons clairs aux reflets nacrés se détachent sur la toile mate. À porter sur un pantalon sombre, manches retroussées.",
        specs: [
          ["Tissu", "Lin"],
          ["Coloris", "Écru sable"],
          ["Détails", "Col ouvert, manches longues, boutons d’aspect nacré"],
        ],
      },
    },
  },
  {
    id: "sovereign",
    kind: "set",
    isNew: false,
    concept: false,
    photos: ["/atelier/sovereign", "/perfume", "/polo"],
    copy: {
      tr: {
        name: "Sovereign Seti",
        subtitle: "Bir kokuda, bir renkte adaçayı",
        description: "Sovereign kutusunu açtığında şişenin sıcak kehribar tonu ile polonun soluk yeşili yan yana durur. İkisini birbirine bağlayan küçük bir ayrıntı var. Spikenard’ın ilk anlarında bergamota eşlik eden adaçayı, Heavyweight Polo’nun rengine de adını verir. Parfümün sandal ağacı ve miskle yumuşayan kokusuna ketenin belirgin dokusu eşlik eder.",
        specs: [
          ["Parfüm", "Spikenard"],
          ["Polo", "Heavyweight Polo, adaçayı yeşili"],
          ["Sunum", "İki parça bir arada, koyu yeşil kutuda"],
        ],
      },
      en: {
        name: "Sovereign Set",
        subtitle: "Sage as a scent and a shade",
        description: "Open the deep green box and the warm amber of the bottle sits beside the pale green knit. Sage ties the two together. It lends a herbal edge to the bergamot in Spikenard and gives the Heavyweight Polo its colour. The linen’s distinct grain complements the soft sandalwood and musk.",
        specs: [
          ["Fragrance", "Spikenard"],
          ["Polo", "Heavyweight Polo in sage green"],
          ["Presentation", "Two pieces in one deep green box"],
        ],
      },
      de: {
        name: "Sovereign Set",
        subtitle: "Salbei als Duft und Farbe",
        description: "In der dunkelgrünen Schachtel liegt der bernsteinfarbene Flakon neben dem hellgrünen Polo. Beide verbindet ein feines Detail. Salbei gibt der Bergamotte in Spikenard ihre würzige Note und dem Heavyweight Polo seinen Farbton. Zum weichen Duft von Sandelholz und Moschus passt die markante Struktur des Leinens.",
        specs: [
          ["Duft", "Spikenard"],
          ["Polo", "Heavyweight Polo in Salbeigrün"],
          ["Präsentation", "Zwei Stücke in einer dunkelgrünen Schachtel"],
        ],
      },
      fr: {
        name: "Coffret Sovereign",
        subtitle: "La sauge, en parfum et en couleur",
        description: "Dans le coffret vert profond, l’ambre du flacon côtoie le vert pâle de la maille. Un détail les rapproche. La sauge, qui accompagne la bergamote dès les premières notes de Spikenard, donne aussi son nom à la couleur du polo Heavyweight. Le grain du lin répond à la douceur du santal et du musc.",
        specs: [
          ["Parfum", "Spikenard"],
          ["Polo", "Polo Heavyweight vert sauge"],
          ["Présentation", "Deux pièces dans un coffret vert profond"],
        ],
      },
    },
  },
];

export function catalog(locale: Locale): Product[] {
  const originals = designs.map(({ copy, ...design }) => ({ ...design, ...copy[locale] }));
  const products = [...originals, ...wardrobe(locale), ...objects(locale)];
  const lead = ["orman", "incir", "ada", "tas", "gece", "kemer"];
  return [...lead.map(id => products.find(p=>p.id===id)!), ...products.filter(p=>!lead.includes(p.id))];
}
