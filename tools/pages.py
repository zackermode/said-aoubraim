"""Writes the site's HTML pages.  Run:  python3 -I tools/pages.py "/path/to/site"

The site is in French, with English as the other choice (FR / EN in the footer).
Every piece of text is written twice with T("français", "English"): both versions sit in
the page and the stylesheet shows only the one matching <html lang>. Attributes that
can't hold two versions (aria-label, the page title) carry the English in data-en-*,
and js/app.js swaps them in when the page is in English.
"""
import sys, os
os.chdir(sys.argv[1])

HEAD = '''<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script>document.documentElement.lang = localStorage.getItem("lang") === "en" ? "en" : "fr";</script>
  <title>{title}</title>
  <meta name="description" content="{desc}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body data-page="{page}" data-title-en="{title_en}" data-desc-en="{desc_en}">
{main}
  <script src="js/data.js"></script>
  <script src="js/data.fr.js"></script>
  <script src="js/order.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
'''


def T(fr, en):
    """Text in both languages; CSS shows the one that matches the page."""
    return f'<span lang="fr">{fr}</span><span lang="en">{en}</span>'


def A(name, fr, en):
    """An attribute in both languages: French in the attribute, English beside it."""
    return f'{name}="{fr}" data-en-{name}="{en}"'


def head(title, aside):
    return f'''    <div class="page-head">
      <h1 class="page-title">{title}</h1>
      <div class="page-aside">{aside}</div>
    </div>'''


pages = {}

pages["index.html"] = (
 ("Said Aoubraim — Photographe, Agadir", "Said Aoubraim — Photographer, Agadir"),
 ("Said Aoubraim, artiste photographe à Agadir, Maroc : patrimoine amazigh, les nomades d'Imilchil, le Tibet et le Sud.",
  "Said Aoubraim, artist photographer from Agadir, Morocco: Amazigh heritage, the nomads of Imilchil, Tibet, and the south."),
 "home", f'''
  <main>
    <div class="hero-track" id="heroTrack">
    <section class="hero" id="hero" aria-roledescription="carousel" {A("aria-label", "Photographies choisies. Elles défilent d'elles-mêmes ; faites défiler la page ou utilisez les flèches pour les parcourir.", "Selected photographs. They change on their own; scroll or use the arrow keys to move through them.")}>
      <div class="hero__slides" id="heroSlides"></div>
      <div class="hero__shade"></div>
      <div class="hero__foot">
        <p class="home__intro">{T("Said Aoubraim, artiste photographe, né en 1957 dans l'Anti-Atlas. Il photographie le patrimoine amazigh, les nomades du Haut Atlas et l'autre bout du monde.", "Said Aoubraim, artist photographer, born 1957 in the Anti-Atlas. He photographs Amazigh heritage, the nomads of the High Atlas, and the far side of the world.")}</p>
        <div class="hero__side">
          <p class="hero__cap"><span id="heroTitle"></span><span class="hero__count" id="heroCount"></span></p>
          <div class="hero__bars" id="heroBars" aria-hidden="true"></div>
          <div class="home__links"><a href="biography.html">{T("Biographie", "Biography")}</a><a href="projects.html">{T("Projets", "Projects")}</a><a href="gallery.html">{T("Galerie", "Gallery")}</a><a href="#quote" data-skip>{T("Passer ↓", "Skip ↓")}</a></div>
        </div>
      </div>
    </section>
    </div>

    <section class="quote" id="quote" aria-live="polite">
      <p class="quote__text"></p>
      <div class="quote__foot"><span class="quote__by grey"></span><div class="quote__dots"></div></div>
    </section>

    <section class="section">
      <div class="section__head"><h2>{T("Projets", "Projects")}</h2><a href="projects.html">{T("Tous les projets →", "All projects →")}</a></div>
      <div class="catalog" id="homeProjects"></div>
    </section>

  </main>
''')

pages["projects.html"] = (
 ("Projets — Said Aoubraim", "Projects — Said Aoubraim"),
 ("Les projets photographiques au long cours de Said Aoubraim : les nomades d'Imilchil, les greniers collectifs, le Tibet, les enfants de la montagne, le Sud, les surimpressions.",
  "Said Aoubraim's long-term photographic projects: the nomads of Imilchil, the collective granaries, Tibet, mountain children, the south, surimpressions."),
 "projects", f'''
  <main>
{head(T("Projets", "Projects"), "<p>" + T("De longues histoires, racontées sur des années.", "Long stories, told over years.") + '<br /><span class="grey">' + T("Chacune a commencé par un voyage et est devenue un livre, une exposition, ou les deux.", "Each one began as a journey and became a book, an exhibition, or both.") + "</span></p>")}
    <div id="projects"></div>
  </main>
''')

