// Printemps 6 : 4 articles (vélo autour des lacs, pique-nique et grillades, kayak en eau froide, vents et régates de printemps), 4 langues.
// Sources lues (extraits de recherche) le 10 décembre 2026 : SuisseMobile via MySwitzerland, Région de Fribourg, Yverdon-les-Bains Région, Genève Tourisme,
// Ville de Genève, État de Genève, Ville de Lausanne, État de Vaud (décision CDJES du 9 juillet 2026), Stadt Zürich, Stadt Luzern, Luzern Tourismus, bpa, SSS,
// Canton de Fribourg, Swiss Canoe, Société Nautique de Genève, Thunersee-Yachtclub, Zürcher Yacht Club (Manage2Sail), presse.
// Non confirmé, donc non écrit : boucle vélo officielle autour du lac de Zurich, règles 2027 des grillades, fréquence chiffrée de la bise au printemps, calendriers de régates 2027.
const FIN = {
  fr: '<p>Avant de partir, jette un œil au vent, à la bise et à la température de l’eau plage par plage dans l’<a href="{app}">app Mon Lac</a>.</p>',
  en: '<p>Before you head out, check the wind, the bise and the water temperature beach by beach in the <a href="{app}">My Lake app</a>.</p>',
  de: '<p>Bevor du losziehst: Wind, Bise und Wassertemperatur, Strand für Strand, findest du in der <a href="{app}">App Mein See</a>.</p>',
  it: '<p>Prima di partire, controlla vento, bise e temperatura dell’acqua spiaggia per spiaggia nell’<a href="{app}">app Il mio lago</a>.</p>',
};
const P = (...t) => t.map((x) => `<p>${x}</p>`).join('\n'), UL = (...t) => `<ul class="liste">\n${t.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`;
const A = (slug, img, altIA, sources, t, sante = false) => {
  const a = { slug, sante, img, altIA, sources };
  for (const L of ['fr', 'en', 'de', 'it']) { const { s, ...x } = t[L]; a[L] = { ...x, html: () => `${s.map(([h, p]) => `<h2>${h}</h2>\n${p}`).join('\n')}\n${FIN[L]}` }; }
  return a;
};

const LEMAN = ['SuisseMobile / MySwitzerland, « Tour du Léman » (route 46)', 'https://www.myswitzerland.com/fr-ch/decouvrir/route/tour-du-leman/'];
const GE_TOUR = ['Genève Tourisme, « Tour du Léman »', 'https://www.geneve.com/fr/que-faire/plein-air-bien-etre/itineraires-a-velo/tour-du-leman'];
const NE = ['SuisseMobile / MySwitzerland, « Tour du lac de Neuchâtel »', 'https://www.myswitzerland.com/fr-ch/decouvrir/route/tour-du-lac-de-neuchatel/'];
const YV = ['Yverdon-les-Bains Région, « Bike tour of the lake »', 'https://yverdonlesbainsregion.ch/en/itineraire/bike-tour-of-the-lake/'];
const MORAT = ['Région de Fribourg, « Tour du lac de Morat à vélo »', 'https://fribourg.ch/fr/regionlacdemorat/velo-vtt/tour-du-lac-de-morat-a-velo/'];
const BODAN = ['SuisseMobile / MySwitzerland, « Bodensee-Radweg »', 'https://www.myswitzerland.com/en-ch/experiences/route/bodensee-radweg/'];
const ZH84 = ['SuisseMobile / MySwitzerland, « Zürichsee-Rundweg » (route 84, randonnée)', 'https://www.myswitzerland.com/pt/interesses/route/zuerichsee-rundweg'];

const GE_GRILL = ['Ville de Genève, « Espaces de grillades »', 'https://www.geneve.ch/themes/environnement-urbain-espaces-verts/ville-nature/espaces-verts/comportements-recommandes/espaces-grillades'];
const GE_PERLE = ['Ville de Genève, « Espace de grillades du parc de la Perle du Lac »', 'https://www.geneve.ch/espace-grillades-parc-perle'];
const GE_EV = ['État de Genève, « Plages et lieux de baignade en eaux vives à Genève »', 'https://www.ge.ch/node/34894'];
const VD_FEU = ['État de Vaud, décision CDJES du 9 juillet 2026 sur les feux en plein air', 'https://www.vd.ch/fileadmin/user_upload/accueil/fichiers_pdf/2026_juillet_actus/2026-07-09_D%C3%A9cision_sign%C3%A9e_CDJES.pdf'];
const VD_LEVEE = ['État de Vaud, « Levée de l’interdiction d’allumer des feux en plein air »', 'https://www.vd.ch/typo3temp/assets/pdfs/levee-de-linterdiction-dallumer-des-feux-en-plein-air.pdf'];
const LS = ['Ville de Lausanne, communication sur l’usage des parcs', 'https://lausanne.ch/apps/actualites/Next/serve.php?id=5198'];
const ZH_GRILL = ['ZVV, « Eine Grillstelle zum Brötle in der Stadt Zürich »', 'https://www.zvv.ch/de/freizeit-und-events/freizeittipps/essen-und-trinken/grillstellen-in-der-stadt-zuerich.html'];
const ZH_2011 = ['Stadt Zürich, communiqué du 22 mars 2011 sur les grillades', 'https://www.stadt-zuerich.ch/misc/de/mitteilungsarchiv/medienmitteilungen/2011/03/110322a.html'];
const LU_UF = ['Luzern Tourismus, « Ufschötti Luzern »', 'https://www.luzern.com/de/highlights/der-see/ufschoetti-luzern/'];
const LU_STADT = ['Stadt Luzern, documents sur l’Ufschötti', 'https://www.stadtluzern.ch/_doc/2234879'];

const BPA_SPORTS = ['bpa, « Brève de sécurité : sports aquatiques »', 'https://www.bfu.ch/media/5jkf02bk/breve_de_securite_sports_aquatiques.pdf'];
const BPA_KANU = ['bpa, fiche « Canoë-kayak »', 'https://www.bfu.ch/media/vf3gsgds/mb_f_kanusport.pdf'];
const SSS_RIV = ['Société Suisse de Sauvetage SSS, « Maximes de comportement en rivières »', 'https://www.slrg.ch/fr/prevention/les-maximes-de-comportement-de-la-sss/maximes-de-comportement-en-rivieres'];
const FR_SUP = ['Canton de Fribourg, « Stand-up paddle : agréable et bon pour la santé, mais pas sans dangers »', 'https://www.fr.ch/dsjs/sspo/actualites/stand-up-paddle-agreable-et-bon-pour-la-sante-mais-pas-sans-dangers'];
const SWISSCANOE = ['Swiss Canoe, « Rechtliches im Paddelsport » (2022)', 'https://www.swisscanoe.ch/download/pictures/ef/tu0ff468uk4vw2ptgjb5uisf5dcv2a/20220728_rechtliches_im_paddelsport.pdf'];

const SNG = ['Société Nautique de Genève, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr-CH/Club/Detail/2525e04b-7afc-4b73-b728-ba110eae46a7'];
const TYC = ['Thunersee-Yachtclub, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr-CH/Club/Detail/8bd105e7-8e69-44fa-8c7e-a520bbf2c4b6'];
const ZYC = ['Zürcher Yacht Club, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr/Club/Detail/5f5a4900-1a36-4b58-b754-ac1706770faf'];
const HANSA = ['Figaro Nautisme, « Le Championnat du monde Hansa se déroulera à Sciez-sur-Léman du 1er au 8 mai 2027 »', 'https://figaronautisme.meteoconsult.fr/actus-nautisme-flash/2026-04-08/87429-le-championnat-du-monde-hansa-se-deroulera-en-france-a-sciez-sur-leman-du-1er-au-8-mai-2027'];
const BOL26 = ['Figaro Nautisme, « Bol d’Or du Léman 2026 : une 87e édition plus ouverte que jamais »', 'https://figaronautisme.meteoconsult.fr/actus-nautisme-flash/2026-06-04/89094-bol-dor-du-leman-2026-une-87e-edition-plus-ouverte-que-jamais'];
const JS_METEO = ['Jeunesse+Sport, brochure « Situations météorologiques typiques dans l’espace alpin »', 'https://www.jugendundsport.ch/dam/fr/sd-web/CDqz8wWdSbeI/broschuere_meteo_typische_wetterlagen_im_alpenraum_FR.pdf'];
const BISE100 = ['Le Temps, « Une forte bise balaie la Suisse romande, rafales près de 100 km/h »', 'https://www.letemps.ch/suisse/une-forte-bise-balaie-suisse-romande-rafales-pres-100-kmh'];

