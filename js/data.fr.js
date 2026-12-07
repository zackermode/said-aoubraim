/* =========================================================================
   Said Aoubraim — French content
   The site is in French by default (English is the other choice, in the footer).
   js/data.js holds the English texts; this file lays the French over them when
   the page is in French. Same ids, same order: change both files together.
   Said's own words (quotes, project texts) were translated back from English:
   replace them with his original French wording when we have it.
   ========================================================================= */
(() => {
  if (document.documentElement.lang === "en") return;

  const photos = {
    "01": "Vallée d'arganiers, Anti-Atlas",
    "02": "Ksar sous l'ombrage de roseaux",
    "03": "Le musicien sur le mur",
    "04": "Fenêtre dans le granit",
    "05": "Sculpter l'Atlantique",
    "06": "En plein vol",
    "07": "Café Restaurant Meftah",
    "08": "Le voile violet",
    "09": "Le regard de l'ancien",
    "10": "Rue peinte",
    "11": "Au sommet de la vague",
    "12": "L'écume",
    "13": "Le portrait et le chat",
    "14": "Deux femmes, un mur",
    "15": "Le guetteur et la vague",
    "16": "La lumière sur le visage",
    "18": "Entre les rochers",
    "19": "La coccinelle et la fougère",
    "20": "Imilchil — portes peintes",
    "24": "Le souk intérieur",
    "25": "Le litham violet",
    "26": "Le rêve du berger",
    "27": "Racines",
    "28": "Hautes terres",
    "30": "Le chemin de l'école",
    "31": "La ville dans ses yeux",
    "32": "Taroudant, les remparts",
    "33": "Agadir — le grenier collectif",
    "34": "Imilchil — le dernier nomade",
    tib1: "Dans la fumée d'encens",
    tib2: "Prosternation",
    tib3: "Sourire près du brûleur",
    tib4: "Le chapelet",
    tib5: "Le bonnet rouge",
    tib6: "La roue du dharma",
    tib7: "Drapeaux de prière",
    gre1: "Dans le grenier",
    gre2: "Monter aux réserves",
    gre3: "Portes du grenier",
    gre4: "La forteresse sur le rocher",
    sud1: "La barque dans le sable",
    sud2: "Le granit et la maison blanche",
    sud3: "Marée basse",
    sud4: "La lagune",
    sud5: "Le passage voûté",
    sud6: "Voiles bleus",
    sud7: "La route du sel",
    sud8: "Oued à sec",
    sud9: "Dune",
    sur1: "Lignes de sable",
    sur2: "Le mur dans le visage",
    sur3: "Sécheresse",
  };
  Object.entries(photos).forEach(([id, title]) => PHOTOS[id] && (PHOTOS[id].title = title));

  const categories = {
    all: { label: "Tout" },
    surimpression: { note: "Des portraits construits en couches avec la technique de la surimpression (exposition multiple) : des visages qui portent en eux leurs paysages, leurs marchés et leurs villages." },
    street: { label: "Murs & rues" },
    surf: { label: "Atlantique" },
    moments: { label: "Instants" },
  };
  CATEGORIES.forEach((c) => categories[c.id] && Object.assign(c, categories[c.id]));

  const places = {
    agadir: {
      region: "Souss · Maison et atelier",
      story: [
        "Agadir, c'est la maison. Derrière une porte fraîchement repeinte, l'atelier-galerie de Said sent le thé à la menthe et les pâtisseries marocaines ; des appareils photo traînent çà et là, et portraits et paysages couvrent les murs.",
        "Il a fondé le premier club photo de la ville, cofondé l'Association marocaine de photographie, et enseigne aujourd'hui à l'institut de journalisme d'Agadir. Son livre <em>Agadir : la ville impassible</em> est paru en 2014.",
        "En avril 2015, il a accroché sa série sur le Tibet, <em>Un thé au Tibet</em>, aux murs du Musée du patrimoine amazigh de la ville.",
      ],
      quote: "Je ne sais pas si je voyage pour prendre des photos, ou si c'est le voyage qui me fait photographier. Je n'ai jamais résolu cette question.",
    },
    imilchil: {
      region: "Haut Atlas oriental · « Le petit Tibet »",
      story: [
        "Au cœur du Haut Atlas oriental vivent des tribus nomades amazighes. Chaque année, Imilchil accueille un moussem pas comme les autres : la fête des fiançailles, où en trois jours de jeunes couples se rencontrent et se marient sur place.",
        "Pendant plus de douze ans, Said y est retourné chaque année et s'est lié d'amitié avec ces familles. Elles lui ont dit qu'elles étaient la dernière génération de nomades : leurs enfants partaient pour les villes, et personne ne viendrait après eux.",
        "Ses photographies sont à la fois un témoignage et un hommage à cette dernière génération courageuse. En 2023, elles sont devenues un livre, <em>Imilchil : la dernière génération des nomades</em>. Il a ensuite retrouvé des archives de l'armée française de 1934 qui comparaient les nomades d'Imilchil aux Tibétains : c'est pourquoi on appelle la région « le petit Tibet ».",
      ],
    },
    tafraout: {
      region: "Anti-Atlas · Pays du granit",
      story: [
        "Said est né en 1957 dans le haut pays de l'Anti-Atlas. Bien avant de partir à l'étranger, il a parcouru son propre pays image par image : ses plages, ses montagnes, ses rivières et ses dunes.",
        "« Au début, je n'étais attiré par aucun ailleurs, dit-il. Je trouvais tout chez moi, au Maroc. » Ces premières années sont devenues des livres, dont <em>Tafraout : éléments d'un site</em> (2003).",
      ],
    },
    igoudars: {
      name: "Les Agadirs",
      region: "Anti-Atlas · Greniers collectifs",
      story: [
        "Les agadirs, ou igoudar, sont des greniers collectifs : de majestueuses forteresses dont la magie est à l'intérieur, dans leurs portes, leurs escaliers et leurs réserves. Said les appelle « les ancêtres des banques » : des coffres-forts traditionnels organisés à l'image de tout un mode de vie.",
        "Pour lui, ils sont une source de fierté amazighe et une mémoire collective, un patrimoine qu'il faut protéger. Son premier livre, <em>Igoudars : patrimoine du Sud</em>, est paru en 2000. Il y est revenu en 2023 avec <em>Igoudar Souss-Massa : les greniers de la vie</em>.",
      ],
    },
    taroudant: {
      region: "Vallée du Souss",
      story: [
        "Les remparts ocre de Taroudant se dressent au cœur de la plaine du Souss, la région que Said parcourt depuis des décennies et qu'il a réunie dans <em>Le triangle du Souss</em> (2011).",
      ],
    },
    ksar: {
      region: "Ouarzazate · La route des ksour",
      story: [
        "« Une vision d'un autre Sud : un Sud différent, singulier, qui témoigne d'autres formes de vie. » C'est ainsi que Said présente <em>Le Sud insolite</em>, sa série sur les lieux et les « gens de peu » du Sud marocain.",
      ],
    },
    tantan: {
      region: "Porte du Sahara · Le moussem",
      story: [
        "Le moussem de Tan-Tan rassemble les tribus nomades du Sahara. Said lui a consacré un livre, <em>Le Moussem de Tan-Tan</em> (2010).",
      ],
    },
    paris: {
      region: "France · Là où tout a commencé, deux fois",
      story: [
        "Enfant, Said a trouvé une photo cachée au fond d'un tiroir : son grand-père, posant en costume dans un studio parisien. Il ne l'avait jamais connu qu'en babouches et en djellaba. Il a été fasciné qu'une photographie puisse changer l'apparence de quelqu'un, et retenir un instant pour toujours.",
        "Des années plus tard, en 1998, Said a fait partie des artistes sélectionnés pour une résidence à la Cité internationale des arts à Paris.",
      ],
    },
    doha: {
      region: "Qatar · Première médaille d'or, 2008",
      story: [
        "Sa première médaille d'or : le prix Al-Thani à Doha. Plus de 5 600 photographes de 92 pays y avaient présenté plus de 49 000 images, dans un concours placé sous l'égide de la Fédération internationale de l'art photographique (FIAP).",
        "Depuis, son travail a été retenu dans plus de 73 salons internationaux, dans plus de 42 pays sur cinq continents.",
      ],
    },
    tibet: {
      region: "Lhassa · Népal · Inde",
      story: [
        "La première fois qu'il a entendu parler du Tibet, c'était à la télévision. Les visages lui semblaient familiers, étrangement proches de ceux des nomades d'Imilchil. « Après ça, je n'avais plus qu'une idée en tête : aller au Tibet. »",
        "Il s'est préparé pendant deux ans, puis a passé 45 jours à traverser le Tibet, le Népal et l'Inde. « Je n'ai pas vu le Tibet, je l'ai ressenti. » Il est parti chercher les différences entre les peuples amazigh et tibétain, et n'a cessé de trouver des ressemblances : dans les visages, la musique, la cuisine, les vêtements et les bijoux.",
        "Il en parle comme de son plus beau et plus émouvant voyage : spirituel, un rite de passage. Il est devenu le livre et l'exposition <em>Un thé au Tibet</em> (2014).",
      ],
      quote: "Je ne fais pas le voyage. C'est le voyage qui me fait, et me défait.",
    },
  };
  PLACES.forEach((p) => places[p.id] && Object.assign(p, places[p.id]));

  const projects = {
    imilchil: {
      meta: "Haut Atlas · Plus de 12 ans · Livre, 2023",
      short: "Douze ans de visites annuelles chez les nomades amazighs du Haut Atlas oriental, les derniers à vivre ainsi.",
      text: [
        "Imilchil, ou le petit Tibet, se trouve au cœur du Haut Atlas oriental marocain, terre de tribus nomades amazighes. Chaque année s'y tient un moussem unique au monde : la fête des fiançailles, où en trois jours les jeunes se rencontrent et se marient sur place.",
        "« Depuis douze ans, je m'y rends chaque année pour rencontrer ces nomades, avec qui j'ai tissé des liens d'amitié. Malheureusement, ces dernières années, on assiste à des vagues de départs d'enfants de nomades vers les villes, ce qui menace la génération suivante.",
        "Mon travail de photographe est à la fois un témoignage et un hommage à cette dernière et courageuse génération de nomades amazighs. »",
      ],
    },
    agadirs: {
      meta: "Anti-Atlas · Souss-Massa · Livres, 2000 et 2023",
      short: "Les greniers collectifs du Sud : des forteresses à l'âme vivante, et un patrimoine à sauver.",
      text: [
        "Les agadirs, ou greniers collectifs, sont de majestueuses forteresses, des bâtiments à l'âme vivante. Leur magie est à l'intérieur : les portes, les escaliers, les réserves.",
        "L'architecture et l'organisation de ces « coffres-forts » traditionnels sont l'image de tout un mode de vie. Ils restent un symbole de fierté amazighe, une mémoire collective, un patrimoine qu'il faut absolument sauvegarder.",
      ],
    },
    tibet: {
      meta: "Tibet · Népal · Inde · 45 jours · Livre, 2014",
      short: "Un voyage de 45 jours sur le toit du monde, à la recherche des différences entre peuples amazigh et tibétain, et la découverte de leurs ressemblances.",
      text: [
        "« Atteindre le Tibet, “la cité interdite”, le toit du monde, n'est pas chose facile. Mon voyage est une invitation à découvrir l'inestimable patrimoine spirituel et culturel du Tibet, un pays plus mystérieux et fascinant que jamais, où la terre converse avec le ciel.",
        "Il est difficile d'expliquer mon voyage et pourquoi je voyage. Je ne fais pas le voyage, c'est le voyage qui me fait et me défait. Je n'ai pas vu le Tibet, je l'ai ressenti. Tous ceux qui sont entrés dans ce pays ont été frappés par la présence du sacré, car tout y est sacré, même l'infini.",
        "Le but principal de mon voyage était de chercher les similitudes entre les peuples amazigh et tibétain. Au fond, je cherchais les différences entre les cultures et les gens, et j'ai trouvé les ressemblances. »",
        "La série a été exposée au Musée du patrimoine amazigh d'Agadir du 9 avril au 2 mai 2015.",
      ],
    },
    enfants: {
      meta: "Villages de montagne · Noir et blanc",
      short: "Comme tous les enfants, les enfants de la montagne aiment jouer. Leurs parents espèrent davantage.",
      text: [
        "Comme tous les enfants du monde, les enfants de la montagne aiment jouer et exprimer leur créativité.",
        "« Je veux que mes enfants aient une éducation et un métier. Je ne veux pas qu'ils souffrent comme nous », confie le père du jeune Ali.",
        "Pour améliorer leurs conditions de vie, les enfants d'en haut méritent pleinement l'attention des responsables.",
      ],
    },
    sud: {
      meta: "Sud marocain · Côte, désert, villages",
      short: "Un autre Sud, singulier et inattendu : la mémoire des lieux, et des « gens de peu ».",
      text: [
        "Une vision d'un autre Sud : un Sud différent, singulier, qui témoigne d'autres formes de vie.",
        "Cette vision n'est-elle pas là pour nous ouvrir une autre voie, pour donner accès à des moments précieux de la mémoire des lieux et des « gens de peu », à une autre mise en scène des impressions et des chocs émotionnels ?",
      ],
    },
    surimpressions: {
      meta: "Portraits · En cours",
      short: "Des visages qui portent leurs paysages en eux, construits couche après couche.",
      text: [
        "Les portraits signature de Said sont construits avec la technique de la surimpression : couche après couche, un visage accueille le marché, le village, le troupeau ou les montagnes d'où il vient.",
        "Sa grande pièce <em>Les nomades d'Imilchil</em> (2023) utilise cette technique sur 330 × 50 cm.",
      ],
    },
  };
  PROJECTS.forEach((p) => projects[p.id] && Object.assign(p, projects[p.id]));

  const books = {
    "igoudars-2023": "Said revient au sujet de son tout premier livre : les greniers collectifs de la région Souss-Massa, qu'il appelle « les greniers de la vie ».",
    "imilchil-2023": "Le livre de plus de douze ans de visites annuelles aux nomades amazighs d'Imilchil, un témoignage et un hommage à la dernière génération à vivre ainsi.",
    "maroc-2018": "Un livre collectif de regards sur le Maroc, auquel Said a contribué avec ses photographies.",
    "tibet-2014": "Issu de son voyage de 45 jours à travers le Tibet, le Népal et l'Inde, à la recherche des ressemblances entre les peuples amazigh et tibétain. Les photographies ont été exposées au Musée du patrimoine amazigh d'Agadir au printemps 2015.",
    "agadir-2014": "Une édition d'art sur Agadir par l'écrivain et professeur Hassan Wahbi, premier livre des Éditions Azigzao. Ni guide ni livre d'histoire, il regarde la ville de l'intérieur. Said en a photographié les moments de vie quotidienne et les monuments emblématiques, aux côtés du photographe Michel Monteaux.",
    "souss-2011": "Un livre sur le Souss, la région autour d'Agadir où Said vit et travaille.",
    "tantan-2010": "Le grand rassemblement annuel des peuples nomades du Sahara à Tan-Tan, avec ses fantasias, ses tentes et ses marchés de chameaux, reconnu par l'UNESCO comme patrimoine culturel immatériel.",
    "ajgal-2008": "Un livre sur le patrimoine amazigh, le fil qui traverse tout le travail de Said.",
    "tafraout-2003": "Tafraout, au cœur granitique de l'Anti-Atlas : ses rochers, ses vallées et ses villages.",
    "igoudars-2000": "Son premier livre, consacré aux igoudar, les greniers collectifs fortifiés du Sud marocain.",
  };
  BOOKS.forEach((b) => books[b.id] && (b.text = books[b.id]));

  Object.assign(VISIT, {
    days: "Du mardi au samedi",
    duration: "Environ 1 h 30",
    note: "Paiement sur place, en espèces. Groupes de plus de 8 : contactez-nous d'abord.",
  });
  const tickets = {
    tea: { name: "Visite & thé", text: "La galerie et la bibliothèque à votre rythme, avec un verre de thé à la menthe." },
    said: { name: "Visite avec Said", text: "Une visite guidée avec Said lui-même : les histoires derrière les photographies et les livres, autour d'un thé à la menthe." },
  };
  VISIT.tickets.forEach((t) => tickets[t.id] && Object.assign(t, tickets[t.id]));

  const quotes = [
    "Je ne sais pas si je voyage pour prendre des photos, ou si c'est le voyage qui me fait photographier. Je n'ai jamais résolu cette question.",
    "Je ne fais pas le voyage. C'est le voyage qui me fait, et me défait.",
    "Je n'ai pas vu le Tibet, je l'ai ressenti.",
  ];
  QUOTES.forEach((q, i) => quotes[i] && (q.text = quotes[i]));

  Object.assign(AWARDS, {
    2007: ["Prix du public, Oberursel, Francfort, Allemagne"],
    2008: ["Médaille d'or, The Al-Thani Award, Qatar"],
    2010: ["Wissam Al Madina, Ville d'Agadir"],
    2012: ["Prix du concours Canon"],
    2014: ["Médaille de bronze, Roumanie"],
    2016: [
      "Mention honorable FIAP, Bordeaux, France",
      "Mention honorable GPU, Chypre",
      "Mention honorable, Institute of Photography, New Jersey, États-Unis",
      "Mention honorable, Singapour",
      "Prix de la meilleure œuvre, ACADE, France",
      "Mention honorable GPU, Grèce",
      "Mention honorable, Monténégro",
    ],
    2017: [
      "Médaille de bronze, Image sans frontière, Italie",
      "Médaille d'or PSA, Italie",
      "Mention honorable, Serbie",
      "Mention honorable, « Zeta », Monténégro",
    ],
    2018: [
      "Mention honorable, Campina Exhibition, Roumanie",
      "Médaille d'argent, Photophylles, Bordeaux, France",
      "Médaille d'or SPF, Écosse",
      "Mention honorable, Wareham, Angleterre",
      "Mention honorable PSA, Hoorn, Pays-Bas",
      "Médaille de bronze ISO, Belgique",
      "Mention honorable FIAP, Nature, Brésil",
    ],
    2019: [
      "Médaille de bronze FIAP, Nature, Serbie",
      "Mention honorable, Nature, Serbie",
      "Deux mentions honorables, Bangladesh",
      "Médaille de bronze, Sri Lanka",
      "Mention honorable, Sri Lanka",
      "Médaille d'argent, Brookline, New York, États-Unis",
      "Mention honorable, Budapest, Hongrie",
    ],
    2020: [
      "Médaille d'or, NYPA, New York, États-Unis",
      "Trois médailles d'or, JMC, Inde",
      "Certificat de mérite, JMC, Inde",
      "Médaille du meilleur insecte, JMC, Inde",
    ],
    2021: [
      "Médaille d'or FIAP, Islande",
      "Médaille du salon, Islande",
      "Médaille d'argent, « Quick », Turquie",
      "Médaille du salon, « Quick », Turquie",
      "Médaille du salon, Pathshala, Inde",
    ],
  });

  const journey = [
    ["1957", ["Naissance dans l'Anti-Atlas", "Souss, Maroc"]],
    ["Enfance", ["Une photo dans un tiroir", "Son grand-père, dans un studio parisien"]],
    ["Des années plus tard", ["Attrape « le virus de la photo »", "auprès d'un professeur voyageur"]],
    ["30 ans", ["Professeur de sciences de la vie et de la Terre", "Photographie d'abord le Maroc"]],
    ["1998", ["Résidence d'artiste", "Cité internationale des arts", "Paris, France"]],
    ["2000", ["Premier livre, Igoudars", "Les greniers collectifs"]],
    ["2008", ["Médaille d'or, prix Al-Thani", "Doha, Qatar"]],
    ["2010", ["Wissam Al Madina", "Agadir, Maroc"]],
    ["2014", ["45 jours au Tibet, au Népal, en Inde", "Livre, Un thé au Tibet"]],
    ["2023", ["Les derniers nomades", "Livre, Imilchil", "Haut Atlas, Maroc"]],
    ["Aujourd'hui", ["Atelier et galerie", "Agadir, Maroc"]],
  ];
  JOURNEY.forEach((e, i) => journey[i] && ([e.when, e.lines] = journey[i]));
})();
