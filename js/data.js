/* =========================================================================
   Said Aoubraim — site content
   Sources: Said's own portfolio PDF (bio, series texts, awards, books),
   Les Echos Vannetais portrait (16/12/2023), Bladi.net (31/03/2009).
   Anything marked `confirm: true` is a best guess from the photo itself —
   check the location with Said before going live.
   ========================================================================= */

const PHOTOS = {
  "01": { cat: "landscape", title: "Argan valley, Anti-Atlas" },
  "02": { cat: "landscape", title: "Ksar under the reed shade" },
  "03": { cat: "street", title: "The musician on the wall" },
  "04": { cat: "landscape", title: "Window in the granite" },
  "05": { cat: "surf", title: "Carving the Atlantic" },
  "06": { cat: "surf", title: "Airborne" },
  "07": { cat: "street", title: "Café Restaurant Meftah" },
  "08": { cat: "street", title: "The violet veil" },
  "09": { cat: "street", title: "The elder watches" },
  "10": { cat: "street", title: "Painted street" },
  "11": { cat: "surf", title: "Off the lip" },
  "12": { cat: "surf", title: "White water" },
  "13": { cat: "street", title: "Portrait and the cat" },
  "14": { cat: "street", title: "Two women, one wall" },
  "15": { cat: "surf", title: "The watcher and the wave" },
  "16": { cat: "moments", title: "Light on the face" },
  "17": { cat: "surimpression", title: "Mémoire I" },
  "18": { cat: "landscape", title: "Between the boulders" },
  "19": { cat: "moments", title: "The ladybird and the fern" },
  "20": { cat: "surimpression", title: "Imilchil — painted doors" },
  "21": { cat: "landscape", title: "Les nomades d'Imilchil", note: "2023 · surimpression · 330 × 50 cm" },
  "22": { cat: "surimpression", title: "Mémoire II" },
  "23": { cat: "surimpression", title: "Mémoire III" },
  "24": { cat: "surimpression", title: "The souk inside" },
  "25": { cat: "surimpression", title: "The violet litham" },
  "26": { cat: "surimpression", title: "The herder's dream" },
  "27": { cat: "surimpression", title: "Roots" },
  "28": { cat: "surimpression", title: "Highland" },
  "29": { cat: "landscape", title: "Fantasia" },
  "30": { cat: "surimpression", title: "The road to school" },
  "31": { cat: "surimpression", title: "City in her eyes" },
  "32": { cat: "landscape", title: "Taroudant, the ramparts" },
  "33": { cat: "landscape", title: "Agadir — the collective granary" },
  "34": { cat: "surimpression", title: "Imilchil — the last nomad" },

  /* ---- From Said's portfolio PDF (low resolution: ask Said for originals) ---- */
  "said":   { cat: null, title: "Said Aoubraim", src: "images/pdf/said-portrait.jpg" },
  "tib1": { cat: "tibet", title: "In the incense smoke", src: "images/pdf/tibet-1.jpg" },
  "tib2": { cat: "tibet", title: "Prostration", src: "images/pdf/tibet-2.jpg" },
  "tib3": { cat: "tibet", title: "Smile by the burner", src: "images/pdf/tibet-3.jpg" },
  "tib4": { cat: "tibet", title: "Prayer beads", src: "images/pdf/tibet-4.jpg" },
  "tib5": { cat: "tibet", title: "The red cap", src: "images/pdf/tibet-5.jpg" },
  "tib6": { cat: "tibet", title: "Dharma wheel", src: "images/pdf/tibet-6.jpg" },
  "tib7": { cat: "tibet", title: "Prayer flags", src: "images/pdf/tibet-7.jpg" },
  "enf1": { cat: "children", title: "Les enfants d'en haut I", src: "images/pdf/enfants-1.jpg" },
  "enf2": { cat: "children", title: "Les enfants d'en haut II", src: "images/pdf/enfants-2.jpg" },
  "enf3": { cat: "children", title: "Les enfants d'en haut III", src: "images/pdf/enfants-3.jpg" },
  "enf4": { cat: "children", title: "Les enfants d'en haut IV", src: "images/pdf/enfants-4.jpg" },
  "enf5": { cat: "children", title: "Les enfants d'en haut V", src: "images/pdf/enfants-5.jpg" },
  "enf6": { cat: "children", title: "Les enfants d'en haut VI", src: "images/pdf/enfants-6.jpg" },
  "gre1": { cat: "landscape", title: "Inside the granary", src: "images/pdf/grenier-1.jpg" },
  "gre2": { cat: "landscape", title: "Climbing to the stores", src: "images/pdf/grenier-2.jpg" },
  "gre3": { cat: "landscape", title: "Granary doors", src: "images/pdf/grenier-3.jpg" },
  "gre4": { cat: "landscape", title: "The fortress on the rock", src: "images/pdf/grenier-4.jpg" },
  "sud1": { cat: "landscape", title: "The boat in the sand", src: "images/pdf/sud-1.jpg" },
  "sud2": { cat: "landscape", title: "Granite and the white house", src: "images/pdf/sud-2.jpg" },
  "sud3": { cat: "landscape", title: "Low tide", src: "images/pdf/sud-3.jpg" },
  "sud4": { cat: "landscape", title: "The lagoon", src: "images/pdf/sud-4.jpg" },
  "sud5": { cat: "landscape", title: "The vaulted passage", src: "images/pdf/sud-5.jpg" },
  "sud6": { cat: "landscape", title: "Blue veils", src: "images/pdf/sud-6.jpg" },
  "sud7": { cat: "landscape", title: "The salt road", src: "images/pdf/sud-7.jpg" },
  "sud8": { cat: "landscape", title: "Dry river", src: "images/pdf/sud-8.jpg" },
  "sud9": { cat: "landscape", title: "Dune", src: "images/pdf/sud-9.jpg" },
  "sur1": { cat: "surimpression", title: "Sand lines", src: "images/pdf/surimp-1.jpg" },
  "sur2": { cat: "surimpression", title: "The wall in the face", src: "images/pdf/surimp-2.jpg" },
  "sur3": { cat: "surimpression", title: "Drought", src: "images/pdf/surimp-3.jpg" },
};