pages["project.html"] = (
 ("Projet — Said Aoubraim", "Project — Said Aoubraim"),
 ("Un projet photographique de Said Aoubraim.", "A photographic project by Said Aoubraim."),
 "project", '''
  <main class="sw" id="project"></main>
''')

pages["work.html"] = (
 ("Photographies — Said Aoubraim", "Work — Said Aoubraim"),
 ("Les photographies de Said Aoubraim : surimpressions, Le Sud insolite, Les enfants d'en haut, le Tibet, les murs d'Agadir et l'Atlantique.",
  "Photographs by Said Aoubraim: surimpressions, Le Sud insolite, Les enfants d'en haut, Tibet, Agadir's walls and the Atlantic."),
 "work", f'''
  <main>
{head(T("Photographies", "Work"), "<p>" + T("Des photographies de toutes les séries.", "Photographs from every series.") + '<br /><span class="grey">' + T("Cliquez sur une image pour l'agrandir.", "Click any picture to see it large.") + "</span></p>")}
    <div class="pills" id="filters" role="tablist" {A("aria-label", "Filtrer par série", "Filter by series")}></div>
    <div class="series-note" id="seriesNote"></div>
    <div class="grid" id="grid"></div>
  </main>
''')

pages["map.html"] = (
 ("Carte — Said Aoubraim", "Map — Said Aoubraim"),
 ("Le parcours de Said Aoubraim, de l'Anti-Atlas à Paris, Doha et au Tibet, et la carte des lieux qu'il a photographiés.",
  "Said Aoubraim's journey, from the Anti-Atlas to Paris, Doha and Tibet, and a map of the places he photographed."),
 "map", f'''
  <main>
{head(T("Carte", "Map"), "<p>" + T("Une vie sur la route.", "A life on the road.") + '<br /><span class="grey">' + T("De l'Anti-Atlas à Paris, Doha et au Tibet.", "From the Anti-Atlas to Paris, Doha and Tibet.") + "</span></p>")}
    <section class="journey" id="journey" {A("aria-label", "Son parcours", "His journey")}></section>
    <section class="wmap" id="wmap" {A("aria-label", "Carte des lieux qu'il a photographiés", "Map of the places he photographed")}></section>
    <link rel="stylesheet" href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css" />
    <script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script>
    <script src="js/routes.js"></script>
  </main>
''')