export const articlesPrintemps6 = () => [
  A('tour-du-lac-a-velo', 'quais-ouchy', [
    'Illustration à la gouache : pontons de bois sur un lac calme, montagnes bleutées et soleil jaune bas sur l’horizon',
    'Gouache illustration: wooden jetties on a calm lake, bluish mountains and a low yellow sun on the horizon',
    'Gouache-Illustration: Holzstege auf einem ruhigen See, bläuliche Berge und eine tiefe gelbe Sonne am Horizont',
    'Illustrazione a guazzo: pontili di legno su un lago calmo, montagne azzurrine e un sole giallo basso all’orizzonte',
  ], [LEMAN, GE_TOUR, NE, YV, MORAT, BODAN, ZH84], {
    fr: {
      titre: 'Tour d’un lac à vélo en Suisse : distances lac par lac',
      h1: 'Faire le tour d’un lac à vélo : Léman, Neuchâtel, Morat, Constance, Zurich',
      desc: 'Tour du Léman 190 km, lac de Neuchâtel 107 km, Morat 28 km, Constance env. 260 km : les boucles SuisseMobile et comment les couper en étapes.',
      bref: 'Le <strong>tour du lac de Morat (28 km)</strong> se fait en une demi-journée, celui du <strong>lac de Neuchâtel (107 km)</strong> en un ou deux jours, le <strong>Tour du Léman (190 km, route SuisseMobile 46)</strong> en quatre étapes et le <strong>Bodensee-Radweg (environ 260 km)</strong> en une petite semaine. Pour le lac de Zurich, pas de boucle vélo officielle trouvée.',
      s: [
        ['Le principe : une boucle, et le train ou le bateau en joker', P(
          'Faire le tour d’un lac à vélo, c’est l’assurance de ne jamais se perdre : on garde l’eau du même côté et on finit là où on a commencé. Les grandes boucles suisses sont balisées par <strong>SuisseMobile</strong> (panneaux rouges avec le numéro de route), et presque toutes longent des gares et des débarcadères.',
          'C’est le vrai luxe des lacs suisses : si les jambes ou la météo lâchent, on raccourcit en train ou en bateau. Yverdon-les-Bains Région le dit noir sur blanc pour le lac de Neuchâtel : on peut écourter la balade en prenant le train ou le bateau depuis l’un des villages du bord du lac.',
        )],
        ['Le Léman : 190 km en quatre étapes', P(
          'Le <strong>Tour du Léman</strong> est la route SuisseMobile 46. Elle compte <strong>190 km et environ 2100 m de dénivelé</strong> selon SuisseMobile ; Genève Tourisme parle de 200 km pour le tour complet. La différence tient au tracé exact, alors ne t’étonne pas si ton compteur affiche un chiffre un peu différent.',
        ), UL(
          'Étape 1, Genève – Morges : 57 km (dont 1 km non revêtu)',
          'Étape 2, Morges – Montreux : 41 km, par Lausanne et Lavaux',
          'Étape 3, Montreux – Thonon-les-Bains : 45 km, environ 560 m de montée, côté français',
          'Étape 4, Thonon-les-Bains – Genève : 47 km, environ 400 m de montée',
        ), P('Prends une pièce d’identité : la moitié sud du tour passe par la France. SuisseMobile signale aussi que des déviations ou fermetures peuvent toucher l’itinéraire : un coup d’œil à la page de la route avant de partir évite les surprises.')],
        ['Le lac de Neuchâtel : 107 km presque à plat', P(
          'Le <strong>tour du lac de Neuchâtel</strong> fait <strong>107 km pour 370 m de dénivelé</strong>, classé facile par SuisseMobile. Il emprunte les routes nationales 5 et 50 et se fait dans les deux sens.',
          'Yverdon-les-Bains Région propose de le faire en deux jours. Une nuit à Neuchâtel ou à Estavayer-le-Lac coupe la boucle en deux moitiés raisonnables, et les plages de la rive sud donnent de bonnes excuses pour s’arrêter.',
        )],
        ['Le lac de Morat : 28 km, idéal pour une première', P(
          'Le plus court des grands tours : <strong>28 km</strong> (route 480), environ <strong>2 h 30 et 418 m</strong> de montée et de descente selon la Région de Fribourg. Les montées viennent surtout du Mont Vully ; si tu restes au bord de l’eau, c’est plus doux.',
          'C’est la boucle parfaite pour tester son vélo et ses mollets au printemps, avec Morat et sa vieille ville comme départ et arrivée.',
        )],
        ['Le lac de Constance : environ 260 km et trois pays', P(
          'Le <strong>Bodensee-Radweg</strong> fait le tour du lac par la Suisse, l’Allemagne et l’Autriche. MySwitzerland le découpe en <strong>8 étapes pour 265 km</strong> ; la plupart des sources parlent d’environ <strong>260 km</strong>. Côté suisse, il suit la route nationale 2 (Rhein-Route).',
          'Comme pour le Léman, prends tes papiers. Et si la boucle complète te paraît longue, les bateaux qui traversent le lac permettent de la raccourcir.',
        )],
        ['Le lac de Zurich : attention aux faux amis', P(
          'Le <strong>Zürichsee-Rundweg</strong> (route 84, environ 130 km) est un itinéraire de <strong>randonnée pédestre</strong> SuisseMobile, pas une route vélo, et le vélo n’est pas autorisé partout sur ces chemins. Nous n’avons pas trouvé de boucle vélo officielle autour du lac : les tours publiés par des cyclistes vont d’environ 60 à 94 km selon le tracé. Vérifie sur schweizmobil.ch avant de te lancer.',
        )],
        ['Au printemps : les détails qui changent tout', UL(
          'Le vent compte plus que la distance : une bise de face sur 40 km se sent dans les cuisses. Regarde la direction avant de choisir ton sens de rotation, et lis notre article sur <a href="{blog:bise-leman}">la bise sur le Léman</a>.',
          'Les températures du matin restent fraîches : une couche coupe-vent dans la sacoche ne pèse rien.',
          'Les horaires des bateaux sont réduits en début de saison : vérifie-les si tu comptes sur eux pour rentrer.',
        )],
      ],
    },
    en: {
      titre: 'Cycling around a Swiss lake: distances lake by lake',
      h1: 'Cycling around a lake in Switzerland: Geneva, Neuchâtel, Murten, Constance, Zurich',
      desc: 'Lake Geneva 190 km, Lake Neuchâtel 107 km, Murten 28 km, Lake Constance about 260 km: the SwitzerlandMobility loops and how to split them.',
      bref: '<strong>Lake Murten (28 km)</strong> takes half a day, <strong>Lake Neuchâtel (107 km)</strong> one or two days, the <strong>Tour du Léman (190 km, route 46)</strong> four stages and the <strong>Lake Constance cycle path (about 260 km)</strong> most of a week. We found no official cycling loop around Lake Zurich.',
      s: [
        ['The idea: a loop, with train and boat as backup', P(
          'Riding around a lake is hard to get lost on: keep the water on the same side and you end where you began. The big Swiss loops are signposted by <strong>SwitzerlandMobility</strong> (red signs with the route number), and nearly all of them pass stations and boat piers.',
          'That is the real perk: if your legs or the weather give up, you shorten the ride by train or boat. The Yverdon-les-Bains tourist office says exactly that for Lake Neuchâtel.',
        )],
        ['Lake Geneva: 190 km in four stages', P(
          'The <strong>Tour du Léman</strong> is SwitzerlandMobility route 46: <strong>190 km with about 2,100 m of climbing</strong>. Geneva Tourism gives 200 km for the full loop, so expect your computer to disagree slightly.',
        ), UL(
          'Stage 1, Geneva – Morges: 57 km (1 km unpaved)',
          'Stage 2, Morges – Montreux: 41 km, via Lausanne and Lavaux',
          'Stage 3, Montreux – Thonon-les-Bains: 45 km, about 560 m up, on the French side',
          'Stage 4, Thonon-les-Bains – Geneva: 47 km, about 400 m up',
        ), P('Bring ID: the southern half runs through France. SwitzerlandMobility also warns of possible detours and closures, so check the route page first.')],
        ['Lake Neuchâtel: 107 km, nearly flat', P(
          'The <strong>Lake Neuchâtel loop</strong> is <strong>107 km with 370 m of climbing</strong>, rated easy. It follows national routes 5 and 50 and works in both directions. The Yverdon tourist office suggests two days; a night in Neuchâtel or Estavayer-le-Lac splits it nicely.',
        )],
        ['Lake Murten: 28 km, the perfect first loop', P(
          'The shortest of the classics: <strong>28 km</strong> (route 480), about <strong>2.5 hours and 418 m</strong> up and down according to Fribourg Region. Most of the climbing is on Mont Vully; stay by the shore and it gets gentler. Ideal for a first spring test of bike and legs.',
        )],
        ['Lake Constance: about 260 km and three countries', P(
          'The <strong>Bodensee-Radweg</strong> circles the lake through Switzerland, Germany and Austria. MySwitzerland splits it into <strong>8 stages and 265 km</strong>; most sources say about <strong>260 km</strong>. On the Swiss shore it follows national route 2 (Rhine Route). Bring ID, and use the cross-lake ferries to shorten it.',
        )],
        ['Lake Zurich: mind the hiking trail', P(
          'The <strong>Zürichsee-Rundweg</strong> (route 84, about 130 km) is a <strong>hiking</strong> route, not a cycle route, and bikes are not allowed everywhere on it. We found no official cycling loop; rides published by cyclists range from roughly 60 to 94 km. Check schweizmobil.ch before you go.',
        )],
        ['Spring details that matter', UL(
          'Wind matters more than distance: 40 km into the bise is felt in the thighs. Pick your direction accordingly, and read about <a href="{blog:bise-leman}">the bise on Lake Geneva</a>.',
          'Mornings are still cool: a windproof layer weighs nothing.',
          'Boat timetables are reduced early in the season: check them if you plan to ride home on deck.',
        )],
      ],
    },
    de: {
      titre: 'Mit dem Velo um einen Schweizer See: Distanzen See für See',
      h1: 'Mit dem Velo um den See: Genfersee, Neuenburgersee, Murtensee, Bodensee, Zürichsee',
      desc: 'Genfersee 190 km, Neuenburgersee 107 km, Murtensee 28 km, Bodensee rund 260 km: die SchweizMobil-Runden und wie du sie in Etappen teilst.',
      bref: 'Der <strong>Murtensee (28 km)</strong> ist ein halber Tag, der <strong>Neuenburgersee (107 km)</strong> ein bis zwei Tage, die <strong>Tour du Léman (190 km, Route 46)</strong> vier Etappen und der <strong>Bodensee-Radweg (rund 260 km)</strong> fast eine Woche. Eine offizielle Velorunde um den Zürichsee haben wir nicht gefunden.',
      s: [
        ['Das Prinzip: eine Runde, Zug und Schiff als Joker', P(
          'Um einen See kann man sich kaum verfahren: Wasser immer auf derselben Seite, und du kommst dort an, wo du losgefahren bist. Die grossen Runden sind von <strong>SchweizMobil</strong> signalisiert (rote Wegweiser mit Routennummer) und führen fast überall an Bahnhöfen und Schiffstationen vorbei.',
          'Das ist der eigentliche Luxus: Machen Beine oder Wetter schlapp, kürzt du mit Zug oder Schiff ab. Yverdon-les-Bains Région schreibt genau das für den Neuenburgersee.',
        )],
        ['Genfersee: 190 km in vier Etappen', P(
          'Die <strong>Tour du Léman</strong> ist die SchweizMobil-Route 46: <strong>190 km und rund 2100 Höhenmeter</strong>. Genève Tourisme nennt 200 km für die ganze Runde; je nach Linienführung zeigt dein Tacho also etwas anderes.',
        ), UL(
          'Etappe 1, Genf – Morges: 57 km (1 km ungeteert)',
          'Etappe 2, Morges – Montreux: 41 km, via Lausanne und Lavaux',
          'Etappe 3, Montreux – Thonon-les-Bains: 45 km, rund 560 m Aufstieg, französische Seite',
          'Etappe 4, Thonon-les-Bains – Genf: 47 km, rund 400 m Aufstieg',
        ), P('Ausweis mitnehmen: Die Südhälfte führt durch Frankreich. SchweizMobil weist auf mögliche Umleitungen und Sperrungen hin, also vorher die Routenseite anschauen.')],
        ['Neuenburgersee: 107 km, fast flach', P(
          'Die <strong>Runde um den Neuenburgersee</strong> misst <strong>107 km bei 370 Höhenmetern</strong>, Schwierigkeit leicht. Sie folgt den nationalen Routen 5 und 50, in beide Richtungen. Yverdon-les-Bains Région schlägt zwei Tage vor; eine Nacht in Neuenburg oder Estavayer-le-Lac teilt sie gut.',
        )],
        ['Murtensee: 28 km, ideal für den Anfang', P(
          'Die kürzeste der Klassiker: <strong>28 km</strong> (Route 480), rund <strong>2 h 30 und 418 m</strong> rauf und runter laut Region Freiburg. Die Steigungen liegen vor allem am Mont Vully; am Ufer ist es sanfter. Perfekt für den ersten Frühlingstest.',
        )],
        ['Bodensee: rund 260 km und drei Länder', P(
          'Der <strong>Bodensee-Radweg</strong> führt durch die Schweiz, Deutschland und Österreich. MySwitzerland teilt ihn in <strong>8 Etappen mit 265 km</strong>; die meisten Quellen nennen rund <strong>260 km</strong>. Auf Schweizer Seite folgt er der nationalen Route 2 (Rhein-Route). Ausweis einpacken, und mit den Fähren über den See lässt sich abkürzen.',
        )],
        ['Zürichsee: Achtung Wanderweg', P(
          'Der <strong>Zürichsee-Rundweg</strong> (Route 84, rund 130 km) ist eine <strong>Wanderroute</strong>, keine Veloroute, und Velos sind dort nicht überall erlaubt. Eine offizielle Velorunde haben wir nicht gefunden; von Velofahrenden veröffentlichte Touren messen rund 60 bis 94 km. Vorher auf schweizmobil.ch prüfen.',
        )],
        ['Im Frühling zählen die Details', UL(
          'Der Wind zählt mehr als die Distanz: 40 km gegen die Bise spürst du in den Oberschenkeln. Fahrtrichtung entsprechend wählen, und lies unseren Artikel über <a href="{blog:bise-leman}">die Bise am Genfersee</a>.',
          'Die Morgen sind noch frisch: Eine Windjacke wiegt nichts.',
          'Die Schiffsfahrpläne sind zu Saisonbeginn ausgedünnt: prüfen, wenn du mit dem Schiff heim willst.',
        )],
      ],
    },
    it: {
      titre: 'Il giro di un lago svizzero in bici: distanze lago per lago',
      h1: 'Il giro del lago in bicicletta: Lemano, Neuchâtel, Morat, Costanza, Zurigo',
      desc: 'Lemano 190 km, lago di Neuchâtel 107 km, Morat 28 km, Costanza circa 260 km: i giri SvizzeraMobile e come dividerli in tappe.',
      bref: 'Il <strong>lago di Morat (28 km)</strong> si fa in mezza giornata, quello di <strong>Neuchâtel (107 km)</strong> in uno o due giorni, il <strong>Tour du Léman (190 km, percorso 46)</strong> in quattro tappe e la <strong>ciclabile del lago di Costanza (circa 260 km)</strong> in quasi una settimana. Per il lago di Zurigo non abbiamo trovato un giro ciclabile ufficiale.',
      s: [
        ['Il principio: un anello, con treno e battello di riserva', P(
          'Attorno a un lago è difficile perdersi: tieni l’acqua dalla stessa parte e torni al punto di partenza. I grandi giri sono segnalati da <strong>SvizzeraMobile</strong> (cartelli rossi con il numero del percorso) e passano quasi sempre vicino a stazioni e pontili.',
          'Il vero lusso è questo: se gambe o meteo cedono, accorci in treno o in battello. Yverdon-les-Bains Région lo scrive chiaramente per il lago di Neuchâtel.',
        )],
        ['Il Lemano: 190 km in quattro tappe', P(
          'Il <strong>Tour du Léman</strong> è il percorso SvizzeraMobile 46: <strong>190 km e circa 2100 m di dislivello</strong>. Genève Tourisme indica 200 km per il giro completo: il tuo contachilometri potrebbe non essere d’accordo.',
        ), UL(
          'Tappa 1, Ginevra – Morges: 57 km (1 km sterrato)',
          'Tappa 2, Morges – Montreux: 41 km, via Losanna e Lavaux',
          'Tappa 3, Montreux – Thonon-les-Bains: 45 km, circa 560 m di salita, lato francese',
          'Tappa 4, Thonon-les-Bains – Ginevra: 47 km, circa 400 m di salita',
        ), P('Porta un documento: la metà sud passa dalla Francia. SvizzeraMobile segnala possibili deviazioni o chiusure, quindi controlla la pagina del percorso prima di partire.')],
        ['Il lago di Neuchâtel: 107 km quasi in piano', P(
          'Il <strong>giro del lago di Neuchâtel</strong> misura <strong>107 km con 370 m di dislivello</strong>, classificato facile. Segue i percorsi nazionali 5 e 50, in entrambi i sensi. L’ufficio turistico di Yverdon propone due giorni; una notte a Neuchâtel o a Estavayer-le-Lac lo divide bene.',
        )],
        ['Il lago di Morat: 28 km, ideale per cominciare', P(
          'Il più corto dei classici: <strong>28 km</strong> (percorso 480), circa <strong>2 ore e mezza e 418 m</strong> di salita e discesa secondo la Regione di Friburgo. Le salite sono soprattutto sul Mont Vully; lungo la riva è più dolce. Perfetto per il primo test di primavera.',
        )],
        ['Il lago di Costanza: circa 260 km e tre Paesi', P(
          'Il <strong>Bodensee-Radweg</strong> passa per Svizzera, Germania e Austria. MySwitzerland lo divide in <strong>8 tappe e 265 km</strong>; la maggior parte delle fonti dice circa <strong>260 km</strong>. Sul lato svizzero segue il percorso nazionale 2 (Rhein-Route). Porta un documento, e con i traghetti puoi accorciare.',
        )],
        ['Il lago di Zurigo: attenzione al sentiero', P(
          'Lo <strong>Zürichsee-Rundweg</strong> (percorso 84, circa 130 km) è un itinerario <strong>escursionistico</strong>, non ciclabile, e la bici non è ammessa ovunque. Non abbiamo trovato un giro ciclabile ufficiale; i giri pubblicati da ciclisti vanno da circa 60 a 94 km. Controlla su schweizmobil.ch.',
        )],
        ['In primavera contano i dettagli', UL(
          'Il vento conta più della distanza: 40 km contro la bise si sentono nelle cosce. Scegli il senso di marcia di conseguenza e leggi il nostro articolo sulla <a href="{blog:bise-leman}">bise sul Lemano</a>.',
          'Le mattine sono ancora fresche: una giacca antivento non pesa nulla.',
          'Gli orari dei battelli sono ridotti a inizio stagione: verificali se conti di rientrare via lago.',
        )],
      ],
    },
  }),

  A('pique-nique-barbecue-bord-du-lac', 'guide-familles', [
    'Illustration à la gouache : place de jeux en bois et plage de sable au bord d’un lac, un seau jaune et une pelle au premier plan',
    'Gouache illustration: wooden playground and sandy beach by a lake, a yellow bucket and a spade in the foreground',
    'Gouache-Illustration: Holzspielplatz und Sandstrand an einem See, ein gelber Eimer und eine Schaufel im Vordergrund',
    'Illustrazione a guazzo: parco giochi in legno e spiaggia di sabbia in riva a un lago, un secchiello giallo e una paletta in primo piano',
  ], [GE_GRILL, GE_PERLE, GE_EV, VD_FEU, VD_LEVEE, LS, ZH_GRILL, ZH_2011, LU_UF, LU_STADT], {
    fr: {
      titre: 'Barbecue au bord du lac : où griller à Genève, Lausanne, Zurich, Lucerne',
      h1: 'Pique-nique et barbecue au bord du lac : ce qui est autorisé, ville par ville',
      desc: 'Grills fixes de la Perle du Lac à Genève, grils électriques de Zurich, Ufschötti à Lucerne, règles vaudoises : où et comment griller au bord du lac.',
      bref: 'Le pique-nique est presque partout bienvenu ; le <strong>barbecue, lui, dépend de la commune</strong>. À Genève, on grille <strong>seulement sur les grills fixes</strong> de la Perle du Lac et de La Grange (de juin à septembre) ; à Lucerne, l’Ufschötti l’accepte avec quelques règles ; à Zurich, des <strong>grils électriques</strong> publics existent. En été, une <strong>interdiction des feux</strong> peut tout suspendre.',
      s: [
        ['La règle de base : le sandwich passe partout, le feu non', P(
          'Une nappe, du pain, du fromage et une vue sur le lac : personne ne viendra te chercher des noises pour ça, du moment que tu repars avec tes déchets. Le barbecue, c’est autre chose. Chaque commune fixe ses règles dans ses parcs, et le canton peut ajouter une interdiction des feux en période sèche.',
          'Réflexe simple : cherche un <strong>grill fixe</strong> installé par la commune. C’est presque toujours là que c’est autorisé, et c’est ce que plusieurs villes demandent explicitement.',
        )],
        ['Genève : deux espaces de grillades, et c’est tout', P(
          'La Ville de Genève a aménagé un <strong>espace de grillades au bord de l’eau, entre les parcs de la Perle du Lac et Barton</strong>, et un autre au <strong>parc La Grange</strong>. Ils sont à disposition <strong>de juin à septembre</strong>. Ailleurs dans les parcs, les grillades sont <strong>interdites</strong>, sauf lors de certaines manifestations de la Ville.',
          'Les consignes sont claires : utiliser <strong>exclusivement les grills fixes</strong>, les partager avec les autres et limiter bruit et fumée. Et à la <strong>plage publique des Eaux-Vives</strong>, l’État de Genève indique que barbecues et feux sont interdits sur tout le site.',
        )],
        ['Lausanne et le canton de Vaud : regarde le bulletin du jour', P(
          'À Lausanne, l’usage des <strong>grills jetables sur les pelouses et le mobilier est interdit</strong>, et la Ville demande d’utiliser de préférence les grills déjà installés. Le camping et les bivouacs sont interdits dans les parcs.',
          'Par-dessus s’ajoute le canton : le 9 juillet 2026, une décision vaudoise a interdit les barbecues à <strong>charbon ou à bois</strong> dans l’espace public, sauf aux <strong>emplacements fixes désignés par les communes</strong>, tout en laissant le gaz et l’électrique sous conditions de sécurité. Cette interdiction a ensuite été levée. Ce genre de mesure peut revenir chaque été sec : vérifie le site de l’État de Vaud avant de partir.',
        )],
        ['Zurich : les grils électriques et l’interdiction de 2026', P(
          'Grün Stadt Zürich a installé des <strong>grils électriques publics</strong>, notamment au <strong>Zürichhorn</strong> et au centre de quartier de Wollishofen ; ils sont gratuits selon le guide Famigros. En 2011, la Ville demandait déjà d’utiliser les installations fixes, ou des grils sur pieds hauts tenus à au moins 30 cm de la pelouse.',
          'En juillet 2026, la Ville a prononcé une <strong>interdiction générale des feux</strong>, foyers publics compris. Nous ne savons pas si elle aura cours au printemps 2027 : consulte stadt-zuerich.ch avant de sortir les saucisses.',
        )],
        ['Lucerne : l’Ufschötti, terrain de grillades', P(
          'Sur l’<strong>Ufschötti</strong>, la grande pelouse au bord du lac, Luzern Tourismus indique que les grillades sont <strong>autorisées</strong>, avec un grill apporté posé sur un emplacement résistant à la chaleur. La Ville mise sur le respect mutuel plutôt que sur les interdictions ; un petit <strong>gril électrique</strong> avec des places assises a été installé en 2022 près de la buvette Strandleben.',
          'En 2016, la Ville avait interdit les grillades dans la partie sud, près de l’Alpenquai, à titre d’essai ; nous n’avons pas pu vérifier si c’est toujours le cas. Les panneaux sur place font foi.',
        )],
        ['Le bon pique-nique de printemps', UL(
          'Repars avec tout : déchets, cendres froides, bouteilles. Les cendres chaudes ne vont jamais dans une poubelle.',
          'Jamais de grill jetable posé à même l’herbe : c’est interdit à Lausanne et ça brûle la pelouse partout.',
          'Au printemps, la bise peut transformer un joli coin en courant d’air : un coin abrité vaut mieux qu’une vue parfaite. Pour comprendre ce vent, lis <a href="{blog:vents-du-leman}">les vents du Léman</a>.',
          'Pour une sortie avec les enfants, notre <a href="{blog:plages-familles-leman}">guide des plages en famille</a> donne des idées.',
        )],
      ],
    },
    en: {
      titre: 'Lakeside barbecue: where to grill in Geneva, Lausanne, Zurich, Lucerne',
      h1: 'Picnics and barbecues by the lake: what’s allowed, city by city',
      desc: 'Fixed grills at Perle du Lac in Geneva, Zurich’s electric grills, Lucerne’s Ufschötti, Vaud fire rules: where and how to barbecue by the lake.',
      bref: 'Picnics are welcome almost everywhere; <strong>barbecues depend on the town</strong>. In Geneva you grill <strong>only on the fixed grills</strong> at Perle du Lac and La Grange (June to September); Lucerne’s Ufschötti allows it with a few rules; Zurich has public <strong>electric grills</strong>. In summer, a <strong>fire ban</strong> can suspend everything.',
      s: [
        ['The basic rule: sandwiches go anywhere, fire doesn’t', P(
          'A blanket, bread, cheese and a lake view: nobody will bother you, as long as you take your rubbish home. Barbecues are different. Each town sets its own park rules, and the canton can add a fire ban in dry spells. Simple habit: look for a <strong>fixed public grill</strong>.',
        )],
        ['Geneva: two grilling areas, and that’s it', P(
          'The City of Geneva runs a <strong>lakeside grilling area between Perle du Lac and Barton parks</strong> and another in <strong>La Grange park</strong>, open <strong>June to September</strong>. Elsewhere in parks, grilling is <strong>banned</strong> except at some city events.',
          'Rules: use <strong>only the fixed grills</strong>, share them, keep noise and smoke down. At the <strong>Eaux-Vives public beach</strong>, the canton says barbecues and fires are banned across the whole site.',
        )],
        ['Lausanne and Vaud: check the day’s notice', P(
          'In Lausanne, <strong>disposable grills on lawns and park furniture are banned</strong>, and the city asks you to use the installed grills. Camping is not allowed in parks.',
          'On 9 July 2026 the canton banned <strong>charcoal and wood</strong> barbecues in public spaces except at <strong>fixed spots designated by towns</strong>, while gas and electric stayed allowed under safety rules. The ban was later lifted, but it can return in any dry summer: check the canton’s website.',
        )],
        ['Zurich: electric grills and the 2026 ban', P(
          'Grün Stadt Zürich installed free <strong>public electric grills</strong>, notably at <strong>Zürichhorn</strong> and the Wollishofen community centre. Back in 2011 the city asked people to use fixed grills, or high-legged ones at least 30 cm above the lawn.',
          'In July 2026 the city imposed a <strong>general fire ban</strong>, public fire pits included. We don’t know whether anything similar will apply in spring 2027: check stadt-zuerich.ch.',
        )],
        ['Lucerne: the Ufschötti', P(
          'On the <strong>Ufschötti</strong> lakeside lawn, Lucerne Tourism says grilling is <strong>allowed</strong>, with your own grill on a heat-resistant spot. The city relies on mutual respect rather than bans, and in 2022 added a small <strong>electric grill</strong> with seating near the Strandleben buvette.',
          'In 2016 it trialled a grilling ban in the southern part near Alpenquai; we could not confirm whether it still applies. Signs on site are what count.',
        )],
        ['A good spring picnic', UL(
          'Take everything home: rubbish, cold ashes, bottles. Hot ashes never go in a bin.',
          'Never put a disposable grill straight on the grass.',
          'In spring the bise can turn a pretty spot into a wind tunnel: pick shelter over the perfect view. Read about <a href="{blog:vents-du-leman}">Lake Geneva’s winds</a>.',
          'Out with kids? See our <a href="{blog:plages-familles-leman}">family beaches guide</a>.',
        )],
      ],
    },
    de: {
      titre: 'Grillieren am See: wo in Genf, Lausanne, Zürich und Luzern',
      h1: 'Picknick und Grillieren am See: was erlaubt ist, Stadt für Stadt',
      desc: 'Feste Grills an der Perle du Lac in Genf, Elektrogrills in Zürich, die Ufschötti in Luzern, Waadtländer Feuerregeln: wo und wie du am See grillierst.',
      bref: 'Picknicken ist fast überall willkommen; <strong>Grillieren hängt von der Gemeinde ab</strong>. In Genf nur auf den <strong>festen Grills</strong> an der Perle du Lac und im Parc La Grange (Juni bis September); auf der Luzerner Ufschötti mit ein paar Regeln; in Zürich gibt es öffentliche <strong>Elektrogrills</strong>. Im Sommer kann ein <strong>Feuerverbot</strong> alles stoppen.',
      s: [
        ['Grundregel: Sandwich überall, Feuer nicht', P(
          'Decke, Brot, Käse und Seeblick: Das stört niemanden, solange du deinen Abfall mitnimmst. Beim Grillieren ist es anders: Jede Gemeinde regelt ihre Parks, und der Kanton kann bei Trockenheit ein Feuerverbot erlassen. Einfache Faustregel: eine <strong>feste öffentliche Grillstelle</strong> suchen.',
        )],
        ['Genf: zwei Grillzonen, sonst nichts', P(
          'Die Stadt Genf hat eine <strong>Grillzone am Wasser zwischen den Parks Perle du Lac und Barton</strong> eingerichtet, eine weitere im <strong>Parc La Grange</strong>, offen <strong>von Juni bis September</strong>. Sonst ist Grillieren in den Parks <strong>verboten</strong>, ausser an gewissen städtischen Anlässen.',
          'Regeln: <strong>nur die festen Grills</strong> benutzen, teilen, Lärm und Rauch begrenzen. Am <strong>öffentlichen Strand Eaux-Vives</strong> sind Grills und Feuer laut Kanton auf dem ganzen Gelände verboten.',
        )],
        ['Lausanne und Waadt: aktuelle Lage prüfen', P(
          'In Lausanne sind <strong>Einweggrills auf Rasen und Mobiliar verboten</strong>; die Stadt bittet, die installierten Grills zu nutzen. Campieren ist in Parks verboten.',
          'Am 9. Juli 2026 verbot der Kanton Grills mit <strong>Kohle oder Holz</strong> im öffentlichen Raum, ausser an <strong>festen, von den Gemeinden bezeichneten Plätzen</strong>; Gas- und Elektrogrills blieben unter Sicherheitsauflagen erlaubt. Das Verbot wurde später aufgehoben, kann aber in jedem trockenen Sommer zurückkommen.',
        )],
        ['Zürich: Elektrogrills und das Verbot von 2026', P(
          'Grün Stadt Zürich hat kostenlose <strong>öffentliche Elektrogrills</strong> aufgestellt, etwa am <strong>Zürichhorn</strong> und beim GZ Wollishofen. Schon 2011 bat die Stadt, die festen Anlagen zu nutzen oder Grills mit hohen Beinen mindestens 30 cm über dem Rasen.',
          'Im Juli 2026 erliess die Stadt ein <strong>generelles Feuerverbot</strong>, auch an öffentlichen Grillstellen. Ob im Frühling 2027 etwas Ähnliches gilt, wissen wir nicht: vorher auf stadt-zuerich.ch schauen.',
        )],
        ['Luzern: die Ufschötti', P(
          'Auf der <strong>Ufschötti</strong> ist Grillieren laut Luzern Tourismus <strong>erlaubt</strong>, mit eigenem Grill auf hitzebeständigem Untergrund. Die Stadt setzt auf gegenseitige Rücksicht statt Verbote und hat 2022 bei der Buvette Strandleben einen kleinen <strong>Elektrogrill</strong> mit Sitzplätzen eingerichtet.',
          '2016 testete sie ein Grillverbot im südlichen Teil beim Alpenquai; ob es noch gilt, konnten wir nicht prüfen. Massgebend sind die Tafeln vor Ort.',
        )],
        ['Das gute Frühlingspicknick', UL(
          'Alles wieder mitnehmen: Abfall, kalte Asche, Flaschen. Heisse Asche gehört nie in einen Abfalleimer.',
          'Nie einen Einweggrill direkt aufs Gras stellen.',
          'Im Frühling macht die Bise aus einem schönen Platz schnell einen Windkanal: lieber geschützt als perfekte Aussicht. Mehr in <a href="{blog:vents-du-leman}">die Winde am Genfersee</a>.',
          'Mit Kindern unterwegs? Unser <a href="{blog:plages-familles-leman}">Familienstrand-Guide</a> hilft.',
        )],
      ],
    },
    it: {
      titre: 'Grigliata in riva al lago: dove a Ginevra, Losanna, Zurigo, Lucerna',
      h1: 'Picnic e grigliate in riva al lago: cosa è permesso, città per città',
      desc: 'Griglie fisse alla Perle du Lac di Ginevra, griglie elettriche a Zurigo, l’Ufschötti di Lucerna, regole vodesi sui fuochi: dove e come grigliare al lago.',
      bref: 'Il picnic è benvenuto quasi ovunque; la <strong>grigliata dipende dal Comune</strong>. A Ginevra si griglia <strong>solo sulle griglie fisse</strong> della Perle du Lac e di La Grange (da giugno a settembre); all’Ufschötti di Lucerna è permesso con alcune regole; a Zurigo ci sono <strong>griglie elettriche</strong> pubbliche. D’estate un <strong>divieto di fuochi</strong> può sospendere tutto.',
      s: [
        ['La regola di base: il panino va ovunque, il fuoco no', P(
          'Una tovaglia, pane, formaggio e vista lago: nessuno ti dirà niente, purché ti porti via i rifiuti. Con la griglia è diverso: ogni Comune decide per i suoi parchi e il Cantone può vietare i fuochi nei periodi secchi. Riflesso semplice: cerca una <strong>griglia fissa pubblica</strong>.',
        )],
        ['Ginevra: due aree grigliate, punto', P(
          'La Città di Ginevra ha allestito un’<strong>area grigliate sull’acqua tra i parchi Perle du Lac e Barton</strong> e un’altra al <strong>parco La Grange</strong>, aperte <strong>da giugno a settembre</strong>. Altrove nei parchi le grigliate sono <strong>vietate</strong>, salvo alcune manifestazioni comunali.',
          'Regole: <strong>solo griglie fisse</strong>, da condividere, limitando rumore e fumo. Alla <strong>spiaggia pubblica delle Eaux-Vives</strong> il Cantone vieta barbecue e fuochi su tutto il sito.',
        )],
        ['Losanna e Vaud: guarda le disposizioni del giorno', P(
          'A Losanna le <strong>griglie usa e getta su prati e arredi sono vietate</strong>; la città chiede di usare le griglie installate. Il campeggio nei parchi è vietato.',
          'Il 9 luglio 2026 il Cantone ha vietato i barbecue a <strong>carbone o legna</strong> nello spazio pubblico, salvo nei <strong>posti fissi designati dai Comuni</strong>, lasciando gas ed elettrico sotto condizioni di sicurezza. Il divieto è poi stato revocato, ma può tornare in ogni estate secca.',
        )],
        ['Zurigo: griglie elettriche e il divieto del 2026', P(
          'Grün Stadt Zürich ha installato <strong>griglie elettriche pubbliche</strong> gratuite, ad esempio allo <strong>Zürichhorn</strong> e al centro di quartiere di Wollishofen. Già nel 2011 la città chiedeva di usare le installazioni fisse, o griglie con gambe alte ad almeno 30 cm dal prato.',
          'Nel luglio 2026 la città ha decretato un <strong>divieto generale di fuochi</strong>, anche nei focolari pubblici. Non sappiamo se varrà qualcosa di simile nella primavera 2027: controlla stadt-zuerich.ch.',
        )],
        ['Lucerna: l’Ufschötti', P(
          'Sull’<strong>Ufschötti</strong> Luzern Tourismus indica che grigliare è <strong>permesso</strong>, con la propria griglia su un fondo resistente al calore. La città punta sul rispetto reciproco più che sui divieti e nel 2022 ha installato una piccola <strong>griglia elettrica</strong> con posti a sedere vicino alla buvette Strandleben.',
          'Nel 2016 aveva provato un divieto nella parte sud, vicino all’Alpenquai; non abbiamo potuto verificare se vale ancora. Fanno fede i cartelli sul posto.',
        )],
        ['Il buon picnic di primavera', UL(
          'Riporta via tutto: rifiuti, cenere fredda, bottiglie. La cenere calda non va mai nel cestino.',
          'Mai una griglia usa e getta direttamente sull’erba.',
          'In primavera la bise trasforma un bel posto in una galleria del vento: meglio riparati che con la vista perfetta. Leggi <a href="{blog:vents-du-leman}">i venti del Lemano</a>.',
          'Con i bambini? Vedi la nostra <a href="{blog:plages-familles-leman}">guida alle spiagge per famiglie</a>.',
        )],
      ],
    },
  }),

  A('kayak-printemps-eau-froide', 'act-kayak', [
    'Illustration à la gouache : deux kayaks, un jaune et un bleu-vert, posés sur une grève de galets au bord d’un lac calme',
    'Gouache illustration: two kayaks, one yellow and one teal, resting on a pebble shore by a calm lake',
    'Gouache-Illustration: zwei Kajaks, ein gelbes und ein blaugrünes, am Kiesufer eines ruhigen Sees',
    'Illustrazione a guazzo: due kayak, uno giallo e uno verde-azzurro, appoggiati su una riva di ciottoli di un lago calmo',
  ], [BPA_SPORTS, BPA_KANU, SSS_RIV, FR_SUP, SWISSCANOE], {
    fr: {
      titre: 'Kayak au printemps : sécurité en eau froide sur les lacs suisses',
      h1: 'Kayak au printemps : les premières sorties sur un lac encore froid',
      desc: 'Gilet porté, néoprène, rester près du bord, ne pas partir seul : les conseils du bpa et de la SSS pour les premières sorties en kayak au printemps.',
      bref: 'Au printemps, l’air est doux mais <strong>l’eau du lac reste froide</strong> : le vrai risque, c’est de chavirer loin du bord. <strong>Porte ton gilet</strong> (pas juste à bord), habille-toi pour l’eau et non pour l’air, <strong>reste près de la rive</strong>, ne pars pas seul et regarde le vent avant de partir.',
      s: [
        ['Le piège du printemps : l’air chaud, l’eau froide', P(
          'Avril, un soleil franc, 18 degrés sur la terrasse : tout pousse à ressortir le kayak. Sauf que le lac, lui, n’a pas suivi. Après l’hiver, l’eau des grands lacs se réchauffe lentement, et un dessalage (le chavirage, en jargon de pagayeur) qui serait une rigolade en août devient une affaire sérieuse.',
          'Ce qui se passe dans le corps au contact de l’eau froide, nous l’avons expliqué dans <a href="{blog:choc-thermique-eau-froide}">choc thermique : les 90 premières secondes</a> et <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">crampes et hypothermie</a>. Retiens l’idée : dans l’eau froide, on perd vite ses moyens, même bon nageur.',
          'Pas de quoi renoncer pour autant : une première sortie de printemps bien préparée, sur un lac lisse au petit matin, reste un des plus beaux moments de l’année. Il suffit de partir en sachant que l’eau n’est pas encore une alliée, et de prévoir chaque sortie comme si tu allais finir dedans.',
        )],
        ['Le gilet : sur toi, pas sous le siège', P(
          'Le <strong>bpa</strong> recommande de porter un gilet de sauvetage pour toute sortie en stand-up paddle, y compris sur un lac, et rappelle les maximes de la <strong>Société Suisse de Sauvetage</strong> comme référence. Pour les rivières, la SSS est encore plus nette : le port du gilet y est <strong>obligatoire pour les canoéistes</strong>.',
          'Sur les lacs, la règle légale suisse impose d’avoir un gilet quand on s’éloigne à plus de <strong>300 m de la rive</strong> (le canton de Fribourg le rappelle pour le paddle). Le détail juridique pour le kayak est résumé par Swiss Canoe, la fédération. Mais en eau froide, la vraie question n’est pas « est-ce obligatoire ? » : un gilet coincé sous le siège ne sert à rien une fois dans l’eau.',
        )],
        ['S’habiller pour l’eau, pas pour l’air', P(
          'La règle des pagayeurs prudents tient en une phrase : on s’habille pour une baignade imprévue. Concrètement, une combinaison ou des vêtements en néoprène, des couches qui restent chaudes mouillées, et pas de coton. Notre article sur <a href="{blog:neoprene-bain-d-hiver}">le néoprène</a> détaille les options.',
        ), UL(
          'Un bonnet ou une cagoule si l’air est frais',
          'Des chaussons néoprène pour embarquer sans se geler les pieds',
          'Un sac étanche avec une couche sèche et de quoi boire chaud au retour',
          'Un téléphone dans une pochette étanche, attaché à toi et non au bateau',
        )],
        ['Rester près du bord et ne pas partir seul', P(
          'Au printemps, longe la rive. Si tu chavires à 50 m du bord, tu touches terre vite ; à 1 km, c’est une autre histoire. Les lacs sont encore calmes en début de saison, donc peu de monde pour te voir ou t’aider.',
          'Pagaie à deux, ou au minimum dis à quelqu’un où tu vas et quand tu rentres. Et entraîne-toi à remonter dans ton kayak en eau peu profonde, en été, avant d’en avoir besoin en avril.',
        )],
        ['Le vent : la première vérification', P(
          'Une bise qui se lève peut te pousser au large et lever des vagues en quelques minutes. Regarde la prévision avant de partir, choisis une rive à l’abri du vent dominant, et prévois de rentrer face au vent plutôt que de te faire porter à l’aller. Les feux à éclipses au bord des lacs romands signalent les avis de vent fort et de tempête : notre article sur <a href="{blog:feux-de-tempete-leman}">les feux de tempête</a> explique leurs rythmes.',
        )],
        ['Louer pour la première sortie', P(
          'Pas encore de kayak ? Les loueurs ouvrent souvent au printemps et prêtent gilet et conseils. Notre liste de <a href="{blog:kayak-lacs-suisses}">14 adresses pour louer un kayak sur les lacs suisses</a> est un bon départ ; vérifie les dates d’ouverture sur leur site. Enfin, si tu as un souci de santé (cœur, tension, asthme), demande l’avis de ton médecin avant de te frotter à l’eau froide : rien ici ne remplace un conseil médical.',
        )],
      ],
    },
    en: {
      titre: 'Spring kayaking: cold-water safety on Swiss lakes',
      h1: 'Spring kayaking: your first outings on a lake that’s still cold',
      desc: 'Life jacket worn, neoprene, stay close to shore, don’t go alone: bpa and SLRG advice for your first spring kayak outings.',
      bref: 'In spring the air is mild but <strong>the lake is still cold</strong>: the real risk is capsizing far from shore. <strong>Wear your life jacket</strong>, dress for the water not the air, <strong>stay near the shore</strong>, don’t paddle alone and check the wind first.',
      s: [
        ['The spring trap: warm air, cold water', P(
          'April sunshine, 18 degrees on the terrace: time to get the kayak out. But the lake hasn’t caught up. After winter, big lakes warm slowly, and a capsize that would be a laugh in August becomes serious.',
          'We explain what cold water does to the body in <a href="{blog:choc-thermique-eau-froide}">cold shock: the first 90 seconds</a> and <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">cramps and hypothermia</a>. The gist: in cold water even good swimmers lose their means fast.',
        )],
        ['The life jacket: on you, not under the seat', P(
          'The <strong>bpa</strong> recommends wearing a life jacket for every stand-up paddle outing, lakes included, and points to the <strong>Swiss Lifesaving Society (SLRG)</strong> rules. On rivers the SLRG is blunt: life jackets are <strong>compulsory for canoeists</strong>.',
          'On lakes, Swiss law requires a life jacket once you go more than <strong>300 m from shore</strong> (the canton of Fribourg reminds paddleboarders of this); Swiss Canoe summarises the legal detail for kayaks. In cold water the real question isn’t legality: a jacket stuffed under the seat is useless once you’re swimming.',
        )],
        ['Dress for the water, not the air', P(
          'Careful paddlers dress for an unplanned swim: a wetsuit or neoprene layers, clothing that stays warm when wet, no cotton. Our <a href="{blog:neoprene-bain-d-hiver}">neoprene article</a> covers the options.',
        ), UL(
          'A hat or hood if the air is cool',
          'Neoprene booties for launching',
          'A dry bag with a dry layer and a hot drink',
          'A phone in a waterproof pouch, attached to you, not the boat',
        )],
        ['Stay close to shore, and not alone', P(
          'Hug the shoreline in spring: capsizing 50 m out is very different from 1 km out. Early-season lakes are quiet, so few people are around to help. Paddle in pairs, or at least tell someone your route and return time. Practise re-entering your kayak in shallow water in summer, before you need it in April.',
        )],
        ['Wind: the first check', P(
          'A rising bise can push you offshore and build waves within minutes. Check the forecast, pick a sheltered shore, and plan to return into the wind rather than be carried out. The flashing lights on French-speaking Swiss lakes warn of strong winds and storms: see <a href="{blog:feux-de-tempete-leman}">storm warning lights</a>.',
        )],
        ['Renting for your first outing', P(
          'No kayak yet? Rental places often open in spring and lend life jackets and advice. Our list of <a href="{blog:kayak-lacs-suisses}">14 kayak rentals on Swiss lakes</a> is a good start; check opening dates on their sites. If you have a health condition (heart, blood pressure, asthma), ask your doctor before facing cold water: nothing here replaces medical advice.',
        )],
      ],
    },
    de: {
      titre: 'Kajak im Frühling: Sicherheit im kalten Wasser auf Schweizer Seen',
      h1: 'Kajak im Frühling: die ersten Ausfahrten auf einem noch kalten See',
      desc: 'Schwimmweste tragen, Neopren, nah am Ufer bleiben, nicht allein: Tipps von BFU und SLRG für die ersten Kajaktouren im Frühling.',
      bref: 'Im Frühling ist die Luft mild, <strong>das Seewasser aber noch kalt</strong>: Das eigentliche Risiko ist Kentern weit vom Ufer. <strong>Trag die Schwimmweste</strong>, zieh dich fürs Wasser statt für die Luft an, <strong>bleib nah am Ufer</strong>, paddle nicht allein und schau vorher den Wind an.',
      s: [
        ['Die Frühlingsfalle: warme Luft, kaltes Wasser', P(
          'April, Sonne, 18 Grad auf der Terrasse: Zeit fürs Kajak. Nur hat der See nicht mitgezogen. Nach dem Winter erwärmen sich grosse Seen langsam, und eine Kenterung, die im August lustig wäre, wird ernst.',
          'Was kaltes Wasser mit dem Körper macht, erklären wir in <a href="{blog:choc-thermique-eau-froide}">Kälteschock: die ersten 90 Sekunden</a> und <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">Krämpfe und Unterkühlung</a>. Kurz: Im kalten Wasser verliert auch eine gute Schwimmerin schnell ihre Kräfte.',
        )],
        ['Die Weste: am Körper, nicht unter dem Sitz', P(
          'Die <strong>BFU</strong> empfiehlt, bei jeder Stand-up-Paddle-Tour eine Schwimmweste zu tragen, auch auf dem See, und verweist auf die Regeln der <strong>SLRG</strong>. Für Flüsse ist die SLRG deutlich: Für Kanufahrende ist die Weste <strong>Pflicht</strong>.',
          'Auf Seen verlangt das Schweizer Recht eine Weste, sobald du mehr als <strong>300 m vom Ufer</strong> entfernt bist (der Kanton Freiburg erinnert die SUP-Fahrenden daran); die Details fürs Kajak fasst Swiss Canoe zusammen. Im kalten Wasser zählt aber etwas anderes: Eine Weste unter dem Sitz nützt dir im Wasser nichts.',
        )],
        ['Anziehen fürs Wasser, nicht für die Luft', P(
          'Vorsichtige Paddler ziehen sich für ein ungeplantes Bad an: Neoprenanzug oder Neoprenschichten, Kleidung, die nass warm hält, keine Baumwolle. Mehr dazu in unserem <a href="{blog:neoprene-bain-d-hiver}">Neopren-Artikel</a>.',
        ), UL(
          'Mütze oder Haube, wenn die Luft kühl ist',
          'Neoprenschuhe fürs Einsteigen',
          'Ein Trockensack mit trockener Schicht und warmem Getränk',
          'Handy in wasserdichter Hülle, an dir befestigt, nicht am Boot',
        )],
        ['Nah am Ufer und nicht allein', P(
          'Im Frühling dem Ufer entlang paddeln: 50 m draussen kentern ist etwas anderes als 1 km. Zu Saisonbeginn ist wenig los, also kaum jemand, der helfen kann. Paddle zu zweit oder sag wenigstens jemandem, wohin du gehst und wann du zurück bist. Den Wiedereinstieg im Sommer im seichten Wasser üben, bevor du ihn im April brauchst.',
        )],
        ['Der Wind: der erste Check', P(
          'Eine aufkommende Bise kann dich in Minuten hinaustreiben und Wellen aufbauen. Prognose prüfen, ein geschütztes Ufer wählen und lieber gegen den Wind zurückfahren als sich hinaustragen lassen. Die Sturmwarnleuchten an den Westschweizer Seen warnen vor Starkwind: siehe <a href="{blog:feux-de-tempete-leman}">Sturmwarnung am Genfersee</a>.',
        )],
        ['Für die erste Ausfahrt mieten', P(
          'Noch kein Kajak? Vermieter öffnen oft im Frühling und leihen Weste und Tipps. Unsere Liste mit <a href="{blog:kayak-lacs-suisses}">14 Kajakvermietungen auf Schweizer Seen</a> ist ein guter Start; Öffnungsdaten auf ihren Websites prüfen. Bei gesundheitlichen Problemen (Herz, Blutdruck, Asthma) vorher die Ärztin oder den Arzt fragen: Nichts hier ersetzt einen medizinischen Rat.',
        )],
      ],
    },
    it: {
      titre: 'Kayak in primavera: sicurezza in acqua fredda sui laghi svizzeri',
      h1: 'Kayak in primavera: le prime uscite su un lago ancora freddo',
      desc: 'Giubbotto indossato, neoprene, restare vicino a riva, non uscire da soli: i consigli UPI e SSS per le prime uscite in kayak in primavera.',
      bref: 'In primavera l’aria è mite ma <strong>l’acqua del lago è ancora fredda</strong>: il vero rischio è ribaltarsi lontano da riva. <strong>Indossa il giubbotto</strong>, vestiti per l’acqua e non per l’aria, <strong>resta vicino a riva</strong>, non uscire da solo e controlla il vento prima di partire.',
      s: [
        ['La trappola di primavera: aria calda, acqua fredda', P(
          'Aprile, sole pieno, 18 gradi in terrazza: viene voglia di tirare fuori il kayak. Ma il lago non ha seguito. Dopo l’inverno i grandi laghi si scaldano lentamente, e un ribaltamento che ad agosto sarebbe uno scherzo diventa una cosa seria.',
          'Cosa fa l’acqua fredda al corpo lo spieghiamo in <a href="{blog:choc-thermique-eau-froide}">shock termico: i primi 90 secondi</a> e <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">crampi e ipotermia</a>. In breve: nell’acqua fredda anche un buon nuotatore perde in fretta le forze.',
        )],
        ['Il giubbotto: addosso, non sotto il sedile', P(
          'L’<strong>UPI</strong> raccomanda di indossare un giubbotto di salvataggio in ogni uscita in stand-up paddle, anche sul lago, e rimanda alle massime della <strong>Società Svizzera di Salvataggio</strong>. Per i fiumi la SSS è netta: per i canoisti il giubbotto è <strong>obbligatorio</strong>.',
          'Sui laghi la legge svizzera impone il giubbotto oltre <strong>300 m dalla riva</strong> (lo ricorda il Canton Friburgo per il SUP); Swiss Canoe riassume i dettagli per il kayak. Ma in acqua fredda la vera domanda non è la legge: un giubbotto sotto il sedile non serve a niente quando sei in acqua.',
        )],
        ['Vestirsi per l’acqua, non per l’aria', P(
          'I pagaiatori prudenti si vestono per un bagno imprevisto: muta o strati in neoprene, capi che scaldano anche bagnati, niente cotone. Il nostro <a href="{blog:neoprene-bain-d-hiver}">articolo sul neoprene</a> spiega le opzioni.',
        ), UL(
          'Berretto o cappuccio se l’aria è fresca',
          'Calzari in neoprene per imbarcarti',
          'Una sacca stagna con uno strato asciutto e una bevanda calda',
          'Il telefono in una custodia impermeabile, legato a te e non alla barca',
        )],
        ['Vicino a riva e mai da solo', P(
          'In primavera costeggia la riva: ribaltarsi a 50 m non è come a 1 km. A inizio stagione c’è poca gente in giro per aiutarti. Esci in due, o almeno di’ a qualcuno dove vai e quando torni. Esercitati a risalire sul kayak in acqua bassa d’estate, prima di averne bisogno ad aprile.',
        )],
        ['Il vento: il primo controllo', P(
          'Una bise che si alza può spingerti al largo e alzare onde in pochi minuti. Controlla la previsione, scegli una riva riparata e programma il rientro controvento invece di farti portare all’andata. Le luci lampeggianti sui laghi romandi avvisano di vento forte: vedi <a href="{blog:feux-de-tempete-leman}">i segnali di tempesta</a>.',
        )],
        ['Noleggiare per la prima uscita', P(
          'Niente kayak? I noleggi aprono spesso in primavera e prestano giubbotto e consigli. La nostra lista di <a href="{blog:kayak-lacs-suisses}">14 noleggi di kayak sui laghi svizzeri</a> è un buon inizio; verifica le date di apertura sui loro siti. Con problemi di salute (cuore, pressione, asma) chiedi al tuo medico prima di affrontare l’acqua fredda: niente qui sostituisce un parere medico.',
        )],
      ],
    },
  }, true),

  A('vents-de-printemps-regates', 'act-voile', [
    'Illustration à la gouache : un voilier gîté avec trois équipiers et une planche à voile jaune sur un lac clapoteux, collines bleu-vert',
    'Gouache illustration: a heeling sailboat with three crew and a yellow windsurf sail on a choppy lake, teal hills',
    'Gouache-Illustration: ein krängendes Segelboot mit drei Leuten und ein gelbes Windsurfsegel auf bewegtem See, blaugrüne Hügel',
    'Illustrazione a guazzo: una barca a vela sbandata con tre persone e una vela da windsurf gialla su un lago increspato, colline verde-azzurre',
  ], [JS_METEO, BISE100, SNG, TYC, ZYC, HANSA, BOL26], {
    fr: {
      titre: 'Vents de printemps et premières régates sur les lacs suisses',
      h1: 'Les vents de printemps et les premières régates sur les lacs suisses',
      desc: 'Bise, brise de lac, foehn : les vents du printemps, et les premières régates de la saison au Léman, à Thoune et à Zurich (dates 2027 à confirmer).',
      bref: 'Le printemps alterne <strong>épisodes de bise</strong> parfois musclés, premières <strong>brises thermiques</strong> et coups de <strong>foehn</strong>. Les clubs en profitent pour lancer la saison dès <strong>avril-mai</strong> : régates du mardi à Genève, Osterregatta à Thoune, Frühlingspreis à Zurich. Pour 2027, <strong>dates à confirmer</strong> sur les sites des clubs ; une seule est publiée : le <strong>Mondial Hansa à Sciez, du 1er au 8 mai 2027</strong>.',
      s: [
        ['Un printemps, trois vents', P(
          'Pour un régatier, le printemps est une saison de transition. Les situations de bise, typiques des hautes pressions au nord des Alpes, peuvent encore souffler fort : la presse a relevé des épisodes de bise avec des <strong>rafales proches de 100 km/h</strong> en Suisse romande. Dès que le soleil chauffe les rives, les <strong>brises de lac</strong> apparaissent l’après-midi ; et quand une dépression approche par l’ouest, le <strong>foehn</strong> peut souffler dans les vallées alpines.',
          'Pour aller plus loin : <a href="{blog:bise-noire-bise-claire}">bise noire ou bise claire</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">la brise de lac</a>, <a href="{blog:foehn-suisse-lacs}">le foehn</a> et <a href="{blog:vents-du-leman}">les vents du Léman</a>. La brochure météo de Jeunesse+Sport décrit aussi les situations typiques de l’espace alpin.',
        )],
        ['Ce que ça change sur l’eau', UL(
          'La <strong>bise</strong> est régulière mais froide, et lève vite un clapot court sur les grands lacs : idéale pour les équipages entraînés, piégeuse pour une première sortie.',
          'La <strong>brise thermique</strong> est plus douce et plus prévisible, mais elle tombe en fin de journée : gare au retour à la pagaie.',
          'Le <strong>foehn</strong> souffle par rafales, souvent irrégulières près des reliefs.',
          'L’eau reste froide : un équipier à l’eau en avril, ce n’est pas août. Voir notre article sur <a href="{blog:choc-thermique-eau-froide}">le choc thermique</a>.',
        )],
        ['Les régates de printemps sur le Léman', P(
          'À la <strong>Société Nautique de Genève</strong>, le calendrier 2026 ouvrait avec les <strong>Régates du Mardi – Coupe de Printemps</strong> du 21 avril au 16 juin, puis un Grand Prix M2 en mai et La double de Mai. C’est un bon repère du rythme de la saison, pas une promesse pour 2027 : <strong>dates 2027 à confirmer</strong> sur le calendrier du club.',
          'La seule date 2027 publiée que nous avons trouvée : le <strong>Championnat du monde Hansa</strong>, une classe de dériveur accessible, se tiendra à <strong>Sciez-sur-Léman du 1er au 8 mai 2027</strong>. Et le grand rendez-vous du début d’été reste le <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or</a> (87e édition le 6 juin 2026 ; édition 2027 à confirmer).',
        )],
        ['À Thoune et à Zurich', P(
          'Au <strong>Thunersee-Yachtclub</strong>, la saison 2026 démarrait fin mars avec un camp d’entraînement J/70, puis l’<strong>Osterregatta</strong> début avril et la <strong>Jungfrautrophy</strong> en mai. Au <strong>Zürcher Yacht Club</strong>, le <strong>Zürcher Frühlingspreis</strong> se courait début mai.',
          'Pour 2027 : <strong>dates à confirmer</strong> sur les calendriers des clubs (Manage2Sail, liens dans les sources).',
        )],
        ['Lire le vent avant de sortir', P(
          'Avant une régate ou une simple sortie, trois réflexes valent toutes les applications : regarder la prévision de la veille et du matin, observer le lac (les risées sombres qui avancent sur l’eau trahissent le vent qui arrive), et repérer les drapeaux sur les ports. Sur les lacs romands, les <a href="{blog:feux-de-tempete-leman}">feux à éclipses</a> clignotent pour les avis de vent fort et de tempête : quand ils tournent vite, on reste à quai.',
          'Au printemps, le vent change souvent d’humeur dans la journée : une bise matinale peut mollir, une brise d’après-midi se lever puis s’éteindre au coucher du soleil. Les régatiers locaux connaissent ces habitudes par cœur ; si tu débutes, demande-leur au ponton, ils adorent en parler, et ils savent souvent mieux que n’importe quelle prévision où le vent rentre en premier.',
        )],
        ['Regarder ou embarquer', P(
          'Pas besoin d’être régatier pour en profiter : un départ de régate se regarde très bien depuis une jetée, un thermos à la main. Si tu veux passer de l’autre côté, beaucoup de clubs cherchent des équipiers en début de saison, et les écoles de notre liste <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">voile, windsurf et wing foil</a> proposent des cours.',
        )],
      ],
    },
    en: {
      titre: 'Spring winds and the first regattas on Swiss lakes',
      h1: 'Spring winds and the season’s first regattas on Swiss lakes',
      desc: 'Bise, lake breeze, foehn: spring winds, and the first regattas of the season on Lake Geneva, Thun and Zurich (2027 dates to be confirmed).',
      bref: 'Spring mixes sometimes strong <strong>bise</strong> episodes, the first <strong>thermal breezes</strong> and bursts of <strong>foehn</strong>. Clubs start the season in <strong>April–May</strong>: Tuesday races in Geneva, the Osterregatta in Thun, the Frühlingspreis in Zurich. For 2027, <strong>dates to be confirmed</strong> on club sites; the one published so far is the <strong>Hansa World Championship at Sciez, 1–8 May 2027</strong>.',
      s: [
        ['One spring, three winds', P(
          'Spring is a transition season. Bise situations can still blow hard: the press reported bise episodes with <strong>gusts near 100 km/h</strong> in French-speaking Switzerland. Once the sun warms the shores, <strong>lake breezes</strong> arrive in the afternoon; when a low approaches from the west, <strong>foehn</strong> can blow in Alpine valleys.',
          'Read more: <a href="{blog:bise-noire-bise-claire}">black bise or clear bise</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">the lake breeze</a>, <a href="{blog:foehn-suisse-lacs}">the foehn</a> and <a href="{blog:vents-du-leman}">Lake Geneva’s winds</a>.',
        )],
        ['What it means on the water', UL(
          'The <strong>bise</strong> is steady but cold and quickly builds a short chop: great for trained crews, tricky for a first outing.',
          'The <strong>thermal breeze</strong> is gentler and more predictable but dies late in the day.',
          'The <strong>foehn</strong> comes in gusts, often irregular near the mountains.',
          'The water is still cold: crew overboard in April isn’t August. See <a href="{blog:choc-thermique-eau-froide}">cold shock</a>.',
        )],
        ['Spring regattas on Lake Geneva', P(
          'At the <strong>Société Nautique de Genève</strong>, the 2026 calendar opened with the <strong>Tuesday Regattas – Spring Cup</strong> from 21 April to 16 June, then an M2 Grand Prix and La double de Mai in May. A guide to the season’s rhythm, not a promise for 2027: <strong>2027 dates to be confirmed</strong> on the club calendar.',
          'The only 2027 date we found: the <strong>Hansa World Championship</strong> at <strong>Sciez-sur-Léman, 1–8 May 2027</strong>. Early summer’s big event remains the <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or</a> (87th edition on 6 June 2026; 2027 to be confirmed).',
        )],
        ['Thun and Zurich', P(
          'At the <strong>Thunersee-Yachtclub</strong>, 2026 began with a J/70 training camp in late March, the <strong>Osterregatta</strong> in early April and the <strong>Jungfrautrophy</strong> in May. The <strong>Zürcher Yacht Club</strong> ran the <strong>Zürcher Frühlingspreis</strong> in early May. For 2027: <strong>dates to be confirmed</strong> on the clubs’ Manage2Sail calendars.',
        )],
        ['Watch or sail', P(
          'A regatta start is great to watch from a pier with a thermos. If you want to sail, many clubs look for crew early in the season, and the schools in our <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">sailing, windsurf and wing foil list</a> offer courses.',
        )],
      ],
    },
    de: {
      titre: 'Frühlingswinde und die ersten Regatten auf Schweizer Seen',
      h1: 'Frühlingswinde und die ersten Regatten der Saison auf Schweizer Seen',
      desc: 'Bise, Seewind, Föhn: die Winde im Frühling und die ersten Regatten auf Genfersee, Thunersee und Zürichsee (Daten 2027 noch offen).',
      bref: 'Der Frühling bringt teils kräftige <strong>Bise</strong>, die ersten <strong>thermischen Seewinde</strong> und <strong>Föhn</strong>. Die Clubs starten im <strong>April und Mai</strong>: Dienstagsregatten in Genf, Osterregatta in Thun, Frühlingspreis in Zürich. Für 2027 sind die <strong>Daten noch zu bestätigen</strong>; publiziert ist bisher die <strong>Hansa-WM in Sciez vom 1. bis 8. Mai 2027</strong>.',
      s: [
        ['Ein Frühling, drei Winde', P(
          'Der Frühling ist eine Übergangszeit. Bise-Lagen können noch kräftig blasen: Die Presse meldete Bise mit <strong>Böen nahe 100 km/h</strong> in der Westschweiz. Sobald die Sonne die Ufer wärmt, kommen nachmittags <strong>Seewinde</strong>; naht ein Tief von Westen, kann in den Alpentälern <strong>Föhn</strong> wehen.',
          'Mehr dazu: <a href="{blog:bise-noire-bise-claire}">schwarze oder klare Bise</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">der Seewind</a>, <a href="{blog:foehn-suisse-lacs}">der Föhn</a> und <a href="{blog:vents-du-leman}">die Winde am Genfersee</a>.',
        )],
        ['Was das auf dem Wasser heisst', UL(
          'Die <strong>Bise</strong> ist gleichmässig, aber kalt und baut schnell kurze Wellen auf: super für eingespielte Crews, heikel für die erste Ausfahrt.',
          'Der <strong>thermische Seewind</strong> ist sanfter und berechenbarer, schläft aber gegen Abend ein.',
          'Der <strong>Föhn</strong> kommt böig, oft unregelmässig nahe den Bergen.',
          'Das Wasser ist noch kalt: Mann über Bord im April ist nicht August. Siehe <a href="{blog:choc-thermique-eau-froide}">Kälteschock</a>.',
        )],
        ['Frühlingsregatten am Genfersee', P(
          'Bei der <strong>Société Nautique de Genève</strong> begann 2026 mit den <strong>Régates du Mardi – Coupe de Printemps</strong> vom 21. April bis 16. Juni, dann ein M2 Grand Prix und La double de Mai im Mai. Ein Anhaltspunkt für den Rhythmus, kein Versprechen für 2027: <strong>Daten 2027 auf dem Clubkalender bestätigen</strong>.',
          'Das einzige publizierte Datum 2027: die <strong>Hansa-Weltmeisterschaft</strong> in <strong>Sciez-sur-Léman vom 1. bis 8. Mai 2027</strong>. Der grosse Anlass zu Sommerbeginn bleibt der <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or</a> (87. Ausgabe am 6. Juni 2026; 2027 noch offen).',
        )],
        ['Thun und Zürich', P(
          'Beim <strong>Thunersee-Yachtclub</strong> begann 2026 mit einem J/70-Trainingscamp Ende März, der <strong>Osterregatta</strong> Anfang April und der <strong>Jungfrautrophy</strong> im Mai. Der <strong>Zürcher Yacht Club</strong> segelte den <strong>Zürcher Frühlingspreis</strong> Anfang Mai. Für 2027: <strong>Daten noch zu bestätigen</strong> auf den Manage2Sail-Kalendern der Clubs.',
        )],
        ['Zuschauen oder mitsegeln', P(
          'Ein Regattastart lässt sich wunderbar von der Mole aus anschauen, Thermosflasche in der Hand. Wer mitsegeln will: Viele Clubs suchen zu Saisonbeginn Crew, und die Schulen in unserer Liste <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">Segeln, Windsurfen und Wingfoil</a> bieten Kurse an.',
        )],
      ],
    },
    it: {
      titre: 'Venti di primavera e prime regate sui laghi svizzeri',
      h1: 'I venti di primavera e le prime regate della stagione sui laghi svizzeri',
      desc: 'Bise, brezza di lago, favonio: i venti di primavera e le prime regate su Lemano, lago di Thun e lago di Zurigo (date 2027 da confermare).',
      bref: 'La primavera alterna episodi di <strong>bise</strong> a volte forti, le prime <strong>brezze termiche</strong> e colpi di <strong>favonio</strong>. I club aprono la stagione ad <strong>aprile-maggio</strong>: regate del martedì a Ginevra, Osterregatta a Thun, Frühlingspreis a Zurigo. Per il 2027 <strong>date da confermare</strong> sui siti dei club; finora è pubblicato solo il <strong>Mondiale Hansa a Sciez, dall’1 all’8 maggio 2027</strong>.',
      s: [
        ['Una primavera, tre venti', P(
          'La primavera è una stagione di transizione. La bise può ancora soffiare forte: la stampa ha segnalato episodi con <strong>raffiche vicine ai 100 km/h</strong> in Romandia. Quando il sole scalda le rive arrivano di pomeriggio le <strong>brezze di lago</strong>; se una depressione si avvicina da ovest, nelle valli alpine può soffiare il <strong>favonio</strong>.',
          'Per approfondire: <a href="{blog:bise-noire-bise-claire}">bise nera o bise chiara</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">la brezza di lago</a>, <a href="{blog:foehn-suisse-lacs}">il favonio</a> e <a href="{blog:vents-du-leman}">i venti del Lemano</a>.',
        )],
        ['Cosa cambia in acqua', UL(
          'La <strong>bise</strong> è regolare ma fredda e alza presto un’onda corta: ottima per equipaggi rodati, insidiosa per la prima uscita.',
          'La <strong>brezza termica</strong> è più dolce e prevedibile, ma cala a fine giornata.',
          'Il <strong>favonio</strong> arriva a raffiche, spesso irregolari vicino ai rilievi.',
          'L’acqua è ancora fredda: un uomo in mare ad aprile non è agosto. Vedi <a href="{blog:choc-thermique-eau-froide}">lo shock termico</a>.',
        )],
        ['Le regate di primavera sul Lemano', P(
          'Alla <strong>Société Nautique de Genève</strong> il calendario 2026 si apriva con le <strong>Régates du Mardi – Coupe de Printemps</strong> dal 21 aprile al 16 giugno, poi un Grand Prix M2 e La double de Mai a maggio. Un riferimento per il ritmo della stagione, non una promessa per il 2027: <strong>date 2027 da confermare</strong> sul calendario del club.',
          'L’unica data 2027 trovata: il <strong>Campionato del mondo Hansa</strong> a <strong>Sciez-sur-Léman dall’1 all’8 maggio 2027</strong>. Il grande appuntamento d’inizio estate resta il <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or</a> (87ª edizione il 6 giugno 2026; 2027 da confermare).',
        )],
        ['Thun e Zurigo', P(
          'Al <strong>Thunersee-Yachtclub</strong> il 2026 cominciava con un campo d’allenamento J/70 a fine marzo, l’<strong>Osterregatta</strong> a inizio aprile e la <strong>Jungfrautrophy</strong> a maggio. Lo <strong>Zürcher Yacht Club</strong> correva lo <strong>Zürcher Frühlingspreis</strong> a inizio maggio. Per il 2027: <strong>date da confermare</strong> sui calendari Manage2Sail dei club.',
        )],
        ['Guardare o imbarcarsi', P(
          'Una partenza di regata si guarda benissimo da un molo, con un thermos in mano. Se vuoi salire a bordo, molti club cercano equipaggio a inizio stagione, e le scuole della nostra lista <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">vela, windsurf e wing foil</a> offrono corsi.',
        )],
      ],
    },
  }),
];
