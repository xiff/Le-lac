// Printemps 6 : 4 articles (vélo autour des lacs, pique-nique et grillades, kayak en eau froide, vents et régates de printemps), 4 langues.
// Relu et étoffé le 10 décembre 2026. Sources vérifiées (extraits de recherche) : SuisseMobile via MySwitzerland (Léman, Neuchâtel, Morat, Bienne, Bodensee),
// Région de Fribourg, Yverdon-les-Bains Région, Genève Tourisme, Luzern Tourismus (Erlebnisweg Obersee), Ville de Genève, État de Genève, Ville de Lausanne,
// État de Vaud (décision CDJES du 9 juillet 2026 et levée), Stadt Zürich, ZVV, Stadt Luzern, Luzern Tourismus, bpa, SSS, Kantonspolizei Thurgau,
// Kanton Zürich, Canton de Fribourg, Swiss Canoe, Société Nautique de Genève, Thunersee-Yachtclub, Zürcher Yacht Club (Manage2Sail), Hansa Class, presse.
// Corrigé : Morat 380 m (SuisseMobile) ou 418 m (Région de Fribourg) ; Neuchâtel 107 km (SuisseMobile) ou 110 km (Région de Fribourg) ; étape 1 du Léman 58 km et 600 m ;
// règle du gilet à plus de 300 m désormais sourcée par la police thurgovienne et le canton de Zurich (aide à la flottabilité 50 N au moins), et non plus via le paddle.
// Supprimé (non confirmé) : interdiction générale des feux à Zurich en juillet 2026, interdiction 2016 dans le sud de l’Ufschötti (ancienne, non revérifiée).
// Non confirmé, donc non écrit : boucle vélo SuisseMobile autour du lac de Zurich, règles 2027 des grillades, calendriers de régates 2027 (sauf Mondial Hansa), date du Bol d’Or 2027.
const FIN = {
  fr: '<p>Avant de partir, jette un œil au vent, à la bise et à la température de l’eau plage par plage dans l’<a href="{app}">app Mon Lac</a>.</p>',
  en: '<p>Before you head out, check the wind, the bise and the water temperature beach by beach in the <a href="{app}">My Lake app</a>.</p>',
  de: '<p>Bevor du losziehst: Wind, Bise und Wassertemperatur, Strand für Strand, findest du in der <a href="{app}">App Mein See</a>.</p>',
  it: '<p>Prima di partire, controlla vento, bise e temperatura dell’acqua spiaggia per spiaggia nell’<a href="{app}">app Il mio lago</a>.</p>',
};
const P = (...t) => t.map((x) => `<p>${x}</p>`).join('\n'), UL = (...t) => `<ul class="liste">\n${t.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`;
const A = (slug, img, altIA, sources, t, sante = false) => {
  const a = { slug, sante, img, altIA, sources };
  for (const L of ['fr', 'en', 'de', 'it']) { const { s, ...x } = t[L]; a[L] = { ...x, html: () => `${s.map(([h, ...p]) => `<h2>${h}</h2>\n${p.join('\n')}`).join('\n')}\n${FIN[L]}` }; }
  return a;
};

const LEMAN = ['SuisseMobile / MySwitzerland, « Tour du Léman » (route 46)', 'https://www.myswitzerland.com/fr-ch/decouvrir/route/tour-du-leman/'];
const LEMAN1 = ['SuisseMobile / MySwitzerland, « Tour du Léman », étape 1 Genève – Morges', 'https://www.myswitzerland.com/en/experiences/route/tour-du-leman-46_01/'];
const GE_TOUR = ['Genève Tourisme, « Tour du Léman »', 'https://www.geneve.com/fr/que-faire/plein-air-bien-etre/itineraires-a-velo/tour-du-leman'];
const NE = ['SuisseMobile / MySwitzerland, « Tour um den Neuenburgersee »', 'https://www.myswitzerland.com/de/erlebnisse/route/tour-um-den-neuenburgersee/'];
const FR_NE = ['Région de Fribourg, « Rund um den Neuenburgersee »', 'https://fribourg.ch/de/estavayer-payerne/velo-mountainbike/rund-um-den-neuenburgersee/'];
const YV = ['Yverdon-les-Bains Région, « Bike tour of the lake »', 'https://yverdonlesbainsregion.ch/en/itineraire/bike-tour-of-the-lake/'];
const MORAT = ['Région de Fribourg, « Tour du lac de Morat à vélo »', 'https://fribourg.ch/fr/regionlacdemorat/velo-vtt/tour-du-lac-de-morat-a-velo/'];
const MORAT_SM = ['SuisseMobile / MySwitzerland, « Tour du lac de Morat » (route 480)', 'https://www.myswitzerland.com/en-ch/experiences/route/tour-du-lac-de-morat/'];
const BIEL = ['SuisseMobile / MySwitzerland, « Bike tour around Lake Biel »', 'https://www.myswitzerland.com/en/experiences/route/bike-tour-around-lake-biel/'];
const BODAN = ['SuisseMobile / MySwitzerland, « Bodensee-Radweg »', 'https://www.myswitzerland.com/en-ch/experiences/route/bodensee-radweg/'];
const BODAN8 = ['Bodensee.de, « In acht Etappen um den Bodensee »', 'https://www.bodensee.de/erleben/natur-und-aktiv/radfahren-am-bodensee/in-acht-etappen-um-den-bodensee'];
const ZH84 = ['SuisseMobile / MySwitzerland, « Zürichsee-Rundweg » (route 84, randonnée)', 'https://www.myswitzerland.com/pt/interesses/route/zuerichsee-rundweg'];
const OBERSEE = ['Luzern Tourismus (base de données régionale), « Erlebnisweg Obersee (Velo) »', 'https://www.luzern.com/de/tour/erlebnisweg-obersee-velo'];

const GE_GRILL = ['Ville de Genève, « Espaces de grillades »', 'https://www.geneve.ch/themes/environnement-urbain-espaces-verts/ville-nature/espaces-verts/comportements-recommandes/espaces-grillades'];
const GE_PERLE = ['Ville de Genève, « Espace de grillades du parc de la Perle du Lac »', 'https://www.geneve.ch/espace-grillades-parc-perle'];
const GE_GRANGE = ['Ville de Genève, « Espace de grillades du parc La Grange »', 'https://www.geneve.ch/espace-grillades-parc-grange'];
const GE_EV = ['État de Genève, « Plages et lieux de baignade en eaux vives à Genève »', 'https://www.ge.ch/node/34894'];
const VD_FEU = ['État de Vaud, décision CDJES du 9 juillet 2026 sur les feux en plein air', 'https://www.vd.ch/fileadmin/user_upload/accueil/fichiers_pdf/2026_juillet_actus/2026-07-09_D%C3%A9cision_sign%C3%A9e_CDJES.pdf'];
const VD_LEVEE = ['État de Vaud, « Levée de l’interdiction d’allumer des feux en plein air »', 'https://www.vd.ch/typo3temp/assets/pdfs/levee-de-linterdiction-dallumer-des-feux-en-plein-air.pdf'];
const LS = ['Ville de Lausanne, communication sur l’usage des parcs', 'https://lausanne.ch/apps/actualites/Next/serve.php?id=5198'];
const ZH_STADT = ['Stadt Zürich, « Grillieren »', 'https://www.stadt-zuerich.ch/de/stadtleben/zusammenleben/in-den-quartieren/grillieren.html'];
const ZH_GRILL = ['ZVV, « Eine Grillstelle zum Brötle in der Stadt Zürich »', 'https://www.zvv.ch/de/freizeit-und-events/freizeittipps/essen-und-trinken/grillstellen-in-der-stadt-zuerich.html'];
const ZH_2009 = ['Stadt Zürich, communiqué du 7 mai 2009 sur le gril électrique du Zürichhorn', 'https://www.stadt-zuerich.ch/misc/de/mitteilungsarchiv/medienmitteilungen/2009/05/090507c.html'];
const ZH_2011 = ['Stadt Zürich, communiqué du 22 mars 2011 sur les grillades', 'https://www.stadt-zuerich.ch/misc/de/mitteilungsarchiv/medienmitteilungen/2011/03/110322a.html'];
const LU_UF = ['Luzern Tourismus, « Ufschötti Luzern »', 'https://www.luzern.com/de/highlights/der-see/ufschoetti-luzern/'];
const LU_STADT = ['Stadt Luzern, documents sur l’Ufschötti et la station de gril électrique', 'https://www.stadtluzern.ch/_doc/3724958'];

const BPA_SPORTS = ['bpa, « Brève de sécurité : sports aquatiques »', 'https://www.bfu.ch/media/5jkf02bk/breve_de_securite_sports_aquatiques.pdf'];
const BPA_KANU = ['bpa, fiche « Canoë-kayak »', 'https://www.bfu.ch/media/vf3gsgds/mb_f_kanusport.pdf'];
const BPA_FLOT = ['bpa, « Sécurité dans l’eau : les aides à la flottaison sauvent des vies »', 'https://www.bfu.ch/media/owabantd/s%C3%A9curit%C3%A9-dans-l-eau-les-aides-%C3%A0-la-flottaison-sauvent-des-vies.pdf'];
const SSS_RIV = ['Société Suisse de Sauvetage SSS, « Maximes de comportement en rivières »', 'https://www.slrg.ch/fr/prevention/les-maximes-de-comportement-de-la-sss/maximes-de-comportement-en-rivieres'];
const TG_PADDEL = ['Kantonspolizei Thurgau, « Mindestausrüstung Paddelboote und dergleichen »', 'https://kapo.tg.ch/public/upload/assets/170445/MB%20Mindestausr%C3%BCstung%20Paddelboote%20und%20dergleichen.pdf?fp=1'];
const ZH_AUSR = ['Kanton Zürich, « Schiffsausrüstung »', 'https://www.zh.ch/de/mobilitaet/schifffahrt/schiffsausruestung.html'];
const SWISSCANOE = ['Swiss Canoe, « Rechtliches im Paddelsport » (2022)', 'https://www.swisscanoe.ch/download/pictures/ef/tu0ff468uk4vw2ptgjb5uisf5dcv2a/20220728_rechtliches_im_paddelsport.pdf'];

const SNG = ['Société Nautique de Genève, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr-CH/Club/Detail/2525e04b-7afc-4b73-b728-ba110eae46a7'];
const TYC = ['Thunersee-Yachtclub, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr-CH/Club/Detail/8bd105e7-8e69-44fa-8c7e-a520bbf2c4b6'];
const ZYC = ['Zürcher Yacht Club, calendrier sur Manage2Sail', 'https://www.manage2sail.com/fr/Club/Detail/5f5a4900-1a36-4b58-b754-ac1706770faf'];
const HANSA = ['International Hansa Class Association, « Hansa World Championship, Sciez-sur-Léman, May 1-8, 2027 »', 'https://hansaclass.org/2026/05/02/hansa-world-championship-to-be-held-in-france-at-sciez-sur-leman-may-1-8-2027/'];
const BOL26 = ['Figaro Nautisme, « Bol d’Or du Léman 2026 : Ylliam XII s’impose au terme d’une 87e édition sous tension »', 'https://figaronautisme.meteoconsult.fr/actus-nautisme-courses/2026-06-08/89166-bol-dor-du-leman-2026-ylliam-xii-simpose-au-terme-dune-87e-edition-sous-tension'];
const GE_BOL = ['Ville de Genève, « Bol d’Or du Léman 2026 »', 'https://www.geneve.ch/actualites/leman-2026'];
const JS_METEO = ['Jeunesse+Sport, brochure « Situations météorologiques typiques dans l’espace alpin »', 'https://www.jugendundsport.ch/dam/fr/sd-web/CDqz8wWdSbeI/broschuere_meteo_typische_wetterlagen_im_alpenraum_FR.pdf'];
const BISE100 = ['Le Temps, « Une forte bise balaie la Suisse romande, rafales près de 100 km/h »', 'https://www.letemps.ch/suisse/une-forte-bise-balaie-suisse-romande-rafales-pres-100-kmh'];