pages["gallery.html"] = (
 ("Galerie — Said Aoubraim", "Gallery — Said Aoubraim"),
 ("Visitez la galerie et la bibliothèque de Said Aoubraim chez lui, à Agadir : photographies, livres et thé à la menthe. Dès 30 MAD.",
  "Visit Said Aoubraim's home gallery and library in Agadir: photographs, books and mint tea. From 30 MAD."),
 "visit", f'''
  <main class="sw gal">
    <header class="sw-head">
      <p class="bio-head__label">{T("Galerie", "Gallery")}</p>
      <h1 class="sw-title">{T("L'atelier,<br />Agadir", "The atelier,<br />Agadir")}</h1>
    </header>

    <div class="sw-info bio-intro">
      <dl class="sw-facts" id="galFacts"></dl>
      <p class="bio-lead gal-lead">{T("La maison de Said est aussi sa galerie et sa bibliothèque. Venez prendre un verre de thé à la menthe, installez-vous parmi les photographies et les livres, et écoutez les histoires qui les accompagnent, des nomades d'Imilchil aux monastères du Tibet.", "Said's home is also his gallery and his library. Come for a glass of mint tea, sit among the photographs and the books, and hear the stories behind them, from the nomads of Imilchil to the monasteries of Tibet.")}</p>
    </div>

    <div class="gal-photos" id="galPhotos" data-photos="33,01,tib5"></div>

    <section class="bio-sec" aria-labelledby="gal-find">
      <div class="bio-sec__head"><span>01</span><h2 id="gal-find">{T("Ce que vous trouverez", "What you'll find")}</h2></div>
      <ul class="gal-find">
        <li><span class="grey">A</span><strong>{T("La galerie", "The gallery")}</strong><span class="grey">{T("Des tirages sur tous les murs : portraits, paysages, surimpressions.", "Prints on every wall: portraits, landscapes, surimpressions.")}</span></li>
        <li><span class="grey">B</span><strong>{T("La bibliothèque", "The library")}</strong><span class="grey">{T("Les dix livres de Said, et ceux qu'il a réunis au fil du temps.", "All ten of Said's books, and the books he collected along the way.")}</span></li>
        <li><span class="grey">C</span><strong>{T("Les appareils", "The cameras")}</strong><span class="grey">{T("Les appareils qui ont fait les images.", "The cameras that made the pictures.")}</span></li>
        <li><span class="grey">D</span><strong>{T("Le thé", "The tea")}</strong><span class="grey">{T("Thé à la menthe et pâtisseries marocaines.", "Mint tea and Moroccan pastries.")}</span></li>
      </ul>
    </section>

    <section class="bio-sec" aria-labelledby="gal-when">
      <div class="bio-sec__head"><span>02</span><h2 id="gal-when">{T("Horaires", "Opening times")}</h2><span class="grey">{T("Sur réservation uniquement, pour que Said vous accueille lui-même", "By booking only, so Said can welcome you himself")}</span></div>
      <ul class="bio-numbers gal-times" id="hours"></ul>
    </section>

    <section class="bio-sec" aria-labelledby="gal-book">
      <div class="bio-sec__head"><span>03</span><h2 id="gal-book">{T("Réserver une visite", "Book a visit")}</h2><span class="grey">{T("Paiement sur place, en espèces", "Pay on arrival, in cash")}</span></div>
      <form class="form gal-form" id="book" novalidate>
        <fieldset class="tickets" id="tickets"><legend class="sr">{T("Billet", "Ticket")}</legend></fieldset>
        <div class="gal-fields">
          <div class="form__row">
            <label>{T("Date", "Date")}<input type="date" name="date" id="date" required /></label>
            <label>{T("Heure", "Time")}<select name="session" id="session"></select></label>
          </div>
          <div class="form__row">
            <label>{T("Personnes", "People")}<input type="number" name="people" min="1" max="8" value="2" required /></label>
            <label>{T("Votre nom", "Your name")}<input type="text" name="name" autocomplete="name" required /></label>
          </div>
          <p class="gal-total"><span class="grey">{T("Total", "Total")}</span><strong id="total"></strong></p>
          <button class="btn btn--full" type="submit">{T("Envoyer la réservation sur WhatsApp", "Send booking on WhatsApp")}</button>
          <p class="grey form__note">{T('Votre demande s\'ouvre dans WhatsApp, prête à être envoyée à Said. Groupes de plus de 8 personnes : <a class="ink" href="contact.html">écrivez-nous</a>.', 'Your request opens in WhatsApp, ready to send to Said. Groups of more than 8, <a class="ink" href="contact.html">write to us</a>.')}</p>
          <p class="form__done" id="bookDone" hidden>{T("Merci. Envoyez le message dans WhatsApp et Said confirmera votre visite.", "Thank you. Send the message in WhatsApp and Said will confirm your visit.")}</p>
        </div>
      </form>
    </section>
  </main>
''')