/* `series` points at a title in SERIES below; its text shows above the grid when the filter is on */
const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "surimpression", label: "Surimpressions", note: "Portraits built in layers with the surimpression (multiple-exposure) technique: faces that carry their landscapes, markets and villages inside them." },
  { id: "landscape", label: "Le Sud insolite", series: "Le Sud insolite" },
  { id: "children", label: "Les enfants d'en haut", series: "Les enfants d'en haut" },
  { id: "tibet", label: "Tibet", series: "Un thé au Tibet" },
  { id: "street", label: "Walls & streets" },
  { id: "surf", label: "Atlantic" },
  { id: "moments", label: "Moments" },
];

/* Map places. `photos` are keys of PHOTOS. Coordinates are [lat, lng]. */
const PLACES = [
  {
    id: "agadir",
    name: "Agadir",
    region: "Souss · Home & atelier",
    coords: [30.4202, -9.5982],
    scope: "morocco",
    photos: ["15", "05", "11", "06", "12", "08", "07", "09", "03", "13", "14", "10"],
    confirm: true, // murals: confirm which village/street they were painted in
    story: [
      "Agadir is home. Behind a freshly painted door, Said's atelier and gallery smells of mint tea and Moroccan pastries, with cameras sitting here and there and portraits and landscapes covering the walls.",
      "He founded the city's first photography club, co-founded the Moroccan Photographic Association, and now teaches at Agadir's institute of journalism. His book <em>Agadir : la ville impassible</em> came out in 2014.",
      "In April 2015 he hung his Tibet series, <em>Un thé au Tibet</em>, on the walls of the city's Museum of Amazigh Heritage.",
    ],
    quote: "I don't know whether I travel to take photographs, or whether travelling makes me take them. I've never solved that question.",
  },
  {
    id: "imilchil",
    name: "Imilchil",
    region: "Eastern High Atlas · \"Le petit Tibet\"",
    coords: [32.1556, -5.6339],
    scope: "morocco",
    photos: ["21", "20", "34", "26", "28"],
    story: [
      "In the heart of the eastern High Atlas live Amazigh nomad tribes. Every year Imilchil holds a moussem like no other: the engagement festival, where in three days young couples meet and marry on the spot.",
      "For more than twelve years Said went back every year and became friends with these families. They told him they were the last generation of nomads. Their children were leaving for the cities, and nobody would come after them.",
      "His photographs are both a record and a tribute to that last, courageous generation. In 2023 they became a book, <em>Imilchil : la dernière génération des nomades</em>. He later found French army archives from 1934 comparing the nomads of Imilchil to Tibetans, which is why the region is called \"Little Tibet\".",
    ],
  },
  {
    id: "tafraout",
    name: "Tafraout",
    region: "Anti-Atlas · Granite country",
    coords: [29.7225, -8.9744],
    scope: "morocco",
    photos: ["04", "18", "sud2", "01"],
    confirm: true,
    story: [
      "Said was born in 1957 in the high country of the Anti-Atlas. Long before he went abroad, he took apart his own country frame by frame: its beaches, mountains, rivers and dunes.",
      "\"At first I wasn't drawn to anywhere else,\" he says. \"I found everything at home in Morocco.\" Those first years became books, including <em>Tafraout : éléments d'un site</em> (2003).",
    ],
  },
  {
    id: "igoudars",
    name: "The Agadirs",
    region: "Anti-Atlas · Collective granaries",
    coords: [29.2367, -9.1889],
    scope: "morocco",
    photos: ["33", "gre1", "gre2", "gre3", "gre4"],
    confirm: true,
    story: [
      "Agadirs, or igoudar, are collective granaries: majestic fortresses whose magic is inside, in their doors, stairways and storerooms. Said calls them \"the ancestors of banks\": traditional safes laid out to match a whole way of life.",
      "To him they are a source of Amazigh pride and collective memory, a heritage that must be protected. His first book, <em>Igoudars : patrimoine du Sud</em>, came out in 2000. He came back to them in 2023 with <em>Igoudar Souss-Massa : les greniers de la vie</em>.",
    ],
  },
  {
    id: "taroudant",
    name: "Taroudant",
    region: "Souss valley",
    coords: [30.4703, -8.877],
    scope: "morocco",
    photos: ["32"],
    story: [
      "The ochre walls of Taroudant sit at the heart of the Souss plain, the region Said has walked for decades and gathered in <em>Le triangle du Souss</em> (2011).",
    ],
  },
  {
    id: "ksar",
    name: "Aït Benhaddou",
    region: "Ouarzazate · The ksour road",
    coords: [31.047, -7.1296],
    scope: "morocco",
    photos: ["02"],
    confirm: true,
    story: [
      "\"A vision of another south: a different, singular south that shows other forms of life.\" That is how Said introduces <em>Le Sud insolite</em>, his series on the places and \"people of little\" of southern Morocco.",
    ],
  },
  {
    id: "tantan",
    name: "Tan-Tan",
    region: "Saharan gateway · The moussem",
    coords: [28.438, -11.1032],
    scope: "morocco",
    photos: ["29"],
    confirm: true,
    story: [
      "The Tan-Tan moussem brings together the nomadic tribes of the Sahara. Said dedicated a book to it, <em>Le Moussem de Tan-Tan</em> (2010).",
    ],
  },
  {
    id: "paris",
    name: "Paris",
    region: "France · Where it began, twice",
    coords: [48.8548, 2.3567],
    scope: "world",
    photos: [],
    story: [
      "As a child, Said found a photo hidden at the back of a drawer: his grandfather, posing in a suit in a Paris studio. He had only ever known him in babouches and djellaba. He was fascinated that a photograph could change how someone looked, and that it could hold a moment forever.",
      "Years later, in 1998, Said was one of the artists selected for a residency at the Cité Internationale des Arts in Paris.",
    ],
  },
  {
    id: "doha",
    name: "Doha",
    region: "Qatar · First gold, 2008",
    coords: [25.2854, 51.531],
    scope: "world",
    photos: [],
    story: [
      "His first gold medal: the Al-Thani Award in Doha. More than 5,600 photographers from 92 countries entered over 49,000 images in a competition run under the International Federation of Photographic Art (FIAP).",
      "Since then, his work has been accepted in more than 73 international salons, in over 42 countries on five continents.",
    ],
  },
  {
    id: "tibet",
    name: "Tibet",
    region: "Lhasa · Nepal · India",
    coords: [29.65, 91.1],
    scope: "world",
    photos: ["tib5", "tib1", "tib2", "tib3", "tib4", "tib6", "tib7"],
    story: [
      "The first time he heard about Tibet was on television. The faces looked familiar, uncannily like the nomads of Imilchil. \"After that I only had one idea in my head: go to Tibet.\"",
      "He prepared for two years, then spent 45 days crossing Tibet, Nepal and India. \"I didn't see Tibet, I felt it.\" He went looking for the differences between Amazigh and Tibetan peoples and kept finding the similarities: in faces, music, food, clothing and jewellery.",
      "He calls it his most beautiful and most moving journey: spiritual, a rite of passage. It became the book and exhibition <em>Un thé au Tibet</em> (2014).",
    ],
    quote: "I don't make the journey. The journey makes me, and unmakes me.",
  },
];