export const articlesPrintemps6 = () => [
  A('tour-du-lac-a-velo', 'quais-ouchy', [
    'Illustration à la gouache : pontons de bois sur un lac calme, montagnes bleutées et soleil jaune bas sur l’horizon',
    'Gouache illustration: wooden jetties on a calm lake, bluish mountains and a low yellow sun on the horizon',
    'Gouache-Illustration: Holzstege auf einem ruhigen See, bläuliche Berge und eine tiefe gelbe Sonne am Horizont',
    'Illustrazione a guazzo: pontili di legno su un lago calmo, montagne azzurrine e un sole giallo basso all’orizzonte',
  ], [LEMAN, LEMAN1, GE_TOUR, NE, FR_NE, YV, MORAT, MORAT_SM, BIEL, BODAN, BODAN8, ZH84, OBERSEE], {
    fr: {
      titre: 'Tour d’un lac à vélo en Suisse : distances lac par lac',
      h1: 'Faire le tour d’un lac à vélo : Léman, Neuchâtel, Morat, Bienne, Constance, Zurich',
      desc: 'Léman 190 km, Neuchâtel 107 km, Bienne 43 km, Morat 28 km, Constance env. 260 km : les boucles SuisseMobile et comment les couper en étapes.',
      bref: 'Le <strong>tour du lac de Morat (28 km)</strong> se fait en une demi-journée, celui du <strong>lac de Bienne (43 km)</strong> en un après-midi, celui du <strong>lac de Neuchâtel (107 km)</strong> en un ou deux jours, le <strong>Tour du Léman (190 km, route SuisseMobile 46)</strong> en quatre étapes et le <strong>Bodensee-Radweg (environ 260 km)</strong> en une petite semaine. Pour le lac de Zurich, pas de boucle vélo officielle complète trouvée.',
      s: [
        ['Le principe : une boucle, et le train ou le bateau en joker', P(
          'Faire le tour d’un lac à vélo, c’est l’assurance de ne jamais se perdre : on garde l’eau du même côté et on finit là où on a commencé. Les grandes boucles suisses sont balisées par <strong>SuisseMobile</strong> (panneaux rouges avec le numéro de route), et presque toutes longent des gares et des débarcadères.',
          'C’est le vrai luxe des lacs suisses : si les jambes ou la météo lâchent, on raccourcit en train ou en bateau. Yverdon-les-Bains Région le dit noir sur blanc pour le lac de Neuchâtel : on peut écourter la balade en prenant le train ou le bateau depuis l’un des villages du bord du lac.',
          'Un mot sur les chiffres : selon la source et le tracé exact, les distances varient de quelques kilomètres. Nous donnons ici ceux de SuisseMobile, et signalons les écarts quand un office du tourisme publie autre chose. Ton compteur aura peut-être encore un autre avis.',
        )],
        ['Le Léman : 190 km en quatre étapes', P(
          'Le <strong>Tour du Léman</strong> est la route SuisseMobile 46. Elle compte <strong>190 km et environ 2100 m de dénivelé</strong> selon SuisseMobile ; Genève Tourisme parle de 200 km pour le tour complet.',
        ), UL(
          'Étape 1, Genève – Morges : 58 km (dont 1 km non revêtu) et environ 600 m de montée, par Nyon et Rolle ; départ à la gare de Cornavin',
          'Étape 2, Morges – Montreux : 41 km, par Lausanne et Lavaux',
          'Étape 3, Montreux – Thonon-les-Bains : 45 km, environ 560 m de montée, côté français',
          'Étape 4, Thonon-les-Bains – Genève : 47 km, environ 400 m de montée',
        ), P('Prends une pièce d’identité : la moitié sud du tour passe par la France. SuisseMobile signale aussi que des déviations ou fermetures peuvent toucher l’itinéraire : un coup d’œil à la page de la route avant de partir évite les surprises. Et si quatre jours te semblent beaucoup, rien n’empêche de ne faire que la rive suisse et de rentrer en bateau depuis Montreux ou Lausanne.')],
        ['Le lac de Neuchâtel : un peu plus de 100 km presque à plat', P(
          'Le <strong>tour du lac de Neuchâtel</strong> fait <strong>107 km pour 370 m de dénivelé</strong>, classé facile par SuisseMobile. La Région de Fribourg publie une variante de <strong>110 km et 582 m</strong> de montée, qu’elle juge plus exigeante : la différence vient du tracé choisi. La boucle emprunte les routes nationales 5 et 50 et se fait dans les deux sens.',
          'Yverdon-les-Bains Région propose de la faire en deux jours. Une nuit à Neuchâtel ou à Estavayer-le-Lac coupe la boucle en deux moitiés raisonnables, et les plages de la rive sud donnent de bonnes excuses pour s’arrêter.',
        )],
        ['Morat et Bienne : les deux boucles d’une demi-journée', P(
          'Le plus court des grands tours : le <strong>lac de Morat, 28 km</strong> (route 480). SuisseMobile annonce <strong>380 m</strong> de montée, la Région de Fribourg <strong>418 m</strong> et environ <strong>2 h 30</strong>, dans le sens des aiguilles d’une montre. Les montées viennent surtout du Mont Vully ; si tu restes au bord de l’eau, c’est plus doux. Morat et sa vieille ville font un départ parfait.',
          'Juste à côté, le <strong>tour du lac de Bienne</strong> publié par MySwitzerland fait <strong>43 km pour 148 m</strong> de montée seulement. Sa particularité : on y passe de la Suisse alémanique à la Suisse romande, entre vignobles de la rive nord et campagne du Seeland. Avec Morat et Neuchâtel, c’est le trio idéal des Trois-Lacs pour un printemps à vélo.',
        )],
        ['Le lac de Constance : environ 260 km et trois pays', P(
          'Le <strong>Bodensee-Radweg</strong> fait le tour du lac par la Suisse, l’Allemagne et l’Autriche. MySwitzerland l’annonce à <strong>265 km</strong> ; l’office du tourisme du Bodensee le découpe en <strong>huit étapes</strong> et la plupart des sources parlent d’environ <strong>260 km</strong>. Côté suisse, il suit la route nationale 2 (Rhein-Route).',
          'Comme pour le Léman, prends tes papiers. Et si la boucle complète te paraît longue, les bateaux qui traversent le lac permettent de la raccourcir.',
        )],
        ['Le lac de Zurich : attention aux faux amis', P(
          'Le <strong>Zürichsee-Rundweg</strong> (route 84, environ 130 km) est un itinéraire de <strong>randonnée pédestre</strong> SuisseMobile, pas une route vélo, et le vélo n’est pas autorisé partout sur ces chemins. Nous n’avons pas trouvé de boucle vélo officielle autour de tout le lac : les tours publiés par des cyclistes varient fortement selon le tracé. Vérifie sur schweizmobil.ch avant de te lancer.',
          'Il existe en revanche une jolie boucle plus courte autour de l’<strong>Obersee</strong>, la partie est du lac : l’« Erlebnisweg Obersee » à vélo fait environ <strong>41,5 km</strong>, soit à peu près trois heures, en partie sur la route SuisseMobile 99.',
        )],
        ['Au printemps : les détails qui changent tout', UL(
          'Le vent compte plus que la distance : une bise de face sur 40 km se sent dans les cuisses. Regarde la direction avant de choisir ton sens de rotation, et lis notre article sur <a href="{blog:bise-leman}">la bise sur le Léman</a>.',
          'Les températures du matin restent fraîches : une couche coupe-vent dans la sacoche ne pèse rien.',
          'Les horaires des bateaux sont réduits en début de saison : vérifie-les si tu comptes sur eux pour rentrer.',
          'Une pause baignade ? Au printemps, l’eau est encore froide : lis d’abord <a href="{blog:choc-thermique-eau-froide}">ce que fait le choc thermique</a>.',
        )],
      ],
    },
    en: {
      titre: 'Cycling around a Swiss lake: distances lake by lake',
      h1: 'Cycling around a lake in Switzerland: Geneva, Neuchâtel, Murten, Biel, Constance, Zurich',
      desc: 'Lake Geneva 190 km, Neuchâtel 107 km, Biel 43 km, Murten 28 km, Constance about 260 km: the SwitzerlandMobility loops and how to split them.',
      bref: '<strong>Lake Murten (28 km)</strong> takes half a day, <strong>Lake Biel (43 km)</strong> an afternoon, <strong>Lake Neuchâtel (107 km)</strong> one or two days, the <strong>Tour du Léman (190 km, route 46)</strong> four stages and the <strong>Lake Constance cycle path (about 260 km)</strong> most of a week. We found no official full cycling loop around Lake Zurich.',
      s: [
        ['The idea: a loop, with train and boat as backup', P(
          'It is hard to get lost riding round a lake: keep the water on the same side and you finish where you started. The big Swiss loops are signposted by <strong>SwitzerlandMobility</strong> (red signs with the route number), and nearly all of them pass stations and boat piers.',
          'That is the real perk: if your legs or the weather give up, you cut the ride short by train or boat. The Yverdon-les-Bains tourist office says exactly that for Lake Neuchâtel.',
          'A word on numbers: distances shift by a few kilometres depending on the source and the exact line. We quote SwitzerlandMobility and flag it when a tourist office publishes something else. Your bike computer may well have a third opinion.',
        )],
        ['Lake Geneva: 190 km in four stages', P(
          'The <strong>Tour du Léman</strong> is SwitzerlandMobility route 46: <strong>190 km with about 2,100 m of climbing</strong>. Geneva Tourism gives 200 km for the full loop.',
        ), UL(
          'Stage 1, Geneva – Morges: 58 km (1 km unpaved), about 600 m up, via Nyon and Rolle, starting at Cornavin station',
          'Stage 2, Morges – Montreux: 41 km, via Lausanne and the Lavaux vineyards',
          'Stage 3, Montreux – Thonon-les-Bains: 45 km, about 560 m up, on the French side',
          'Stage 4, Thonon-les-Bains – Geneva: 47 km, about 400 m up',
        ), P('Bring ID: the southern half runs through France. SwitzerlandMobility also warns of possible detours and closures, so check the route page first. Four days too many? Ride the Swiss shore only and come back by boat from Montreux or Lausanne.')],
        ['Lake Neuchâtel: just over 100 km, nearly flat', P(
          'The <strong>Lake Neuchâtel loop</strong> is <strong>107 km with 370 m of climbing</strong>, rated easy by SwitzerlandMobility. Fribourg Region publishes a <strong>110 km, 582 m</strong> version it rates harder; the gap comes down to the line taken. It follows national routes 5 and 50 and works in both directions.',
          'The Yverdon tourist office suggests two days. A night in Neuchâtel or Estavayer-le-Lac splits it into two sensible halves, and the beaches on the south shore are good excuses to stop.',
        )],
        ['Murten and Biel: two half-day loops', P(
          'The shortest of the classics is <strong>Lake Murten, 28 km</strong> (route 480). SwitzerlandMobility gives <strong>380 m</strong> of climbing, Fribourg Region <strong>418 m</strong> and roughly <strong>2.5 hours</strong>, clockwise. Most of the climbing is on Mont Vully; stick to the shore and it gets gentler. The old town of Murten makes a lovely start.',
          'Next door, the <strong>Lake Biel loop</strong> on MySwitzerland is <strong>43 km with only 148 m</strong> of climbing. Its charm: you cross from German-speaking into French-speaking Switzerland, between the vineyards of the north shore and the Seeland farmland. With Murten and Neuchâtel, that makes the perfect Three Lakes trio for a spring on two wheels.',
        )],
        ['Lake Constance: about 260 km and three countries', P(
          'The <strong>Bodensee-Radweg</strong> circles the lake through Switzerland, Germany and Austria. MySwitzerland gives <strong>265 km</strong>; the Lake Constance tourist board splits it into <strong>eight stages</strong>, and most sources say about <strong>260 km</strong>. On the Swiss shore it follows national route 2 (Rhine Route).',
          'As on Lake Geneva, bring ID. And if the full loop feels long, the cross-lake ferries let you shorten it.',
        )],
        ['Lake Zurich: mind the hiking trail', P(
          'The <strong>Zürichsee-Rundweg</strong> (route 84, about 130 km) is a <strong>hiking</strong> route, not a cycle route, and bikes are not allowed everywhere on it. We found no official cycling loop around the whole lake; rides published by cyclists vary a lot with the line. Check schweizmobil.ch before you go.',
          'There is a pleasant shorter loop round the <strong>Obersee</strong>, the eastern part of the lake: the “Erlebnisweg Obersee” by bike is about <strong>41.5 km</strong>, roughly three hours, partly on SwitzerlandMobility route 99.',
        )],
        ['Spring details that matter', UL(
          'Wind matters more than distance: 40 km into the bise is felt in the thighs. Pick your direction accordingly, and read about <a href="{blog:bise-leman}">the bise on Lake Geneva</a>.',
          'Mornings are still cool: a windproof layer weighs nothing.',
          'Boat timetables are thinner early in the season: check them if you plan to ride home on deck.',
          'Fancy a dip on the way? In spring the water is still cold, so read <a href="{blog:choc-thermique-eau-froide}">what cold shock does</a> first.',
        )],
      ],
    },
    de: {
      titre: 'Mit dem Velo um einen Schweizer See: Distanzen See für See',
      h1: 'Mit dem Velo um den See: Genfersee, Neuenburgersee, Murtensee, Bielersee, Bodensee, Zürichsee',
      desc: 'Genfersee 190 km, Neuenburgersee 107 km, Bielersee 43 km, Murtensee 28 km, Bodensee rund 260 km: die SchweizMobil-Runden und wie du sie teilst.',
      bref: 'Der <strong>Murtensee (28 km)</strong> ist ein halber Tag, der <strong>Bielersee (43 km)</strong> ein Nachmittag, der <strong>Neuenburgersee (107 km)</strong> ein bis zwei Tage, die <strong>Tour du Léman (190 km, Route 46)</strong> vier Etappen und der <strong>Bodensee-Radweg (rund 260 km)</strong> fast eine Woche. Eine offizielle Velorunde um den ganzen Zürichsee haben wir nicht gefunden.',
      s: [
        ['Das Prinzip: eine Runde, Zug und Schiff als Joker', P(
          'Um einen See kann man sich kaum verfahren: Wasser immer auf derselben Seite, und du kommst dort an, wo du losgefahren bist. Die grossen Runden sind von <strong>SchweizMobil</strong> signalisiert (rote Wegweiser mit Routennummer) und führen fast überall an Bahnhöfen und Schiffstationen vorbei.',
          'Das ist der eigentliche Luxus: Machen Beine oder Wetter schlapp, kürzt du mit Zug oder Schiff ab. Yverdon-les-Bains Région schreibt genau das für den Neuenburgersee.',
          'Zu den Zahlen: Je nach Quelle und Linienführung weichen die Distanzen um ein paar Kilometer ab. Wir nennen jene von SchweizMobil und sagen es, wenn ein Tourismusbüro etwas anderes publiziert. Dein Tacho hat vielleicht noch eine dritte Meinung.',
        )],
        ['Genfersee: 190 km in vier Etappen', P(
          'Die <strong>Tour du Léman</strong> ist die SchweizMobil-Route 46: <strong>190 km und rund 2100 Höhenmeter</strong>. Genève Tourisme nennt 200 km für die ganze Runde.',
        ), UL(
          'Etappe 1, Genf – Morges: 58 km (1 km ungeteert), rund 600 m Aufstieg, via Nyon und Rolle, Start beim Bahnhof Cornavin',
          'Etappe 2, Morges – Montreux: 41 km, via Lausanne und das Lavaux',
          'Etappe 3, Montreux – Thonon-les-Bains: 45 km, rund 560 m Aufstieg, französische Seite',
          'Etappe 4, Thonon-les-Bains – Genf: 47 km, rund 400 m Aufstieg',
        ), P('Ausweis mitnehmen: Die Südhälfte führt durch Frankreich. SchweizMobil weist auf mögliche Umleitungen und Sperrungen hin, also vorher die Routenseite anschauen. Vier Tage sind dir zu viel? Fahr nur das Schweizer Ufer und nimm ab Montreux oder Lausanne das Schiff zurück.')],
        ['Neuenburgersee: gut 100 km, fast flach', P(
          'Die <strong>Runde um den Neuenburgersee</strong> misst laut SchweizMobil <strong>107 km bei 370 Höhenmetern</strong>, Schwierigkeit leicht. Die Region Freiburg publiziert eine Variante mit <strong>110 km und 582 m</strong>, die sie als anspruchsvoller einstuft; der Unterschied liegt in der Linienführung. Sie folgt den nationalen Routen 5 und 50, in beide Richtungen.',
          'Yverdon-les-Bains Région schlägt zwei Tage vor. Eine Nacht in Neuenburg oder Estavayer-le-Lac teilt die Runde in zwei vernünftige Hälften, und die Strände am Südufer sind gute Ausreden für eine Pause.',
        )],
        ['Murtensee und Bielersee: zwei Halbtagesrunden', P(
          'Die kürzeste der Klassiker ist der <strong>Murtensee mit 28 km</strong> (Route 480). SchweizMobil nennt <strong>380 m</strong> Aufstieg, die Region Freiburg <strong>418 m</strong> und rund <strong>2 h 30</strong>, im Uhrzeigersinn. Die Steigungen liegen vor allem am Mont Vully; am Ufer ist es sanfter. Das Städtchen Murten ist ein schöner Startpunkt.',
          'Gleich daneben misst die <strong>Runde um den Bielersee</strong> auf MySwitzerland <strong>43 km mit nur 148 m</strong> Aufstieg. Das Besondere: Du fährst von der Deutschschweiz in die Romandie, zwischen den Reben am Nordufer und dem Seeland. Zusammen mit Murten und Neuenburg das ideale Drei-Seen-Trio für den Velofrühling.',
        )],
        ['Bodensee: rund 260 km und drei Länder', P(
          'Der <strong>Bodensee-Radweg</strong> führt durch die Schweiz, Deutschland und Österreich. MySwitzerland nennt <strong>265 km</strong>; die Bodensee-Tourismusorganisation teilt ihn in <strong>acht Etappen</strong>, und die meisten Quellen sprechen von rund <strong>260 km</strong>. Auf Schweizer Seite folgt er der nationalen Route 2 (Rhein-Route).',
          'Wie am Genfersee: Ausweis einpacken. Und ist dir die ganze Runde zu lang, kürzt du mit den Fähren über den See ab.',
        )],
        ['Zürichsee: Achtung Wanderweg', P(
          'Der <strong>Zürichsee-Rundweg</strong> (Route 84, rund 130 km) ist eine <strong>Wanderroute</strong>, keine Veloroute, und Velos sind dort nicht überall erlaubt. Eine offizielle Velorunde um den ganzen See haben wir nicht gefunden; von Velofahrenden publizierte Touren unterscheiden sich je nach Linie stark. Vorher auf schweizmobil.ch prüfen.',
          'Eine schöne kürzere Runde gibt es am <strong>Obersee</strong>, dem östlichen Seeteil: Der «Erlebnisweg Obersee» fürs Velo misst rund <strong>41,5 km</strong>, etwa drei Stunden, teils auf der SchweizMobil-Route 99.',
        )],
        ['Im Frühling zählen die Details', UL(
          'Der Wind zählt mehr als die Distanz: 40 km gegen die Bise spürst du in den Oberschenkeln. Fahrtrichtung entsprechend wählen, und lies unseren Artikel über <a href="{blog:bise-leman}">die Bise am Genfersee</a>.',
          'Die Morgen sind noch frisch: Eine Windjacke wiegt nichts.',
          'Die Schiffsfahrpläne sind zu Saisonbeginn ausgedünnt: prüfen, wenn du mit dem Schiff heim willst.',
          'Lust auf einen Schwumm unterwegs? Im Frühling ist das Wasser noch kalt; lies zuerst, <a href="{blog:choc-thermique-eau-froide}">was der Kälteschock bewirkt</a>.',
        )],
      ],
    },
    it: {
      titre: 'Il giro di un lago svizzero in bici: distanze lago per lago',
      h1: 'Il giro del lago in bicicletta: Lemano, Neuchâtel, Morat, Bienne, Costanza, Zurigo',
      desc: 'Lemano 190 km, Neuchâtel 107 km, Bienne 43 km, Morat 28 km, Costanza circa 260 km: i giri SvizzeraMobile e come dividerli in tappe.',
      bref: 'Il <strong>lago di Morat (28 km)</strong> si fa in mezza giornata, quello di <strong>Bienne (43 km)</strong> in un pomeriggio, quello di <strong>Neuchâtel (107 km)</strong> in uno o due giorni, il <strong>Tour du Léman (190 km, percorso 46)</strong> in quattro tappe e la <strong>ciclabile del lago di Costanza (circa 260 km)</strong> in quasi una settimana. Per il lago di Zurigo non abbiamo trovato un giro ciclabile ufficiale completo.',
      s: [
        ['Il principio: un anello, con treno e battello di riserva', P(
          'Attorno a un lago è difficile perdersi: tieni l’acqua dalla stessa parte e torni al punto di partenza. I grandi giri sono segnalati da <strong>SvizzeraMobile</strong> (cartelli rossi con il numero del percorso) e passano quasi sempre vicino a stazioni e pontili.',
          'Il vero lusso è questo: se gambe o meteo cedono, accorci in treno o in battello. Yverdon-les-Bains Région lo scrive chiaramente per il lago di Neuchâtel.',
          'Due parole sulle cifre: secondo la fonte e il tracciato, le distanze cambiano di qualche chilometro. Citiamo SvizzeraMobile e lo segnaliamo quando un ente turistico pubblica altro. Il tuo ciclocomputer avrà magari una terza opinione.',
        )],
        ['Il Lemano: 190 km in quattro tappe', P(
          'Il <strong>Tour du Léman</strong> è il percorso SvizzeraMobile 46: <strong>190 km e circa 2100 m di dislivello</strong>. Genève Tourisme indica 200 km per il giro completo.',
        ), UL(
          'Tappa 1, Ginevra – Morges: 58 km (1 km sterrato), circa 600 m di salita, via Nyon e Rolle, partenza dalla stazione di Cornavin',
          'Tappa 2, Morges – Montreux: 41 km, via Losanna e il Lavaux',
          'Tappa 3, Montreux – Thonon-les-Bains: 45 km, circa 560 m di salita, lato francese',
          'Tappa 4, Thonon-les-Bains – Ginevra: 47 km, circa 400 m di salita',
        ), P('Porta un documento: la metà sud passa dalla Francia. SvizzeraMobile segnala possibili deviazioni o chiusure, quindi dai un’occhiata alla pagina del percorso prima di partire. Quattro giorni ti sembrano tanti? Fai solo la riva svizzera e rientra in battello da Montreux o da Losanna.')],
        ['Il lago di Neuchâtel: poco più di 100 km quasi in piano', P(
          'Il <strong>giro del lago di Neuchâtel</strong> misura <strong>107 km con 370 m di dislivello</strong>, facile secondo SvizzeraMobile. La Regione di Friburgo pubblica una variante di <strong>110 km e 582 m</strong>, che considera più impegnativa: dipende dal tracciato. Segue i percorsi nazionali 5 e 50, in entrambi i sensi.',
          'L’ufficio turistico di Yverdon propone due giorni. Una notte a Neuchâtel o a Estavayer-le-Lac divide il giro in due metà ragionevoli, e le spiagge della riva sud sono ottime scuse per fermarsi.',
        )],
        ['Morat e Bienne: due giri da mezza giornata', P(
          'Il più corto dei classici è il <strong>lago di Morat, 28 km</strong> (percorso 480). SvizzeraMobile indica <strong>380 m</strong> di salita, la Regione di Friburgo <strong>418 m</strong> e circa <strong>due ore e mezza</strong>, in senso orario. Le salite sono soprattutto sul Mont Vully; lungo la riva è più dolce. Il borgo di Morat è una bella partenza.',
          'Lì accanto, il <strong>giro del lago di Bienne</strong> su MySwitzerland misura <strong>43 km con appena 148 m</strong> di salita. La sua particolarità: passi dalla Svizzera tedesca a quella francese, tra i vigneti della riva nord e la campagna del Seeland. Con Morat e Neuchâtel è il trio ideale dei Tre Laghi per una primavera in bici.',
        )],
        ['Il lago di Costanza: circa 260 km e tre Paesi', P(
          'Il <strong>Bodensee-Radweg</strong> passa per Svizzera, Germania e Austria. MySwitzerland indica <strong>265 km</strong>; l’ente turistico del Bodensee lo divide in <strong>otto tappe</strong> e la maggior parte delle fonti parla di circa <strong>260 km</strong>. Sul lato svizzero segue il percorso nazionale 2 (Rhein-Route).',
          'Come sul Lemano, porta un documento. E se l’anello completo ti sembra lungo, i traghetti che attraversano il lago permettono di accorciarlo.',
        )],
        ['Il lago di Zurigo: attenzione al sentiero', P(
          'Lo <strong>Zürichsee-Rundweg</strong> (percorso 84, circa 130 km) è un itinerario <strong>escursionistico</strong>, non ciclabile, e la bici non è ammessa ovunque. Non abbiamo trovato un giro ciclabile ufficiale di tutto il lago; i giri pubblicati da ciclisti variano molto a seconda del tracciato. Controlla su schweizmobil.ch.',
          'C’è però un bel giro più corto attorno all’<strong>Obersee</strong>, la parte est del lago: l’«Erlebnisweg Obersee» in bici misura circa <strong>41,5 km</strong>, più o meno tre ore, in parte sul percorso SvizzeraMobile 99.',
        )],
        ['In primavera contano i dettagli', UL(
          'Il vento conta più della distanza: 40 km contro la bise si sentono nelle cosce. Scegli il senso di marcia di conseguenza e leggi il nostro articolo sulla <a href="{blog:bise-leman}">bise sul Lemano</a>.',
          'Le mattine sono ancora fresche: una giacca antivento non pesa nulla.',
          'Gli orari dei battelli sono ridotti a inizio stagione: verificali se conti di rientrare via lago.',
          'Voglia di un tuffo? In primavera l’acqua è ancora fredda: leggi prima <a href="{blog:choc-thermique-eau-froide}">cosa provoca lo shock da freddo</a>.',
        )],
      ],
    },
  }),
  A('pique-nique-barbecue-bord-du-lac', 'guide-familles', [
    'Illustration à la gouache : place de jeux en bois et plage de sable au bord d’un lac, un seau jaune et une pelle au premier plan',
    'Gouache illustration: wooden playground and sandy beach by a lake, a yellow bucket and a spade in the foreground',
    'Gouache-Illustration: Holzspielplatz und Sandstrand an einem See, ein gelber Eimer und eine Schaufel im Vordergrund',
    'Illustrazione a guazzo: parco giochi in legno e spiaggia di sabbia in riva a un lago, un secchiello giallo e una paletta in primo piano',
  ], [GE_GRILL, GE_PERLE, GE_GRANGE, GE_EV, VD_FEU, VD_LEVEE, LS, ZH_STADT, ZH_GRILL, ZH_2009, ZH_2011, LU_UF, LU_STADT], {
    fr: {
      titre: 'Barbecue au bord du lac : où griller à Genève, Lausanne, Zurich, Lucerne',
      h1: 'Pique-nique et barbecue au bord du lac : ce qui est autorisé, ville par ville',
      desc: 'Grills fixes de la Perle du Lac à Genève, grils électriques gratuits à Zurich et Lucerne, règles vaudoises : où et comment griller au bord du lac.',
      bref: 'Le pique-nique est presque partout bienvenu ; le <strong>barbecue, lui, dépend de la commune</strong>. À Genève, on grille <strong>seulement sur les grills fixes</strong> de la Perle du Lac et de La Grange (de juin à septembre) ; à Zurich et à Lucerne, des <strong>grils électriques gratuits</strong> attendent au bord du lac. En période sèche, une <strong>interdiction des feux</strong> peut tout suspendre, grills fixes compris.',
      s: [
        ['La règle de base : le sandwich passe partout, le feu non', P(
          'Une nappe, du pain, du fromage et une vue sur le lac : personne ne viendra te chercher des noises pour ça, du moment que tu repars avec tes déchets. Le barbecue, c’est autre chose. Chaque commune fixe ses règles dans ses parcs, et le canton peut ajouter une interdiction des feux en période sèche.',
          'Réflexe simple : cherche un <strong>grill fixe</strong> ou un <strong>gril électrique</strong> installé par la commune. C’est presque toujours là que c’est autorisé, et c’est ce que plusieurs villes demandent explicitement. Zurich le résume bien : le feu ouvert n’y est en principe pas permis, sauf aux emplacements prévus.',
        )],
        ['Genève : deux espaces de grillades, et c’est tout', P(
          'La Ville de Genève a aménagé un <strong>espace de grillades au bord de l’eau, entre les parcs de la Perle du Lac et Barton</strong>, et un autre au <strong>parc La Grange</strong>, près des vestiges de la villa romaine, en amont de la scène Ella Fitzgerald. Ils sont à disposition <strong>de juin à septembre</strong>. Ailleurs dans les parcs, les grillades sont <strong>interdites</strong>, sauf lors de certaines manifestations de la Ville.',
          'Les consignes sont claires : utiliser <strong>exclusivement les grills fixes</strong>, les partager avec les autres et limiter bruit et fumée. Lors des fortes chaleurs, la Ville peut interdire les grillades dans l’espace public, <strong>y compris dans ces deux espaces</strong> : regarde sa page avant de charger la glacière. Et à la <strong>plage publique des Eaux-Vives</strong>, l’État de Genève indique que barbecues et feux sont interdits sur tout le site.',
        )],
        ['Lausanne et le canton de Vaud : regarde le bulletin du jour', P(
          'À Lausanne, l’usage des <strong>grills jetables sur les pelouses et le mobilier est interdit</strong>, et la Ville demande d’utiliser de préférence les grills déjà installés. Le camping et les bivouacs sont interdits dans les parcs.',
          'Par-dessus s’ajoute le canton : le 9 juillet 2026, une décision vaudoise a interdit les barbecues à <strong>charbon ou à bois</strong> dans l’espace public, sauf aux <strong>emplacements fixes désignés par les communes</strong>, tout en laissant le gaz et l’électrique sous conditions de sécurité. Cette interdiction a ensuite été levée. Ce genre de mesure peut revenir lors d’un été sec, et nous ne savons pas ce qu’il en sera en 2027 : vérifie le site de l’État de Vaud avant de partir.',
        )],
        ['Zurich : les grils électriques au bord du lac', P(
          'La Ville de Zurich a installé des <strong>grils électriques publics</strong>, dont celui du <strong>Zürichhorn</strong>, mis en service en 2009 pour canaliser les grillades dans les parcs du lac et ménager les pelouses. La Ville en signale aujourd’hui un au Zürichhorn (arrondissement 8) et un sur l’aire Savera (arrondissement 2) ; le ZVV cite aussi le centre de quartier de <strong>Wollishofen</strong>, avec un gril électrique au bord du lac. Ils sont gratuits, d’après le guide Famigros.',
          'Pour le feu de bois, le ZVV mentionne entre autres les foyers de la <strong>Werdinsel</strong> (sans infrastructure) et du Hasenrain. En 2011 déjà, la Ville demandait d’utiliser les installations fixes, ou des grils sur pieds hauts tenus à au moins 30 cm de la pelouse. Les interdictions de feu temporaires s’appliquent à tous : consulte stadt-zuerich.ch avant de sortir les saucisses.',
        )],
        ['Lucerne : l’Ufschötti, terrain de grillades', P(
          'Sur l’<strong>Ufschötti</strong>, la grande pelouse au bord du lac, les grillades sont <strong>autorisées</strong> sur toute la zone de loisirs, à condition de ne pas poser la grille directement sur le gazon. Depuis mai 2022, une <strong>station de gril électrique gratuite</strong> y est ouverte à tous ; d’abord projet pilote, elle a été maintenue grâce aux retours positifs, selon la Ville.',
          'La Ville demande de <strong>renoncer aux grils jetables</strong> et d’utiliser plutôt le gril électrique, par égard pour les voisins et l’environnement. Nous n’avons pas pu vérifier qu’il fonctionnera au printemps 2027 : les panneaux sur place font foi.',
        )],
        ['Le bon pique-nique de printemps', UL(
          'Repars avec tout : déchets, cendres froides, bouteilles. Les cendres chaudes ne vont jamais dans une poubelle.',
          'Jamais de grill jetable posé à même l’herbe : c’est interdit à Lausanne, déconseillé à Lucerne et ça brûle la pelouse partout.',
          'Les grils électriques et les grills fixes se partagent : arrive avec ta grille propre ou ta feuille d’alu, et laisse la place nette.',
          'Au printemps, la bise peut transformer un joli coin en courant d’air : un coin abrité vaut mieux qu’une vue parfaite. Pour comprendre ce vent, lis <a href="{blog:vents-du-leman}">les vents du Léman</a>.',
          'Pour une sortie avec les enfants, notre <a href="{blog:plages-familles-leman}">guide des plages en famille</a> donne des idées.',
        )],
      ],
    },
    en: {
      titre: 'Lakeside barbecue: where to grill in Geneva, Lausanne, Zurich, Lucerne',
      h1: 'Picnics and barbecues by the lake: what is allowed, city by city',
      desc: 'Fixed grills at Perle du Lac in Geneva, free electric grills in Zurich and Lucerne, Vaud fire rules: where and how to barbecue by the lake.',
      bref: 'Picnics are welcome almost everywhere; <strong>barbecues depend on the town</strong>. In Geneva you may grill <strong>only on the fixed grills</strong> at Perle du Lac and La Grange (June to September); in Zurich and Lucerne <strong>free electric grills</strong> wait by the water. In dry spells, a <strong>fire ban</strong> can switch everything off, fixed grills included.',
      s: [
        ['The ground rule: sandwiches go anywhere, fire does not', P(
          'A blanket, bread, cheese and a lake view: nobody will bother you, as long as you take your rubbish home. Barbecues are another matter. Each town sets the rules for its parks, and the canton can add a fire ban when it is dry.',
          'Simple habit: look for a <strong>fixed grill</strong> or an <strong>electric grill</strong> put in by the town. That is nearly always where it is allowed, and several cities ask for exactly that. Zurich sums it up: open fires are not allowed in principle, except at designated spots.',
        )],
        ['Geneva: two barbecue areas, and that is it', P(
          'The City of Geneva has set up a <strong>lakeside barbecue area between the Perle du Lac and Barton parks</strong>, and another in <strong>La Grange park</strong>, near the Roman villa remains, upstream of the Ella Fitzgerald stage. Both are open <strong>from June to September</strong>. Everywhere else in the parks, barbecues are <strong>banned</strong>, except at some city events.',
          'The rules are clear: use <strong>only the fixed grills</strong>, share them and keep noise and smoke down. In heatwaves the city can ban grilling in public spaces, <strong>these two areas included</strong>, so check its page before packing the cool box. At the <strong>Eaux-Vives public beach</strong>, the canton says barbecues and fires are banned on the whole site.',
        )],
        ['Lausanne and Vaud: check the day’s notice', P(
          'In Lausanne, <strong>disposable grills on lawns and park furniture are banned</strong>, and the city asks you to use the grills already in place. Camping and bivouacs are not allowed in the parks.',
          'The canton adds its own layer. On 9 July 2026, a Vaud decision banned <strong>charcoal and wood</strong> barbecues in public spaces, except at <strong>fixed spots designated by the towns</strong>, while gas and electric grills stayed allowed under safety conditions. The ban was later lifted. Such measures can return in a dry summer, and we do not know what 2027 will bring: check the Vaud website before you go.',
        )],
        ['Zurich: electric grills by the lake', P(
          'Zurich has put in <strong>public electric grills</strong>, including the one at <strong>Zürichhorn</strong>, opened in 2009 to steer barbecues in the lakeside parks into gentler channels and spare the lawns. The city currently lists one at Zürichhorn (district 8) and one on the Savera site (district 2); the ZVV also mentions the <strong>Wollishofen</strong> community centre, with an electric grill by the lake. According to the Famigros guide, they are free.',
          'For a wood fire, the ZVV lists spots such as <strong>Werdinsel</strong> (no facilities) and Hasenrain. Back in 2011 the city asked people to use fixed facilities, or grills on tall legs at least 30 cm above the grass. Temporary fire bans apply to everyone: check stadt-zuerich.ch before the sausages come out.',
        )],
        ['Lucerne: Ufschötti, the barbecue lawn', P(
          'On the <strong>Ufschötti</strong>, the big lakeside lawn, grilling is <strong>allowed</strong> across the leisure area, as long as the grill does not sit directly on the grass. Since May 2022 a <strong>free electric grill station</strong> has been open to all; it began as a pilot and was kept thanks to positive feedback, the city says.',
          'The city asks you to <strong>skip disposable grills</strong> and use the electric one instead, out of respect for neighbours and the environment. We could not confirm it will be running in spring 2027: the signs on site have the last word.',
        )],
        ['A good spring picnic', UL(
          'Take everything home: rubbish, cold ashes, bottles. Hot ashes never go in a bin.',
          'Never put a disposable grill straight on the grass: banned in Lausanne, discouraged in Lucerne, and it scorches lawns everywhere.',
          'Fixed and electric grills are shared: bring a clean grate or some foil, and leave the place tidy.',
          'In spring the bise can turn a pretty spot into a wind tunnel: shelter beats the perfect view. To understand that wind, read <a href="{blog:vents-du-leman}">the winds of Lake Geneva</a>.',
          'Out with kids? Our <a href="{blog:plages-familles-leman}">family beach guide</a> has ideas.',
        )],
      ],
    },
    de: {
      titre: 'Grillieren am See: wo in Genf, Lausanne, Zürich und Luzern',
      h1: 'Picknick und Grillieren am See: was erlaubt ist, Stadt für Stadt',
      desc: 'Feste Grills an der Perle du Lac in Genf, Gratis-Elektrogrills in Zürich und Luzern, Waadtländer Feuerregeln: wo und wie du am See grillierst.',
      bref: 'Picknicken ist fast überall willkommen; <strong>Grillieren hängt von der Gemeinde ab</strong>. In Genf nur an den <strong>festen Grills</strong> der Perle du Lac und von La Grange (Juni bis September); in Zürich und Luzern stehen <strong>Gratis-Elektrogrills</strong> am See. Bei Trockenheit kann ein <strong>Feuerverbot</strong> alles stoppen, feste Grills inklusive.',
      s: [
        ['Grundregel: Sandwich geht überall, Feuer nicht', P(
          'Decke, Brot, Käse und Seesicht: Da sagt niemand etwas, solange du deinen Abfall wieder mitnimmst. Grillieren ist etwas anderes. Jede Gemeinde regelt ihre Parks selbst, und der Kanton kann bei Trockenheit ein Feuerverbot erlassen.',
          'Einfacher Reflex: Such einen <strong>fest installierten Grill</strong> oder einen <strong>Elektrogrill</strong> der Gemeinde. Dort ist es fast immer erlaubt, und mehrere Städte verlangen genau das. Zürich bringt es auf den Punkt: Offenes Feuer ist grundsätzlich nicht erlaubt, ausser an den dafür vorgesehenen Grillstellen.',
        )],
        ['Genf: zwei Grillplätze, sonst nichts', P(
          'Die Stadt Genf hat einen <strong>Grillplatz direkt am Wasser zwischen den Parks Perle du Lac und Barton</strong> eingerichtet, dazu einen im <strong>Parc La Grange</strong>, bei den Resten der römischen Villa oberhalb der Bühne Ella Fitzgerald. Beide stehen <strong>von Juni bis September</strong> zur Verfügung. Sonst ist Grillieren in den Parks <strong>verboten</strong>, ausser an gewissen städtischen Anlässen.',
          'Die Regeln sind klar: <strong>nur die festen Grills</strong> benutzen, sie teilen und Lärm und Rauch begrenzen. Bei grosser Hitze kann die Stadt das Grillieren im öffentlichen Raum verbieten, <strong>auch auf diesen beiden Plätzen</strong>: vor dem Einpacken der Kühlbox ihre Seite anschauen. Am <strong>öffentlichen Strand Eaux-Vives</strong> sind Grills und Feuer laut Kanton auf dem ganzen Gelände verboten.',
        )],
        ['Lausanne und die Waadt: Tagesmeldung prüfen', P(
          'In Lausanne sind <strong>Einweggrills auf Rasen und Parkmobiliar verboten</strong>, und die Stadt bittet, die vorhandenen Grills zu nutzen. Campieren und Biwakieren ist in den Parks verboten.',
          'Dazu kommt der Kanton: Am 9. Juli 2026 verbot ein Waadtländer Entscheid <strong>Holz- und Kohlegrills</strong> im öffentlichen Raum, ausser an <strong>festen, von den Gemeinden bezeichneten Plätzen</strong>; Gas- und Elektrogrills blieben unter Sicherheitsauflagen erlaubt. Das Verbot wurde später aufgehoben. Solche Massnahmen können in einem trockenen Sommer wiederkommen, und was 2027 gilt, wissen wir nicht: vorher die Website des Kantons Waadt prüfen.',
        )],
        ['Zürich: Elektrogrills am See', P(
          'Die Stadt Zürich hat <strong>öffentliche Elektrogrills</strong> aufgestellt, darunter jenen am <strong>Zürichhorn</strong>, 2009 in Betrieb genommen, um das Grillieren in den Seeanlagen in verträglichere Bahnen zu lenken und die Wiesen zu schonen. Heute nennt die Stadt je einen im Kreis 8 (Zürichhorn) und im Kreis 2 (Savera-Areal); der ZVV erwähnt zudem das GZ <strong>Wollishofen</strong> mit Elektrogrill am See. Laut Famigros-Ausflugsführer sind sie gratis.',
          'Für Holzfeuer nennt der ZVV unter anderem die Grillstellen auf der <strong>Werdinsel</strong> (ohne Infrastruktur) und den Hasenrain. Schon 2011 bat die Stadt, feste Anlagen zu nutzen oder Grills auf hohen Beinen mit mindestens 30 cm Abstand zum Rasen. Temporäre Feuerverbote gelten für alle: vor dem Bräteln auf stadt-zuerich.ch nachschauen.',
        )],
        ['Luzern: die Ufschötti, Grillwiese am See', P(
          'Auf der <strong>Ufschötti</strong>, der grossen Liegewiese am See, ist Grillieren auf der ganzen Freizeitzone <strong>erlaubt</strong>, sofern die Grillschale nicht direkt auf dem Rasen steht. Seit Mai 2022 gibt es eine <strong>Gratis-Elektrogrillstation</strong> für alle; als Pilotprojekt gestartet, wurde sie laut Stadt dank positiver Rückmeldungen weitergeführt.',
          'Die Stadt bittet, auf <strong>Einweggrills zu verzichten</strong> und den Elektrogrill zu nutzen, aus Rücksicht auf Anwohnende und Umwelt. Ob er im Frühling 2027 läuft, konnten wir nicht prüfen: Massgebend sind die Tafeln vor Ort.',
        )],
        ['Das gute Frühlingspicknick', UL(
          'Alles wieder mitnehmen: Abfall, kalte Asche, Flaschen. Heisse Asche gehört nie in einen Abfalleimer.',
          'Nie einen Einweggrill direkt aufs Gras: in Lausanne verboten, in Luzern unerwünscht, und überall gibt es Brandflecken.',
          'Feste und Elektrogrills werden geteilt: sauberen Rost oder Alufolie mitbringen und den Platz sauber verlassen.',
          'Im Frühling macht die Bise aus einem schönen Plätzchen schnell einen Durchzug: Windschutz schlägt Aussicht. Mehr dazu in <a href="{blog:vents-du-leman}">die Winde am Genfersee</a>.',
          'Mit Kindern unterwegs? Unser <a href="{blog:plages-familles-leman}">Familienstrand-Guide</a> hat Ideen.',
        )],
      ],
    },
    it: {
      titre: 'Grigliata in riva al lago: dove a Ginevra, Losanna, Zurigo e Lucerna',
      h1: 'Picnic e grigliate in riva al lago: cosa è permesso, città per città',
      desc: 'Griglie fisse alla Perle du Lac di Ginevra, griglie elettriche gratuite a Zurigo e Lucerna, regole vodesi: dove e come fare la grigliata al lago.',
      bref: 'Il picnic è benvenuto quasi ovunque; la <strong>grigliata dipende dal Comune</strong>. A Ginevra si griglia <strong>solo sulle griglie fisse</strong> della Perle du Lac e di La Grange (da giugno a settembre); a Zurigo e Lucerna ci sono <strong>griglie elettriche gratuite</strong> in riva al lago. Quando è secco, un <strong>divieto di fuochi</strong> può fermare tutto, griglie fisse comprese.',
      s: [
        ['La regola di base: il panino va ovunque, il fuoco no', P(
          'Una tovaglia, pane, formaggio e vista lago: nessuno ti dirà nulla, purché ti riporti a casa i rifiuti. La grigliata è un’altra storia. Ogni Comune fissa le regole nei suoi parchi, e il Cantone può aggiungere un divieto di fuochi nei periodi secchi.',
          'Riflesso semplice: cerca una <strong>griglia fissa</strong> o una <strong>griglia elettrica</strong> del Comune. È quasi sempre lì che è permesso, ed è proprio ciò che chiedono diverse città. Zurigo lo riassume così: il fuoco libero di principio non è ammesso, salvo nei punti previsti.',
        )],
        ['Ginevra: due aree grill, e basta', P(
          'La Città di Ginevra ha allestito un’<strong>area grill in riva all’acqua, tra i parchi della Perle du Lac e Barton</strong>, e un’altra nel <strong>parco La Grange</strong>, vicino ai resti della villa romana, sopra il palco Ella Fitzgerald. Sono a disposizione <strong>da giugno a settembre</strong>. Altrove nei parchi le grigliate sono <strong>vietate</strong>, salvo durante alcune manifestazioni della Città.',
          'Le regole sono chiare: usare <strong>solo le griglie fisse</strong>, condividerle e limitare rumore e fumo. Con il gran caldo la Città può vietare le grigliate nello spazio pubblico, <strong>anche in queste due aree</strong>: guarda la sua pagina prima di riempire la borsa frigo. Alla <strong>spiaggia pubblica delle Eaux-Vives</strong>, il Cantone indica che griglie e fuochi sono vietati su tutto il sito.',
        )],
        ['Losanna e il Canton Vaud: guarda l’avviso del giorno', P(
          'A Losanna le <strong>griglie usa e getta su prati e arredo urbano sono vietate</strong>, e la Città chiede di usare le griglie già installate. Campeggio e bivacchi nei parchi sono vietati.',
          'Poi c’è il Cantone: il 9 luglio 2026 una decisione vodese ha vietato le grigliate a <strong>carbone o legna</strong> nello spazio pubblico, salvo nei <strong>punti fissi designati dai Comuni</strong>, lasciando gas ed elettrico a determinate condizioni di sicurezza. Il divieto è poi stato revocato. Misure simili possono tornare in un’estate secca, e non sappiamo cosa succederà nel 2027: controlla il sito del Canton Vaud prima di partire.',
        )],
        ['Zurigo: le griglie elettriche sul lago', P(
          'La Città di Zurigo ha installato <strong>griglie elettriche pubbliche</strong>, tra cui quella dello <strong>Zürichhorn</strong>, in funzione dal 2009 per incanalare le grigliate nei parchi del lago e risparmiare i prati. Oggi la Città ne indica una allo Zürichhorn (circondario 8) e una sull’area Savera (circondario 2); lo ZVV cita anche il centro di quartiere di <strong>Wollishofen</strong>, con una griglia elettrica in riva al lago. Secondo la guida Famigros sono gratuite.',
          'Per il fuoco a legna, lo ZVV segnala tra l’altro i focolari della <strong>Werdinsel</strong> (senza infrastrutture) e dell’Hasenrain. Già nel 2011 la Città chiedeva di usare gli impianti fissi o griglie su gambe alte, ad almeno 30 cm dal prato. I divieti temporanei di fuochi valgono per tutti: guarda stadt-zuerich.ch prima di tirare fuori le salsicce.',
        )],
        ['Lucerna: l’Ufschötti, il prato delle grigliate', P(
          'Sull’<strong>Ufschötti</strong>, il grande prato in riva al lago, grigliare è <strong>permesso</strong> su tutta la zona di svago, a patto di non appoggiare la griglia direttamente sull’erba. Da maggio 2022 c’è una <strong>stazione di griglie elettriche gratuita</strong> aperta a tutti; nata come progetto pilota, è stata mantenuta grazie ai riscontri positivi, dice la Città.',
          'La Città chiede di <strong>rinunciare alle griglie usa e getta</strong> e di usare quella elettrica, per rispetto dei vicini e dell’ambiente. Non abbiamo potuto verificare che funzioni nella primavera 2027: fanno stato i cartelli sul posto.',
        )],
        ['Il buon picnic di primavera', UL(
          'Riporta tutto: rifiuti, cenere fredda, bottiglie. La cenere calda non va mai nel cestino.',
          'Mai una griglia usa e getta direttamente sull’erba: vietata a Losanna, sconsigliata a Lucerna, e brucia il prato ovunque.',
          'Griglie fisse ed elettriche si condividono: porta una griglia pulita o un foglio d’alluminio e lascia il posto in ordine.',
          'In primavera la bise può trasformare un bell’angolo in una corrente d’aria: meglio un posto riparato che la vista perfetta. Per capire questo vento leggi <a href="{blog:vents-du-leman}">i venti del Lemano</a>.',
          'Con i bambini? La nostra <a href="{blog:plages-familles-leman}">guida alle spiagge per famiglie</a> ha delle idee.',
        )],
      ],
    },
  }),
  A('kayak-printemps-eau-froide', 'act-kayak', [
    'Illustration à la gouache : deux kayaks, un jaune et un bleu-vert, posés sur une grève de galets au bord d’un lac calme',
    'Gouache illustration: two kayaks, one yellow and one teal, resting on a pebble shore by a calm lake',
    'Gouache-Illustration: zwei Kajaks, ein gelbes und ein blaugrünes, am Kiesufer eines ruhigen Sees',
    'Illustrazione a guazzo: due kayak, uno giallo e uno verde-azzurro, appoggiati su una riva di ciottoli di un lago calmo',
  ], [BPA_SPORTS, BPA_KANU, BPA_FLOT, SSS_RIV, TG_PADDEL, ZH_AUSR, SWISSCANOE], {
    fr: {
      titre: 'Kayak au printemps : sécurité en eau froide sur les lacs suisses',
      h1: 'Kayak au printemps : les premières sorties sur un lac encore froid',
      desc: 'Gilet porté, néoprène, rester près du bord, ne pas partir seul, règle des 300 m : les conseils du bpa et de la SSS pour le kayak au printemps.',
      bref: 'Au printemps, l’air est doux mais <strong>l’eau du lac reste froide</strong> : le vrai risque, c’est de chavirer loin du bord. <strong>Porte ton gilet</strong> (pas juste à bord), habille-toi pour l’eau et non pour l’air, <strong>reste près de la rive</strong>, ne pars pas seul et regarde le vent avant de partir. Au-delà de <strong>300 m de la rive</strong>, une aide à la flottabilité est exigée à bord.',
      s: [
        ['Le piège du printemps : l’air chaud, l’eau froide', P(
          'Avril, un soleil franc, 18 degrés sur la terrasse : tout pousse à ressortir le kayak. Sauf que le lac, lui, n’a pas suivi. Après l’hiver, l’eau des grands lacs se réchauffe lentement, et un dessalage (le chavirage, en jargon de pagayeur) qui serait une rigolade en août devient une affaire sérieuse.',
          'Le bpa le rappelle : une chute dans une eau très froide peut provoquer un choc thermique et réduire très vite les capacités physiques. Ce qui se passe dans le corps, nous l’avons expliqué dans <a href="{blog:choc-thermique-eau-froide}">choc thermique : les 90 premières secondes</a> et <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">crampes et hypothermie</a>. Retiens l’idée : dans l’eau froide, on perd vite ses moyens, même bon nageur.',
          'Pas de quoi renoncer pour autant : une première sortie bien préparée, sur un lac lisse au petit matin, reste un des plus beaux moments de l’année. Il suffit de prévoir chaque sortie comme si tu allais finir dedans.',
        )],
        ['Ce que dit la loi : la règle des 300 m', P(
          'Sur les lacs suisses, on distingue une <strong>zone riveraine intérieure</strong> (jusqu’à 150 m du bord) et une <strong>zone riveraine extérieure</strong> (de 150 à 300 m), comme le rappelle le canton de Zurich. Les petits bateaux comme le kayak doivent avoir à bord, <strong>au-delà de 300 m de la rive</strong>, un moyen de sauvetage homologué, au minimum une <strong>aide à la flottabilité de 50 N</strong>, selon la police thurgovienne ; la police argovienne cite le même seuil. En deçà, la loi ne l’exige pas, mais les polices cantonales recommandent de le porter.',
          'Sur le <strong>lac de Constance</strong>, c’est le règlement international de la navigation du Bodensee qui s’applique, et il est plus strict : renseigne-toi avant de partir. La fédération <strong>Swiss Canoe</strong> résume ces règles dans son document « Rechtliches im Paddelsport ». Et en rivière, la SSS demande aux canoéistes de porter un gilet.',
        )],
        ['Le gilet : sur toi, pas sous le siège', P(
          'La loi dit « à bord » ; l’eau froide dit « sur toi ». Le <strong>bpa</strong> rappelle que gilets de sauvetage et aides à la flottabilité limitent les dégâts en situation dangereuse, et recommande d’en porter un pour toute sortie en paddle, sans distinction de distance. Une aide à la flottabilité n’est pas un gilet de sauvetage : elle t’aide à flotter, mais il faut savoir nager.',
          'Choisis-la à ta taille, sangles serrées : une aide trop lâche remonte sous le menton une fois dans l’eau. Et un gilet coincé sous l’élastique du pont ne sert à rien quand le kayak s’est retourné.',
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
          'Une bise qui se lève peut te pousser au large et lever des vagues en quelques minutes. Regarde la prévision avant de partir, choisis une rive à l’abri du vent dominant, et prévois de rentrer face au vent plutôt que de te faire porter à l’aller. Les feux à éclipses au bord des lacs signalent les avis de vent fort et de tempête : notre article sur <a href="{blog:feux-de-tempete-leman}">les feux de tempête</a> explique leurs rythmes. Quand ils clignotent, on reste au bord.',
        )],
        ['Louer pour la première sortie', P(
          'Pas encore de kayak ? Les loueurs ouvrent souvent au printemps et prêtent gilet et conseils. Notre liste de <a href="{blog:kayak-lacs-suisses}">14 adresses pour louer un kayak sur les lacs suisses</a> est un bon départ ; vérifie les dates d’ouverture sur leur site. Enfin, si tu as un souci de santé (cœur, tension, asthme), demande l’avis de ton médecin avant de te frotter à l’eau froide : rien ici ne remplace un conseil médical.',
        )],
      ],
    },
    en: {
      titre: 'Kayaking in spring: cold-water safety on Swiss lakes',
      h1: 'Kayaking in spring: first outings on a lake that is still cold',
      desc: 'Wear the buoyancy aid, neoprene, stay near the shore, do not go alone, the 300 m rule: bpa and SLRG advice for spring kayaking.',
      bref: 'In spring the air is mild but <strong>the lake is still cold</strong>: the real risk is capsizing far from shore. <strong>Wear your buoyancy aid</strong> (not just carry it), dress for the water, not the air, <strong>stay near the shore</strong>, do not go alone and check the wind first. Beyond <strong>300 m from shore</strong>, a buoyancy aid on board is required by law.',
      s: [
        ['The spring trap: warm air, cold water', P(
          'April, bright sun, 18 degrees on the terrace: everything says get the kayak out. Except the lake has not caught up. After winter the big lakes warm slowly, and a capsize that would be a laugh in August becomes serious business.',
          'The bpa puts it plainly: falling into very cold water can cause cold shock and quickly reduce your physical abilities. We explain what happens in the body in <a href="{blog:choc-thermique-eau-froide}">cold shock: the first 90 seconds</a> and <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">cramps and hypothermia</a>. The takeaway: in cold water even good swimmers lose their means fast.',
          'No reason to stay home, though. A well-prepared first outing on a glassy lake at dawn is one of the best moments of the year. Just plan every trip as if you will end up in the water.',
        )],
        ['What the law says: the 300 m rule', P(
          'Swiss lakes have an <strong>inner shore zone</strong> (up to 150 m out) and an <strong>outer shore zone</strong> (150 to 300 m), as the canton of Zurich explains. <strong>Beyond 300 m from shore</strong>, small craft such as kayaks must carry an approved rescue device, at least a <strong>50 N buoyancy aid</strong>, according to Thurgau cantonal police; Aargau police give the same threshold. Closer in, the law does not require one, but cantonal police recommend wearing it anyway.',
          'On <strong>Lake Constance</strong> the international Bodensee shipping rules apply and they are stricter, so check before you go. The national federation <strong>Swiss Canoe</strong> summarises the rules in its “Rechtliches im Paddelsport” paper. And on rivers, the SLRG asks canoeists to wear a buoyancy aid.',
        )],
        ['The buoyancy aid: on you, not under the seat', P(
          'The law says “on board”; cold water says “on you”. The <strong>bpa</strong> notes that lifejackets and buoyancy aids limit the damage when things go wrong, and recommends wearing one on every paddleboard outing, whatever the distance. A buoyancy aid is not a lifejacket: it helps you float, but you need to be able to swim.',
          'Get the right size and cinch the straps: a loose one rides up to your chin in the water. And one tucked under the deck lines is no help once the kayak has flipped.',
        )],
        ['Dress for the water, not the air', P(
          'Careful paddlers sum it up in one line: dress for an unplanned swim. That means a wetsuit or neoprene layers, clothing that stays warm when wet, and no cotton. Our article on <a href="{blog:neoprene-bain-d-hiver}">neoprene</a> covers the options.',
        ), UL(
          'A hat or hood if the air is chilly',
          'Neoprene booties so you can launch without freezing your feet',
          'A dry bag with a dry layer and a hot drink for afterwards',
          'A phone in a waterproof pouch, clipped to you, not to the boat',
        )],
        ['Stay near the shore and do not go alone', P(
          'In spring, hug the shoreline. Capsize 50 m out and you are on land quickly; 1 km out is another story. The lakes are quiet early in the season, so few people will see you or be able to help.',
          'Paddle in pairs, or at the very least tell someone where you are going and when you will be back. Practise getting back into your kayak in shallow water in summer, before you need it in April.',
        )],
        ['Wind: the first thing to check', P(
          'A rising bise can push you offshore and build waves within minutes. Check the forecast, pick a shore sheltered from the prevailing wind, and plan to paddle home into the wind rather than be blown out. Flashing lights on the lakeshores signal strong-wind and storm warnings; our piece on <a href="{blog:feux-de-tempete-leman}">storm warning lights</a> explains their rhythms. When they flash, stay ashore.',
        )],
        ['Rent for your first outing', P(
          'No kayak yet? Rental places often open in spring and lend buoyancy aids and advice. Our list of <a href="{blog:kayak-lacs-suisses}">14 places to rent a kayak on Swiss lakes</a> is a good start; check opening dates on their sites. And if you have a health issue (heart, blood pressure, asthma), ask your doctor before taking on cold water: nothing here replaces medical advice.',
        )],
      ],
    },
    de: {
      titre: 'Kajak im Frühling: Sicherheit im kalten Wasser auf Schweizer Seen',
      h1: 'Kajak im Frühling: die ersten Ausfahrten auf einem noch kalten See',
      desc: 'Weste tragen, Neopren, nah am Ufer bleiben, nicht allein los, 300-m-Regel: die Tipps von BFU und SLRG fürs Kajakfahren im Frühling.',
      bref: 'Im Frühling ist die Luft mild, aber <strong>der See noch kalt</strong>: Das echte Risiko ist das Kentern weit vom Ufer. <strong>Trag deine Weste</strong> (nicht nur an Bord), zieh dich fürs Wasser an statt für die Luft, <strong>bleib in Ufernähe</strong>, geh nicht allein und prüfe vorher den Wind. Ab <strong>300 m vom Ufer</strong> ist eine Schwimmhilfe an Bord Pflicht.',
      s: [
        ['Die Frühlingsfalle: warme Luft, kaltes Wasser', P(
          'April, strahlende Sonne, 18 Grad auf der Terrasse: Alles ruft nach dem Kajak. Nur hat der See nicht mitgezogen. Nach dem Winter erwärmen sich die grossen Seen langsam, und ein Kentern, das im August ein Spass wäre, wird zur ernsten Sache.',
          'Die BFU hält fest: Ein Sturz in sehr kaltes Wasser kann einen Kälteschock auslösen und die körperlichen Fähigkeiten rasch einschränken. Was dabei im Körper passiert, erklären wir in <a href="{blog:choc-thermique-eau-froide}">Kälteschock: die ersten 90 Sekunden</a> und <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">Krämpfe und Unterkühlung</a>. Kurz: Im kalten Wasser verliert man schnell die Kontrolle, auch als guter Schwimmer.',
          'Darum musst du nicht zu Hause bleiben. Eine gut vorbereitete erste Ausfahrt auf spiegelglattem See am frühen Morgen gehört zum Schönsten des Jahres. Plane einfach jede Tour so, als würdest du im Wasser landen.',
        )],
        ['Was das Gesetz sagt: die 300-m-Regel', P(
          'Auf Schweizer Seen gibt es eine <strong>innere Uferzone</strong> (bis 150 m) und eine <strong>äussere Uferzone</strong> (150 bis 300 m), wie der Kanton Zürich erklärt. <strong>Ausserhalb von 300 m</strong> müssen kleine Boote wie Kajaks laut Kantonspolizei Thurgau ein zugelassenes Rettungsmittel mitführen, mindestens eine <strong>Schwimmhilfe mit 50 N</strong>; die Kantonspolizei Aargau nennt dieselbe Grenze. Näher am Ufer verlangt das Gesetz keine, die Polizei empfiehlt sie trotzdem.',
          'Auf dem <strong>Bodensee</strong> gilt die Bodensee-Schifffahrtsordnung, und die ist strenger: vorher informieren. Der Verband <strong>Swiss Canoe</strong> fasst die Regeln im Papier «Rechtliches im Paddelsport» zusammen. Und auf Flüssen verlangt die SLRG von Kanuten eine Weste.',
        )],
        ['Die Weste: am Körper, nicht unter dem Sitz', P(
          'Das Gesetz sagt «an Bord», das kalte Wasser sagt «am Körper». Die <strong>BFU</strong> erinnert daran, dass Rettungswesten und Schwimmhilfen in gefährlichen Situationen Schlimmeres verhindern, und empfiehlt fürs Stand-up-Paddeln bei jeder Ausfahrt eine Weste, unabhängig von der Distanz. Eine Schwimmhilfe ist keine Rettungsweste: Sie hilft beim Schwimmen, schwimmen können musst du trotzdem.',
          'Wähle die richtige Grösse und zieh die Gurte an: Eine lose Weste rutscht im Wasser bis unters Kinn. Und eine unter die Deckleinen geklemmte Weste nützt nichts mehr, wenn das Kajak gekentert ist.',
        )],
        ['Fürs Wasser anziehen, nicht für die Luft', P(
          'Vorsichtige Paddler sagen es in einem Satz: Zieh dich für ein unfreiwilliges Bad an. Also Neoprenanzug oder Neoprenkleidung, Schichten, die nass warm halten, und keine Baumwolle. Unser Artikel über <a href="{blog:neoprene-bain-d-hiver}">Neopren</a> zeigt die Optionen.',
        ), UL(
          'Mütze oder Kopfhaube, wenn die Luft frisch ist',
          'Neoprenschuhe, damit die Füsse beim Einsteigen nicht frieren',
          'Ein Trockensack mit trockener Schicht und einem heissen Getränk für danach',
          'Das Handy in einer wasserdichten Hülle, an dir befestigt, nicht am Boot',
        )],
        ['Nah am Ufer bleiben und nicht allein gehen', P(
          'Im Frühling dem Ufer entlang paddeln. Kenterst du 50 m vom Ufer, bist du schnell an Land; bei 1 km ist das eine andere Geschichte. Zu Saisonbeginn ist auf den Seen wenig los, also sieht dich kaum jemand.',
          'Paddle zu zweit oder sag wenigstens jemandem, wohin du fährst und wann du zurück bist. Und üb im Sommer im seichten Wasser den Wiedereinstieg, bevor du ihn im April brauchst.',
        )],
        ['Der Wind: der erste Check', P(
          'Eine aufkommende Bise kann dich in Minuten auf den See hinaustreiben und Wellen aufbauen. Prüf die Prognose, wähl ein Ufer im Windschatten und plane die Rückfahrt gegen den Wind statt dich hinaustragen zu lassen. Die Sturmwarnleuchten an den Seeufern blinken bei Starkwind- und Sturmwarnung; unser Artikel über <a href="{blog:feux-de-tempete-leman}">die Sturmwarnung</a> erklärt die Rhythmen. Blinken sie, bleibst du an Land.',
        )],
        ['Für den Anfang mieten', P(
          'Noch kein Kajak? Vermieter öffnen oft im Frühling und leihen Weste und Tipps gleich mit. Unsere Liste mit <a href="{blog:kayak-lacs-suisses}">14 Adressen für Kajakmiete auf Schweizer Seen</a> ist ein guter Start; Öffnungsdaten auf deren Websites prüfen. Und hast du gesundheitliche Probleme (Herz, Blutdruck, Asthma), frag deine Ärztin oder deinen Arzt, bevor du dich ins kalte Wasser wagst: Nichts hier ersetzt einen medizinischen Rat.',
        )],
      ],
    },
    it: {
      titre: 'Kayak in primavera: sicurezza nell’acqua fredda dei laghi svizzeri',
      h1: 'Kayak in primavera: le prime uscite su un lago ancora freddo',
      desc: 'Giubbotto indossato, neoprene, restare vicino alla riva, non uscire da soli, regola dei 300 m: i consigli di UPI e SSS per il kayak in primavera.',
      bref: 'In primavera l’aria è mite ma <strong>il lago è ancora freddo</strong>: il vero rischio è ribaltarsi lontano dalla riva. <strong>Indossa il giubbotto</strong> (non tenerlo solo a bordo), vestiti per l’acqua e non per l’aria, <strong>resta vicino alla riva</strong>, non uscire da solo e controlla il vento. Oltre <strong>300 m dalla riva</strong> la legge chiede un aiuto al galleggiamento a bordo.',
      s: [
        ['La trappola della primavera: aria calda, acqua fredda', P(
          'Aprile, sole pieno, 18 gradi in terrazza: tutto invita a tirare fuori il kayak. Solo che il lago non si è ancora adeguato. Dopo l’inverno i grandi laghi si scaldano lentamente, e un ribaltamento che ad agosto sarebbe uno scherzo diventa una cosa seria.',
          'L’UPI lo ricorda: una caduta in acqua molto fredda può provocare uno shock da freddo e ridurre in fretta le capacità fisiche. Cosa succede nel corpo lo spieghiamo in <a href="{blog:choc-thermique-eau-froide}">shock da freddo: i primi 90 secondi</a> e <a href="{blog:crampes-hypothermie-sejour-prolonge-eau-froide}">crampi e ipotermia</a>. In sintesi: nell’acqua fredda si perdono presto le forze, anche da buoni nuotatori.',
          'Non è un motivo per rinunciare. Una prima uscita ben preparata, su un lago liscio di primo mattino, è uno dei momenti più belli dell’anno. Basta pianificare ogni uscita come se dovessi finire in acqua.',
        )],
        ['Cosa dice la legge: la regola dei 300 m', P(
          'Sui laghi svizzeri si distinguono una <strong>zona rivierasca interna</strong> (fino a 150 m) e una <strong>zona rivierasca esterna</strong> (da 150 a 300 m), come spiega il Canton Zurigo. <strong>Oltre i 300 m dalla riva</strong>, le piccole imbarcazioni come il kayak devono avere a bordo un mezzo di salvataggio omologato, almeno un <strong>aiuto al galleggiamento da 50 N</strong>, secondo la polizia cantonale turgoviese; quella argoviese indica la stessa soglia. Più vicino alla riva la legge non lo chiede, ma le polizie consigliano comunque di indossarlo.',
          'Sul <strong>lago di Costanza</strong> valgono le norme di navigazione del Bodensee, più severe: informati prima. La federazione <strong>Swiss Canoe</strong> riassume le regole nel documento «Rechtliches im Paddelsport». E sui fiumi la SSS chiede ai canoisti di indossare il giubbotto.',
        )],
        ['Il giubbotto: addosso, non sotto il sedile', P(
          'La legge dice «a bordo», l’acqua fredda dice «addosso». L’<strong>UPI</strong> ricorda che giubbotti di salvataggio e aiuti al galleggiamento limitano i danni nelle situazioni pericolose, e raccomanda di indossarne uno a ogni uscita in SUP, a prescindere dalla distanza. Un aiuto al galleggiamento non è un giubbotto di salvataggio: ti aiuta a galleggiare, ma devi saper nuotare.',
          'Sceglilo della tua taglia e stringi le cinghie: se è largo, in acqua ti sale fino al mento. E un giubbotto infilato sotto gli elastici di coperta non serve a niente quando il kayak si è ribaltato.',
        )],
        ['Vestirsi per l’acqua, non per l’aria', P(
          'I canoisti prudenti lo dicono in una frase: vestiti per un bagno imprevisto. Quindi muta o capi in neoprene, strati che restano caldi anche bagnati, niente cotone. Il nostro articolo sul <a href="{blog:neoprene-bain-d-hiver}">neoprene</a> spiega le opzioni.',
        ), UL(
          'Un berretto o un cappuccio se l’aria è fresca',
          'Calzari in neoprene per imbarcarti senza gelarti i piedi',
          'Una sacca stagna con uno strato asciutto e qualcosa di caldo da bere al rientro',
          'Il telefono in una custodia stagna, legato a te e non alla barca',
        )],
        ['Restare vicino alla riva e non uscire da soli', P(
          'In primavera costeggia la riva. Se ti ribalti a 50 m tocchi terra presto; a 1 km è un’altra storia. A inizio stagione i laghi sono tranquilli, quindi c’è poca gente che possa vederti o aiutarti.',
          'Pagaia in due, o almeno di’ a qualcuno dove vai e quando torni. E allenati in estate a risalire sul kayak in acqua bassa, prima di averne bisogno ad aprile.',
        )],
        ['Il vento: il primo controllo', P(
          'Una bise che si alza può spingerti al largo e sollevare onde in pochi minuti. Guarda la previsione, scegli una riva riparata dal vento dominante e pianifica il rientro controvento invece di farti portare fuori all’andata. Le luci lampeggianti sulle rive segnalano gli avvisi di vento forte e di tempesta; il nostro articolo sulle <a href="{blog:feux-de-tempete-leman}">luci di tempesta</a> spiega i loro ritmi. Quando lampeggiano, si resta a riva.',
        )],
        ['Noleggiare per la prima uscita', P(
          'Niente kayak? I noleggi aprono spesso in primavera e prestano giubbotto e consigli. La nostra lista di <a href="{blog:kayak-lacs-suisses}">14 indirizzi per noleggiare un kayak sui laghi svizzeri</a> è un buon inizio; verifica le date di apertura sui loro siti. E se hai un problema di salute (cuore, pressione, asma), chiedi al tuo medico prima di affrontare l’acqua fredda: niente qui sostituisce un consiglio medico.',
        )],
      ],
    },
  }, true),
  A('vents-de-printemps-regates', 'act-voile', [
    'Illustration à la gouache : un voilier gîté avec trois équipiers et une planche à voile jaune sur un lac clapoteux, collines bleu-vert',
    'Gouache illustration: a heeling sailboat with three crew and a yellow windsurf sail on a choppy lake, teal hills',
    'Gouache-Illustration: ein krängendes Segelboot mit drei Leuten und ein gelbes Windsurfsegel auf bewegtem See, blaugrüne Hügel',
    'Illustrazione a guazzo: una barca a vela sbandata con tre persone e una vela da windsurf gialla su un lago increspato, colline verde-azzurre',
  ], [JS_METEO, BISE100, SNG, TYC, ZYC, HANSA, BOL26, GE_BOL], {
    fr: {
      titre: 'Vents de printemps et premières régates sur les lacs suisses',
      h1: 'Les vents de printemps et les premières régates sur les lacs suisses',
      desc: 'Bise, brise de lac, foehn : les vents du printemps, et les premières régates de la saison au Léman, à Thoune et à Zurich (dates 2027 à confirmer).',
      bref: 'Le printemps alterne <strong>épisodes de bise</strong> parfois musclés, premières <strong>brises thermiques</strong> et coups de <strong>foehn</strong>. Les clubs en profitent pour lancer la saison dès <strong>avril-mai</strong> : régates du mardi à Genève, Osterregatta à Thoune, Frühlingspreis à Zurich. Pour 2027, <strong>dates à confirmer</strong> sur les sites des clubs ; une seule grande date est publiée : le <strong>Mondial Hansa à Sciez, du 1er au 8 mai 2027</strong>.',
      s: [
        ['Un printemps, trois vents', P(
          'Pour un régatier, le printemps est une saison de transition. Les situations de bise, typiques des hautes pressions au nord des Alpes, peuvent encore souffler fort : la presse a relevé des épisodes de bise avec des <strong>rafales proches de 100 km/h</strong> en Suisse romande. Dès que le soleil chauffe les rives, les <strong>brises de lac</strong> apparaissent l’après-midi ; et quand une dépression approche par l’ouest, le <strong>foehn</strong> peut souffler dans les vallées alpines.',
          'Pour aller plus loin : <a href="{blog:bise-noire-bise-claire}">bise noire ou bise claire</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">la brise de lac</a>, <a href="{blog:foehn-suisse-lacs}">le foehn</a> et <a href="{blog:vents-du-leman}">les vents du Léman</a>. La brochure météo de Jeunesse+Sport décrit aussi les situations typiques de l’espace alpin, avec des schémas clairs.',
        )],
        ['Ce que ça change sur l’eau', UL(
          'La <strong>bise</strong> est régulière mais froide, et lève vite un clapot court sur les grands lacs : idéale pour les équipages entraînés, piégeuse pour une première sortie.',
          'La <strong>brise thermique</strong> est plus douce et plus prévisible, mais elle tombe en fin de journée : gare au retour à la pagaie.',
          'Le <strong>foehn</strong> souffle par rafales, souvent irrégulières près des reliefs.',
          'L’eau reste froide : un équipier à l’eau en avril, ce n’est pas août. Voir notre article sur <a href="{blog:choc-thermique-eau-froide}">le choc thermique</a>.',
        )],
        ['Les régates de printemps sur le Léman', P(
          'À la <strong>Société Nautique de Genève</strong>, le calendrier 2026 ouvrait avec les <strong>Régates du Mardi – Coupe de Printemps</strong> du 21 avril au 16 juin, puis un Grand Prix M2 en mai et La double de Mai. C’est un bon repère du rythme de la saison, pas une promesse pour 2027 : <strong>dates 2027 à confirmer</strong> sur le calendrier du club.',
          'La grande date 2027 déjà publiée : le <strong>Championnat du monde Hansa</strong>, des dériveurs légers et accessibles, se tiendra à <strong>Sciez-sur-Léman, côté français, du 1er au 8 mai 2027</strong>. La classe Hansa annonce plus de 200 bateaux et une quarantaine de nations. Beau spectacle depuis la rive, et la preuve que le printemps lémanique attire du monde.',
        )],
        ['Le Bol d’Or, point d’orgue du début d’été', P(
          'Le grand rendez-vous reste le <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or du Léman</a>, organisé par la Société Nautique de Genève sur un parcours de 123 km. La 87e édition a pris le départ le <strong>samedi 6 juin 2026</strong> avec <strong>391 bateaux</strong> ; <strong>Ylliam XII</strong> l’a emportée en 11 h 48. Pour l’édition 2027 : <strong>dates à confirmer</strong> sur le site de la SNG.',
          'Les régates de printemps servent souvent de répétition : réglages, équipages, premiers bords dans la bise. Si tu veux regarder le départ du Bol d’Or, repère dès le printemps les jetées et les quais d’où l’on voit la ligne.',
        )],
        ['À Thoune et à Zurich', P(
          'Au <strong>Thunersee-Yachtclub</strong>, la saison 2026 démarrait fin mars avec un camp d’entraînement J/70, puis l’<strong>Osterregatta</strong> début avril et la <strong>Jungfrautrophy</strong> en mai. Au <strong>Zürcher Yacht Club</strong>, le <strong>Zürcher Frühlingspreis</strong> se courait début mai.',
          'Pour 2027 : <strong>dates à confirmer</strong> sur les calendriers des clubs (Manage2Sail, liens dans les sources).',
        )],
        ['Lire le vent avant de sortir', P(
          'Avant une régate ou une simple sortie, trois réflexes valent toutes les applications : regarder la prévision de la veille et du matin, observer le lac (les risées sombres qui avancent sur l’eau trahissent le vent qui arrive), et repérer les drapeaux sur les ports. Sur les lacs, les <a href="{blog:feux-de-tempete-leman}">feux à éclipses</a> clignotent pour les avis de vent fort et de tempête : quand ils tournent vite, on reste à quai.',
          'Au printemps, le vent change souvent d’humeur dans la journée : une bise matinale peut mollir, une brise d’après-midi se lever puis s’éteindre au coucher du soleil. Les régatiers locaux connaissent ces habitudes par cœur ; si tu débutes, demande-leur au ponton, ils adorent en parler.',
        )],
        ['Regarder ou embarquer', P(
          'Pas besoin d’être régatier pour en profiter : un départ de régate se regarde très bien depuis une jetée, un thermos à la main. Si tu veux passer de l’autre côté, beaucoup de clubs cherchent des équipiers en début de saison, et les écoles de notre liste <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">voile, windsurf et wing foil</a> proposent des cours.',
        )],
      ],
    },
    en: {
      titre: 'Spring winds and the first regattas on Swiss lakes',
      h1: 'Spring winds and the season’s first regattas on Swiss lakes',
      desc: 'Bise, lake breeze, foehn: the spring winds, and the first regattas of the season on Lake Geneva, Thun and Zurich (2027 dates to be confirmed).',
      bref: 'Spring swings between sometimes punchy <strong>bise spells</strong>, the first <strong>thermal breezes</strong> and bursts of <strong>foehn</strong>. Clubs use it to open the season in <strong>April and May</strong>: Tuesday races in Geneva, the Osterregatta in Thun, the Frühlingspreis in Zurich. For 2027, <strong>dates to be confirmed</strong> on club sites; one big date is out: the <strong>Hansa Worlds in Sciez, 1 to 8 May 2027</strong>.',
      s: [
        ['One spring, three winds', P(
          'For racers, spring is a season of transition. Bise situations, typical of high pressure north of the Alps, can still blow hard: the press has reported bise spells with <strong>gusts close to 100 km/h</strong> in French-speaking Switzerland. Once the sun warms the shores, <strong>lake breezes</strong> appear in the afternoon; and when a low approaches from the west, <strong>foehn</strong> can blow in the Alpine valleys.',
          'Read more: <a href="{blog:bise-noire-bise-claire}">black bise or clear bise</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">the lake breeze</a>, <a href="{blog:foehn-suisse-lacs}">the foehn</a> and <a href="{blog:vents-du-leman}">the winds of Lake Geneva</a>. The Jeunesse+Sport weather booklet also describes typical Alpine weather patterns, with clear diagrams.',
        )],
        ['What it means on the water', UL(
          'The <strong>bise</strong> is steady but cold and quickly builds a short chop on the big lakes: great for trained crews, tricky for a first outing.',
          'The <strong>thermal breeze</strong> is gentler and more predictable, but dies in the evening: watch out if you are counting on it to get home.',
          'The <strong>foehn</strong> comes in gusts, often erratic near the mountains.',
          'The water is still cold: a crew member overboard in April is not August. See our article on <a href="{blog:choc-thermique-eau-froide}">cold shock</a>.',
        )],
        ['Spring regattas on Lake Geneva', P(
          'At the <strong>Société Nautique de Genève</strong>, the 2026 calendar opened with the <strong>Tuesday Regattas – Spring Cup</strong> from 21 April to 16 June, then an M2 Grand Prix in May and La double de Mai. A good guide to the season’s rhythm, not a promise for 2027: <strong>2027 dates to be confirmed</strong> on the club calendar.',
          'The big 2027 date already out: the <strong>Hansa World Championship</strong>, for light, accessible dinghies, will be held at <strong>Sciez-sur-Léman, on the French shore, from 1 to 8 May 2027</strong>. The Hansa class expects more than 200 boats and around 40 nations. A fine sight from the shore, and proof that spring on the lake draws a crowd.',
        )],
        ['The Bol d’Or, early-summer highlight', P(
          'The headline event is still the <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or du Léman</a>, run by the Société Nautique de Genève over a 123 km course. The 87th edition started on <strong>Saturday 6 June 2026</strong> with <strong>391 boats</strong>; <strong>Ylliam XII</strong> won in 11 h 48. For 2027: <strong>dates to be confirmed</strong> on the SNG website.',
          'Spring races often serve as a dress rehearsal: tuning, crews, first tacks in the bise. If you want to watch the Bol d’Or start, scout the piers and quays with a view of the line in spring.',
        )],
        ['Thun and Zurich', P(
          'At the <strong>Thunersee-Yachtclub</strong>, the 2026 season opened in late March with a J/70 training camp, then the <strong>Osterregatta</strong> in early April and the <strong>Jungfrautrophy</strong> in May. At the <strong>Zürcher Yacht Club</strong>, the <strong>Zürcher Frühlingspreis</strong> was raced in early May.',
          'For 2027: <strong>dates to be confirmed</strong> on the club calendars (Manage2Sail, links in the sources).',
        )],
        ['Read the wind before you go', P(
          'Before a race or a simple sail, three habits beat any app: check the forecast the evening before and in the morning, watch the lake (dark ripples moving across the water give away incoming wind), and look at the flags in the harbours. On the lakes, <a href="{blog:feux-de-tempete-leman}">flashing warning lights</a> signal strong-wind and storm warnings: when they flash fast, stay moored.',
          'In spring the wind often changes mood during the day: a morning bise can ease off, an afternoon breeze can fill in and then fade at sunset. Local racers know these habits by heart; if you are new, ask them on the pontoon, they love talking about it.',
        )],
        ['Watch or climb aboard', P(
          'You do not need to race to enjoy it: a regatta start looks great from a pier, thermos in hand. If you want to cross over, many clubs look for crew at the start of the season, and the schools in our <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">sailing, windsurfing and wing foil</a> list offer courses.',
        )],
      ],
    },
    de: {
      titre: 'Frühlingswinde und die ersten Regatten auf Schweizer Seen',
      h1: 'Frühlingswinde und die ersten Regatten der Saison auf Schweizer Seen',
      desc: 'Bise, Seewind, Föhn: die Winde im Frühling und die ersten Regatten der Saison am Genfersee, Thunersee und Zürichsee (Daten 2027 noch offen).',
      bref: 'Der Frühling wechselt zwischen teils kräftigen <strong>Bise-Lagen</strong>, ersten <strong>thermischen Winden</strong> und <strong>Föhn</strong>-Schüben. Die Clubs starten die Saison ab <strong>April/Mai</strong>: Dienstagsregatten in Genf, Osterregatta in Thun, Frühlingspreis in Zürich. Für 2027 sind die <strong>Daten noch zu bestätigen</strong>; ein grosser Termin steht: die <strong>Hansa-WM in Sciez, 1. bis 8. Mai 2027</strong>.',
      s: [
        ['Ein Frühling, drei Winde', P(
          'Für Regattasegler ist der Frühling eine Übergangszeit. Bise-Lagen, typisch für Hochdruck nördlich der Alpen, können noch kräftig blasen: Die Presse berichtete von Bise-Episoden mit <strong>Böen um 100 km/h</strong> in der Westschweiz. Sobald die Sonne die Ufer wärmt, setzen am Nachmittag <strong>Seewinde</strong> ein; und nähert sich ein Tief von Westen, kann in den Alpentälern der <strong>Föhn</strong> wehen.',
          'Zum Weiterlesen: <a href="{blog:bise-noire-bise-claire}">Schwarze oder klare Bise</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">der Seewind</a>, <a href="{blog:foehn-suisse-lacs}">der Föhn</a> und <a href="{blog:vents-du-leman}">die Winde am Genfersee</a>. Die Wetterbroschüre von Jugend+Sport beschreibt typische Wetterlagen im Alpenraum mit klaren Schemas.',
        )],
        ['Was das auf dem Wasser heisst', UL(
          'Die <strong>Bise</strong> ist gleichmässig, aber kalt und baut auf grossen Seen schnell kurze, steile Wellen auf: ideal für eingespielte Crews, heikel für die erste Ausfahrt.',
          'Der <strong>thermische Wind</strong> ist sanfter und berechenbarer, schläft aber am Abend ein: Vorsicht, wenn du für die Heimfahrt auf ihn zählst.',
          'Der <strong>Föhn</strong> kommt in Böen, oft unregelmässig in Bergnähe.',
          'Das Wasser ist noch kalt: Mann über Bord im April ist nicht August. Siehe unseren Artikel zum <a href="{blog:choc-thermique-eau-froide}">Kälteschock</a>.',
        )],
        ['Frühlingsregatten am Genfersee', P(
          'Bei der <strong>Société Nautique de Genève</strong> begann der Kalender 2026 mit den <strong>Régates du Mardi – Coupe de Printemps</strong> vom 21. April bis 16. Juni, gefolgt von einem Grand Prix M2 im Mai und La double de Mai. Ein guter Anhaltspunkt für den Saisonrhythmus, kein Versprechen für 2027: <strong>Daten 2027 auf dem Clubkalender prüfen</strong>.',
          'Der grosse Termin 2027, der schon feststeht: Die <strong>Hansa-Weltmeisterschaft</strong>, eine leichte, zugängliche Jollenklasse, findet in <strong>Sciez-sur-Léman am französischen Ufer vom 1. bis 8. Mai 2027</strong> statt. Die Hansa-Klasse erwartet über 200 Boote aus rund 40 Nationen. Ein schönes Schauspiel vom Ufer aus.',
        )],
        ['Der Bol d’Or, Höhepunkt im Frühsommer', P(
          'Der grosse Termin bleibt der <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or du Léman</a> der Société Nautique de Genève über 123 km. Die 87. Ausgabe startete am <strong>Samstag, 6. Juni 2026</strong>, mit <strong>391 Booten</strong>; gewonnen hat <strong>Ylliam XII</strong> in 11 h 48. Für 2027: <strong>Daten auf der SNG-Website prüfen</strong>.',
          'Frühlingsregatten sind oft die Hauptprobe: Trimm, Crews, erste Schläge in der Bise. Willst du den Start des Bol d’Or sehen, such dir schon im Frühling Molen und Quais mit Blick auf die Startlinie.',
        )],
        ['Thun und Zürich', P(
          'Beim <strong>Thunersee-Yachtclub</strong> startete die Saison 2026 Ende März mit einem J/70-Trainingslager, dann folgten die <strong>Osterregatta</strong> Anfang April und die <strong>Jungfrautrophy</strong> im Mai. Beim <strong>Zürcher Yacht Club</strong> wurde Anfang Mai der <strong>Zürcher Frühlingspreis</strong> gesegelt.',
          'Für 2027: <strong>Daten noch zu bestätigen</strong> auf den Clubkalendern (Manage2Sail, Links in den Quellen).',
        )],
        ['Den Wind lesen, bevor du rausgehst', P(
          'Vor einer Regatta oder einem einfachen Törn schlagen drei Gewohnheiten jede App: Prognose am Vorabend und am Morgen prüfen, den See beobachten (dunkle Kräuselungen, die übers Wasser ziehen, verraten den nahenden Wind) und die Fahnen in den Häfen anschauen. Die <a href="{blog:feux-de-tempete-leman}">Sturmwarnleuchten</a> an den Seen blinken bei Starkwind- und Sturmwarnung: Blinken sie schnell, bleibst du im Hafen.',
          'Im Frühling wechselt der Wind oft im Lauf des Tages die Laune: Eine Morgenbise kann abflauen, ein Nachmittagswind aufkommen und bei Sonnenuntergang wieder einschlafen. Die Einheimischen kennen das auswendig; frag sie am Steg, sie reden gern darüber.',
        )],
        ['Zuschauen oder mitsegeln', P(
          'Du musst nicht selbst regattieren: Ein Start lässt sich wunderbar von der Mole aus verfolgen, Thermosflasche in der Hand. Willst du die Seite wechseln: Viele Clubs suchen zu Saisonbeginn Crew, und die Schulen in unserer Liste <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">Segeln, Windsurfen und Wingfoil</a> bieten Kurse an.',
        )],
      ],
    },
    it: {
      titre: 'Venti di primavera e prime regate sui laghi svizzeri',
      h1: 'I venti di primavera e le prime regate della stagione sui laghi svizzeri',
      desc: 'Bise, brezza di lago, favonio: i venti di primavera e le prime regate della stagione sul Lemano, a Thun e a Zurigo (date 2027 da confermare).',
      bref: 'La primavera alterna <strong>episodi di bise</strong> a volte robusti, le prime <strong>brezze termiche</strong> e colpi di <strong>favonio</strong>. I club aprono la stagione già ad <strong>aprile-maggio</strong>: regate del martedì a Ginevra, Osterregatta a Thun, Frühlingspreis a Zurigo. Per il 2027 le <strong>date sono da confermare</strong> sui siti dei club; una grande data è già pubblicata: il <strong>Mondiale Hansa a Sciez, dal 1° all’8 maggio 2027</strong>.',
      s: [
        ['Una primavera, tre venti', P(
          'Per chi regata, la primavera è una stagione di transizione. Le situazioni di bise, tipiche dell’alta pressione a nord delle Alpi, possono ancora soffiare forte: la stampa ha riportato episodi di bise con <strong>raffiche vicine ai 100 km/h</strong> nella Svizzera romanda. Appena il sole scalda le rive, nel pomeriggio arrivano le <strong>brezze di lago</strong>; e quando una depressione si avvicina da ovest, nelle valli alpine può soffiare il <strong>favonio</strong>.',
          'Per approfondire: <a href="{blog:bise-noire-bise-claire}">bise nera o bise chiara</a>, <a href="{blog:brise-de-lac-sechard-oberwind}">la brezza di lago</a>, <a href="{blog:foehn-suisse-lacs}">il favonio</a> e <a href="{blog:vents-du-leman}">i venti del Lemano</a>. Anche l’opuscolo meteo di Gioventù+Sport descrive le situazioni tipiche dello spazio alpino, con schemi chiari.',
        )],
        ['Cosa cambia sull’acqua', UL(
          'La <strong>bise</strong> è regolare ma fredda e sui grandi laghi alza in fretta un’onda corta: perfetta per equipaggi allenati, insidiosa per una prima uscita.',
          'La <strong>brezza termica</strong> è più dolce e prevedibile, ma cala a fine giornata: attenzione se conti su di lei per rientrare.',
          'Il <strong>favonio</strong> soffia a raffiche, spesso irregolari vicino ai rilievi.',
          'L’acqua resta fredda: un uomo in acqua ad aprile non è agosto. Vedi il nostro articolo sullo <a href="{blog:choc-thermique-eau-froide}">shock da freddo</a>.',
        )],
        ['Le regate di primavera sul Lemano', P(
          'Alla <strong>Société Nautique de Genève</strong> il calendario 2026 si apriva con le <strong>Régates du Mardi – Coupe de Printemps</strong> dal 21 aprile al 16 giugno, poi un Grand Prix M2 a maggio e La double de Mai. Un buon riferimento per il ritmo della stagione, non una promessa per il 2027: <strong>date 2027 da confermare</strong> sul calendario del club.',
          'La grande data 2027 già pubblicata: il <strong>Campionato del mondo Hansa</strong>, derive leggere e accessibili, si terrà a <strong>Sciez-sur-Léman, sulla riva francese, dal 1° all’8 maggio 2027</strong>. La classe Hansa annuncia oltre 200 barche e una quarantina di nazioni. Un bello spettacolo dalla riva.',
        )],
        ['Il Bol d’Or, culmine d’inizio estate', P(
          'Il grande appuntamento resta il <a href="{blog:bol-d-or-mirabaud-regate-leman}">Bol d’Or du Léman</a>, organizzato dalla Société Nautique de Genève su un percorso di 123 km. La 87a edizione è partita <strong>sabato 6 giugno 2026</strong> con <strong>391 barche</strong>; ha vinto <strong>Ylliam XII</strong> in 11 h 48. Per il 2027: <strong>date da confermare</strong> sul sito della SNG.',
          'Le regate di primavera servono spesso da prova generale: regolazioni, equipaggi, primi bordi nella bise. Se vuoi vedere la partenza del Bol d’Or, cerca già in primavera moli e lungolaghi con vista sulla linea.',
        )],
        ['A Thun e a Zurigo', P(
          'Al <strong>Thunersee-Yachtclub</strong> la stagione 2026 cominciava a fine marzo con un campo di allenamento J/70, poi l’<strong>Osterregatta</strong> a inizio aprile e la <strong>Jungfrautrophy</strong> a maggio. Allo <strong>Zürcher Yacht Club</strong> il <strong>Zürcher Frühlingspreis</strong> si correva a inizio maggio.',
          'Per il 2027: <strong>date da confermare</strong> sui calendari dei club (Manage2Sail, link nelle fonti).',
        )],
        ['Leggere il vento prima di uscire', P(
          'Prima di una regata o di una semplice uscita, tre abitudini valgono più di qualsiasi app: guardare la previsione della sera prima e del mattino, osservare il lago (le increspature scure che avanzano sull’acqua tradiscono il vento in arrivo) e controllare le bandiere nei porti. Sui laghi, le <a href="{blog:feux-de-tempete-leman}">luci lampeggianti</a> segnalano gli avvisi di vento forte e di tempesta: quando lampeggiano veloci, si resta in porto.',
          'In primavera il vento cambia spesso umore nel corso della giornata: una bise mattutina può calare, una brezza pomeridiana alzarsi e poi spegnersi al tramonto. I regatanti del posto conoscono queste abitudini a memoria; se sei alle prime armi, chiedi al pontile, ne parlano volentieri.',
        )],
        ['Guardare o salire a bordo', P(
          'Non serve regatare per godersela: una partenza si guarda benissimo da un molo, con un thermos in mano. Se vuoi passare dall’altra parte, molti club cercano equipaggi a inizio stagione, e le scuole della nostra lista <a href="{blog:voile-windsurf-wingfoil-lacs-suisses}">vela, windsurf e wing foil</a> offrono corsi.',
        )],
      ],
    },
  }),
];