pages["biography.html"] = (
 ("Biographie — Said Aoubraim", "Biography — Said Aoubraim"),
 ("Biographie de Said Aoubraim, artiste photographe à Agadir, Maroc : distinctions, prix, livres et expositions.",
  "Biography of Said Aoubraim, artist photographer in Agadir, Morocco: distinctions, awards, books and exhibitions."),
 "biography", f'''
  <main class="sw bio">
    <header class="sw-head bio-head">
      <p class="bio-head__label">{T("Biographie", "Biography")}</p>
      <h1 class="sw-title">Said<br />Aoubraim</h1>
    </header>

    <div class="sw-info bio-intro">
      <dl class="sw-facts">
        <dt>{T("Né", "Born")}</dt><dd>1957, Anti-Atlas</dd>
        <dt>{T("Vit", "Lives")}</dt><dd>{T("Agadir, Maroc", "Agadir, Morocco")}</dd>
        <dt>{T("Métier", "Work")}</dt><dd>{T("Artiste photographe", "Artist photographer")}</dd>
        <dt>{T("Avant", "Before")}</dt><dd>{T("Professeur de sciences de la vie et de la Terre", "Teacher of life and earth sciences")}</dd>
        <dt>{T("Sujet", "Subject")}</dt><dd>{T("Patrimoine et identité amazighs", "Amazigh heritage and identity")}</dd>
      </dl>
      <p class="bio-lead">{T("« Je ne sais pas si je voyage pour prendre des photos, ou si c'est le voyage qui me fait photographier. Je n'ai jamais résolu cette question. »", "“I don't know whether I travel to take photographs, or whether travelling makes me take them. I've never solved that question.”")}</p>
    </div>

    <section class="bio-sec" aria-labelledby="bio-life">
      <div class="bio-sec__head"><span>01</span><h2 id="bio-life">{T("Parcours", "Life")}</h2></div>
      <div class="bio-life">
        <figure class="bio-portrait">
          <img src="images/pdf/said-portrait.jpg" {A("alt", "Portrait de Said Aoubraim", "Portrait of Said Aoubraim")} />
          <figcaption><span>Said Aoubraim</span><span class="grey">Agadir</span></figcaption>
        </figure>
        <div class="bio-text">
          <p>{T("Said Aoubraim est né en 1957 dans le haut pays de l'Anti-Atlas. Pendant plus de trente ans, il a enseigné les sciences de la vie et de la Terre, puis il a pris une retraite anticipée pour se consacrer entièrement à la photographie.", "Said Aoubraim was born in 1957 in the high country of the Anti-Atlas. For more than thirty years he taught life and earth sciences, then took early retirement to give himself fully to photography.")}</p>
          <p>{T("Tout a commencé par une photo cachée au fond d'un tiroir : son grand-père, posant en costume dans un studio parisien, alors que Said ne l'avait jamais connu qu'en babouches et en djellaba. Plus tard, un professeur, lui-même voyageur et photographe, lui a transmis le virus. Said en est venu à considérer la photographie comme l'écriture, la poésie, le théâtre ou la musique : un moyen de porter une émotion ou un message, et de servir une cause. Sa cause est devenue le patrimoine et l'identité amazighs.", "It started with a photo hidden at the back of a drawer: his grandfather, posing in a suit in a Paris studio, though Said had only ever known him in babouches and djellaba. Later, a teacher who was also a traveller and photographer passed the virus on to him. Said came to treat photography like writing, poetry, theatre or music: a way to carry a feeling or a message, and to serve a cause. His cause became Amazigh heritage and identity.")}</p>
          <p>{T("Passionné d'anthropologie et de film documentaire, il a parcouru le grand Sud marocain (Haut Atlas, Anti-Atlas et dunes du Sud), puis la Chine, le Tibet, le Népal, l'Inde, la Turquie, l'Europe et l'Afrique. En 1998, il a été sélectionné pour une résidence à la Cité internationale des arts à Paris.", "He is passionate about anthropology and documentary film. He has crossed the great south of Morocco (High Atlas, Anti-Atlas and the southern dunes), then China, Tibet, Nepal, India, Turkey, Europe and Africa. In 1998 he was selected for a residency at the Cité Internationale des Arts in Paris.")}</p>
          <p>{T('Il a fondé le premier club photo d\'Agadir, cofondé l\'Association marocaine de photographie, et enseigne à l\'institut de journalisme de la ville. En 2010, la ville d\'Agadir lui a décerné le Wissam Al Madina. Il a photographié <a class="ink u" href="#book-agadir-2014">Agadir, la ville impassible</a>, et en 2015 le Musée du patrimoine amazigh d\'Agadir a exposé sa série sur le Tibet, <a class="ink u" href="project.html?p=tibet">Un thé au Tibet</a>.', 'He founded Agadir\'s first photography club, co-founded the Moroccan Photographic Association, and teaches at the city\'s institute of journalism. In 2010 the city of Agadir awarded him the Wissam Al Madina. He photographed <a class="ink u" href="#book-agadir-2014">Agadir, la ville impassible</a>, and in 2015 the Museum of Amazigh Heritage in Agadir showed his Tibet series, <a class="ink u" href="project.html?p=tibet">Un thé au Tibet</a>.')}</p>
        </div>
      </div>
    </section>

    <ul class="bio-numbers" id="bioNumbers" {A("aria-label", "En chiffres", "In numbers")}></ul>

    <section class="bio-sec" aria-labelledby="bio-subjects">
      <div class="bio-sec__head"><span>02</span><h2 id="bio-subjects">{T("Ce qu'il photographie", "What he photographs")}</h2><a class="grey" href="projects.html">{T("Tous les projets →", "All projects →")}</a></div>
      <div class="bio-subjects" id="bioSubjects"></div>
    </section>

    <section class="bio-sec" aria-labelledby="bio-dist">
      <div class="bio-sec__head"><span>03</span><h2 id="bio-dist">{T("Distinctions", "Distinctions")}</h2><span class="grey">{T("Fédérations photographiques", "Photographic federations")}</span></div>
      <ul class="bio-dist" id="distinctions"></ul>
    </section>

    <section class="bio-sec" aria-labelledby="bio-awards">
      <div class="bio-sec__head"><span>04</span><h2 id="bio-awards">{T("Prix", "Awards")}</h2><span class="grey" id="awardsNote"></span></div>
      <div class="bio-chart" id="awardsChart" aria-hidden="true"></div>
      <div class="bio-years" id="awards"></div>
    </section>

    <section class="bio-sec" aria-labelledby="bio-shows">
      <div class="bio-sec__head"><span>05</span><h2 id="bio-shows">{T("Expositions", "Exhibitions")}</h2></div>
      <ul class="bio-list">
        <li><span class="bio-list__y">2015</span><span>Un thé au Tibet</span><span class="grey">{T("Musée du patrimoine amazigh, Agadir", "Museum of Amazigh Heritage, Agadir")}</span></li>
        <li><span class="bio-list__y">1998</span><span>{T("Résidence", "Residency")}</span><span class="grey">{T("Cité internationale des arts, Paris", "Cité Internationale des Arts, Paris")}</span></li>
      </ul>
    </section>

    <section class="bio-sec" aria-labelledby="books">
      <div class="bio-sec__head"><span>06</span><h2 id="books">{T("Livres", "Books")}</h2><span class="grey">{T("Touchez un livre pour voir sa couverture", "Touch a book to see its cover")}</span></div>
      <ul class="rows rows--links bio-books" id="bioBooks"></ul>
    </section>
  </main>
''')