/* ---------------------------------------------------------------------------
   PROJECTS — texts translated from Said's portfolio PDF, plus press sources.
   --------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "imilchil",
    title: "Les derniers nomades d'Imilchil",
    en: "The last nomads of Imilchil",
    meta: "High Atlas · 12+ years · Book, 2023",
    photo: "21",
    focus: "center 88%", // where the home card crop sits (the nomads, not the sky)
    more: ["34", "20", "26", "28"],
    place: "imilchil",
    work: null,
    short: "Twelve years of yearly visits to the Amazigh nomads of the eastern High Atlas, the last generation of their kind.",
    text: [
      "Imilchil, or Little Tibet, lies in the heart of Morocco's eastern High Atlas, home to nomadic Amazigh tribes. Every year it holds a moussem unlike any other in the world: the engagement festival, where in three days young people meet and marry on the spot.",
      "“For twelve years I have gone there every year to meet these nomads, with whom I have formed bonds of friendship. Sadly, in recent years we have seen waves of nomad children leaving for the cities, which threatens the next generation.",
      "My work as a photographer is both a testimony and a tribute to this last, courageous generation of Amazigh nomads.”",
    ],
  },
  {
    id: "agadirs",
    title: "Les Agadirs : ancêtres des banques",
    en: "The granaries: ancestors of banks",
    meta: "Anti-Atlas · Souss-Massa · Books, 2000 & 2023",
    photo: "33",
    more: ["gre4", "gre2", "gre1", "gre3"],
    place: "igoudars",
    work: null,
    short: "The collective granaries of the south: fortresses with a living soul, and a heritage that must be saved.",
    text: [
      "The Agadirs, or collective granaries, are majestic fortresses, buildings with a living soul. Their magic is on the inside: the doors, the stairways, the storerooms.",
      "The architecture and layout of these traditional “safes” are the image of a whole way of life. They remain a symbol of Amazigh pride, a collective memory, a heritage that absolutely must be safeguarded.",
    ],
  },
  {
    id: "tibet",
    title: "Un thé au Tibet",
    en: "Tea in Tibet",
    meta: "Tibet · Nepal · India · 45 days · Book, 2014",
    photo: "tib5",
    more: ["tib1", "tib3", "tib2", "tib4", "tib6", "tib7"],
    place: "tibet",
    work: "tibet",
    short: "A 45-day journey to the roof of the world, looking for the differences between Amazigh and Tibetan peoples, and finding the resemblances.",
    text: [
      "“Reaching Tibet, ‘the forbidden city’, the roof of the world, is no easy thing. My journey is an invitation to discover the priceless spiritual and cultural heritage of Tibet, a country more mysterious and fascinating than ever, where the earth converses with the sky.",
      "It is hard to explain my journey and why I travel. I don't make the journey; the journey makes me and unmakes me. I didn't see Tibet, I felt it. Everyone who has entered this country has been struck by how present the sacred is, for everything there is sacred, even the infinite.",
      "The main aim of my trip was to look for similarities between the Amazigh and Tibetan peoples. Deep down I was looking for the differences between cultures and people, and I found the resemblances.”",
      "The series was shown at the Museum of Amazigh Heritage in Agadir from 9 April to 2 May 2015.",
    ],
  },
  {
    id: "enfants",
    title: "Les enfants d'en haut",
    en: "The children of the heights",
    meta: "Mountain villages · Black and white",
    photo: "enf4",
    more: ["enf1", "enf2", "enf3", "enf5", "enf6"],
    place: null,
    work: "children",
    short: "Like children everywhere, mountain children love to play. Their parents hope for something more.",
    text: [
      "Like all the children of the world, the children of the mountains love to play and express their creativity.",
      "“I want my children to have an education and a profession. I don't want them to suffer like us,” confides young Ali's father.",
      "To improve their living conditions, the children of the heights fully deserve the attention of those in charge.",
    ],
  },
  {
    id: "sud",
    title: "Le Sud insolite",
    en: "The unexpected south",
    meta: "Southern Morocco · Coast, desert, villages",
    photo: "sud7",
    more: ["sud1", "sud2", "sud3", "sud4", "sud5", "sud6", "sud8", "sud9", "18", "04", "01", "02", "32", "29"],
    place: "tafraout",
    work: "landscape",
    short: "Another south, singular and unexpected: the memory of places, and of “people of little”.",
    text: [
      "A vision of another south: a different, singular south that bears witness to other forms of life.",
      "Isn't this vision here to open another path for us, to give access to precious moments in the memory of places and of “people of little”, to another setting of impressions and emotional shocks?",
    ],
  },
  {
    id: "surimpressions",
    title: "Surimpressions",
    en: "Multiple exposures",
    meta: "Portraits · Ongoing",
    photo: "22",
    more: ["23", "17", "24", "25", "27", "30", "31", "sur1", "sur2", "sur3", "34", "20", "26", "28"],
    place: null,
    work: "surimpression",
    short: "Faces that carry their landscapes inside them, built layer by layer.",
    text: [
      "Said's signature portraits are built with the surimpression technique: layer upon layer, a face takes in the market, the village, the herd or the mountains it comes from.",
      "His large piece <em>Les nomades d'Imilchil</em> (2023) uses the technique across 330 × 50 cm.",
    ],
  },
];

/* Work-page filters point at a project for their description */
CATEGORIES.forEach((c) => {
  const map = { surimpression: "surimpressions", landscape: "sud", children: "enfants", tibet: "tibet" };
  if (map[c.id]) c.project = map[c.id];
});

