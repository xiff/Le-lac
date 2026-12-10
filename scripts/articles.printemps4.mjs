// Printemps (série 4) : 4 articles, 4 langues. Lacs de montagne au dégel, cygnes et leurs petits, ce qui flotte sur le lac, crues.
// Sources lues (extraits de recherche) le 10 décembre 2026 : TCS, Plattform J, Auberge de Salanfe, Oeschinensee, Parc national de la Vanoise, OFEV,
// Station ornithologique suisse (Vogelwarte), cantons de Schwyz, Argovie, Genève, Vaud, NABU, État de Genève, ASL, Eawag, OFEV (crues 1999, 2016, 2021, 2024).
// Pas trouvé : date de débâcle par lac, interdiction vaudoise exacte de nourrir, liste de plages fermées lors des crues. Donc non écrit.
const FIN = {
  fr: '<p>Avant de partir, jette un œil à l’<a href="{app}">app Mon Lac</a> : l’eau à 70 cm, le vent et la bise pour 220 plages, mis à jour chaque matin.</p>',
  en: '<p>Before you head out, check the <a href="{app}">My Lake app</a>: water at 70 cm, wind and bise for 220 beaches, updated every morning.</p>',
  de: '<p>Bevor du losgehst, schau in die <a href="{app}">App Mein See</a>: Wasser auf 70 cm, Wind und Bise für 220 Badeplätze, jeden Morgen neu.</p>',
  it: '<p>Prima di partire, dai un’occhiata all’<a href="{app}">app Il mio lago</a>: l’acqua a 70 cm, il vento e la bise per 220 spiagge, aggiornati ogni mattina.</p>',
};
const P = (...t) => t.map((x) => `<p>${x}</p>`).join('\n'), UL = (...t) => `<ul class="liste">\n${t.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`;
const A = (slug, img, altIA, sources, t, sante = false) => {
  const a = { slug, sante, img, altIA, sources };
  for (const L of ['fr', 'en', 'de', 'it']) { const { s, ...x } = t[L]; a[L] = { ...x, html: () => `${s.map(([h, p]) => `<h2>${h}</h2>\n${p}`).join('\n')}\n${FIN[L]}` }; }
  return a;
};
const TCS = ['TCS, « Cols suisses » (état en temps réel)', 'https://www.tcs.ch/fr/tools/inforoute/cols-suisses.php'];
const TCS23 = ['TCS, communiqué de presse Ascension 2023 (ouverture des cols)', 'https://www.tcs.ch/assets/docs/presse/2023/communiqu-de-presse-2023-cols-ascension.pdf'];
const PLJ = ['Plattform J, « Susten noch geschlossen » (29 mai 2026)', 'https://www.plattformj.ch/artikel/243530/'];
const SAL = ['Auberge de Salanfe', 'https://salanfe.ch/en'];
const OESCH = ['Oeschinensee, pêche sur glace et état du lac', 'https://www.oeschinensee.ch/en/eisfischen'];
const VAN = ['Parc national de la Vanoise, « Les lacs d’altitude, le réseau Lacs Sentinelles » (2024)', 'https://vanoise-parcnational.fr/sites/vanoise-parcnational.fr/files/2024-12/1.%20Les%20lacs%20d%E2%80%99altitude%2C%20le%20r%C3%A9seau%20lac%20sentinelles%20et%20les%20faits%20marquants.pdf'];
const OFEVLACS = ['OFEV, « Lacs et changements climatiques »', 'https://www.bafu.admin.ch/fr/lacs-et-changements-climatiques'];
const AVI = ['Station ornithologique suisse, Avinews avril 2016', 'https://www.vogelwarte.ch/wp-content/uploads/2023/11/Avinews-1_2016_V1_3_D.pdf'];
const ZUST = ['Station ornithologique suisse, « Zustand der Vogelwelt in der Schweiz », rapport 2023', 'https://www.vogelwarte.ch/wp-content/uploads/2024/05/Zustandsbericht-2023.pdf'];
const NOURR = ['Station ornithologique suisse, fiche « Nourrissage des oiseaux d’eau »', 'https://cdnfiles2.biolovision.net/www.nosoiseaux.ch/pdffiles/infos/Nourrissage_des_oiseaux_d-eau-8320.pdf'];
const SZ = ['Canton de Schwyz, communiqué sur les cygnes tuberculés', 'https://www.sz.ch/kanton/medien-und-datenschutz/medienmitteilungen/detailseite.html/10392/news/563/newsarchive/1'];
const AG = ['Canton d’Argovie, Umwelt Aargau n° 44', 'https://www.ag.ch/umwelt-aargau/pdf/UAG_44_43.pdf'];
const GEFAUNE = ['État de Genève, « Les animaux sauvages autour de nous »', 'https://www.ge.ch/cohabiter-avec-faune-sauvage/animaux-sauvages-autour-nous'];
const NABU = ['NABU, portrait du cygne tuberculé (Höckerschwan)', 'https://www.nabu.de/tiere-und-pflanzen/voegel/portraets/hoeckerschwan/'];
const RLAC = ['Radio Lac, « Le paddle dérange les oiseaux »', 'https://www.radiolac.ch/actualite/le-paddle-derange-les-oiseaux/'];
const LOCAL = ['The Local, « City lake swan killed after attack on swimmer » (2011)', 'https://www.thelocal.com/20110708/487/'];
const GECYA = ['État de Genève, « Reconnaître les cyanobactéries, que faire »', 'https://www.ge.ch/plages-lieux-baignade-eaux-vives-geneve/reconnaitre-cyanobacteries-que-faire'];
const GEPOLL = ['État de Genève, « Que faire en cas de pollution des eaux ? »', 'https://www.ge.ch/que-faire-cas-pollution-eaux'];
const GEPLAGES = ['État de Genève, « Les plages et espaces lacustres du canton sont prêts à accueillir les adeptes de baignade »', 'https://www.ge.ch/document/plages-espaces-lacustres-du-canton-sont-prets-accueillir-adeptes-baignade'];
const ASL = ['Association pour la sauvegarde du Léman (ASL), « Pollution alert »', 'https://asleman.org/pollution-alert/?lang=en'];
const EAWAG = ['Eawag, « Pollen reveals huge gyre in Lake Geneva » (2020)', 'https://eawag.ch/en/info/portal/news/news-detail/pollen-reveals-huge-gyre-in-lake-geneva'];
const OOE = ['Land Oberösterreich, « Schaumbildung in Gewässern »', 'https://www.land-oberoesterreich.gv.at/Mediendateien/Formulare/Dokumente%20UWD%20Abt_WW/Schaumbildung%20in%20Gew%c3%a4ssern.pdf'];
const LCC = ['Lake Champlain Committee, « Nature Note – Pollen »', 'https://lakechamplaincommittee.org/learn/news/item/nature-note-pollen'];
const C21 = ['OFEV, « Crues de juillet 2021 : des précipitations abondantes ont provoqué des inondations en maints endroits »', 'https://www.bafu.admin.ch/fr/crues-de-juillet-2021-des-precipitations-abondantes-ont-provoque-des-inondations-en-maints-endroits'];
const C16 = ['OFEV, « Crues survenues entre le 16 et le 21 juin 2016 »', 'https://www.bafu.admin.ch/fr/crues-survenues-entre-le-16-et-le-21-juin-2016'];
const C24 = ['OFEV, « Les crues de l’été 2024 »', 'https://www.bafu.admin.ch/fr/les-crues-de-lete-2024'];
const DHS = ['Dictionnaire historique de la Suisse, « Inondations »', 'https://hls-dhs-dss.ch/fr/articles/007780/'];
const THUN = ['OFEV, « Régulation du lac de Thoune » (fiche)', 'https://www.bafu.admin.ch/dam/bafu/fr/dokumente/naturgefahren/fachinfo-daten/seeregulierung_thunersee.pdf.download.pdf/R%C3%A9gulation_du_lac_de_Thoune.pdf'];
const HYD = ['OFEV, données hydrologiques (hydrodaten)', 'https://www.hydrodaten.admin.ch/'];
const NE = ['Canton de Neuchâtel, « Crues des lacs du pied du Jura » (dossier, 2023)', 'https://www.ne.ch/autorites/DDTE/SPCH/eaux/Documents/2023_04_28_Crues_lacs_pied_Jura_Dossier-complet.pdf'];