pages["contact.html"] = (
 ("Contact — Said Aoubraim", "Contact — Said Aoubraim"),
 ("Contacter Said Aoubraim, photographe à Agadir : commandes, collaborations, expositions, ateliers, livres et visites de l'atelier.",
  "Contact Said Aoubraim, photographer in Agadir: commissions, collaborations, exhibitions, workshops, books and visits to the atelier."),
 "contact", f'''
  <main class="sw ct">
    <header class="sw-head">
      <p class="bio-head__label">{T("Said répond lui-même", "Said answers himself")}</p>
      <h1 class="sw-title">Contact</h1>
    </header>

    <div class="ct-ways">
      <div>
        <p class="grey">{T("Écrire", "Write")}</p>
        <a class="ct-ways__main" href="mailto:aoubraimsaid@gmail.com">aoubraimsaid@gmail.com</a>
        <a class="grey" href="mailto:aoubraim@yahoo.fr">aoubraim@yahoo.fr</a>
      </div>
      <div>
        <p class="grey">{T("Appeler", "Call")}</p>
        <a class="ct-ways__main" href="tel:+212661795566">+212 6 61 79 55 66</a>
        <a class="grey" href="https://wa.me/212661795566" target="_blank" rel="noopener">{T("Écrire sur WhatsApp ↗", "Message on WhatsApp ↗")}</a>
      </div>
      <div>
        <p class="grey">{T("Venir", "Visit")}</p>
        <a class="ct-ways__main" href="https://www.google.com/maps/search/?api=1&amp;query=342+Boulevard+Moulay+Ismail+Agadir" target="_blank" rel="noopener">342, Bd Moulay Ismail, Ennahda, Agadir</a>
        <a class="grey" href="gallery.html#book">{T("Réserver une visite de l'atelier →", "Book a visit to the atelier →")}</a>
      </div>
    </div>

    <section class="bio-sec" aria-labelledby="ct-work">
      <div class="bio-sec__head"><span>01</span><h2 id="ct-work">{T("Travailler avec Said", "Work with Said")}</h2><span class="grey">{T("Faire appel à lui, ou créer quelque chose ensemble", "Hire him, or make something together")}</span></div>
      <ul class="ct-work" id="ctWork"></ul>
    </section>

    <section class="bio-sec" aria-labelledby="ct-send">
      <div class="bio-sec__head"><span>02</span><h2 id="ct-send">{T("Envoyer un message", "Send a message")}</h2></div>
      <div class="ct-send">
        <p class="grey ct-send__note">{T("Dites-lui ce que vous avez en tête : le sujet, le lieu, les dates. Votre message s'ouvre dans votre messagerie, prêt à être envoyé.", "Tell him what you have in mind: the subject, the place, the dates. Your message opens in your email app, ready to send.")}</p>
        <form class="form ct-form" id="write" novalidate>
          <div class="form__row">
            <label>{T("Votre nom", "Your name")}<input type="text" name="name" autocomplete="name" required /></label>
            <label>{T("Sujet", "About")}<select name="subject" id="ctSubject"></select></label>
          </div>
          <label>{T("Message", "Message")}<textarea name="message" rows="6" required></textarea></label>
          <button class="btn btn--full" type="submit">{T("Ouvrir dans ma messagerie", "Open in my email app")}</button>
        </form>
      </div>
    </section>
  </main>
''')

for fn, ((title, title_en), (desc, desc_en), page, main) in pages.items():
    open(fn, "w").write(HEAD.format(title=title, title_en=title_en, desc=desc, desc_en=desc_en, page=page, main=main))
    print("wrote", fn)