/* ---------------------------------------------------------------------------
   BOOKS — titles/years from the PDF. Descriptions only state what is known;
   ask Said for covers and a blurb for each (only "Maroc" has a cover so far).
   --------------------------------------------------------------------------- */
const BOOKS = [
  {
    id: "igoudars-2023", year: "2023", title: "Igoudar Souss-Massa", sub: "Les greniers de la vie",
    project: "agadirs",
    text: "Said returns to the subject of his very first book: the collective granaries of the Souss-Massa region, which he calls “the granaries of life”.",
  },
  {
    id: "imilchil-2023", year: "2023", title: "Imilchil", sub: "La dernière génération des nomades",
    project: "imilchil",
    text: "The book of more than twelve years of yearly visits to the Amazigh nomads of Imilchil, a testimony and a tribute to the last generation to live this way.",
  },
  {
    id: "maroc-2018", year: "2018", title: "Maroc", sub: "Regards en perspective", cover: "images/pdf/book-maroc.jpg",
    text: "A collective book of views of Morocco, to which Said contributed his photographs.",
  },
  {
    id: "tibet-2014", year: "2014", title: "Un thé au Tibet", sub: "",
    project: "tibet",
    text: "From his 45-day journey across Tibet, Nepal and India, in search of the resemblances between the Amazigh and Tibetan peoples. The photographs were exhibited at the Museum of Amazigh Heritage in Agadir in spring 2015.",
  },
  {
    id: "agadir-2014", year: "2014", title: "Agadir", sub: "La ville impassible",
    text: "An art edition on Agadir by the writer and professor Hassan Wahbi, the first book from Éditions Azigzao. Neither a guide nor a history book, it looks at the city from the inside. Said photographed its moments of everyday life and its landmark monuments, alongside the photographer Michel Monteaux.",
  },
  {
    id: "souss-2011", year: "2011", title: "Le triangle du Souss", sub: "",
    text: "A book on the Souss, the region around Agadir where Said lives and works.",
  },
  {
    id: "tantan-2010", year: "2010", title: "Le Moussem de Tan-Tan", sub: "",
    text: "The great annual gathering of the nomadic peoples of the Sahara at Tan-Tan, with its fantasias, tents and camel markets, recognised by UNESCO as intangible cultural heritage.",
  },
  {
    id: "ajgal-2008", year: "2008", title: "Ajgal", sub: "Patrimoine amazigh",
    text: "A book on Amazigh heritage, the thread that runs through all of Said's work.",
  },
  {
    id: "tafraout-2003", year: "2003", title: "Tafraout", sub: "Éléments d'un site",
    text: "Tafraout, in the granite heart of the Anti-Atlas: its rocks, valleys and villages.",
  },
  {
    id: "igoudars-2000", year: "2000", title: "Igoudars", sub: "Patrimoine du Sud",
    project: "agadirs",
    text: "His first book, devoted to the igoudar, the fortified collective granaries of southern Morocco.",
  },
];