export const articlesPrintemps4 = () => [
  // 1. Lacs de montagne au dégel
  A('lacs-de-montagne-degel-quand-y-monter', 'bachalpsee', [
    'Illustration à la gouache d’un lac de montagne calme qui reflète des sommets enneigés, un sentier sur une langue de terre et deux chalets.',
    'Gouache illustration of a calm mountain lake mirroring snowy peaks, with a path along a spit of land and two chalets.',
    'Gouache-Illustration eines ruhigen Bergsees, in dem sich verschneite Gipfel spiegeln, mit einem Weg über eine Landzunge und zwei Hütten.',
    'Illustrazione a guazzo di un lago di montagna calmo che riflette cime innevate, con un sentiero su una lingua di terra e due baite.',
  ], [TCS, TCS23, PLJ, SAL, OESCH, VAN, OFEVLACS], {
    fr: {
      titre: 'Lacs de montagne : quand fond la glace, quand peut-on y monter ?',
      h1: 'Lacs de montagne au printemps : quand la glace fond et quand on peut y monter',
      desc: 'Débâcle, ouverture des cols, sentiers et auberges : comment savoir si un lac de montagne suisse est dégelé et accessible au printemps.',
      bref: 'Il n’existe <strong>pas de date fixe</strong> : un lac d’altitude dégèle selon la neige de l’hiver et la chaleur du printemps, et l’écart peut atteindre <strong>environ un mois</strong> d’une année à l’autre. Les grands cols alpins (Furka, Grimsel, Susten) rouvrent en général <strong>entre mi-mai et mi-juin</strong>. Avant de monter, vérifie l’état des cols au TCS et les infos de l’office du tourisme ou de l’auberge du lac.',
      s: [
        ['Pourquoi aucune date n’est garantie', P(
          'Un lac de montagne ne lit pas le calendrier. Le réseau scientifique Lacs Sentinelles, qui suit les lacs d’altitude du parc national de la Vanoise, voisin de nos Alpes, constate que <strong>la quantité de neige en hiver et les températures du printemps peuvent décaler la débâcle d’environ un mois</strong>. Un hiver très enneigé suivi d’un mai frais, et la glace tient longtemps ; peu de neige et un printemps chaud, et le lac s’ouvre bien plus tôt.',
          'L’Office fédéral de l’environnement (OFEV) note de son côté que, en Suisse, <strong>la formation et la durée des couvertures de glace régressent</strong>. Les mêmes observations de la Vanoise montrent que les lacs à englacement saisonnier se réchauffent plus vite que la moyenne (+0,48 °C par décennie). Bref : la tendance va vers des dégels plus précoces, mais chaque année reste un cas à part.')],
        ['Les routes de cols : le premier verrou', P(
          'Beaucoup de lacs alpins se rejoignent par un col fermé l’hiver. Le TCS publie l’état de chaque col en temps réel sur sa page « Cols suisses ». Les grands cols de haute montagne comme la Furka, le Grimsel et le Susten <strong>ouvrent en général entre la mi-mai et la mi-juin</strong>, selon l’enneigement.',
          'Deux exemples concrets : en 2023, le TCS annonçait une ouverture du Susten prévue le 2 juin et une ouverture complète le 16 juin, en précisant que ces dates restaient indicatives. En 2026, le 29 mai, la Furka, le Grimsel et le Nufenen étaient déjà ouverts, mais le Susten restait fermé (Plattform J). Le Susten est souvent le dernier des trois.'),
        ],
        ['Les sentiers et les remontées', P(
          'Même quand la route est ouverte, le chemin vers le lac peut rester sous la neige. Les responsables des lieux sont les mieux placés pour le dire : l’Oeschinensee, au-dessus de Kandersteg, indique par exemple sur son site si le lac est gelé ou non et si la saison de pêche sur glace est close. À Salanfe, l’auberge annonçait pour 2025 une ouverture du 29 mai au 5 octobre ; les dates de chaque saison sont publiées sur son site.',
          'Pour le reste, le réflexe le plus fiable reste l’office du tourisme local et les webcams de la station. Un sentier encore enneigé en juin n’a rien d’exceptionnel en altitude.')],
        ['Comment vérifier avant de partir', UL(
          '<strong>Route</strong> : l’état du col sur la page TCS « Cols suisses » le jour même.',
          '<strong>Remontée mécanique</strong> : le site de l’exploitant (date de reprise d’été).',
          '<strong>Sentier et lac</strong> : office du tourisme, webcam, auberge ou cabane du lac.',
          '<strong>Glace</strong> : ne marche jamais sur une glace de printemps ; elle se fragilise par en dessous. Voir notre article sur <a href="{blog:patiner-lac-gele-suisse}">patiner sur un lac gelé</a>.',
        )],
        ['La série des lacs alpins', P(
          'Une fois la neige partie, à toi de choisir. Quelques classiques déjà présentés ici : le <a href="{blog:bachalpsee-grindelwald}">Bachalpsee au First</a>, l’<a href="{blog:oeschinensee-kandersteg-baden}">Oeschinensee</a>, le <a href="{blog:lac-de-salanfe-dents-du-midi}">lac de Salanfe</a>, le <a href="{blog:lac-de-tanay-vouvry}">lac de Tanay</a>, l’<a href="{blog:oberalpsee-andermatt}">Oberalpsee</a>, l’<a href="{blog:engstlensee-engstlenalp}">Engstlensee</a> et, côté barrages, le <a href="{blog:grimselsee-grimselpass}">Grimselsee</a> et le <a href="{blog:gelmersee-grimsel}">Gelmersee</a>.',
          'Pour les Grisons, notre sélection des <a href="{blog:bergseen-graubuenden-baden}">10 plus beaux lacs de montagne</a> indique aussi où la baignade est interdite. Et si tu y vas en mai, prévois une veste : l’eau d’un lac fraîchement dégelé est glacée, et ton seul compagnon de baignade risque d’être un glaçon.')],
      ],
    },
    en: {
      titre: 'Mountain lakes in spring: when does the ice melt and when can you go up?',
      h1: 'Swiss mountain lakes in spring: when the ice melts and when you can get there',
      desc: 'Ice-out, pass openings, trails and huts: how to tell whether a Swiss mountain lake has thawed and is reachable in spring.',
      bref: 'There is <strong>no fixed date</strong>: a high lake thaws depending on winter snow and spring warmth, and the timing can shift by <strong>about a month</strong> from year to year. The big Alpine passes (Furka, Grimsel, Susten) usually reopen <strong>between mid-May and mid-June</strong>. Before you go, check the TCS pass status and the local tourist office or lake hut.',
      s: [
        ['Why no date is guaranteed', P(
          'The Lacs Sentinelles network, which monitors high lakes in France’s Vanoise national park next door to the Swiss Alps, finds that <strong>winter snow and spring temperatures can shift ice-out by about a month</strong>. Lots of snow and a cool May keep the ice; a thin snowpack and a warm spring open the lake early.',
          'The Swiss Federal Office for the Environment (FOEN) reports that <strong>ice cover is forming less and lasting less</strong> in Switzerland. The Vanoise data also show seasonally frozen lakes warming faster than average (+0.48 °C per decade). Earlier thaws are the trend, but every year is its own story.')],
        ['Pass roads come first', P(
          'Many Alpine lakes sit beyond a pass that is closed in winter. The TCS shows each pass’s status live on its “Swiss passes” page. High passes such as the Furka, Grimsel and Susten <strong>usually open between mid-May and mid-June</strong>, depending on snow.',
          'In 2023 the TCS expected the Susten to open on 2 June and fully on 16 June, stressing that the dates were indicative. On 29 May 2026 the Furka, Grimsel and Nufenen were open while the Susten was still closed (Plattform J).')],
        ['Trails and lifts', P(
          'An open road does not mean a snow-free path. Ask the people on the spot: the Oeschinensee above Kandersteg, for example, shows on its website whether the lake is frozen and whether ice fishing has ended. The Salanfe inn announced an opening from 29 May to 5 October for 2025 and posts each season’s dates online.',
          'Otherwise the local tourist office and resort webcams are your best bet. Snow on a high trail in June is perfectly normal.')],
        ['Checklist before you go', UL(
          '<strong>Road</strong>: the TCS pass page on the day.',
          '<strong>Lift</strong>: the operator’s summer start date.',
          '<strong>Trail and lake</strong>: tourist office, webcam, lake inn or hut.',
          '<strong>Ice</strong>: never walk on spring ice; it weakens from below. See our piece on <a href="{blog:patiner-lac-gele-suisse}">skating on frozen lakes</a>.',
        )],
        ['Our Alpine lakes series', P(
          'Once the snow is gone, take your pick: <a href="{blog:bachalpsee-grindelwald}">Bachalpsee</a>, <a href="{blog:oeschinensee-kandersteg-baden}">Oeschinensee</a>, <a href="{blog:lac-de-salanfe-dents-du-midi}">Lac de Salanfe</a>, <a href="{blog:lac-de-tanay-vouvry}">Lac de Tanay</a>, <a href="{blog:oberalpsee-andermatt}">Oberalpsee</a>, <a href="{blog:engstlensee-engstlenalp}">Engstlensee</a>, and the reservoirs <a href="{blog:grimselsee-grimselpass}">Grimselsee</a> and <a href="{blog:gelmersee-grimsel}">Gelmersee</a>.',
          'For Graubünden, see our <a href="{blog:bergseen-graubuenden-baden}">10 finest mountain lakes</a>, including where swimming is banned. Going in May? Bring a jacket: freshly thawed water is properly icy.')],
      ],
    },
    de: {
      titre: 'Bergseen im Frühling: Wann schmilzt das Eis, wann kann man hinauf?',
      h1: 'Bergseen im Frühling: wann das Eis schmilzt und wann du hinaufkommst',
      desc: 'Eisaufbruch, Passöffnungen, Wanderwege und Berghäuser: So findest du heraus, ob ein Schweizer Bergsee im Frühling eisfrei und erreichbar ist.',
      bref: 'Ein <strong>fixes Datum gibt es nicht</strong>: Ein Bergsee taut je nach Winterschnee und Frühlingswärme auf, und das kann von Jahr zu Jahr <strong>rund einen Monat</strong> ausmachen. Die grossen Alpenpässe (Furka, Grimsel, Susten) öffnen meist <strong>zwischen Mitte Mai und Mitte Juni</strong>. Prüf vorher den Passstatus beim TCS und frag beim Tourismusbüro oder beim Berghaus nach.',
      s: [
        ['Warum kein Datum sicher ist', P(
          'Das Netzwerk Lacs Sentinelles, das Bergseen im französischen Nationalpark Vanoise beobachtet, stellt fest: <strong>Schneemenge im Winter und Frühlingstemperaturen können den Eisaufbruch um etwa einen Monat verschieben</strong>.',
          'Das Bundesamt für Umwelt (BAFU) hält fest, dass <strong>Eisdecken in der Schweiz seltener entstehen und kürzer halten</strong>. Saisonal vereiste Seen erwärmen sich laut den Vanoise-Daten schneller als der Durchschnitt (+0,48 °C pro Jahrzehnt). Der Trend geht zu früherem Auftauen, aber jedes Jahr ist anders.')],
        ['Zuerst die Passstrasse', P(
          'Viele Bergseen liegen hinter einem Pass, der im Winter gesperrt ist. Der TCS zeigt den Status jedes Passes live auf seiner Seite «Pässe in der Schweiz». Furka, Grimsel und Susten <strong>öffnen meist zwischen Mitte Mai und Mitte Juni</strong>, je nach Schnee.',
          '2023 rechnete der TCS mit einer Öffnung des Susten am 2. Juni und einer vollständigen Öffnung am 16. Juni, ausdrücklich als Richtwert. Am 29. Mai 2026 waren Furka, Grimsel und Nufenen offen, der Susten noch zu (Plattform J).')],
        ['Wanderwege und Bahnen', P(
          'Offene Strasse heisst nicht schneefreier Weg. Am besten wissen es die Leute vor Ort: Das Oeschinensee ob Kandersteg zeigt auf seiner Website, ob der See gefroren ist und ob die Eisfischsaison vorbei ist. Die Auberge de Salanfe meldete für 2025 eine Öffnung vom 29. Mai bis 5. Oktober und veröffentlicht die Daten jeder Saison online.',
          'Sonst helfen das Tourismusbüro und die Webcams. Schnee auf einem hohen Weg im Juni ist völlig normal.')],
        ['Checkliste vor dem Aufbruch', UL(
          '<strong>Strasse</strong>: Passstatus beim TCS am selben Tag.',
          '<strong>Bahn</strong>: Sommerstart beim Betreiber.',
          '<strong>Weg und See</strong>: Tourismusbüro, Webcam, Berghaus oder Hütte.',
          '<strong>Eis</strong>: Nie auf Frühlingseis gehen, es wird von unten mürbe. Mehr dazu in <a href="{blog:patiner-lac-gele-suisse}">Eislaufen auf gefrorenen Seen</a>.',
        )],
        ['Unsere Bergsee-Serie', P(
          'Ist der Schnee weg, hast du die Wahl: <a href="{blog:bachalpsee-grindelwald}">Bachalpsee</a>, <a href="{blog:oeschinensee-kandersteg-baden}">Oeschinensee</a>, <a href="{blog:lac-de-salanfe-dents-du-midi}">Lac de Salanfe</a>, <a href="{blog:lac-de-tanay-vouvry}">Lac de Tanay</a>, <a href="{blog:oberalpsee-andermatt}">Oberalpsee</a>, <a href="{blog:engstlensee-engstlenalp}">Engstlensee</a> sowie die Stauseen <a href="{blog:grimselsee-grimselpass}">Grimselsee</a> und <a href="{blog:gelmersee-grimsel}">Gelmersee</a>.',
          'Für Graubünden: unsere <a href="{blog:bergseen-graubuenden-baden}">10 schönsten Bergseen</a>, inklusive Badeverbote. Im Mai unterwegs? Nimm eine Jacke mit, frisch aufgetautes Wasser ist richtig kalt.')],
      ],
    },
    it: {
      titre: 'Laghi di montagna in primavera: quando si scioglie il ghiaccio e quando si può salire?',
      h1: 'Laghi di montagna in primavera: quando si scioglie il ghiaccio e quando ci si arriva',
      desc: 'Disgelo, apertura dei passi, sentieri e rifugi: come capire se un lago di montagna svizzero è sgelato e raggiungibile in primavera.',
      bref: '<strong>Non c’è una data fissa</strong>: un lago d’alta quota sgela secondo la neve dell’inverno e il caldo della primavera, e lo scarto può arrivare a <strong>circa un mese</strong> da un anno all’altro. I grandi passi alpini (Furka, Grimsel, Susten) riaprono di solito <strong>tra metà maggio e metà giugno</strong>. Prima di salire controlla lo stato dei passi sul sito del TCS e chiedi all’ente turistico o al rifugio.',
      s: [
        ['Perché nessuna data è sicura', P(
          'La rete Lacs Sentinelles, che segue i laghi d’alta quota del parco nazionale della Vanoise, in Francia, osserva che <strong>la neve invernale e le temperature primaverili possono spostare il disgelo di circa un mese</strong>.',
          'L’Ufficio federale dell’ambiente (UFAM) rileva che in Svizzera <strong>le coperture di ghiaccio si formano meno e durano meno</strong>. Secondo i dati della Vanoise, i laghi che gelano d’inverno si scaldano più in fretta della media (+0,48 °C per decennio). La tendenza è verso disgeli più precoci, ma ogni anno fa storia a sé.')],
        ['Prima di tutto, la strada del passo', P(
          'Molti laghi alpini stanno oltre un passo chiuso d’inverno. Il TCS pubblica lo stato di ogni passo in tempo reale. Furka, Grimsel e Susten <strong>aprono di solito tra metà maggio e metà giugno</strong>, a seconda della neve.',
          'Nel 2023 il TCS prevedeva l’apertura del Susten il 2 giugno e quella completa il 16 giugno, date indicative. Il 29 maggio 2026 Furka, Grimsel e Novena erano aperti, il Susten ancora chiuso (Plattform J).')],
        ['Sentieri e impianti', P(
          'Strada aperta non vuol dire sentiero senza neve. Chi sta sul posto lo sa meglio: l’Oeschinensee sopra Kandersteg indica sul suo sito se il lago è ghiacciato e se la pesca sul ghiaccio è finita. L’Auberge de Salanfe annunciava per il 2025 un’apertura dal 29 maggio al 5 ottobre e pubblica le date di ogni stagione.',
          'Per il resto, ente turistico e webcam sono i tuoi alleati. Neve su un sentiero alto a giugno è del tutto normale.')],
        ['Cosa controllare prima di partire', UL(
          '<strong>Strada</strong>: lo stato del passo sul sito TCS il giorno stesso.',
          '<strong>Impianto</strong>: la data di apertura estiva del gestore.',
          '<strong>Sentiero e lago</strong>: ente turistico, webcam, rifugio.',
          '<strong>Ghiaccio</strong>: mai camminare sul ghiaccio primaverile, cede da sotto. Leggi anche <a href="{blog:patiner-lac-gele-suisse}">pattinare sui laghi ghiacciati</a>.',
        )],
        ['La nostra serie sui laghi alpini', P(
          'Quando la neve se ne va, scegli tu: <a href="{blog:bachalpsee-grindelwald}">Bachalpsee</a>, <a href="{blog:oeschinensee-kandersteg-baden}">Oeschinensee</a>, <a href="{blog:lac-de-salanfe-dents-du-midi}">lago di Salanfe</a>, <a href="{blog:lac-de-tanay-vouvry}">lago di Tanay</a>, <a href="{blog:oberalpsee-andermatt}">Oberalpsee</a>, <a href="{blog:engstlensee-engstlenalp}">Engstlensee</a> e i bacini <a href="{blog:grimselsee-grimselpass}">Grimselsee</a> e <a href="{blog:gelmersee-grimsel}">Gelmersee</a>.',
          'Per i Grigioni, i nostri <a href="{blog:bergseen-graubuenden-baden}">10 laghi di montagna più belli</a>, con i divieti di balneazione. A maggio porta una giacca: l’acqua appena sgelata è davvero gelida.')],
      ],
    },
  }),

  // 2. Cygnes et leurs petits
  A('cygnes-et-petits-au-printemps-garder-ses-distances', 'wichelsee', [
    'Illustration à la gouache de deux cygnes blancs sur une rivière sinueuse, entre une forêt et une falaise.',
    'Gouache illustration of two white swans on a winding river between a forest and a cliff.',
    'Gouache-Illustration von zwei weissen Schwänen auf einem gewundenen Fluss zwischen Wald und Felswand.',
    'Illustrazione a guazzo di due cigni bianchi su un fiume sinuoso tra un bosco e una parete rocciosa.',
  ], [AVI, ZUST, NOURR, SZ, AG, GEFAUNE, NABU, RLAC, LOCAL], {
    fr: {
      titre: 'Cygnes et petits au printemps : pourquoi garder ses distances (et faut-il les nourrir ?)',
      h1: 'Les cygnes et leurs petits au printemps : pourquoi garder ses distances',
      desc: 'Pourquoi un cygne devient agressif au printemps, à quelle distance rester, et si l’on a le droit de nourrir les cygnes au bord des lacs suisses.',
      bref: 'Au printemps, le cygne tuberculé <strong>défend son nid et ses petits</strong> et peut charger les humains, ailes relevées. Le bon réflexe : <strong>faire un large détour</strong>, à pied, à la nage ou en paddle. Le nourrissage n’est pas interdit partout, mais <strong>Genève interdit de déposer de la nourriture pour animaux sur le domaine public</strong> et plusieurs cantons demandent de ne pas nourrir les cygnes.',
      s: [
        ['Un voisin protégé et nombreux', P(
          'Le cygne tuberculé est le grand oiseau blanc de nos rives. Selon la Station ornithologique suisse, il occupe les lacs et les grandes rivières du pays, avec les plus fortes densités sur le <strong>Léman, le lac de Neuchâtel, le lac de Zurich, le lac de Constance</strong> et le long du Rhin et de l’Aar. Un ancien atlas l’estimait à 450 à 600 couples nicheurs ; le rapport 2023 sur l’état de l’avifaune indique une tendance à la hausse.',
          'L’espèce est protégée par la Confédération, comme le rappelle le canton de Schwyz. Pas question donc de la déranger ou de toucher à son nid.')],
        ['Pourquoi il devient agressif au printemps', P(
          'Au moment de la nidification, le cygne défend un territoire. L’association allemande de protection de la nature NABU décrit des cygnes <strong>assez agressifs envers les autres cygnes, les oiseaux d’eau et les humains</strong> pendant la période de reproduction : ailes relevées, cou rejeté en arrière, ils avancent vers l’intrus. Le mâle veille pendant que la femelle couve.',
          'Ce n’est pas de la méchanceté, c’est du métier de parent. Mais un coup d’aile ou de bec peut faire mal. À Horw, près de Lucerne, un cygne agressif a même dû être abattu en 2011 après avoir attaqué un baigneur.')],
        ['Garder ses distances, concrètement', UL(
          'Repère les nids (gros tas de végétation sur la rive ou dans les roseaux) et <strong>contourne-les largement</strong>.',
          'Si un cygne siffle ou avance ailes relevées, <strong>recule calmement</strong> ; c’est le conseil du NABU.',
          'En paddle, pense que ta silhouette debout se voit de loin : la Station ornithologique explique que c’est justement ce qui dérange les oiseaux. Passe au large des roseaux.',
          'Chiens en laisse près des familles de cygnes.',
          'Ne t’interpose jamais entre un adulte et ses petits.',
        )],
        ['Peut-on nourrir les cygnes ?', P(
          'Ça dépend d’où tu es. À <strong>Genève</strong>, le règlement sur la salubrité et la tranquillité publiques (art. 9) interdit de déposer sur le domaine public de la nourriture destinée aux animaux, « notamment les oiseaux ». Le canton de <strong>Schwyz</strong> ne prononce pas d’interdiction mais demande de ne plus nourrir les cygnes, en rappelant que les oiseaux d’eau trouvent assez de nourriture. En <strong>Argovie</strong>, des panneaux « Bitte nicht füttern » ont été posés aux lacs à problèmes.',
          'La Station ornithologique suisse est nuancée : un peu de pain de temps en temps ne met pas en danger la santé des oiseaux d’eau, mais les restes attirent rats et pigeons, et quand le nourrissage crée des conflits, c’est aux autorités d’envisager une interdiction. Les interdictions cantonales ou communales doivent être respectées. Notre conseil : regarde, photographie, et garde ton pain pour le pique-nique.')],
        ['Et en hiver ?', P(
          'Les cygnes restent l’hiver sur nos lacs, rejoints par d’autres espèces venues du nord. Notre article sur les <a href="{blog:oiseaux-d-hiver-lacs-suisses}">oiseaux d’hiver des lacs suisses</a> te dit lesquels et où les voir. Et pour un lac où on les croise volontiers, va voir le <a href="{blog:wichelsee-alpnach}">Wichelsee près d’Alpnach</a>.')],
      ],
    },
    en: {
      titre: 'Swans and cygnets in spring: why keep your distance (and can you feed them?)',
      h1: 'Swans and their cygnets in spring: why you should keep your distance',
      desc: 'Why swans turn aggressive in spring, how to keep clear, and whether you are allowed to feed swans on Swiss lakeshores.',
      bref: 'In spring the mute swan <strong>defends its nest and cygnets</strong> and may charge people with wings raised. Best move: <strong>give them a wide berth</strong>, on foot, swimming or paddling. Feeding is not banned everywhere, but <strong>Geneva forbids leaving food for animals on public ground</strong> and several cantons ask people not to feed swans.',
      s: [
        ['A protected, common neighbour', P(
          'According to the Swiss Ornithological Institute, mute swans live on Swiss lakes and large rivers, with the highest densities on <strong>Lake Geneva, Lake Neuchâtel, Lake Zurich, Lake Constance</strong> and along the Rhine and Aare. An earlier atlas put the breeding population at 450–600 pairs; the 2023 state-of-birds report shows an upward trend.',
          'The species is federally protected, as the canton of Schwyz points out. So no disturbing it, and hands off the nest.')],
        ['Why spring makes them cross', P(
          'At nesting time swans hold a territory. The German conservation group NABU describes them as <strong>fairly aggressive towards other swans, waterbirds and people</strong> during breeding: wings up, neck drawn back, heading straight for the intruder. The male stands guard while the female sits on the eggs.',
          'It is parenting, not malice, but a wing or beak can hurt. In Horw near Lucerne an aggressive swan was shot in 2011 after attacking a swimmer.')],
        ['Keeping your distance in practice', UL(
          'Spot nests (big heaps of vegetation on the bank or in reeds) and <strong>go well around them</strong>.',
          'If a swan hisses or comes at you wings raised, <strong>back off calmly</strong>, as NABU advises.',
          'On a SUP your standing silhouette is visible from afar; the Swiss Ornithological Institute says that is exactly what disturbs birds. Keep clear of reed beds.',
          'Dogs on a lead near swan families.',
          'Never get between an adult and its young.',
        )],
        ['Can you feed swans?', P(
          'It depends where you are. In <strong>Geneva</strong> the public order regulation (art. 9) forbids leaving food for animals, “in particular birds”, on public ground. <strong>Schwyz</strong> has no ban but asks people to stop feeding swans, noting that waterbirds find enough food. In <strong>Aargau</strong>, “please don’t feed” signs went up at problem lakes.',
          'The Swiss Ornithological Institute is nuanced: a little bread now and then does not endanger waterbirds’ health, but leftovers attract rats and pigeons, and where feeding causes conflict it is up to the authorities to consider a ban. Local bans must be respected. Our tip: watch, take photos, keep the bread for your picnic.')],
        ['And in winter?', P(
          'Swans stay on our lakes through winter, joined by species from the north. See our piece on <a href="{blog:oiseaux-d-hiver-lacs-suisses}">winter birds on Swiss lakes</a>, and for a lake where you often meet swans, the <a href="{blog:wichelsee-alpnach}">Wichelsee near Alpnach</a>.')],
      ],
    },
    de: {
      titre: 'Schwäne und Junge im Frühling: Warum Abstand halten (und darf man sie füttern?)',
      h1: 'Schwäne und ihre Jungen im Frühling: warum du Abstand halten solltest',
      desc: 'Warum Schwäne im Frühling angriffslustig werden, wie du Abstand hältst und ob man Schwäne an Schweizer Seen füttern darf.',
      bref: 'Im Frühling <strong>verteidigt der Höckerschwan Nest und Junge</strong> und kann Menschen mit gestellten Flügeln angehen. Am besten: <strong>grossen Bogen machen</strong>, zu Fuss, schwimmend oder auf dem SUP. Füttern ist nicht überall verboten, aber <strong>Genf verbietet, Futter für Tiere auf öffentlichem Grund auszulegen</strong>, und mehrere Kantone bitten, Schwäne nicht zu füttern.',
      s: [
        ['Ein geschützter, häufiger Nachbar', P(
          'Laut Schweizerischer Vogelwarte lebt der Höckerschwan an Seen und grossen Flüssen, am dichtesten am <strong>Genfersee, Neuenburgersee, Zürichsee, Bodensee</strong> sowie an Rhein und Aare. Ein früherer Atlas schätzte 450–600 Brutpaare; der Zustandsbericht 2023 zeigt einen steigenden Trend.',
          'Höckerschwäne geniessen den Schutz des Bundes, wie der Kanton Schwyz festhält. Also nicht stören und Finger weg vom Nest.')],
        ['Warum sie im Frühling ruppig werden', P(
          'Zur Brutzeit verteidigen Schwäne ein Revier. Der deutsche NABU beschreibt sie dann als <strong>ziemlich aggressiv gegen andere Schwäne, Wasservögel und Menschen</strong>: Flügel aufgestellt, Hals zurückgelegt, direkt auf den Eindringling zu. Das Männchen wacht, während das Weibchen brütet.',
          'Das ist Elternpflicht, keine Bosheit, aber ein Flügel- oder Schnabelhieb kann wehtun. In Horw bei Luzern wurde 2011 ein aggressiver Schwan abgeschossen, nachdem er einen Schwimmer angegriffen hatte.')],
        ['Abstand halten, konkret', UL(
          'Nester erkennen (grosse Pflanzenhaufen am Ufer oder im Schilf) und <strong>weiträumig umgehen</strong>.',
          'Faucht ein Schwan oder kommt er mit gestellten Flügeln, <strong>ruhig zurückweichen</strong>, so der NABU.',
          'Auf dem SUP sieht man deine Silhouette von weit her; genau das stört die Vögel, erklärt die Vogelwarte. Schilfgürtel meiden.',
          'Hunde an die Leine bei Schwanenfamilien.',
          'Nie zwischen Altvogel und Junge geraten.',
        )],
        ['Darf man Schwäne füttern?', P(
          'Kommt drauf an, wo du bist. In <strong>Genf</strong> verbietet das Reglement über öffentliche Sauberkeit und Ruhe (Art. 9), auf öffentlichem Grund Futter für Tiere, «namentlich Vögel», auszulegen. <strong>Schwyz</strong> verbietet nicht, bittet aber, Schwäne nicht mehr zu füttern: Die Wasservögel finden genug Futter. Im <strong>Aargau</strong> wurden an Problemseen Tafeln «Bitte nicht füttern» montiert.',
          'Die Vogelwarte sieht es differenziert: Gelegentlich ein wenig Brot gefährdet die Gesundheit der Wasservögel nicht, aber Reste locken Ratten und Tauben an, und wo Füttern zu Konflikten führt, sollen Behörden ein Verbot prüfen. Kantonale oder kommunale Verbote gelten. Unser Tipp: schauen, fotografieren, das Brot fürs Picknick behalten.')],
        ['Und im Winter?', P(
          'Schwäne bleiben den Winter über, dazu kommen Gäste aus dem Norden. Mehr in unserem Artikel über <a href="{blog:oiseaux-d-hiver-lacs-suisses}">Wintervögel an Schweizer Seen</a>. Und wo man Schwänen gern begegnet: am <a href="{blog:wichelsee-alpnach}">Wichelsee bei Alpnach</a>.')],
      ],
    },
    it: {
      titre: 'Cigni e piccoli in primavera: perché stare a distanza (e si possono nutrire?)',
      h1: 'I cigni e i loro piccoli in primavera: perché stare a distanza',
      desc: 'Perché il cigno diventa aggressivo in primavera, come tenersi a distanza e se è permesso nutrire i cigni sulle rive dei laghi svizzeri.',
      bref: 'In primavera il cigno reale <strong>difende nido e piccoli</strong> e può caricare le persone con le ali alzate. La mossa giusta: <strong>girare alla larga</strong>, a piedi, a nuoto o in SUP. Nutrirli non è vietato ovunque, ma <strong>Ginevra vieta di lasciare cibo per animali sul suolo pubblico</strong> e diversi cantoni chiedono di non nutrire i cigni.',
      s: [
        ['Un vicino protetto e numeroso', P(
          'Secondo la Stazione ornitologica svizzera il cigno reale vive su laghi e grandi fiumi, con le densità più alte sul <strong>Lemano, lago di Neuchâtel, lago di Zurigo, lago di Costanza</strong> e lungo Reno e Aar. Un vecchio atlante stimava 450–600 coppie nidificanti; il rapporto 2023 indica una tendenza in aumento.',
          'La specie è protetta dalla Confederazione, come ricorda il canton Svitto. Quindi niente disturbo e giù le mani dal nido.')],
        ['Perché in primavera si arrabbia', P(
          'Durante la nidificazione il cigno difende un territorio. L’associazione tedesca NABU lo descrive allora <strong>piuttosto aggressivo verso altri cigni, uccelli acquatici e persone</strong>: ali alzate, collo all’indietro, dritto verso l’intruso. Il maschio fa la guardia mentre la femmina cova.',
          'È mestiere di genitore, non cattiveria, ma un colpo d’ala o di becco può far male. A Horw, vicino a Lucerna, nel 2011 un cigno aggressivo è stato abbattuto dopo aver attaccato un bagnante.')],
        ['Stare a distanza, in pratica', UL(
          'Riconosci i nidi (grossi cumuli di vegetazione sulla riva o nel canneto) e <strong>aggirali largamente</strong>.',
          'Se un cigno soffia o avanza ad ali alzate, <strong>indietreggia con calma</strong>, come consiglia il NABU.',
          'In SUP la tua sagoma in piedi si vede da lontano: secondo la Stazione ornitologica è proprio questo che disturba gli uccelli. Stai lontano dai canneti.',
          'Cani al guinzaglio vicino alle famiglie di cigni.',
          'Mai metterti tra un adulto e i suoi piccoli.',
        )],
        ['Si possono nutrire i cigni?', P(
          'Dipende da dove sei. A <strong>Ginevra</strong> il regolamento sulla salubrità e la quiete pubblica (art. 9) vieta di lasciare sul suolo pubblico cibo per animali, «in particolare gli uccelli». <strong>Svitto</strong> non vieta ma chiede di smettere di nutrire i cigni, perché gli uccelli acquatici trovano cibo a sufficienza. In <strong>Argovia</strong> sono stati posati cartelli «Per favore non dare da mangiare».',
          'La Stazione ornitologica è sfumata: un po’ di pane ogni tanto non mette in pericolo la salute degli uccelli acquatici, ma gli avanzi attirano ratti e piccioni, e dove il foraggiamento crea conflitti spetta alle autorità valutare un divieto. I divieti locali vanno rispettati. Il nostro consiglio: guarda, fotografa, e tieni il pane per il picnic.')],
        ['E d’inverno?', P(
          'I cigni restano anche d’inverno, raggiunti da specie venute dal nord. Leggi il nostro articolo sugli <a href="{blog:oiseaux-d-hiver-lacs-suisses}">uccelli d’inverno dei laghi svizzeri</a>, e per un lago dove li incontri spesso, il <a href="{blog:wichelsee-alpnach}">Wichelsee vicino ad Alpnach</a>.')],
      ],
    },
  }),

  // 3. Ce qui flotte sur le lac au printemps
  A('pollen-algues-mousse-sur-le-lac-au-printemps', 'cyanobacteries', [
    'Illustration à la gouache d’une rive plate avec herbes et galets, un panneau jaune vierge planté au bord d’un lac calme.',
    'Gouache illustration of a flat shore with grass and pebbles and a blank yellow sign at the edge of a calm lake.',
    'Gouache-Illustration eines flachen Ufers mit Gras und Kieseln und einem leeren gelben Schild am Rand eines ruhigen Sees.',
    'Illustrazione a guazzo di una riva piatta con erba e ciottoli e un cartello giallo vuoto sul bordo di un lago calmo.',
  ], [GECYA, ASL, EAWAG, GEPOLL, GEPLAGES, OOE, LCC], {
    fr: {
      titre: 'Pellicule jaune, mousse, algues sur le lac au printemps : qu’est-ce que c’est ?',
      h1: 'Pollen, algues, mousse : ce qui flotte sur le lac au printemps',
      desc: 'Pellicule jaune poudreuse, écume blanche, traînées vertes : ce qui flotte sur les lacs suisses au printemps, et comment distinguer le pollen des cyanobactéries.',
      bref: 'La pellicule <strong>jaune et poudreuse</strong> qui borde le lac au printemps est le plus souvent du <strong>pollen</strong> (bouleau, noisetier, graminées), et le canton de Genève précise que ce ne sont <strong>pas des cyanobactéries</strong>. La mousse peut venir de matière organique, pollen compris. En cas de doute (couleur bleu-vert, odeur, poissons morts), signale-le au canton et évite le contact.',
      s: [
        ['La poudre jaune : du pollen', P(
          'Le guide des lieux de baignade du canton de Genève l’écrit noir sur blanc : pollen et spores peuvent s’accumuler et flotter, sous forme de <strong>particules jaunâtres et poudreuses</strong>, et ce ne sont pas des cyanobactéries. Au printemps et en été, on observe des amas de pollen à la surface, sur les bords du lac.',
          'D’où vient-il ? L’Association pour la sauvegarde du Léman (ASL) explique que le vent disperse le pollen des chatons et des graminées des rives, <strong>bouleau, noisetier, herbes</strong>, puis que vagues et courants le rassemblent en nappes sur le lac. Le Lake Champlain Committee, aux États-Unis, ajoute qu’avec le temps, le pollen gorgé d’eau finit par couler.')],
        ['Des nappes visibles depuis l’espace', P(
          'Le phénomène peut être spectaculaire. Selon l’Eawag, l’institut fédéral de recherche sur l’eau, le temps chaud et sec du début avril 2020 a produit de forts dépôts de pollen ; la pluie les a ensuite lessivés vers le Léman, où ils ont formé des <strong>traînées de plusieurs kilomètres, visibles sur les images satellites</strong>. Les chercheurs s’en sont servis pour révéler un immense tourbillon dans le lac. Joli coup : le rhume des foins au service de l’hydrodynamique.')],
        ['La mousse blanche ou beige', P(
          'L’écume qui s’accumule au bord n’est pas forcément une pollution. Le canton de Genève cite le pollen parmi les matières organiques qui peuvent produire de la mousse en surface. Une brochure du Land de Haute-Autriche explique que la mousse est fréquente au printemps dans les cours d’eau, qu’elle est souvent d’origine naturelle, et que dans un lac, le clapot y fait entrer de l’air.',
          'Si la mousse sent le détergent, si elle est irisée ou accompagnée de poissons morts, c’est autre chose : Genève demande alors de signaler une possible pollution des eaux (page « Que faire en cas de pollution des eaux ? »).')],
        ['Pollen ou cyanobactéries : les indices', UL(
          '<strong>Pollen</strong> : jaune, poudreux, en surface, au printemps, souvent après une période sèche puis une pluie.',
          '<strong>Cyanobactéries</strong> : traînées ou dépôts plutôt verts à bleu-vert ; ce sont celles-là qui demandent de la prudence.',
          'À Genève, le canton indiquait en mai 2025 qu’il n’y avait encore jamais eu de développement dangereux de cyanobactéries sur son territoire.',
          'Dans le doute, ne te baigne pas dans la nappe et garde ton chien à l’écart.',
        )],
        ['Pour aller plus loin', P(
          'Pour les cyanobactéries et les recommandations officielles, lis nos articles <a href="{blog:cyanobacteries-baignade-lac}">cyanobactéries et baignade</a> et <a href="{blog:chiens-cyanobacteries-lacs}">chiens et cyanobactéries</a>. Et pour comprendre comment le lac se réveille au printemps, <a href="{blog:stratification-thermocline-lac}">thermocline et stratification</a>. En résumé : la poudre jaune du printemps, c’est surtout le printemps lui-même qui vient faire trempette.')],
      ],
    },
    en: {
      titre: 'Yellow film, foam and algae on the lake in spring: what is it?',
      h1: 'Pollen, algae, foam: what floats on the lake in spring',
      desc: 'Yellow powdery film, white foam, green streaks: what floats on Swiss lakes in spring and how to tell pollen from cyanobacteria.',
      bref: 'The <strong>yellow, powdery</strong> film along the shore in spring is usually <strong>pollen</strong> (birch, hazel, grasses), and the canton of Geneva states it is <strong>not cyanobacteria</strong>. Foam can come from organic matter, pollen included. If in doubt (blue-green colour, smell, dead fish), report it to the canton and stay out of it.',
      s: [
        ['The yellow powder: pollen', P(
          'Geneva’s bathing-site guide says it plainly: pollen and spores can gather and float as <strong>yellowish, powdery particles</strong>, and they are not cyanobacteria. In spring and summer, clumps of pollen collect on the surface along the shore.',
          'The Lake Geneva protection association (ASL) explains that wind spreads pollen from catkins and grasses on the shore, <strong>birch, hazel, grasses</strong>, and waves and currents gather it into sheets. The Lake Champlain Committee in the US adds that waterlogged pollen eventually sinks.')],
        ['Sheets visible from space', P(
          'According to Eawag, the Swiss federal water research institute, warm, dry weather in early April 2020 produced heavy pollen deposits; rain then washed them into Lake Geneva, where they formed <strong>swathes several kilometres long, visible on satellite images</strong>. Researchers used them to reveal a huge gyre in the lake. Hay fever in the service of science.')],
        ['White or beige foam', P(
          'Foam on the shore is not necessarily pollution. Geneva lists pollen among the organic matter that can cause surface foam. A brochure from Upper Austria explains that foam is common in spring, often natural, and that on a lake, wave action whips air into it.',
          'If it smells of detergent, has a sheen or comes with dead fish, that is different: Geneva asks you to report possible water pollution.')],
        ['Pollen or cyanobacteria: the clues', UL(
          '<strong>Pollen</strong>: yellow, powdery, on the surface, in spring, often after a dry spell and then rain.',
          '<strong>Cyanobacteria</strong>: green to blue-green streaks or deposits; these are the ones that call for caution.',
          'In May 2025 Geneva said there had never yet been a dangerous cyanobacteria bloom in the canton.',
          'When unsure, don’t swim in the slick and keep your dog away.',
        )],
        ['Read more', P(
          'See our pieces on <a href="{blog:cyanobacteries-baignade-lac}">cyanobacteria and swimming</a>, <a href="{blog:chiens-cyanobacteries-lacs}">dogs and cyanobacteria</a> and <a href="{blog:stratification-thermocline-lac}">thermocline and stratification</a>. In short: that yellow dust is mostly spring itself taking a dip.')],
      ],
    },
    de: {
      titre: 'Gelber Film, Schaum, Algen auf dem See im Frühling: Was ist das?',
      h1: 'Pollen, Algen, Schaum: was im Frühling auf dem See schwimmt',
      desc: 'Gelber Staubfilm, weisser Schaum, grüne Schlieren: was im Frühling auf Schweizer Seen schwimmt und wie du Pollen von Blaualgen unterscheidest.',
      bref: 'Der <strong>gelbe, pudrige</strong> Film am Ufer im Frühling ist meist <strong>Blütenstaub</strong> (Birke, Hasel, Gräser), und der Kanton Genf hält fest: Das sind <strong>keine Cyanobakterien</strong>. Schaum kann von organischem Material kommen, auch von Pollen. Im Zweifel (blaugrün, Geruch, tote Fische) dem Kanton melden und Kontakt meiden.',
      s: [
        ['Das gelbe Pulver: Pollen', P(
          'Der Badeplatz-Leitfaden des Kantons Genf sagt es klar: Pollen und Sporen können sich sammeln und als <strong>gelbliche, pudrige Teilchen</strong> treiben, und sie sind keine Cyanobakterien. Im Frühling und Sommer sieht man Pollenansammlungen an der Oberfläche in Ufernähe.',
          'Die Association pour la sauvegarde du Léman (ASL) erklärt, dass der Wind den Pollen von Kätzchen und Gräsern am Ufer verteilt, <strong>Birke, Hasel, Gräser</strong>, und Wellen und Strömungen ihn zu Teppichen zusammenschieben. Das Lake Champlain Committee (USA) ergänzt, dass vollgesogener Pollen irgendwann absinkt.')],
        ['Teppiche, sichtbar aus dem All', P(
          'Laut Eawag, dem Wasserforschungsinstitut des Bundes, sorgte warmes, trockenes Wetter Anfang April 2020 für starke Pollenablagerungen; Regen spülte sie in den Genfersee, wo sie <strong>mehrere Kilometer lange Schlieren bildeten, sichtbar auf Satellitenbildern</strong>. Die Forschenden entdeckten damit einen riesigen Wirbel im See. Heuschnupfen im Dienst der Wissenschaft.')],
        ['Weisser oder beiger Schaum', P(
          'Schaum am Ufer ist nicht automatisch Verschmutzung. Genf nennt Pollen unter den organischen Stoffen, die Schaum bilden können. Eine Broschüre des Landes Oberösterreich erklärt, dass Schaum besonders im Frühling häufig und oft natürlichen Ursprungs ist; im See bringt Wellenschlag Luft ein.',
          'Riecht er nach Waschmittel, schillert er oder liegen tote Fische daneben, ist es etwas anderes: Genf bittet, eine mögliche Gewässerverschmutzung zu melden.')],
        ['Pollen oder Blaualgen: die Hinweise', UL(
          '<strong>Pollen</strong>: gelb, pudrig, an der Oberfläche, im Frühling, oft nach Trockenheit und anschliessendem Regen.',
          '<strong>Cyanobakterien</strong>: grüne bis blaugrüne Schlieren oder Ablagerungen; hier ist Vorsicht angesagt.',
          'Genf meldete im Mai 2025, dass es im Kanton noch nie eine gefährliche Cyanobakterienentwicklung gab.',
          'Im Zweifel nicht im Teppich baden und den Hund fernhalten.',
        )],
        ['Weiterlesen', P(
          'Mehr in unseren Artikeln <a href="{blog:cyanobacteries-baignade-lac}">Cyanobakterien und Baden</a>, <a href="{blog:chiens-cyanobacteries-lacs}">Hunde und Cyanobakterien</a> und <a href="{blog:stratification-thermocline-lac}">Thermokline und Schichtung</a>. Kurz: Der gelbe Staub ist meist einfach der Frühling, der baden geht.')],
      ],
    },
    it: {
      titre: 'Pellicola gialla, schiuma, alghe sul lago in primavera: che cos’è?',
      h1: 'Polline, alghe, schiuma: cosa galleggia sul lago in primavera',
      desc: 'Pellicola gialla polverosa, schiuma bianca, strisce verdi: cosa galleggia sui laghi svizzeri in primavera e come distinguere il polline dai cianobatteri.',
      bref: 'La pellicola <strong>gialla e polverosa</strong> lungo la riva in primavera è quasi sempre <strong>polline</strong> (betulla, nocciolo, graminacee), e il canton Ginevra precisa che <strong>non sono cianobatteri</strong>. La schiuma può venire da materia organica, polline compreso. Nel dubbio (colore blu-verde, odore, pesci morti) segnalalo al cantone ed evita il contatto.',
      s: [
        ['La polvere gialla: polline', P(
          'La guida dei luoghi di balneazione del canton Ginevra lo dice chiaro: polline e spore possono accumularsi e galleggiare come <strong>particelle giallastre e polverose</strong>, e non sono cianobatteri. In primavera e in estate si vedono ammassi di polline in superficie, vicino alla riva.',
          'L’Association pour la sauvegarde du Léman (ASL) spiega che il vento disperde il polline di amenti e graminacee delle rive, <strong>betulla, nocciolo, erbe</strong>, e onde e correnti lo raccolgono in chiazze. Il Lake Champlain Committee (USA) aggiunge che il polline impregnato d’acqua finisce per affondare.')],
        ['Chiazze visibili dallo spazio', P(
          'Secondo l’Eawag, l’istituto federale di ricerca sull’acqua, il tempo caldo e secco di inizio aprile 2020 ha prodotto forti depositi di polline; la pioggia li ha poi trascinati nel Lemano, dove hanno formato <strong>strisce lunghe diversi chilometri, visibili nelle immagini satellitari</strong>. I ricercatori le hanno usate per scoprire un enorme vortice nel lago. La febbre da fieno al servizio della scienza.')],
        ['Schiuma bianca o beige', P(
          'La schiuma sulla riva non è per forza inquinamento. Ginevra cita il polline tra le materie organiche che possono formare schiuma. Un opuscolo dell’Alta Austria spiega che in primavera la schiuma è frequente e spesso naturale, e che sul lago il moto ondoso vi incorpora aria.',
          'Se sa di detersivo, è iridescente o ci sono pesci morti, è un’altra storia: Ginevra chiede di segnalare un possibile inquinamento delle acque.')],
        ['Polline o cianobatteri: gli indizi', UL(
          '<strong>Polline</strong>: giallo, polveroso, in superficie, in primavera, spesso dopo un periodo secco seguito da pioggia.',
          '<strong>Cianobatteri</strong>: strisce o depositi da verdi a blu-verdi; sono loro a richiedere prudenza.',
          'Nel maggio 2025 Ginevra indicava che nel cantone non c’era mai stato uno sviluppo pericoloso di cianobatteri.',
          'Nel dubbio, non fare il bagno nella chiazza e tieni lontano il cane.',
        )],
        ['Per saperne di più', P(
          'Leggi i nostri articoli <a href="{blog:cyanobacteries-baignade-lac}">cianobatteri e balneazione</a>, <a href="{blog:chiens-cyanobacteries-lacs}">cani e cianobatteri</a> e <a href="{blog:stratification-thermocline-lac}">termoclino e stratificazione</a>. In breve: la polvere gialla è soprattutto la primavera che fa il bagno.')],
      ],
    },
  }),

  // 4. Crues
  A('crues-de-printemps-niveau-des-lacs-plages-fermees', 'niveau-leman', [
    'Illustration à la gouache d’un ponton en bois sur une plage de galets, à côté d’une échelle de niveau plantée dans le lac, sous un soleil jaune.',
    'Gouache illustration of a wooden jetty on a pebble beach beside a water-level gauge standing in the lake, under a yellow sun.',
    'Gouache-Illustration eines Holzstegs an einem Kiesstrand neben einer Pegellatte im See, unter einer gelben Sonne.',
    'Illustrazione a guazzo di un pontile di legno su una spiaggia di ciottoli accanto a un’asta idrometrica nel lago, sotto un sole giallo.',
  ], [HYD, C21, C16, C24, DHS, THUN, NE], {
    fr: {
      titre: 'Crues des lacs suisses : niveau, degrés de danger et plages inondées',
      h1: 'Les crues de printemps : niveau des lacs et plages fermées',
      desc: 'Fonte des neiges et pluies : comment les lacs suisses montent, les crues de 1999, 2021 et 2024, et où suivre le niveau du lac en direct.',
      bref: 'Au printemps, <strong>fonte des neiges et fortes pluies</strong> peuvent faire monter les lacs au-dessus de leur limite de crue : c’est ce qui s’est passé en <strong>mai 1999</strong>, l’événement le plus grave en Suisse selon l’OFEV. En juillet 2021, le lac de Bienne a battu son record (430,94 m). Le niveau du jour et le degré de danger (1 à 5) se suivent sur <strong>hydrodaten.admin.ch</strong>.',
      s: [
        ['Pourquoi le printemps fait monter les lacs', P(
          'Le Dictionnaire historique de la Suisse explique l’inondation de mai 1999 par <strong>une abondante fonte des neiges accompagnée de fortes précipitations</strong>. C’est la recette classique : la neige fond en montagne, les rivières gonflent, et si un épisode de pluie s’ajoute, les lacs reçoivent plus d’eau qu’ils ne peuvent en évacuer.',
          'Les grands lacs régulés (comme le Léman, le lac de Thoune ou les lacs du pied du Jura) ont des barrages à leur sortie, mais la régulation a ses limites quand tout arrive en même temps. Pour le Léman, voir notre article <a href="{blog:niveau-du-leman}">le niveau du Léman</a>.')],
        ['1999 : la crue de référence', P(
          'Selon l’OFEV, l’événement du printemps 1999 reste <strong>le plus grave survenu sur le territoire suisse</strong>. Au lac de Constance, le niveau était alors 50 cm plus haut que lors de la crue de juin 2016, pourtant la plus forte depuis 1999. Les chutes du Rhin ont enregistré en mai 1999 leur débit record absolu : 1173 m³/s.',
          'En juin 2024, le lac de Constance est de nouveau passé au-dessus de la limite de crue : degré de danger 4 dès le 4 juin pour l’Untersee (côté Berlingen), dès le 8 juin pour le lac supérieur (côté Romanshorn). L’OFEV précise que cette crue restait inférieure à celle de 1999.')],
        ['2021 : les lacs du pied du Jura', P(
          'La crue de juillet 2021 n’était pas printanière, mais elle montre bien ce qui se passe sur les rives. Le <strong>16 juillet 2021, le lac de Bienne a atteint 430,94 m</strong>, un record absolu depuis la deuxième correction des eaux du Jura, 6 cm au-dessus du record d’août 2007. Le lac de Neuchâtel a franchi le degré de danger 4 le même jour, évitant de justesse le 5.',
          'Résultat, selon l’OFEV : sur les rives, <strong>chemins, routes, campings et caves inondés</strong>. Au lac de Thoune, le service cantonal bernois avait commencé dès début juillet à abaisser le niveau à titre préventif ; le niveau maximal du lac de Thoune date d’août 2005.')],
        ['Et les plages ?', P(
          'Quand le lac déborde, la plage disparaît tout simplement sous l’eau, avec ses pontons et ses chemins d’accès. Nous n’avons pas trouvé de liste officielle des plages fermées lors de ces crues : ce sont les communes et les exploitants qui décident et l’annoncent. Le canton de Neuchâtel a publié un dossier sur les crues des lacs du pied du Jura qui explique ces situations.',
          'Bon à savoir : après une crue, bois flottant et objets charriés peuvent traîner dans l’eau près des rives. Ce n’est pas le moment de plonger tête la première.')],
        ['Suivre le niveau du lac', UL(
          '<strong>hydrodaten.admin.ch</strong> (OFEV) : niveau en direct de chaque grand lac et degré de danger de 1 à 5.',
          'Les alertes de crue officielles de la Confédération et du canton.',
          'Le site de ta commune pour l’état des plages et des accès.',
          'À l’inverse, les lacs peuvent aussi tomber très bas : voir <a href="{blog:niveau-des-lacs-secheresse-2026}">sécheresse 2026</a>.',
        )],
      ],
    },
    en: {
      titre: 'Floods on Swiss lakes: water levels, danger levels and flooded beaches',
      h1: 'Spring floods: lake levels and closed beaches',
      desc: 'Snowmelt and rain: how Swiss lakes rise, the floods of 1999, 2021 and 2024, and where to follow lake levels live.',
      bref: 'In spring, <strong>snowmelt plus heavy rain</strong> can push lakes above their flood limit: that is what happened in <strong>May 1999</strong>, the most serious event in Switzerland according to the FOEN. In July 2021 Lake Biel set a record (430.94 m). Daily levels and the danger level (1 to 5) are on <strong>hydrodaten.admin.ch</strong>.',
      s: [
        ['Why spring raises the lakes', P(
          'The Historical Dictionary of Switzerland attributes the May 1999 flood to <strong>heavy snowmelt combined with strong rainfall</strong>. Snow melts in the mountains, rivers swell, and if rain joins in, lakes take in more than they can let out.',
          'The big regulated lakes have weirs at their outlets, but regulation has limits when everything arrives at once. For Lake Geneva see <a href="{blog:niveau-du-leman}">the level of Lake Geneva</a>.')],
        ['1999: the benchmark flood', P(
          'According to the FOEN, the spring 1999 event remains <strong>the most serious ever in Switzerland</strong>. Lake Constance stood 50 cm higher than in the June 2016 flood, itself the biggest since 1999. The Rhine Falls recorded their all-time peak flow in May 1999: 1173 m³/s.',
          'In June 2024 Lake Constance again rose above its flood limit: danger level 4 from 4 June on the Untersee and from 8 June on the upper lake. The FOEN noted it stayed below 1999.')],
        ['2021: the Jura foothill lakes', P(
          'The July 2021 flood was a summer one, but it shows what happens on the shore. On <strong>16 July 2021 Lake Biel reached 430.94 m</strong>, an all-time record since the second Jura water correction and 6 cm above August 2007. Lake Neuchâtel passed danger level 4 the same day, narrowly avoiding level 5.',
          'The FOEN reports <strong>paths, roads, campsites and cellars flooded</strong> along the shores. On Lake Thun the Bernese service began lowering the level as a precaution in early July; Lake Thun’s highest level dates from August 2005.')],
        ['What about beaches?', P(
          'When a lake overflows, the beach simply vanishes under water, jetties and access paths included. We found no official list of beaches closed during these floods: municipalities and operators decide and announce it. The canton of Neuchâtel has published a dossier on floods of the Jura foothill lakes.',
          'After a flood, driftwood and debris can linger near the shore. Not the moment for a header dive.')],
        ['Follow the lake level', UL(
          '<strong>hydrodaten.admin.ch</strong> (FOEN): live level of each major lake and danger level 1–5.',
          'Official federal and cantonal flood warnings.',
          'Your municipality’s website for beaches and access.',
          'Lakes can also fall very low: see <a href="{blog:niveau-des-lacs-secheresse-2026}">drought 2026</a>.',
        )],
      ],
    },
    de: {
      titre: 'Hochwasser an Schweizer Seen: Pegel, Gefahrenstufen und überflutete Strandbäder',
      h1: 'Frühlingshochwasser: Seepegel und geschlossene Badeplätze',
      desc: 'Schneeschmelze und Regen: wie Schweizer Seen steigen, die Hochwasser 1999, 2021 und 2024 und wo du den Seepegel live verfolgst.',
      bref: 'Im Frühling können <strong>Schneeschmelze und starker Regen</strong> Seen über die Hochwassergrenze treiben, so im <strong>Mai 1999</strong>, laut BAFU das schwerste Ereignis der Schweiz. Im Juli 2021 stellte der Bielersee einen Rekord auf (430,94 m). Pegel und Gefahrenstufe (1 bis 5) findest du auf <strong>hydrodaten.admin.ch</strong>.',
      s: [
        ['Warum der Frühling die Seen steigen lässt', P(
          'Das Historische Lexikon der Schweiz erklärt das Hochwasser vom Mai 1999 mit <strong>starker Schneeschmelze und heftigen Niederschlägen</strong>. Der Schnee schmilzt, Flüsse schwellen an, und kommt Regen dazu, erhalten die Seen mehr Wasser, als sie abgeben können.',
          'Die grossen regulierten Seen haben Wehre am Ausfluss, doch die Regulierung stösst an Grenzen, wenn alles gleichzeitig kommt. Zum Genfersee: <a href="{blog:niveau-du-leman}">der Pegel des Genfersees</a>.')],
        ['1999: das Referenzhochwasser', P(
          'Laut BAFU bleibt das Ereignis vom Frühling 1999 <strong>das schwerste auf Schweizer Gebiet</strong>. Der Bodensee lag damals 50 cm höher als beim Hochwasser im Juni 2016, dem grössten seit 1999. Der Rheinfall verzeichnete im Mai 1999 seinen absoluten Rekordabfluss: 1173 m³/s.',
          'Im Juni 2024 stieg der Bodensee erneut über die Hochwassergrenze: Gefahrenstufe 4 ab 4. Juni am Untersee, ab 8. Juni am Obersee. Das BAFU hielt fest, dass es unter 1999 blieb.')],
        ['2021: die Jurarandseen', P(
          'Das Hochwasser im Juli 2021 war ein Sommerereignis, zeigt aber, was am Ufer passiert. Am <strong>16. Juli 2021 erreichte der Bielersee 430,94 m</strong>, absoluter Rekord seit der zweiten Juragewässerkorrektion, 6 cm über August 2007. Der Neuenburgersee überschritt am selben Tag Gefahrenstufe 4 und entging knapp Stufe 5.',
          'Laut BAFU wurden an den Ufern <strong>Wege, Strassen, Campingplätze und Keller überflutet</strong>. Am Thunersee begann der Kanton Bern Anfang Juli vorsorglich mit der Absenkung; der Höchststand des Thunersees stammt vom August 2005.')],
        ['Und die Strandbäder?', P(
          'Tritt der See über die Ufer, verschwindet der Badeplatz einfach unter Wasser, samt Steg und Zugang. Eine offizielle Liste geschlossener Bäder bei diesen Hochwassern haben wir nicht gefunden: Gemeinden und Betreiber entscheiden und informieren. Der Kanton Neuenburg hat ein Dossier zu Hochwassern der Jurarandseen veröffentlicht.',
          'Nach einem Hochwasser kann Schwemmholz in Ufernähe treiben. Kein guter Moment für einen Kopfsprung.')],
        ['Den Seepegel verfolgen', UL(
          '<strong>hydrodaten.admin.ch</strong> (BAFU): Live-Pegel jedes grossen Sees und Gefahrenstufe 1–5.',
          'Offizielle Hochwasserwarnungen von Bund und Kanton.',
          'Website deiner Gemeinde für Bäder und Zugänge.',
          'Seen können auch sehr tief fallen: siehe <a href="{blog:niveau-des-lacs-secheresse-2026}">Trockenheit 2026</a>.',
        )],
      ],
    },
    it: {
      titre: 'Piene dei laghi svizzeri: livelli, gradi di pericolo e spiagge allagate',
      h1: 'Le piene di primavera: livello dei laghi e spiagge chiuse',
      desc: 'Scioglimento della neve e pioggia: come salgono i laghi svizzeri, le piene del 1999, 2021 e 2024 e dove seguire il livello del lago in diretta.',
      bref: 'In primavera <strong>scioglimento delle nevi e forti piogge</strong> possono portare i laghi oltre il limite di piena: è successo nel <strong>maggio 1999</strong>, secondo l’UFAM l’evento più grave in Svizzera. Nel luglio 2021 il lago di Bienne ha battuto il record (430,94 m). Livello e grado di pericolo (da 1 a 5) si seguono su <strong>hydrodaten.admin.ch</strong>.',
      s: [
        ['Perché la primavera fa salire i laghi', P(
          'Il Dizionario storico della Svizzera spiega l’alluvione del maggio 1999 con <strong>un abbondante scioglimento delle nevi accompagnato da forti precipitazioni</strong>. La neve fonde, i fiumi si gonfiano e, se arriva la pioggia, i laghi ricevono più acqua di quanta ne possano scaricare.',
          'I grandi laghi regolati hanno sbarramenti all’uscita, ma la regolazione ha dei limiti quando tutto arriva insieme. Per il Lemano vedi <a href="{blog:niveau-du-leman}">il livello del Lemano</a>.')],
        ['1999: la piena di riferimento', P(
          'Secondo l’UFAM l’evento della primavera 1999 resta <strong>il più grave mai avvenuto in Svizzera</strong>. Il lago di Costanza era 50 cm più alto che nella piena di giugno 2016, la maggiore dal 1999. Le cascate del Reno registrarono nel maggio 1999 la portata record assoluta: 1173 m³/s.',
          'Nel giugno 2024 il lago di Costanza ha di nuovo superato il limite di piena: grado di pericolo 4 dal 4 giugno sull’Untersee e dall’8 giugno sul lago superiore. L’UFAM precisa che è rimasto sotto il 1999.')],
        ['2021: i laghi ai piedi del Giura', P(
          'La piena del luglio 2021 era estiva, ma mostra bene cosa succede sulle rive. Il <strong>16 luglio 2021 il lago di Bienne ha raggiunto 430,94 m</strong>, record assoluto dalla seconda correzione delle acque del Giura, 6 cm sopra l’agosto 2007. Il lago di Neuchâtel ha superato lo stesso giorno il grado di pericolo 4, evitando per poco il 5.',
          'Secondo l’UFAM, sulle rive sono finiti sott’acqua <strong>sentieri, strade, campeggi e cantine</strong>. Sul lago di Thun il servizio bernese aveva iniziato a inizio luglio ad abbassare il livello per prudenza; il livello massimo del lago di Thun risale all’agosto 2005.')],
        ['E le spiagge?', P(
          'Quando il lago esonda, la spiaggia sparisce semplicemente sott’acqua, con pontili e accessi. Non abbiamo trovato una lista ufficiale delle spiagge chiuse durante queste piene: decidono e comunicano i comuni e i gestori. Il canton Neuchâtel ha pubblicato un dossier sulle piene dei laghi ai piedi del Giura.',
          'Dopo una piena, legname e detriti possono restare vicino alla riva. Non è il momento per un tuffo di testa.')],
        ['Seguire il livello del lago', UL(
          '<strong>hydrodaten.admin.ch</strong> (UFAM): livello in diretta di ogni grande lago e grado di pericolo 1–5.',
          'Le allerte ufficiali di piena della Confederazione e del cantone.',
          'Il sito del tuo comune per spiagge e accessi.',
          'I laghi possono anche scendere molto: vedi <a href="{blog:niveau-des-lacs-secheresse-2026}">siccità 2026</a>.',
        )],
      ],
    },
  }),
];