/* ---------------------------------------------------------------------------
   VISIT — DRAFT: prices, days and times are placeholders to confirm with Said.
   --------------------------------------------------------------------------- */
const VISIT = {
  whatsapp: "212661795566",
  address: "342, Bd Moulay Ismail, Ennahda, Agadir",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=342+Boulevard+Moulay+Ismail+Agadir",
  days: "Tuesday to Saturday",
  sessions: ["10:30", "16:30"],
  duration: "About 1 hour 30",
  tickets: [
    {
      id: "tea", name: "Visit & tea", price: 30,
      text: "The gallery and the library at your own pace, with a glass of mint tea.",
    },
    {
      id: "said", name: "Visit with Said", price: 50,
      text: "A guided visit with Said himself: the stories behind the photographs and the books, over mint tea.",
    },
  ],
  note: "Pay on arrival, in cash. Groups of more than 8, ask us first.",
};

const QUOTES = [
  { text: "I don't know whether I travel to take photographs, or whether travelling makes me take them. I've never solved that question.", where: "" },
  { text: "I don't make the journey. The journey makes me, and unmakes me.", where: "Un thé au Tibet" },
  { text: "I didn't see Tibet, I felt it.", where: "Un thé au Tibet" },
];

const DISTINCTIONS = [
  ["AFIAP", "Artiste de la Fédération Internationale de l'Art Photographique"],
  ["EFIAP", "Excellence de la Fédération Internationale de l'Art Photographique"],
  ["PPSA", "Proficiency, Photographic Society of America"],
  ["GPU CR1", "Global Photographic Union, Crown 1"],
];

const AWARDS = {
  2007: ["Public prize, Oberursel, Frankfurt, Germany"],
  2008: ["Gold medal, The Al-Thani Award, Qatar"],
  2010: ["Wissam Al Madina, City of Agadir"],
  2012: ["Canon Competition prize"],
  2014: ["Bronze medal, Romania"],
  2016: [
    "FIAP honourable mention, Bordeaux, France",
    "GPU honourable mention, Cyprus",
    "Honourable mention, Institute of Photography, New Jersey, USA",
    "Honourable mention, Singapore",
    "Best work prize, ACADE, France",
    "GPU honourable mention, Greece",
    "Honourable mention, Montenegro",
  ],
  2017: [
    "Bronze medal, Image sans frontière, Italy",
    "PSA gold medal, Italy",
    "Honourable mention, Serbia",
    "Honourable mention, \"Zeta\", Montenegro",
  ],
  2018: [
    "Honourable mention, Campina Exhibition, Romania",
    "Silver medal, Photophylles, Bordeaux, France",
    "SPF gold medal, Scotland",
    "Honourable mention, Wareham, England",
    "PSA honourable mention, Hoorn, Netherlands",
    "ISO bronze medal, Belgium",
    "FIAP honourable mention, Nature, Brazil",
  ],
  2019: [
    "FIAP bronze medal, Nature, Serbia",
    "Honourable mention, Nature, Serbia",
    "Two honourable mentions, Bangladesh",
    "Bronze medal, Sri Lanka",
    "Honourable mention, Sri Lanka",
    "Silver medal, Brookline, New York, USA",
    "Honourable mention, Budapest, Hungary",
  ],
  2020: [
    "Gold medal, NYPA, New York, USA",
    "Three gold medals, JMC, India",
    "Certificate of merit, JMC, India",
    "Best insect medal, JMC, India",
  ],
  2021: [
    "FIAP gold medal, Iceland",
    "Salon medal, Iceland",
    "Silver medal, \"Quick\", Turkey",
    "Salon medal, \"Quick\", Turkey",
    "Salon medal, Pathshala, India",
  ],
};

/* ---------------------------------------------------------------------------
   STORY — his life, for the Journey page. Sources:
   Les Echos Vannetais portrait (16/12/2023), Said's portfolio PDF,
   Bladi.net (31/03/2009), Revue des Études Amazighes vol. 9 no. 2 (2025),
   Le Blog d'Agadir (2015, 2017). Quotes are his, translated from French.
   --------------------------------------------------------------------------- */
/* JOURNEY — the map page's timeline, oldest first, each line kept short.
   `bend: true` draws the line as a long winding road into that entry (a big change of life).
   `place` opens that place on the map below. */
const JOURNEY = [
  { when: "1957", lines: ["Born in the Anti-Atlas", "Souss, Morocco"], place: "tafraout" },
  { when: "Childhood", lines: ["A photograph in a drawer", "His grandfather, in a Paris studio"] },
  { when: "Years later", lines: ["Catches “the photography virus”", "from a teacher who travelled"] },
  { when: "30 years", lines: ["Teacher of life and earth sciences", "Photographs Morocco first"] },
  { when: "1998", lines: ["Artist residency", "Cité Internationale des Arts", "Paris, France"], place: "paris", bend: true },
  { when: "2000", lines: ["First book, Igoudars", "The collective granaries"], place: "igoudars" },
  { when: "2008", lines: ["Gold medal, Al-Thani Award", "Doha, Qatar"], place: "doha" },
  { when: "2010", lines: ["Wissam Al Madina", "Agadir, Morocco"], place: "agadir" },
  { when: "2014", lines: ["45 days in Tibet, Nepal, India", "Book, Un thé au Tibet"], place: "tibet", bend: true },
  { when: "2023", lines: ["The last nomads", "Book, Imilchil", "High Atlas, Morocco"], place: "imilchil" },
  { when: "Today", lines: ["Atelier and gallery", "Agadir, Morocco"], place: "agadir" },
];

/* the map page's route: Morocco first (in the detail), then the world */
const MAP_ROUTE = ["tafraout", "igoudars", "tantan", "agadir", "taroudant", "ksar", "imilchil", "paris", "doha", "tibet"];

const STORY = [
  {
    when: "1957", title: "Born in the Anti-Atlas",
    text: ["Said Aoubraim is born in the high country of the Anti-Atlas, in the south of Morocco: the land of granite villages and collective granaries he will spend his life photographing."],
    photo: "18",
  },
  {
    when: "Childhood", title: "The photo in the drawer",
    text: [
      "Hidden at the back of a drawer, he finds a photograph of his grandfather, taken in a studio in Paris: a suit, a confident pose. Said had only ever known him in babouches and djellaba.",
      "It fascinates him. How could a photograph change the way someone looks? More than that, it could hold a moment forever.",
    ],
  },
  {
    when: "Years later", title: "Catching the virus",
    text: ["A teacher, a great traveller and photographer himself, takes him into this world."],
    quote: "I caught the photography virus, I learned a lot with him. For me it's like writing, poetry, theatre, music: a way of carrying feelings and messages. I wondered whether I could put it at the service of causes, of heritage, of our identity.",
    photo: "said",
  },
  {
    when: "30 years", title: "A teacher with a camera",
    text: ["For more than thirty years he teaches life and earth sciences. He knows photography won't pay the bills, and he refuses to choose between his art and an ordinary life: studies, a job, a home, a family."],
    quote: "I'm the normal Moroccan, but I live my passion. I'm a particular example.",
  },
  {
    when: "First years", title: "Morocco first",
    text: ["Before any trip abroad, he photographs his own country, from the coast of the Souss to the dunes of the south."],
    quote: "At first I had no pull towards abroad. I found everything at home in Morocco. I took apart its beaches, its mountains, its rivers and its dunes. That's where I spent my first years of photography.",
    photo: "sud7",
  },
  {
    when: "1998", title: "Paris",
    text: ["He is selected for a residency at the Cité Internationale des Arts in Paris, the city where his grandfather once posed for that studio portrait."],
  },
  {
    when: "2000", title: "The granaries, a first book",
    text: [
      "His first book, <em>Igoudars : Patrimoine du Sud</em>, is devoted to the fortified collective granaries of the south. The same year he begins exhibiting at the Museum of Amazigh Heritage in Agadir, now the Agadir Art Museum.",
      "More books follow: Tafraout (2003), Ajgal (2008), the Moussem of Tan-Tan (2010), the Souss (2011).",
    ],
    photo: "gre2",
  },
  {
    when: "2008", title: "Gold in Doha",
    text: ["His first gold medal, at the Al-Thani Award in Qatar, a contest of more than 5,600 photographers from 92 countries. The prizes never stop after that: medals in Europe, Asia and the Americas, and the titles AFIAP, EFIAP, PPSA and GPU CR1."],
  },
  {
    when: "12 years", title: "The last nomads",
    text: ["High in the eastern Atlas, he befriends the nomads of Imilchil and returns every year. They tell him they are the last generation to live this way. His photographs become his tribute to them, and in 2023 a book."],
    photo: "34",
    place: "imilchil",
  },
  {
    when: "2014", title: "Tea in Tibet",
    text: [
      "He first sees Tibet on television, and the faces look familiar: they remind him of the nomads of Imilchil. He has to go and see. After two years of preparation he crosses Tibet, Nepal and India for 45 days.",
      "Later he finds French army archives from 1934 that note the same resemblance, and call Imilchil “little Tibet”. He hadn't been wrong. The book <em>Un thé au Tibet</em> comes out in 2014, and the photographs are shown in Agadir in 2015.",
    ],
    quote: "My most beautiful journey, the most moving, the most interesting: a spiritual and initiatory journey.",
    photo: "tib1",
    place: "tibet",
  },
  {
    when: "Passing it on", title: "Teaching others to see",
    text: ["He founds Agadir's first photography club, co-founds the Moroccan Photographic Association, leads workshops at the university and teaches at the city's institute of journalism. In 2010 Agadir awards him the Wissam Al Madina."],
  },
  {
    when: "Today", title: "A memory for the region",
    text: ["The Agadir Art Museum keeps 95 of his photographs, given over the years: the granaries, Tafraout, new Agadir and Asmoukl. In 2025 the <em>Revue des Études Amazighes</em> published a study of this archive as a visual memory of Amazigh heritage. Said still travels, and still opens his door, with mint tea, to anyone who wants to look."],
    photo: "33",
  },
];

/* width ÷ height of every photo, so layouts can reserve the right space before images load */
const RATIOS = {"01": 1.5056, "02": 1.7291, "03": 0.7267, "04": 0.7733, "05": 1.3841, "06": 1.5019, "07": 1.5345, "08": 1.3575, "09": 1.5228, "10": 1.3245, "11": 1.5345, "12": 1.5326, "13": 1.5584, "14": 1.4851, "15": 1.4634, "16": 0.785, "17": 1.1111, "18": 1.3333, "19": 0.8708, "20": 1.1111, "21": 0.6758, "22": 1.1111, "23": 1.1111, "24": 1.1111, "25": 1.1111, "26": 1.1111, "27": 1.1111, "28": 1.1111, "29": 1.6997, "30": 1.1111, "31": 1.1111, "32": 1.5019, "33": 1.5019, "34": 1.1111, "said": 1.2464, "tib1": 0.6693, "tib2": 1.4973, "tib3": 1.2878, "tib4": 0.8388, "tib5": 1.4951, "tib6": 1.4951, "tib7": 1.4951, "enf1": 1.4169, "enf2": 1.3993, "enf3": 1.3344, "enf4": 1.398, "enf5": 1.3856, "enf6": 1.5017, "gre1": 1.3333, "gre2": 0.6661, "gre3": 1.4784, "gre4": 0.6661, "sud1": 1.5213, "sud2": 1.3244, "sud3": 1.3155, "sud4": 1.3106, "sud5": 1.2709, "sud6": 0.7623, "sud7": 1.4631, "sud8": 1.5362, "sud9": 1.5614, "sur1": 1.1111, "sur2": 1.1098, "sur3": 1.1111};
