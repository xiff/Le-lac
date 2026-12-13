// Été 9 : 4 articles (derniers bains de septembre, refroidissement d’automne, de l’été à l’hiver, balades dans les vignobles), 4 langues.
// Rédigé le 13 décembre 2026. Sources consultées : moyennes mensuelles Alplakes (Eawag, modèle Simstrat, 2023 à 2025, fichier saisons.json du site,
// 70 cm sous la surface), Eawag « Climate change and Swiss lakes » (2021) et « Cold shock in Lake Geneva » (2025), OFEV « Température de l’eau des lacs »,
// Le Thi et al. « Structure thermique et courantologie du Léman » (Archives des Sciences, Genève, 2012), SSS « Maximes de la baignade » et fiche
// « Nager en eau froide » (2025), BPA communiqué du 9 juin 2026, Helsana « Baignade hivernale », CHUV magazine Echo « Baignades hivernales »,
// Manuel MSD « Hypothermie », MySwitzerland (Lavaux ; sentier viticole du lac de Bienne), Région de Fribourg (sentier viticole du Vully),
// Suisse Rando (Boudry – Auvernier, 2022), Ticino Turismo (itinéraires dans les vignobles du Mendrisiotto).
// Non confirmé, donc non écrit : dates de fermeture 2027 des bains (Zurich et ailleurs), horaires et saison 2027 du Lavaux Express et des bateaux,
// dates des fêtes des vendanges, vitesse de refroidissement « par nuit », année d’inscription UNESCO de Lavaux (page UNESCO inaccessible :
// on écrit seulement « patrimoine mondial »), départ et arrivée exacts des itinéraires tessinois.
const ALP = ['Alplakes, Eawag (CC BY 4.0), modèle Simstrat, moyennes 2023-2025', 'https://www.alplakes.eawag.ch'];
const MAX = ['Société Suisse de Sauvetage SSS, « Maximes de la baignade »', 'https://www.slrg.ch/fr/prevention/les-maximes-de-comportement-de-la-sss/maximes-de-la-baignade'];
const SSSF = ['Société Suisse de Sauvetage SSS, fiche « Nager en eau froide » (2025)', 'https://www.slrg.ch/sites/default/files/2025-02/Fiche-nager-en-eau-froide-web.pdf'];
const BPA = ['BPA, « Nageur·euses : 40 % n’ont pas d’aide à la flottaison. Jamais sans bouée dans les lacs et les rivières » (9 juin 2026)', 'https://www.bfu.ch/media/beegi2ys/nageur_euses-40-pour-cent-n-ont-pas-d-aide-a-la-flottaison-jamais-sans-bouee-dans-les-lacs-et-les-rivieres.pdf'];
const EAWICE = ['Eawag, « Climate change and Swiss lakes » (2021)', 'https://www.eawag.ch/en/info/portal/news/news-detail/climate-change-and-swiss-lakes/'];
const EAW = ['Eawag, « Cold shock in Lake Geneva: Alplakes shows why » (2025)', 'https://www.eawag.ch/en/info/portal/news/news-detail/cold-shock-in-lake-geneva-alplakes-shows-why'];
const OFEV_T = ['Office fédéral de l’environnement OFEV, « Température de l’eau des lacs »', 'https://www.bafu.admin.ch/fr/temperature-de-leau-des-lacs'];
const DAO = ['Le Thi, De Pascalis, Umgiesser, Wildi, « Structure thermique et courantologie du Léman », Archives des Sciences 65, 2012', 'https://www.unige.ch/sphn/Publications/ArchivesSciences/AdS%202004-2015/AdS%202012%20Vol%2065%20Fasc%201/065-080_08a_Dao_65.pdf'];
const HELSANA = ['Helsana, « La baignade hivernale : bienfaits et marche à suivre »', 'https://www.helsana.ch/fr/blog/corps/activite-physique/baignade-hiver.html'];
const CHUV = ['CHUV, magazine Echo, « Baignades hivernales »', 'https://www.chuv.ch/fileadmin/sites/cms/documents/cms-echo-baignades-hivernales-1812.pdf'];
const MSD = ['Manuel MSD (grand public), « Hypothermie »', 'https://www.msdmanuals.com/fr/accueil/l%C3%A9sions-et-intoxications/l%C3%A9sions-provoqu%C3%A9es-par-le-froid/hypothermie'];
const LAVAUX = ['MySwitzerland, « Lavaux, vignobles en terrasse »', 'https://www.myswitzerland.com/fr-ca/destinations/lavaux-vignobles-en-terrasse/'];
const BIEL = ['MySwitzerland, « Lake Biel viticultural trail » (Twann – Ligerz)', 'https://www.myswitzerland.com/en/experiences/vineyard-trail-lake-biel'];
const VULLY = ['Région de Fribourg, « Sentier viticole » (Vully)', 'https://fribourg.ch/fr/regionlacdemorat/randonnees-pedestres/sentier-viticole/'];
const RANDO_NE = ['Suisse Rando, « De la presqu’île au lac de Neuchâtel », Boudry – Auvernier (2022)', 'https://www.schweizer-wanderwege.ch/fr/file/938ed0cea4cff1b534b49a70570ad31095c50ec49fa9017a665228280d012540/download'];
const TI = ['Ticino Turismo, « Itinéraires à travers les vignobles » (Mendrisiotto)', 'https://www.ticino.ch/fr/commons/details/Itineraires-%C3%A0-travers-les-vignobles/95883.html'];
const FIN = {
  fr: '<p>Avant de partir, regarde la température de l’eau du matin, plage par plage, dans l’<a href="{app}">app Mon Lac</a>.</p>',
  en: '<p>Before you go, check this morning’s water temperature, beach by beach, in the <a href="{app}">My Lake app</a>.</p>',
  de: '<p>Bevor du losziehst: Die Wassertemperatur von heute Morgen, Strand für Strand, findest du in der <a href="{app}">App Mein See</a>.</p>',
  it: '<p>Prima di partire, controlla la temperatura dell’acqua di stamattina, spiaggia per spiaggia, nell’<a href="{app}">app Il mio lago</a>.</p>',
};
const P = (...t) => t.map((x) => `<p>${x}</p>`).join('\n'), UL = (...t) => `<ul class="liste">\n${t.map((x) => `  <li>${x}</li>`).join('\n')}\n</ul>`;
const A = (slug, img, altIA, sources, t, sante = false) => {
  const a = { slug, sante, img, altIA, sources };
  for (const L of ['fr', 'en', 'de', 'it']) { const { s, ...x } = t[L]; a[L] = { ...x, html: () => `${s.map(([h, ...p]) => `<h2>${h}</h2>\n${p.join('\n')}`).join('\n')}\n${FIN[L]}` }; }
  return a;
};

export const articlesEte9 = () => [
  // 1. Derniers bains de septembre
  A('derniers-bains-de-septembre-lacs-les-plus-chauds', 'lidi-lago-maggiore', [
    'Illustration à la gouache : un lido au bord d’un lac entre les montagnes, avec palmiers, toboggans, piscine, parasols et plage, sous un petit soleil jaune',
    'Gouache illustration: a lido on a lake between mountains, with palm trees, water slides, a pool, parasols and a beach, under a small yellow sun',
    'Gouache-Illustration: ein Lido an einem See zwischen Bergen, mit Palmen, Wasserrutschen, Becken, Sonnenschirmen und Strand unter einer kleinen gelben Sonne',
    'Illustrazione a guazzo: un lido su un lago tra le montagne, con palme, scivoli, piscina, ombrelloni e spiaggia, sotto un piccolo sole giallo',
  ], [ALP, MAX, SSSF, BPA], {
    fr: {
      titre: 'Se baigner en septembre : les lacs suisses qui restent chauds',
      h1: 'Derniers bains de septembre : les lacs qui gardent leur chaleur',
      desc: 'En septembre, le lac de Lugano reste vers 23 °C en moyenne, le Majeur et le lac de Zurich vers 21 à 22 °C. Où se baigner, et les précautions de fin de saison.',
      bref: 'En septembre, l’eau a encore la chaleur de l’été : en moyenne <strong>23 °C au lac de Lugano</strong>, autour de <strong>21 à 22 °C</strong> au lac Majeur, au lac de Zurich ou au Greifensee, <strong>20 °C au Léman</strong> (Alplakes, 2023 à 2025). Mais les bains ferment peu à peu et la surveillance s’arrête : on nage plus prudemment.',
      s: [
        ['Septembre, le mois où le lac est plus chaud que l’air', P(
          'En septembre, les journées raccourcissent et les matins fraîchissent, mais le lac, lui, a accumulé la chaleur de tout l’été. Il la rend lentement. D’après les moyennes du modèle Alplakes de l’Eawag pour 2023 à 2025, la plupart des grands lacs du Plateau ont encore entre 19 et 22 °C d’eau en moyenne sur le mois, soit trois à quatre degrés de moins qu’en août seulement.',
          'C’est ce décalage qui fait le charme des bains de fin d’été : par un matin frais, l’eau peut paraître plus douce que l’air, et le lac se met parfois à fumer. Nous expliquons ce phénomène dans <a href="{blog:lacs-qui-fument-brouillard-evaporation}">Pourquoi les lacs fument</a>. Revers de la médaille : c’est en sortant que l’on a froid, surtout s’il y a du vent.'
        )],
        ['Les lacs les plus chauds en septembre', P('Voici les moyennes de septembre calculées par Alplakes (Eawag) pour 2023 à 2025, à 70 cm sous la surface, une valeur pour l’ensemble du lac :'),
          UL('<strong>Lac de Lugano</strong> : 23,1 °C, le plus chaud des lacs suivis.',
            '<strong>Lac Majeur</strong> et <strong>Greifensee</strong> : 21,8 °C.',
            '<strong>Lac de Baldegg</strong> : 21,7 °C ; <strong>lac de Zurich</strong> et <strong>lac de Hallwil</strong> : 21,5 °C.',
            '<strong>Lac de Morat</strong> : 21,1 °C ; <strong>lac de Zoug</strong> et <strong>lac de Sempach</strong> : 21,0 °C.',
            '<strong>Lac de Neuchâtel</strong> : 20,7 °C ; <strong>Léman</strong> : 20,1 °C.',
            '<strong>Lac de Bienne</strong> : 19,4 °C ; <strong>lac des Quatre-Cantons</strong> : 19,0 °C ; <strong>lac de Thoune</strong> : 18,6 °C.',
            'Plus frais : <strong>lac de Brienz</strong> 16,0 °C, <strong>lac de Joux</strong> 17,9 °C, <strong>lac de Silvaplana</strong> 13,9 °C.'),
          P('Ce sont des moyennes : au début du mois, l’eau est souvent plus chaude, à la fin plus fraîche. Au Léman, les journées de septembre vont de 16 à 23 °C dans ces données. Près du bord et par beau temps, l’eau peut être plus chaude que ces moyennes. Le classement complet, mois par mois, est dans <a href="{blog:quel-lac-pour-quel-mois}">Quel lac pour quel mois</a>.')],
        ['Pourquoi le Tessin et les grands lacs tiennent plus longtemps', P(
          'Le lac de Lugano et le lac Majeur cumulent deux avantages : un été plus chaud au sud des Alpes et une énorme masse d’eau qui a stocké de la chaleur. En octobre, ils restent les plus chauds des lacs suivis par Alplakes, avec 18,4 °C pour le lac de Lugano et 17,8 °C pour le Majeur, alors que le lac de Zurich descend à 16,3 °C et le Léman à 15,6 °C.',
          'À l’inverse, les petits lacs peu profonds, comme le Greifensee ou le lac de Bret, sont très chauds en août mais perdent leur avance plus vite : ils ont moins d’eau pour garder la chaleur. Nous détaillons ce rythme dans <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Quand le lac se refroidit en automne</a>. Pour un dernier vrai bain d’été fin septembre, le sud des Alpes reste donc le pari le plus sûr. Nos adresses : <a href="{blog:lidi-di-lugano}">les lidos de Lugano</a>.'
        )],
        ['Les bains ferment, la surveillance aussi', P(
          'Beaucoup de bains et de piscines au bord du lac ferment au cours de septembre, souvent en plusieurs étapes, et les dates changent d’une commune à l’autre et d’une année à l’autre. Certains bains restent ouverts plus longtemps ou toute l’année. Nous ne donnons pas de dates : vérifie sur le site de ta commune ou de l’exploitant, et consulte notre page <a href="{blog:ouverture-piscines-bains-lac-2027-dates}">ouverture des bains</a>.',
          'Ce qui change surtout, c’est qu’après la fermeture il n’y a plus de gardien ni de surveillant. On se baigne alors comme sur n’importe quelle rive libre : sous sa propre responsabilité. Le BPA rappelle qu’en moyenne 25 personnes par an se noient en nageant ou en se baignant dans les lacs et les rivières de Suisse, et que beaucoup savaient pourtant nager.'
        )],
        ['Nager en fin de saison sans prendre de risque', UL(
          '<strong>Jamais seul sur une longue distance</strong> : c’est une des six maximes de la SSS. Le BPA constate qu’environ une personne sur cinq nage seule, une sur trois chez les plus de 64 ans. Vois <a href="{blog:nager-seul-eau-libre}">nager seul en eau libre</a>.',
          '<strong>Une bouée de natation ou un sac étanche</strong> : le BPA les recommande pour pouvoir s’appuyer en cas de malaise ou de fatigue.',
          '<strong>Entrer progressivement</strong>, surtout après un long moment au soleil : la SSS demande de laisser le corps s’adapter à la température de l’eau.',
          '<strong>Rester près du bord</strong> quand la plage est déserte : il y a moins de monde pour te voir.',
          '<strong>Pas d’alcool</strong> avant le bain, rappelle la SSS.',
          '<strong>Dis à quelqu’un où tu vas</strong> si tu choisis une rive isolée, et à quelle heure tu comptes rentrer.')],
        ['La sortie de l’eau, le moment à soigner', P(
          'En septembre, le froid vient rarement de l’eau, mais de l’air et du vent à la sortie. La fiche « Nager en eau froide » de la SSS, pensée pour l’automne et l’hiver, donne les bons réflexes : se sécher tout de suite, mettre des vêtements secs et chauds, éviter les endroits venteux et boire quelque chose de tiède.',
          'La même fiche contient une idée qui tombe pile en septembre : aller dans l’eau régulièrement dès que l’été touche à sa fin, pour habituer le corps à la baisse des températures. Si tu veux prolonger la saison, c’est le moment de commencer.'
        )],
      ],
    },
    en: {
      titre: 'Swimming in September: the Swiss lakes that stay warm',
      h1: 'Last swims of September: the lakes that keep their warmth',
      desc: 'In September, Lake Lugano stays around 23 °C on average, Lake Maggiore and Lake Zurich around 21 to 22 °C. Where to swim, and end-of-season precautions.',
      bref: 'In September the water still holds the summer’s warmth: on average <strong>23 °C in Lake Lugano</strong>, around <strong>21 to 22 °C</strong> in Lake Maggiore, Lake Zurich or the Greifensee, and <strong>20 °C in Lake Geneva</strong> (Alplakes, 2023 to 2025). But lidos close one after another and lifeguards go home, so swim more carefully.',
      s: [
        ['September, the month the lake is warmer than the air', P(
          'In September the days get shorter and the mornings cooler, but the lake has stored a whole summer of heat. It gives it back slowly. According to the averages from Eawag’s Alplakes model for 2023 to 2025, most of the large lakes of the Swiss Plateau still have between 19 and 22 °C of water on average over the month, only three to four degrees less than in August.',
          'That lag is what makes late-summer swims so pleasant: on a cool morning the water can feel milder than the air, and the lake sometimes starts to steam. We explain this in <a href="{blog:lacs-qui-fument-brouillard-evaporation}">Why lakes steam</a>. The downside: it is getting out that feels cold, especially if there is wind.'
        )],
        ['The warmest lakes in September', P('Here are the September averages calculated by Alplakes (Eawag) for 2023 to 2025, 70 cm below the surface, one value for the whole lake:'),
          UL('<strong>Lake Lugano</strong>: 23.1 °C, the warmest of the lakes covered.',
            '<strong>Lake Maggiore</strong> and the <strong>Greifensee</strong>: 21.8 °C.',
            '<strong>Lake Baldegg</strong>: 21.7 °C; <strong>Lake Zurich</strong> and <strong>Lake Hallwil</strong>: 21.5 °C.',
            '<strong>Lake Murten</strong>: 21.1 °C; <strong>Lake Zug</strong> and <strong>Lake Sempach</strong>: 21.0 °C.',
            '<strong>Lake Neuchâtel</strong>: 20.7 °C; <strong>Lake Geneva</strong>: 20.1 °C.',
            '<strong>Lake Biel</strong>: 19.4 °C; <strong>Lake Lucerne</strong>: 19.0 °C; <strong>Lake Thun</strong>: 18.6 °C.',
            'Cooler: <strong>Lake Brienz</strong> 16.0 °C, <strong>Lac de Joux</strong> 17.9 °C, <strong>Lake Silvaplana</strong> 13.9 °C.'),
          P('These are averages: early in the month the water is often warmer, later on cooler. In these data, September days on Lake Geneva range from 16 to 23 °C. Near the shore and in sunny weather, the water can be warmer than these averages. The full ranking, month by month, is in <a href="{blog:quel-lac-pour-quel-mois}">Which lake for which month</a>.')],
        ['Why Ticino and the big lakes hold out longer', P(
          'Lake Lugano and Lake Maggiore have two advantages: a hotter summer south of the Alps and a huge body of water that has stored heat. In October they are still the warmest of the lakes covered by Alplakes, with 18.4 °C for Lake Lugano and 17.8 °C for Lake Maggiore, while Lake Zurich drops to 16.3 °C and Lake Geneva to 15.6 °C.',
          'By contrast, small shallow lakes such as the Greifensee or Lac de Bret are very warm in August but lose their lead faster: they have less water to keep the heat. We look at that pace in <a href="{blog:quand-le-lac-se-refroidit-en-automne}">When the lake cools down in autumn</a>. For one last real summer swim at the end of September, south of the Alps remains the safest bet. Our tips: <a href="{blog:lidi-di-lugano}">the lidos of Lugano</a>.'
        )],
        ['Lidos close, and so does supervision', P(
          'Many lakeside lidos and pools close during September, often in stages, and the dates vary from one town to another and from year to year. Some stay open longer or all year round. We do not give dates: check your town’s or the operator’s website, and see our page on <a href="{blog:ouverture-piscines-bains-lac-2027-dates}">lido opening times</a>.',
          'What changes most is that once a lido closes there is no attendant or lifeguard any more. You then swim as you would on any open shore: at your own risk. The BFU (Swiss Council for Accident Prevention) points out that on average 25 people a year drown while swimming or bathing in Swiss lakes and rivers, and many of them could swim.'
        )],
        ['Swimming at the end of the season without taking risks', UL(
          '<strong>Never alone over long distances</strong>: this is one of the six SLRG swimming rules. The BFU found that about one person in five swims alone, one in three among over-64s. See <a href="{blog:nager-seul-eau-libre}">swimming alone in open water</a>.',
          '<strong>A swim buoy or dry bag</strong>: the BFU recommends one so you have something to hold on to if you feel unwell or tired.',
          '<strong>Get in gradually</strong>, especially after a long time in the sun: the SLRG asks you to let your body adjust to the water temperature.',
          '<strong>Stay close to the shore</strong> when the beach is empty: there are fewer people to see you.',
          '<strong>No alcohol</strong> before swimming, the SLRG reminds us.',
          '<strong>Tell someone where you are going</strong> if you pick an isolated shore, and when you expect to be back.')],
        ['Getting out of the water, the moment to get right', P(
          'In September the cold rarely comes from the water, but from the air and wind when you get out. The SLRG’s “Swimming in cold water” sheet, written for autumn and winter, gives the right habits: dry off straight away, put on dry warm clothes, avoid windy spots and drink something warm.',
          'The same sheet has an idea that fits September perfectly: go into the water regularly as soon as summer draws to a close, to get your body used to falling temperatures. If you want to stretch the season, now is the time to start.'
        )],
      ],
    },
    de: {
      titre: 'Baden im September: Diese Schweizer Seen bleiben warm',
      h1: 'Die letzten Bäder im September: Seen, die ihre Wärme halten',
      desc: 'Im September hat der Luganersee im Mittel rund 23 °C, Lago Maggiore und Zürichsee 21 bis 22 °C. Wo baden, und worauf du am Saisonende achten solltest.',
      bref: 'Im September steckt noch die Sommerwärme im Wasser: im Mittel <strong>23 °C im Luganersee</strong>, rund <strong>21 bis 22 °C</strong> im Lago Maggiore, im Zürichsee oder im Greifensee, <strong>20 °C im Genfersee</strong> (Alplakes, 2023 bis 2025). Doch die Badis schliessen nach und nach, und die Aufsicht fällt weg: Jetzt badest du vorsichtiger.',
      s: [
        ['September, der Monat, in dem der See wärmer ist als die Luft', P(
          'Im September werden die Tage kürzer und die Morgen kühler, doch der See hat die Wärme eines ganzen Sommers gespeichert. Er gibt sie nur langsam ab. Nach den Mittelwerten des Alplakes-Modells der Eawag für 2023 bis 2025 haben die meisten grossen Mittellandseen im Monatsmittel noch 19 bis 22 °C, nur drei bis vier Grad weniger als im August.',
          'Genau diese Verzögerung macht den Reiz der Spätsommerbäder aus: An einem kühlen Morgen kann sich das Wasser milder anfühlen als die Luft, und manchmal beginnt der See zu dampfen. Das erklären wir in <a href="{blog:lacs-qui-fument-brouillard-evaporation}">Warum Seen dampfen</a>. Die Kehrseite: Kalt wird es beim Hinausgehen, vor allem bei Wind.'
        )],
        ['Die wärmsten Seen im September', P('Hier die September-Mittelwerte, die Alplakes (Eawag) für 2023 bis 2025 berechnet hat, 70 cm unter der Oberfläche, ein Wert für den ganzen See:'),
          UL('<strong>Luganersee</strong>: 23,1 °C, der wärmste der erfassten Seen.',
            '<strong>Lago Maggiore</strong> und <strong>Greifensee</strong>: 21,8 °C.',
            '<strong>Baldeggersee</strong>: 21,7 °C; <strong>Zürichsee</strong> und <strong>Hallwilersee</strong>: 21,5 °C.',
            '<strong>Murtensee</strong>: 21,1 °C; <strong>Zugersee</strong> und <strong>Sempachersee</strong>: 21,0 °C.',
            '<strong>Neuenburgersee</strong>: 20,7 °C; <strong>Genfersee</strong>: 20,1 °C.',
            '<strong>Bielersee</strong>: 19,4 °C; <strong>Vierwaldstättersee</strong>: 19,0 °C; <strong>Thunersee</strong>: 18,6 °C.',
            'Kühler: <strong>Brienzersee</strong> 16,0 °C, <strong>Lac de Joux</strong> 17,9 °C, <strong>Silvaplanersee</strong> 13,9 °C.'),
          P('Das sind Mittelwerte: Anfang Monat ist das Wasser oft wärmer, gegen Ende kühler. Im Genfersee reichen die Septembertage in diesen Daten von 16 bis 23 °C. In Ufernähe und bei Sonne kann das Wasser wärmer sein als diese Mittelwerte. Die ganze Rangliste, Monat für Monat, steht in <a href="{blog:quel-lac-pour-quel-mois}">Welcher See für welchen Monat</a>.')],
        ['Warum das Tessin und die grossen Seen länger durchhalten', P(
          'Luganersee und Lago Maggiore haben zwei Vorteile: einen heisseren Sommer südlich der Alpen und eine riesige Wassermasse, die Wärme gespeichert hat. Auch im Oktober sind sie noch die wärmsten der von Alplakes erfassten Seen, mit 18,4 °C im Luganersee und 17,8 °C im Lago Maggiore, während der Zürichsee auf 16,3 °C und der Genfersee auf 15,6 °C sinken.',
          'Kleine, flache Seen wie der Greifensee oder der Lac de Bret dagegen sind im August sehr warm, verlieren ihren Vorsprung aber schneller: Sie haben weniger Wasser, um die Wärme zu halten. Dieses Tempo beschreiben wir in <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Wann der See im Herbst abkühlt</a>. Für ein letztes richtiges Sommerbad Ende September bleibt die Alpensüdseite die sicherste Wahl. Unsere Tipps: <a href="{blog:lidi-di-lugano}">die Lidos von Lugano</a>.'
        )],
        ['Die Badis schliessen, die Aufsicht auch', P(
          'Viele Seebäder und Freibäder am See schliessen im Lauf des Septembers, oft gestaffelt, und die Daten wechseln von Gemeinde zu Gemeinde und von Jahr zu Jahr. Manche Bäder bleiben länger oder das ganze Jahr offen. Wir nennen keine Daten: Schau auf der Website deiner Gemeinde oder des Betreibers nach, und lies unsere Seite zu den <a href="{blog:ouverture-piscines-bains-lac-2027-dates}">Öffnungszeiten der Bäder</a>.',
          'Vor allem ändert sich eines: Nach der Schliessung gibt es keine Badmeisterin und keinen Badmeister mehr. Du badest dann wie an jedem freien Ufer, auf eigene Verantwortung. Die BFU erinnert daran, dass in der Schweiz im Schnitt 25 Menschen pro Jahr beim Schwimmen oder Baden in Seen und Flüssen ertrinken, und dass viele von ihnen schwimmen konnten.'
        )],
        ['Am Saisonende schwimmen, ohne Risiko', UL(
          '<strong>Nie allein lange Strecken schwimmen</strong>: Das ist eine der sechs Baderegeln der SLRG. Laut BFU schwimmt etwa jede fünfte Person allein, bei den über 64-Jährigen jede dritte. Siehe <a href="{blog:nager-seul-eau-libre}">allein im offenen Wasser schwimmen</a>.',
          '<strong>Eine Schwimmboje oder ein Drybag</strong>: Die BFU empfiehlt sie, damit du dich bei Unwohlsein oder Erschöpfung festhalten kannst.',
          '<strong>Langsam ins Wasser</strong>, vor allem nach langem Sonnenbad: Die SLRG verlangt, dass sich der Körper an die Wassertemperatur gewöhnen kann.',
          '<strong>In Ufernähe bleiben</strong>, wenn der Strand leer ist: Es sind weniger Leute da, die dich sehen.',
          '<strong>Kein Alkohol</strong> vor dem Baden, erinnert die SLRG.',
          '<strong>Sag jemandem, wo du hingehst</strong>, wenn du ein abgelegenes Ufer wählst, und wann du zurück sein willst.')],
        ['Das Hinausgehen, der heikle Moment', P(
          'Im September kommt die Kälte selten vom Wasser, sondern von Luft und Wind beim Hinausgehen. Das SLRG-Merkblatt «Schwimmen in kaltem Wasser», gedacht für Herbst und Winter, nennt die richtigen Reflexe: sofort abtrocknen, trockene, warme Kleider anziehen, windige Stellen meiden und etwas Lauwarmes trinken.',
          'Im selben Merkblatt steht ein Tipp, der genau in den September passt: regelmässig ins Wasser gehen, sobald sich der Sommer dem Ende zuneigt, damit sich der Körper an die sinkenden Temperaturen gewöhnt. Wer die Saison verlängern will, fängt jetzt an.'
        )],
      ],
    },
    it: {
      titre: 'Fare il bagno a settembre: i laghi svizzeri che restano caldi',
      h1: 'Ultimi bagni di settembre: i laghi che conservano il calore',
      desc: 'A settembre il Ceresio resta in media sui 23 °C, il Verbano e il lago di Zurigo sui 21-22 °C. Dove fare il bagno e le precauzioni di fine stagione.',
      bref: 'A settembre l’acqua ha ancora il calore dell’estate: in media <strong>23 °C nel lago di Lugano</strong>, circa <strong>21-22 °C</strong> nel lago Maggiore, nel lago di Zurigo o nel Greifensee, <strong>20 °C nel Lemano</strong> (Alplakes, 2023-2025). Ma i lidi chiudono uno dopo l’altro e la sorveglianza finisce: si nuota con più prudenza.',
      s: [
        ['Settembre, il mese in cui il lago è più caldo dell’aria', P(
          'A settembre le giornate si accorciano e le mattine rinfrescano, ma il lago ha accumulato il calore di tutta l’estate e lo restituisce lentamente. Secondo le medie del modello Alplakes dell’Eawag per il 2023-2025, la maggior parte dei grandi laghi dell’Altopiano ha ancora tra 19 e 22 °C di media sul mese, appena tre o quattro gradi in meno di agosto.',
          'È proprio questo ritardo a rendere speciali i bagni di fine estate: in una mattina fresca l’acqua può sembrare più tiepida dell’aria, e a volte il lago comincia a fumare. Lo spieghiamo in <a href="{blog:lacs-qui-fument-brouillard-evaporation}">Perché i laghi fumano</a>. Il rovescio della medaglia: il freddo si sente uscendo, soprattutto se c’è vento.'
        )],
        ['I laghi più caldi a settembre', P('Ecco le medie di settembre calcolate da Alplakes (Eawag) per il 2023-2025, a 70 cm sotto la superficie, un valore per l’intero lago:'),
          UL('<strong>Lago di Lugano</strong>: 23,1 °C, il più caldo dei laghi seguiti.',
            '<strong>Lago Maggiore</strong> e <strong>Greifensee</strong>: 21,8 °C.',
            '<strong>Lago di Baldegg</strong>: 21,7 °C; <strong>lago di Zurigo</strong> e <strong>lago di Hallwil</strong>: 21,5 °C.',
            '<strong>Lago di Morat</strong>: 21,1 °C; <strong>lago di Zugo</strong> e <strong>lago di Sempach</strong>: 21,0 °C.',
            '<strong>Lago di Neuchâtel</strong>: 20,7 °C; <strong>Lemano</strong>: 20,1 °C.',
            '<strong>Lago di Bienne</strong>: 19,4 °C; <strong>lago dei Quattro Cantoni</strong>: 19,0 °C; <strong>lago di Thun</strong>: 18,6 °C.',
            'Più freschi: <strong>lago di Brienz</strong> 16,0 °C, <strong>lago di Joux</strong> 17,9 °C, <strong>lago di Silvaplana</strong> 13,9 °C.'),
          P('Sono medie: a inizio mese l’acqua è spesso più calda, a fine mese più fresca. Nel Lemano, in questi dati, le giornate di settembre vanno da 16 a 23 °C. Vicino a riva e con il sole l’acqua può essere più calda di queste medie. La classifica completa, mese per mese, è in <a href="{blog:quel-lac-pour-quel-mois}">Quale lago per quale mese</a>.')],
        ['Perché il Ticino e i grandi laghi resistono più a lungo', P(
          'Il lago di Lugano e il lago Maggiore hanno due vantaggi: un’estate più calda a sud delle Alpi e un’enorme massa d’acqua che ha immagazzinato calore. Anche a ottobre restano i più caldi tra i laghi seguiti da Alplakes, con 18,4 °C per il Ceresio e 17,8 °C per il Verbano, mentre il lago di Zurigo scende a 16,3 °C e il Lemano a 15,6 °C.',
          'Al contrario, i piccoli laghi poco profondi come il Greifensee o il lago di Bret sono caldissimi ad agosto ma perdono il vantaggio più in fretta: hanno meno acqua per trattenere il calore. Raccontiamo questo ritmo in <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Quando il lago si raffredda in autunno</a>. Per un ultimo vero bagno estivo a fine settembre, il sud delle Alpi resta la scommessa più sicura. I nostri indirizzi: <a href="{blog:lidi-di-lugano}">i lidi di Lugano</a>.'
        )],
        ['I lidi chiudono, la sorveglianza pure', P(
          'Molti lidi e piscine in riva al lago chiudono nel corso di settembre, spesso a tappe, e le date cambiano da un comune all’altro e da un anno all’altro. Alcuni restano aperti più a lungo o tutto l’anno. Non indichiamo date: controlla sul sito del tuo comune o del gestore e consulta la nostra pagina sulle <a href="{blog:ouverture-piscines-bains-lac-2027-dates}">aperture dei lidi</a>.',
          'Quello che cambia di più è che, dopo la chiusura, non c’è più né custode né bagnino. Si nuota allora come su qualsiasi riva libera: sotto la propria responsabilità. L’UPI (Ufficio prevenzione infortuni) ricorda che in Svizzera in media 25 persone all’anno annegano nuotando o facendo il bagno in laghi e fiumi, e che molte di loro sapevano nuotare.'
        )],
        ['Nuotare a fine stagione senza rischi', UL(
          '<strong>Mai da soli sulle lunghe distanze</strong>: è una delle sei massime della SSS. L’UPI rileva che circa una persona su cinque nuota da sola, una su tre tra gli over 64. Vedi <a href="{blog:nager-seul-eau-libre}">nuotare da soli in acque libere</a>.',
          '<strong>Una boa da nuoto o una sacca stagna</strong>: l’UPI le raccomanda per avere un appoggio in caso di malore o stanchezza.',
          '<strong>Entrare gradualmente</strong>, soprattutto dopo tanto sole: la SSS chiede di lasciare al corpo il tempo di adattarsi alla temperatura dell’acqua.',
          '<strong>Restare vicino a riva</strong> quando la spiaggia è deserta: c’è meno gente che può vederti.',
          '<strong>Niente alcol</strong> prima del bagno, ricorda la SSS.',
          '<strong>Di’ a qualcuno dove vai</strong> se scegli una riva isolata, e a che ora pensi di rientrare.')],
        ['L’uscita dall’acqua, il momento da curare', P(
          'A settembre il freddo raramente viene dall’acqua, ma dall’aria e dal vento quando esci. La scheda della SSS «Nuotare in acqua fredda», pensata per autunno e inverno, indica i gesti giusti: asciugarsi subito, mettere vestiti asciutti e caldi, evitare i posti ventosi e bere qualcosa di tiepido.',
          'La stessa scheda contiene un’idea perfetta per settembre: entrare in acqua regolarmente già quando l’estate volge al termine, per abituare il corpo al calo delle temperature. Se vuoi allungare la stagione, è il momento di cominciare.'
        )],
      ],
    },
  }),

  // 2. Quand le lac se refroidit
  A('quand-le-lac-se-refroidit-en-automne', 'brassage', [
    'Illustration à la gouache : un arbre nu au bord d’un lac brumeux, de la vapeur qui monte de l’eau et des tourbillons sous la surface, petit soleil jaune bas',
    'Gouache illustration: a bare tree on the shore of a misty lake, steam rising from the water and swirls below the surface, a small low yellow sun',
    'Gouache-Illustration: ein kahler Baum am Ufer eines dunstigen Sees, Dampf steigt vom Wasser auf, Wirbel unter der Oberfläche, kleine tiefe gelbe Sonne',
    'Illustrazione a guazzo: un albero spoglio sulla riva di un lago nebbioso, vapore che sale dall’acqua e vortici sotto la superficie, piccolo sole giallo basso',
  ], [ALP, DAO, EAWICE, OFEV_T, EAW], {
    fr: {
      titre: 'Comment un lac se refroidit en automne, et à quel rythme',
      h1: 'Quand le lac se refroidit : ce qui se passe dans l’eau en automne',
      desc: 'De septembre à novembre, les lacs suisses perdent 3 à 6 °C par mois en surface. Pourquoi, comment vent et nuits brassent l’eau, quels lacs tiennent.',
      bref: 'D’après les moyennes Alplakes (Eawag, 2023 à 2025), un grand lac du Plateau perd <strong>environ 3 à 6 °C par mois</strong> en surface entre septembre et novembre : le Léman passe de 20 °C en septembre à 15,6 °C en octobre et 11,8 °C en novembre. Les petits lacs vont plus vite, les grands et profonds plus lentement.',
      s: [
        ['Un lac qui a fait le plein de chaleur', P(
          'En été, un lac suisse est rangé en couches : une couche de surface chaude et légère, posée sur une eau profonde froide et plus lourde. Entre les deux, une zone de transition où la température chute vite, la thermocline. Au Léman, l’étude de Le Thi et ses collègues (Archives des Sciences, 2012) décrit une stratification de mai à octobre, puis une « dé-stratification » en fin d’automne et au début de l’hiver. Le principe est expliqué dans <a href="{blog:stratification-thermocline-lac}">Stratification et thermocline</a>.',
          'Tout l’automne, le lac rend à l’atmosphère la chaleur stockée pendant l’été. Ce n’est pas un interrupteur, c’est une lente descente.'
        )],
        ['Le rythme : quelques degrés par mois', P('Les moyennes mensuelles du modèle Alplakes (Eawag) pour 2023 à 2025, à 70 cm sous la surface, donnent une bonne idée du rythme :'),
          UL('<strong>Léman</strong> : 23,2 °C en août, 20,1 °C en septembre, 15,6 °C en octobre, 11,8 °C en novembre.',
            '<strong>Lac de Zurich</strong> : 24,4, puis 21,5, 16,3 et 11,6 °C.',
            '<strong>Lac Majeur</strong> : 24,6, puis 21,8, 17,8 et 13,8 °C.',
            '<strong>Greifensee</strong> : 25,7, puis 21,8, 15,9 et 10,5 °C.',
            '<strong>Lac de Silvaplana</strong>, à 1800 m : 16,9, puis 13,9, 9,7 et 6,2 °C.'),
          P('L’ordre de grandeur à retenir : <strong>3 à 6 °C de moins par mois</strong> en surface, la baisse la plus forte tombant souvent entre septembre et octobre. Ce sont des moyennes sur trois ans et sur tout le lac : une année, une semaine ou une baie peuvent s’en écarter nettement. Nous préférons ne pas donner de chiffre « par nuit » : aucune source fiable ne le publie de façon générale.')],
        ['Pourquoi le lac se refroidit par le haut', P(
          'La surface perd de la chaleur de plusieurs façons : les nuits plus longues et plus claires, l’air plus froid, l’évaporation, et le vent qui accélère tout cela. Une eau de surface qui se refroidit devient plus dense ; elle s’enfonce et se mélange à l’eau du dessous. La couche brassée s’épaissit, la thermocline descend, et peu à peu la différence entre le haut et le bas s’efface.',
          'Le Thi et ses collègues écrivent que le flux de chaleur et le vent sont les principaux facteurs extérieurs qui contrôlent la dynamique du Léman et sa structure thermique. L’Eawag le résume aussi : les températures d’un lac reflètent les processus de mélange, pilotés par les échanges de chaleur et le vent à la surface.'
        )],
        ['Le vent, accélérateur… et parfois douche froide', P(
          'Un coup de vent ne fait pas que refroidir la surface : il mélange. Après quelques jours de bise ou de vent d’ouest, l’eau de surface peut être nettement plus fraîche qu’avant, parce qu’elle a été mélangée avec l’eau plus froide d’en dessous.',
          'Le vent peut aussi pousser l’eau chaude de surface vers un bout du lac et faire remonter de l’eau profonde de l’autre côté. L’Eawag a documenté un tel épisode au Léman en juin 2025, avec une chute d’environ 8 °C près de Genève, prévue plusieurs jours à l’avance par Alplakes. Ce phénomène est surtout fréquent en début d’été, quand la couche chaude est mince ; en automne, garde simplement en tête que la température peut changer d’un jour à l’autre après un épisode venteux.'
        )],
        ['Petits lacs rapides, grands lacs lents', P(
          'Tous les lacs ne descendent pas au même pas. Entre septembre et octobre, d’après les mêmes moyennes Alplakes, le Greifensee perd 5,9 °C et le lac de Bret 5,7 °C, alors que le lac de Thoune perd 3,6 °C et le lac Majeur 4,0 °C. Les petits lacs peu profonds ont peu de réserve ; les grands lacs profonds ont un énorme volume d’eau à refroidir.',
          'Même à l’intérieur d’un lac, il y a des différences : au Léman, l’étude de 2012 note que le Petit-Lac, côté Genève, commence à refroidir en premier et plus vite que le Grand-Lac. Pour le classement des lacs les plus chauds en septembre, vois <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Derniers bains de septembre</a>.'
        )],
        ['Et après l’automne : le brassage d’hiver', P(
          'Quand toute la colonne d’eau a presque la même température, le vent peut la mélanger jusqu’au fond : c’est le brassage. L’Eawag explique que dans beaucoup de lacs suisses de moyenne et haute altitude, l’eau se mélange de la surface au fond au printemps et en automne. Les très grands lacs profonds comme le Léman, eux, ne se brassent en principe qu’à la fin de l’hiver, et pas complètement chaque année. Nous racontons tout cela dans <a href="{blog:brassage-du-lac}">Le brassage du lac</a>.',
          'Le climat change aussi ce calendrier : selon l’OFEV, la stratification commence plus tôt au printemps et se dissout plus tard en automne, et la surface des lacs s’est réchauffée d’environ 0,4 °C par décennie depuis 1980.'
        )],
        ['Ce que ça change pour toi', UL(
          '<strong>Septembre</strong> reste un mois de baignade agréable sur la plupart des lacs du Plateau, surtout au début.',
          '<strong>Octobre</strong> marque la vraie bascule : on passe souvent sous les 16 °C, et la sortie de l’eau devient le moment délicat.',
          '<strong>Novembre</strong> ressemble déjà à un bain d’hiver sur beaucoup de lacs. Si tu veux continuer, vois <a href="{blog:passer-du-bain-d-ete-au-bain-d-hiver}">Passer du bain d’été au bain d’hiver</a>.',
          '<strong>Regarde la mesure du jour</strong> plutôt qu’une moyenne : après un coup de vent, l’eau peut avoir perdu plusieurs degrés.')],
      ],
    },
    en: {
      titre: 'How a lake cools down in autumn, and how fast',
      h1: 'When the lake cools down: what happens in the water in autumn',
      desc: 'From September to November, Swiss lakes lose on average 3 to 6 °C a month at the surface. Why, how wind and nights mix the water, and which lakes hold out.',
      bref: 'According to Alplakes averages (Eawag, 2023 to 2025), a large lake on the Swiss Plateau loses <strong>about 3 to 6 °C a month</strong> at the surface between September and November: Lake Geneva goes from 20 °C in September to 15.6 °C in October and 11.8 °C in November. Small lakes go faster, large deep ones slower.',
      s: [
        ['A lake that has filled up with heat', P(
          'In summer a Swiss lake is arranged in layers: a warm, light surface layer sitting on cold, heavier deep water. In between is a transition zone where the temperature drops quickly, the thermocline. For Lake Geneva, the study by Le Thi and colleagues (Archives des Sciences, 2012) describes stratification from May to October, followed by “de-stratification” in late autumn and early winter. The principle is explained in <a href="{blog:stratification-thermocline-lac}">Stratification and thermocline</a>.',
          'All autumn long, the lake gives back to the atmosphere the heat it stored over the summer. It is not a switch, it is a slow descent.'
        )],
        ['The pace: a few degrees a month', P('The monthly averages from the Alplakes model (Eawag) for 2023 to 2025, 70 cm below the surface, give a good idea of the pace:'),
          UL('<strong>Lake Geneva</strong>: 23.2 °C in August, 20.1 °C in September, 15.6 °C in October, 11.8 °C in November.',
            '<strong>Lake Zurich</strong>: 24.4, then 21.5, 16.3 and 11.6 °C.',
            '<strong>Lake Maggiore</strong>: 24.6, then 21.8, 17.8 and 13.8 °C.',
            '<strong>Greifensee</strong>: 25.7, then 21.8, 15.9 and 10.5 °C.',
            '<strong>Lake Silvaplana</strong>, at 1800 m: 16.9, then 13.9, 9.7 and 6.2 °C.'),
          P('The order of magnitude to remember: <strong>3 to 6 °C less per month</strong> at the surface, with the biggest drop often between September and October. These are three-year averages for the whole lake: a given year, week or bay can differ markedly. We prefer not to give a “per night” figure: no reliable source publishes one in general terms.')],
        ['Why the lake cools from the top', P(
          'The surface loses heat in several ways: longer, clearer nights, colder air, evaporation, and wind that speeds all of this up. Surface water that cools becomes denser; it sinks and mixes with the water below. The mixed layer thickens, the thermocline goes deeper, and little by little the difference between top and bottom fades.',
          'Le Thi and colleagues write that heat flux and wind are the main external factors controlling the dynamics of Lake Geneva and its thermal structure. Eawag puts it the same way: lake temperatures reflect mixing processes, driven by heat exchange and wind at the surface.'
        )],
        ['Wind: accelerator… and sometimes a cold shower', P(
          'A gust of wind does more than cool the surface: it mixes. After a few days of bise or westerly wind, the surface water can be noticeably cooler than before, because it has been mixed with the colder water below.',
          'Wind can also push warm surface water to one end of the lake and bring deep water up at the other. Eawag documented such an event on Lake Geneva in June 2025, with a drop of about 8 °C near Geneva, forecast several days ahead by Alplakes. This is most common in early summer, when the warm layer is thin; in autumn, just bear in mind that the temperature can change from one day to the next after a windy spell.'
        )],
        ['Small lakes fast, large lakes slow', P(
          'Not all lakes go down at the same pace. Between September and October, according to the same Alplakes averages, the Greifensee loses 5.9 °C and Lac de Bret 5.7 °C, whereas Lake Thun loses 3.6 °C and Lake Maggiore 4.0 °C. Small shallow lakes have little reserve; large deep lakes have a huge volume of water to cool.',
          'Even within one lake there are differences: on Lake Geneva, the 2012 study notes that the Petit-Lac, on the Geneva side, starts cooling first and faster than the Grand-Lac. For the ranking of the warmest lakes in September, see <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Last swims of September</a>.'
        )],
        ['After autumn: winter turnover', P(
          'When the whole water column has almost the same temperature, wind can mix it to the bottom: this is turnover. Eawag explains that in many Swiss lakes at medium and high altitudes the water mixes from surface to bottom in spring and autumn. Very large deep lakes such as Lake Geneva, however, normally only mix at the end of winter, and not completely every year. We cover all of this in <a href="{blog:brassage-du-lac}">Lake turnover</a>.',
          'Climate change is shifting this calendar too: according to the FOEN, stratification starts earlier in spring and breaks up later in autumn, and lake surfaces have warmed by about 0.4 °C per decade since 1980.'
        )],
        ['What it means for you', UL(
          '<strong>September</strong> is still a pleasant swimming month on most Plateau lakes, especially early on.',
          '<strong>October</strong> is the real tipping point: the water often drops below 16 °C, and getting out becomes the tricky moment.',
          '<strong>November</strong> already feels like a winter swim on many lakes. If you want to keep going, see <a href="{blog:passer-du-bain-d-ete-au-bain-d-hiver}">From summer swimming to winter swimming</a>.',
          '<strong>Check the day’s reading</strong> rather than an average: after a windy spell the water may have lost several degrees.')],
      ],
    },
    de: {
      titre: 'Wie ein See im Herbst abkühlt, und wie schnell',
      h1: 'Wenn der See abkühlt: Was im Herbst im Wasser passiert',
      desc: 'Von September bis November verlieren Schweizer Seen an der Oberfläche 3 bis 6 °C pro Monat. Warum, wie Wind und Nächte mischen, welche Seen durchhalten.',
      bref: 'Nach den Alplakes-Mittelwerten (Eawag, 2023 bis 2025) verliert ein grosser Mittellandsee zwischen September und November an der Oberfläche <strong>etwa 3 bis 6 °C pro Monat</strong>: Der Genfersee sinkt von 20 °C im September auf 15,6 °C im Oktober und 11,8 °C im November. Kleine Seen kühlen schneller ab, grosse und tiefe langsamer.',
      s: [
        ['Ein See voller gespeicherter Wärme', P(
          'Im Sommer ist ein Schweizer See in Schichten geordnet: eine warme, leichte Oberflächenschicht über kaltem, schwererem Tiefenwasser. Dazwischen liegt eine Übergangszone, in der die Temperatur rasch fällt, die Sprungschicht. Für den Genfersee beschreibt die Studie von Le Thi und Kollegen (Archives des Sciences, 2012) eine Schichtung von Mai bis Oktober und danach eine «Entschichtung» im Spätherbst und Frühwinter. Das Prinzip erklären wir in <a href="{blog:stratification-thermocline-lac}">Schichtung und Sprungschicht</a>.',
          'Den ganzen Herbst über gibt der See die im Sommer gespeicherte Wärme an die Atmosphäre ab. Das ist kein Schalter, sondern ein langsamer Abstieg.'
        )],
        ['Das Tempo: einige Grad pro Monat', P('Die Monatsmittel des Alplakes-Modells (Eawag) für 2023 bis 2025, 70 cm unter der Oberfläche, zeigen das Tempo gut:'),
          UL('<strong>Genfersee</strong>: 23,2 °C im August, 20,1 °C im September, 15,6 °C im Oktober, 11,8 °C im November.',
            '<strong>Zürichsee</strong>: 24,4, dann 21,5, 16,3 und 11,6 °C.',
            '<strong>Lago Maggiore</strong>: 24,6, dann 21,8, 17,8 und 13,8 °C.',
            '<strong>Greifensee</strong>: 25,7, dann 21,8, 15,9 und 10,5 °C.',
            '<strong>Silvaplanersee</strong>, auf 1800 m: 16,9, dann 13,9, 9,7 und 6,2 °C.'),
          P('Die Grössenordnung zum Merken: <strong>3 bis 6 °C weniger pro Monat</strong> an der Oberfläche, mit dem stärksten Rückgang oft zwischen September und Oktober. Das sind Dreijahresmittel für den ganzen See: Ein einzelnes Jahr, eine Woche oder eine Bucht können deutlich abweichen. Eine Zahl «pro Nacht» nennen wir lieber nicht: Keine verlässliche Quelle veröffentlicht sie allgemein.')],
        ['Warum der See von oben abkühlt', P(
          'Die Oberfläche verliert auf mehreren Wegen Wärme: längere, klarere Nächte, kältere Luft, Verdunstung, und Wind, der all das beschleunigt. Oberflächenwasser, das abkühlt, wird dichter; es sinkt ab und vermischt sich mit dem Wasser darunter. Die durchmischte Schicht wird dicker, die Sprungschicht wandert nach unten, und nach und nach verschwindet der Unterschied zwischen oben und unten.',
          'Le Thi und Kollegen schreiben, dass Wärmefluss und Wind die wichtigsten äusseren Faktoren sind, die die Dynamik des Genfersees und seine thermische Struktur steuern. Die Eawag fasst es ebenso zusammen: Die Seetemperaturen spiegeln die Mischprozesse, die vom Wärmeaustausch und vom Wind an der Oberfläche angetrieben werden.'
        )],
        ['Der Wind: Beschleuniger… und manchmal kalte Dusche', P(
          'Ein Windstoss kühlt die Oberfläche nicht nur, er mischt. Nach einigen Tagen Bise oder Westwind kann das Oberflächenwasser deutlich kühler sein als vorher, weil es mit dem kälteren Wasser darunter vermischt wurde.',
          'Wind kann auch das warme Oberflächenwasser an ein Seeende schieben und am anderen Ende Tiefenwasser aufsteigen lassen. Die Eawag hat ein solches Ereignis im Juni 2025 am Genfersee dokumentiert, mit einem Temperatursturz von rund 8 °C bei Genf, den Alplakes mehrere Tage im Voraus vorhergesagt hatte. Das kommt vor allem im Frühsommer vor, wenn die warme Schicht dünn ist; im Herbst genügt es zu wissen, dass sich die Temperatur nach einer windigen Phase von einem Tag auf den anderen ändern kann.'
        )],
        ['Kleine Seen schnell, grosse Seen langsam', P(
          'Nicht alle Seen kühlen im gleichen Takt ab. Zwischen September und Oktober verliert der Greifensee nach denselben Alplakes-Mittelwerten 5,9 °C und der Lac de Bret 5,7 °C, der Thunersee dagegen 3,6 °C und der Lago Maggiore 4,0 °C. Kleine, flache Seen haben wenig Reserve; grosse, tiefe Seen müssen ein riesiges Wasservolumen abkühlen.',
          'Selbst innerhalb eines Sees gibt es Unterschiede: Am Genfersee hält die Studie von 2012 fest, dass der Petit-Lac auf der Genfer Seite zuerst und schneller abkühlt als der Grand-Lac. Die Rangliste der wärmsten Seen im September findest du in <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Die letzten Bäder im September</a>.'
        )],
        ['Nach dem Herbst: die Winterdurchmischung', P(
          'Wenn die ganze Wassersäule fast dieselbe Temperatur hat, kann der Wind sie bis zum Grund mischen: Das ist die Durchmischung. Die Eawag erklärt, dass sich in vielen Schweizer Seen mittlerer und höherer Lagen das Wasser im Frühling und im Herbst von der Oberfläche bis zum Grund mischt. Sehr grosse, tiefe Seen wie der Genfersee mischen sich dagegen in der Regel erst Ende Winter, und nicht jedes Jahr vollständig. Mehr dazu in <a href="{blog:brassage-du-lac}">Die Durchmischung des Sees</a>.',
          'Auch das Klima verschiebt diesen Kalender: Laut BAFU beginnt die Schichtung im Frühling früher und löst sich im Herbst später auf, und die Seeoberflächen haben sich seit 1980 um etwa 0,4 °C pro Jahrzehnt erwärmt.'
        )],
        ['Was das für dich heisst', UL(
          '<strong>Der September</strong> bleibt auf den meisten Mittellandseen ein angenehmer Badmonat, vor allem am Anfang.',
          '<strong>Der Oktober</strong> ist der eigentliche Wendepunkt: Das Wasser fällt oft unter 16 °C, und das Hinausgehen wird zum heiklen Moment.',
          '<strong>Der November</strong> fühlt sich auf vielen Seen schon wie ein Winterbad an. Wenn du weitermachen willst, lies <a href="{blog:passer-du-bain-d-ete-au-bain-d-hiver}">Vom Sommerbad zum Winterbad</a>.',
          '<strong>Schau auf den Tageswert</strong> statt auf ein Mittel: Nach einer windigen Phase kann das Wasser mehrere Grad verloren haben.')],
      ],
    },
    it: {
      titre: 'Come si raffredda un lago in autunno, e a che ritmo',
      h1: 'Quando il lago si raffredda: cosa succede nell’acqua in autunno',
      desc: 'Da settembre a novembre i laghi svizzeri perdono in superficie in media 3-6 °C al mese. Perché, come vento e notti rimescolano l’acqua e quali laghi resistono.',
      bref: 'Secondo le medie Alplakes (Eawag, 2023-2025), un grande lago dell’Altopiano perde in superficie <strong>circa 3-6 °C al mese</strong> tra settembre e novembre: il Lemano passa da 20 °C a settembre a 15,6 °C a ottobre e 11,8 °C a novembre. I piccoli laghi vanno più veloci, quelli grandi e profondi più lenti.',
      s: [
        ['Un lago pieno di calore', P(
          'In estate un lago svizzero è ordinato a strati: uno strato superficiale caldo e leggero, appoggiato su un’acqua profonda fredda e più pesante. In mezzo c’è una zona di transizione dove la temperatura cala in fretta, il termoclino. Per il Lemano, lo studio di Le Thi e colleghi (Archives des Sciences, 2012) descrive una stratificazione da maggio a ottobre, poi una «destratificazione» a fine autunno e inizio inverno. Il principio è spiegato in <a href="{blog:stratification-thermocline-lac}">Stratificazione e termoclino</a>.',
          'Per tutto l’autunno il lago restituisce all’atmosfera il calore accumulato d’estate. Non è un interruttore, è una lenta discesa.'
        )],
        ['Il ritmo: qualche grado al mese', P('Le medie mensili del modello Alplakes (Eawag) per il 2023-2025, a 70 cm sotto la superficie, danno una buona idea del ritmo:'),
          UL('<strong>Lemano</strong>: 23,2 °C ad agosto, 20,1 °C a settembre, 15,6 °C a ottobre, 11,8 °C a novembre.',
            '<strong>Lago di Zurigo</strong>: 24,4, poi 21,5, 16,3 e 11,6 °C.',
            '<strong>Lago Maggiore</strong>: 24,6, poi 21,8, 17,8 e 13,8 °C.',
            '<strong>Greifensee</strong>: 25,7, poi 21,8, 15,9 e 10,5 °C.',
            '<strong>Lago di Silvaplana</strong>, a 1800 m: 16,9, poi 13,9, 9,7 e 6,2 °C.'),
          P('L’ordine di grandezza da ricordare: <strong>3-6 °C in meno al mese</strong> in superficie, con il calo più forte spesso tra settembre e ottobre. Sono medie su tre anni e su tutto il lago: un singolo anno, una settimana o una baia possono discostarsene parecchio. Preferiamo non dare una cifra «per notte»: nessuna fonte affidabile la pubblica in modo generale.')],
        ['Perché il lago si raffredda dall’alto', P(
          'La superficie perde calore in vari modi: notti più lunghe e più serene, aria più fredda, evaporazione e vento che accelera tutto. L’acqua di superficie che si raffredda diventa più densa; scende e si mescola con l’acqua sottostante. Lo strato rimescolato si ispessisce, il termoclino scende e a poco a poco la differenza tra sopra e sotto si attenua.',
          'Le Thi e colleghi scrivono che il flusso di calore e il vento sono i principali fattori esterni che controllano la dinamica del Lemano e la sua struttura termica. L’Eawag lo riassume allo stesso modo: le temperature di un lago riflettono i processi di rimescolamento, guidati dagli scambi di calore e dal vento in superficie.'
        )],
        ['Il vento: acceleratore… e a volte doccia fredda', P(
          'Una raffica di vento non si limita a raffreddare la superficie: rimescola. Dopo qualche giorno di bise o di vento da ovest, l’acqua di superficie può essere molto più fresca di prima, perché è stata mescolata con l’acqua più fredda di sotto.',
          'Il vento può anche spingere l’acqua calda di superficie verso un’estremità del lago e far risalire acqua profonda dall’altra. L’Eawag ha documentato un episodio del genere nel Lemano nel giugno 2025, con un calo di circa 8 °C vicino a Ginevra, previsto con giorni di anticipo da Alplakes. Succede soprattutto a inizio estate, quando lo strato caldo è sottile; in autunno basta ricordare che dopo un periodo ventoso la temperatura può cambiare da un giorno all’altro.'
        )],
        ['Piccoli laghi veloci, grandi laghi lenti', P(
          'Non tutti i laghi scendono allo stesso passo. Tra settembre e ottobre, secondo le stesse medie Alplakes, il Greifensee perde 5,9 °C e il lago di Bret 5,7 °C, mentre il lago di Thun perde 3,6 °C e il lago Maggiore 4,0 °C. I piccoli laghi poco profondi hanno poca riserva; i grandi laghi profondi hanno un enorme volume d’acqua da raffreddare.',
          'Anche all’interno di uno stesso lago ci sono differenze: nel Lemano lo studio del 2012 nota che il Petit-Lac, dal lato di Ginevra, comincia a raffreddarsi per primo e più in fretta del Grand-Lac. Per la classifica dei laghi più caldi a settembre, vedi <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Ultimi bagni di settembre</a>.'
        )],
        ['Dopo l’autunno: il rimescolamento invernale', P(
          'Quando tutta la colonna d’acqua ha quasi la stessa temperatura, il vento può mescolarla fino al fondo: è il rimescolamento. L’Eawag spiega che in molti laghi svizzeri di media e alta quota l’acqua si mescola dalla superficie al fondo in primavera e in autunno. I laghi molto grandi e profondi come il Lemano, invece, di norma si rimescolano solo a fine inverno, e non completamente ogni anno. Ne parliamo in <a href="{blog:brassage-du-lac}">Il rimescolamento del lago</a>.',
          'Anche il clima sposta questo calendario: secondo l’UFAM, la stratificazione inizia prima in primavera e si dissolve più tardi in autunno, e la superficie dei laghi si è riscaldata di circa 0,4 °C per decennio dal 1980.'
        )],
        ['Cosa cambia per te', UL(
          '<strong>Settembre</strong> resta un mese piacevole per il bagno sulla maggior parte dei laghi dell’Altopiano, soprattutto all’inizio.',
          '<strong>Ottobre</strong> segna la vera svolta: spesso si scende sotto i 16 °C e l’uscita dall’acqua diventa il momento delicato.',
          '<strong>Novembre</strong> somiglia già a un bagno invernale su molti laghi. Se vuoi continuare, vedi <a href="{blog:passer-du-bain-d-ete-au-bain-d-hiver}">Dal bagno estivo al bagno invernale</a>.',
          '<strong>Guarda la misura del giorno</strong> e non una media: dopo un periodo ventoso l’acqua può aver perso diversi gradi.')],
      ],
    },
  }),

  // 3. De l’été à l’hiver
  A('passer-du-bain-d-ete-au-bain-d-hiver', 'clubs-bain-d-hiver', [
    'Illustration à la gouache : un ponton en bois avec une échelle au-dessus d’un lac brumeux, des peignoirs suspendus à la balustrade, montagnes enneigées et lueur jaune à l’horizon',
    'Gouache illustration: a wooden jetty with a ladder above a misty lake, bathrobes hanging on the railing, snowy mountains and a yellow glow on the horizon',
    'Gouache-Illustration: ein Holzsteg mit Leiter über einem dunstigen See, Bademäntel hängen am Geländer, verschneite Berge und gelbes Leuchten am Horizont',
    'Illustrazione a guazzo: un pontile di legno con una scaletta su un lago nebbioso, accappatoi appesi alla ringhiera, montagne innevate e un bagliore giallo all’orizzonte',
  ], [SSSF, HELSANA, CHUV, MSD, BPA], {
    fr: {
      titre: 'Du bain d’été au bain d’hiver : continuer en automne',
      h1: 'Passer du bain d’été au bain d’hiver : continuer à se baigner en automne',
      desc: 'La SSS conseille d’aller dans l’eau régulièrement dès la fin de l’été pour s’habituer au froid. Progression, signaux du corps, matériel et groupe, pas à pas.',
      bref: 'La meilleure façon de devenir nageur d’hiver, c’est de <strong>ne pas arrêter en septembre</strong>. La fiche « Nager en eau froide » de la Société Suisse de Sauvetage le dit : l’idéal est d’aller dans l’eau régulièrement dès que l’été touche à sa fin, pour habituer lentement le corps à la baisse des températures.',
      s: [
        ['L’idée : suivre le lac, semaine après semaine', P(
          'Un lac suisse ne passe pas de 22 à 8 °C du jour au lendemain. D’après les moyennes Alplakes de l’Eawag pour 2023 à 2025, le Léman perd environ 4 °C par mois entre septembre et novembre, et beaucoup de lacs du Plateau suivent un rythme semblable (voir <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Quand le lac se refroidit en automne</a>). En te baignant régulièrement, tu descends avec lui, par petites marches.',
          'C’est exactement ce que recommande la SSS : se baigner régulièrement dès la fin de l’été. Helsana, dans son guide réalisé avec la SSS et la Croix-Rouge, conseille aussi de faire des sorties régulières dans l’eau dès l’été. Le CHUV ajoute qu’on peut s’habituer au froid à petites doses, par exemple sous la douche du matin.'
        )],
        ['D’abord, la question de la santé', P(
          'La SSS et Helsana rappellent que la baignade en eau froide demande une bonne condition physique. En cas de doute, consulte un médecin avant de commencer. Helsana précise que les personnes qui ont des problèmes cardiovasculaires ou d’autres problèmes de santé devraient y renoncer ou demander un avis médical au préalable. Le magazine du CHUV écrit qu’elle est déconseillée aux personnes sujettes à une pathologie cardiaque.',
          'L’entrée dans l’eau froide provoque un réflexe : souffle coupé, respiration et cœur qui s’accélèrent. C’est ce qu’on appelle le choc froid, expliqué dans <a href="{blog:choc-thermique-eau-froide}">Choc thermique : les 90 premières secondes</a>. Plus l’eau est froide, plus il est marqué : raison de plus pour y aller pas à pas.'
        )],
        ['La progression, pas à pas', UL(
          '<strong>Régularité avant durée</strong> : mieux vaut deux ou trois bains courts par semaine qu’un long bain de temps en temps. C’est la régularité qui habitue le corps.',
          '<strong>Entrer lentement</strong> : la SSS demande de se mouiller, de prendre son temps et de respirer calmement et régulièrement, à l’entrée comme pendant tout le bain.',
          '<strong>Raccourcir quand l’eau baisse</strong> : en été tu nages longtemps ; en automne, tu raccourcis. La SSS et Helsana donnent une règle d’or : température de l’eau en degrés = durée maximale en minutes (5 °C = 5 minutes). C’est un plafond, pas un objectif.',
          '<strong>Commencer très court</strong> dès que l’eau devient froide : quelques secondes, puis on allonge progressivement, selon la SSS.',
          '<strong>Tête hors de l’eau</strong> quand elle refroidit, avec un bonnet : la SSS conseille d’éviter de plonger la tête.'),
          P('Pour un plan semaine par semaine, vois notre <a href="{blog:programme-4-semaines-bain-d-hiver}">programme de 4 semaines</a>.')],
        ['Écouter les signaux du corps', P(
          'La règle la plus simple vient de la SSS et d’Helsana : si tu ne te sens pas bien, tu sors immédiatement. Helsana insiste aussi sur la respiration, qui doit rester consciente, calme et régulière, sans halètement.',
          'Le Manuel MSD décrit les premiers signes d’hypothermie : frissons intenses, claquements de dents, gestes lents et maladroits, réflexion brouillée, jugement altéré. Si tu remarques cela chez toi ou chez quelqu’un d’autre, c’est le signal pour sortir, se sécher et se réchauffer, pas pour « tenir encore un peu ». Le même manuel note que l’alcool favorise la perte de chaleur : la SSS demande de ne pas en boire avant d’aller dans l’eau.'
        )],
        ['Le matériel qui arrive avec l’automne', P('La liste de la SSS pour l’eau froide est courte :'),
          UL('un <strong>bonnet</strong> (de bain, en néoprène ou d’hiver) ;',
            'si nécessaire, des <strong>gants et chaussons en néoprène</strong> ;',
            'une <strong>aide à la flottaison</strong> : bouée de natation, sac étanche, éventuellement gilet ;',
            'une <strong>boisson tiède</strong> ;',
            'une <strong>serviette</strong> et des <strong>vêtements secs et chauds</strong> pour après.'),
          P('Tout cela s’ajoute petit à petit, au fil des semaines. Le détail est dans <a href="{blog:materiel-bain-d-hiver}">Le matériel du bain d’hiver</a>.')],
        ['Jamais seul : trouver son groupe', P(
          'La SSS le dit sans détour : ne va jamais seul dans l’eau, fais-toi accompagner ou rejoins un groupe. Helsana : emmène toujours une deuxième personne. En été, nager seul est déjà un risque : le BPA constate qu’environ une personne sur cinq se baigne seule, et que l’aide fait souvent défaut en cas de malaise ou d’épuisement. En eau froide, c’est encore plus vrai.',
          'L’automne est le bon moment pour trouver des compagnons de bain : beaucoup de groupes se forment à la fin de l’été, et un groupe aide aussi à rester régulier. Des idées dans <a href="{blog:bain-d-hiver-en-groupe-suisse}">Se baigner en groupe en hiver</a>.'
        )],
        ['Après le bain, l’autre moitié de l’entraînement', P(
          'La SSS et Helsana donnent les mêmes consignes : se sécher soigneusement, mettre des vêtements chauds et secs, boire quelque chose de tiède pour se réchauffer de l’intérieur. La SSS ajoute d’éviter la douche chaude, les endroits venteux et les gros efforts sportifs juste après.',
          'Choisis enfin un lieu facile : la SSS recommande une entrée et une sortie simples et sûres, idéalement par étapes. Un ponton avec une échelle, une plage en pente douce, et c’est parti pour une saison qui ne s’arrête plus en septembre.'
        )],
      ],
    },
    en: {
      titre: 'From summer to winter swimming: keep going in autumn',
      h1: 'From summer swimming to winter swimming: keep swimming through autumn',
      desc: 'The SLRG advises going in the water regularly from the end of summer to get used to the cold. Progression, body signals, gear and groups, step by step.',
      bref: 'The best way to become a winter swimmer is <strong>not to stop in September</strong>. The Swiss Lifesaving Society’s “Swimming in cold water” sheet says so: ideally, go into the water regularly as soon as summer draws to a close, to get your body slowly used to falling temperatures.',
      s: [
        ['The idea: follow the lake, week after week', P(
          'A Swiss lake does not go from 22 to 8 °C overnight. According to Eawag’s Alplakes averages for 2023 to 2025, Lake Geneva loses about 4 °C a month between September and November, and many Plateau lakes follow a similar pace (see <a href="{blog:quand-le-lac-se-refroidit-en-automne}">When the lake cools down in autumn</a>). By swimming regularly, you go down with it, one small step at a time.',
          'That is exactly what the SLRG recommends: swim regularly from the end of summer. Helsana, in its guide written with the SLRG and the Red Cross, also advises regular dips from summer onwards. The CHUV adds that you can get used to the cold in small doses, for example in your morning shower.'
        )],
        ['First, the health question', P(
          'The SLRG and Helsana point out that cold-water swimming requires good physical fitness. If in doubt, see a doctor before you start. Helsana specifies that people with cardiovascular or other health problems should give it up or get medical advice first. The CHUV magazine writes that it is not recommended for people with heart conditions.',
          'Getting into cold water triggers a reflex: a gasp, faster breathing and heart rate. This is called cold shock, explained in <a href="{blog:choc-thermique-eau-froide}">Cold shock: the first 90 seconds</a>. The colder the water, the stronger it is: all the more reason to go step by step.'
        )],
        ['Progression, step by step', UL(
          '<strong>Regularity before duration</strong>: two or three short dips a week are better than a long swim now and then. Regularity is what gets the body used to it.',
          '<strong>Go in slowly</strong>: the SLRG asks you to wet yourself, take your time and breathe calmly and regularly, both when getting in and throughout the swim.',
          '<strong>Shorten as the water drops</strong>: in summer you swim for a long time; in autumn, you cut back. The SLRG and Helsana give a golden rule: water temperature in degrees = maximum time in minutes (5 °C = 5 minutes). It is a ceiling, not a target.',
          '<strong>Start very short</strong> once the water gets cold: a few seconds, then gradually longer, says the SLRG.',
          '<strong>Head above water</strong> as it cools, with a cap: the SLRG advises against putting your head under.'),
          P('For a week-by-week plan, see our <a href="{blog:programme-4-semaines-bain-d-hiver}">4-week programme</a>.')],
        ['Listening to your body', P(
          'The simplest rule comes from the SLRG and Helsana: if you do not feel well, get out immediately. Helsana also stresses breathing, which should stay conscious, calm and regular, without gasping.',
          'The MSD Manual describes the first signs of hypothermia: intense shivering, chattering teeth, slow and clumsy movements, muddled thinking, impaired judgement. If you notice this in yourself or someone else, it is the signal to get out, dry off and warm up, not to “hold on a bit longer”. The same manual notes that alcohol increases heat loss: the SLRG asks you not to drink before going into the water.'
        )],
        ['The gear that comes with autumn', P('The SLRG’s list for cold water is short:'),
          UL('a <strong>cap</strong> (swim cap, neoprene cap or woolly hat);',
            'if needed, <strong>neoprene gloves and socks</strong>;',
            'a <strong>flotation aid</strong>: swim buoy, dry bag, possibly a vest;',
            'a <strong>warm drink</strong>;',
            'a <strong>towel</strong> and <strong>dry, warm clothes</strong> for afterwards.'),
          P('All of this gets added little by little, over the weeks. The details are in <a href="{blog:materiel-bain-d-hiver}">Winter swimming gear</a>.')],
        ['Never alone: find your group', P(
          'The SLRG is blunt: never go into the water alone, have someone with you or join a group. Helsana: always take a second person. In summer, swimming alone is already a risk: the BFU found that about one person in five swims alone, and that help is often missing in case of illness or exhaustion. In cold water, this is even more true.',
          'Autumn is the right time to find swimming companions: many groups form at the end of summer, and a group also helps you stay regular. Ideas in <a href="{blog:bain-d-hiver-en-groupe-suisse}">Winter swimming in a group</a>.'
        )],
        ['After the swim, the other half of the training', P(
          'The SLRG and Helsana give the same instructions: dry yourself carefully, put on warm, dry clothes, drink something warm to heat up from the inside. The SLRG adds that you should avoid a hot shower, windy spots and hard exercise right afterwards.',
          'Finally, choose an easy spot: the SLRG recommends a simple, safe way in and out, ideally in stages. A jetty with a ladder, a gently sloping beach, and you are set for a season that no longer stops in September.'
        )],
      ],
    },
    de: {
      titre: 'Vom Sommer- zum Winterbad: im Herbst weiterbaden',
      h1: 'Vom Sommerbad zum Winterbad: im Herbst einfach weiterbaden',
      desc: 'Die SLRG rät, ab Sommerende regelmässig ins Wasser zu gehen, um sich an Kälte zu gewöhnen. Aufbau, Körpersignale, Ausrüstung und Gruppe, Schritt für Schritt.',
      bref: 'Der beste Weg zum Winterschwimmen: <strong>im September nicht aufhören</strong>. Das Merkblatt «Schwimmen in kaltem Wasser» der Schweizerischen Lebensrettungs-Gesellschaft sagt es: Ideal ist es, regelmässig ins Wasser zu gehen, sobald sich der Sommer dem Ende zuneigt, damit sich der Körper langsam an die sinkenden Temperaturen gewöhnt.',
      s: [
        ['Die Idee: dem See Woche für Woche folgen', P(
          'Ein Schweizer See fällt nicht über Nacht von 22 auf 8 °C. Nach den Alplakes-Mittelwerten der Eawag für 2023 bis 2025 verliert der Genfersee zwischen September und November rund 4 °C pro Monat, und viele Mittellandseen folgen einem ähnlichen Takt (siehe <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Wann der See im Herbst abkühlt</a>). Wenn du regelmässig badest, gehst du mit ihm hinunter, in kleinen Stufen.',
          'Genau das empfiehlt die SLRG: ab Sommerende regelmässig baden. Auch Helsana rät in ihrem mit SLRG und Rotem Kreuz erstellten Ratgeber zu regelmässigen Gängen ins Wasser schon ab dem Sommer. Das CHUV ergänzt, dass man sich in kleinen Dosen an die Kälte gewöhnen kann, zum Beispiel unter der Morgendusche.'
        )],
        ['Zuerst die Gesundheitsfrage', P(
          'SLRG und Helsana erinnern daran, dass Schwimmen in kaltem Wasser eine gute körperliche Verfassung verlangt. Im Zweifel vorher eine Ärztin oder einen Arzt fragen. Helsana präzisiert, dass Menschen mit Herz-Kreislauf- oder anderen gesundheitlichen Problemen darauf verzichten oder sich vorher ärztlich beraten lassen sollten. Das CHUV-Magazin schreibt, dass es Menschen mit Herzerkrankungen abgeraten wird.',
          'Der Einstieg ins kalte Wasser löst einen Reflex aus: Atem stockt, Atmung und Puls beschleunigen sich. Das ist der Kälteschock, erklärt in <a href="{blog:choc-thermique-eau-froide}">Kälteschock: die ersten 90 Sekunden</a>. Je kälter das Wasser, desto stärker ist er: ein Grund mehr, Schritt für Schritt vorzugehen.'
        )],
        ['Der Aufbau, Schritt für Schritt', UL(
          '<strong>Regelmässigkeit vor Dauer</strong>: Zwei oder drei kurze Bäder pro Woche sind besser als ab und zu ein langes. Die Regelmässigkeit gewöhnt den Körper.',
          '<strong>Langsam hineingehen</strong>: Die SLRG verlangt, sich nass zu machen, sich Zeit zu lassen und beim Einstieg wie während des ganzen Bads ruhig und regelmässig zu atmen.',
          '<strong>Kürzer werden, wenn das Wasser sinkt</strong>: Im Sommer schwimmst du lange, im Herbst verkürzt du. SLRG und Helsana nennen eine goldene Regel: Wassertemperatur in Grad = maximale Dauer in Minuten (5 °C = 5 Minuten). Das ist eine Obergrenze, kein Ziel.',
          '<strong>Sehr kurz beginnen</strong>, sobald das Wasser kalt wird: einige Sekunden, dann schrittweise länger, so die SLRG.',
          '<strong>Kopf über Wasser</strong>, wenn es kühler wird, mit Mütze: Die SLRG rät, nicht unterzutauchen.'),
          P('Einen Plan Woche für Woche findest du in unserem <a href="{blog:programme-4-semaines-bain-d-hiver}">4-Wochen-Programm</a>.')],
        ['Auf die Signale des Körpers hören', P(
          'Die einfachste Regel kommt von SLRG und Helsana: Wenn du dich nicht wohlfühlst, gehst du sofort hinaus. Helsana betont auch die Atmung, die bewusst, ruhig und regelmässig bleiben soll, ohne Keuchen.',
          'Das MSD Manual beschreibt die ersten Anzeichen einer Unterkühlung: starkes Zittern, Zähneklappern, langsame und ungeschickte Bewegungen, getrübtes Denken, beeinträchtigtes Urteilsvermögen. Bemerkst du das bei dir oder bei jemand anderem, ist es das Signal, hinauszugehen, sich abzutrocknen und aufzuwärmen, nicht «noch ein bisschen durchzuhalten». Dasselbe Handbuch hält fest, dass Alkohol den Wärmeverlust fördert: Die SLRG verlangt, vor dem Baden keinen zu trinken.'
        )],
        ['Die Ausrüstung, die mit dem Herbst kommt', P('Die Liste der SLRG für kaltes Wasser ist kurz:'),
          UL('eine <strong>Mütze</strong> (Badekappe, Neoprenmütze oder Wintermütze);',
            'falls nötig <strong>Neoprenhandschuhe und -socken</strong>;',
            'eine <strong>Schwimmhilfe</strong>: Schwimmboje, Drybag, eventuell Weste;',
            'ein <strong>lauwarmes Getränk</strong>;',
            'ein <strong>Badetuch</strong> und <strong>trockene, warme Kleider</strong> für danach.'),
          P('All das kommt nach und nach dazu, Woche für Woche. Details in <a href="{blog:materiel-bain-d-hiver}">Die Ausrüstung fürs Winterbaden</a>.')],
        ['Nie allein: deine Gruppe finden', P(
          'Die SLRG sagt es klar: Geh nie allein ins Wasser, lass dich begleiten oder schliess dich einer Gruppe an. Helsana: Nimm immer eine zweite Person mit. Schon im Sommer ist Alleinschwimmen ein Risiko: Laut BFU badet etwa jede fünfte Person allein, und bei Unwohlsein oder Erschöpfung fehlt oft rasche Hilfe. In kaltem Wasser gilt das umso mehr.',
          'Der Herbst ist der richtige Moment, um Badegspänli zu finden: Viele Gruppen bilden sich Ende Sommer, und eine Gruppe hilft auch, dranzubleiben. Ideen in <a href="{blog:bain-d-hiver-en-groupe-suisse}">Winterbaden in der Gruppe</a>.'
        )],
        ['Nach dem Bad: die andere Hälfte des Trainings', P(
          'SLRG und Helsana geben dieselben Anweisungen: sich gut abtrocknen, warme und trockene Kleider anziehen, etwas Lauwarmes trinken, um sich von innen zu wärmen. Die SLRG ergänzt: keine heisse Dusche, keine windigen Orte und keine grosse sportliche Anstrengung gleich danach.',
          'Wähle zum Schluss einen einfachen Ort: Die SLRG empfiehlt einen einfachen, sicheren Ein- und Ausstieg, am besten stufenweise. Ein Steg mit Leiter, ein sanft abfallender Strand, und schon beginnt eine Saison, die im September nicht mehr aufhört.'
        )],
      ],
    },
    it: {
      titre: 'Dal bagno estivo al bagno invernale: continuare in autunno',
      h1: 'Dal bagno estivo al bagno invernale: continuare a nuotare in autunno',
      desc: 'La SSS consiglia di entrare in acqua regolarmente da fine estate per abituarsi al freddo. Progressione, segnali del corpo, attrezzatura e gruppo.',
      bref: 'Il modo migliore per diventare nuotatore invernale è <strong>non smettere a settembre</strong>. La scheda «Nuotare in acqua fredda» della Società Svizzera di Salvataggio lo dice: l’ideale è entrare in acqua regolarmente già quando l’estate volge al termine, per abituare lentamente il corpo al calo delle temperature.',
      s: [
        ['L’idea: seguire il lago, settimana dopo settimana', P(
          'Un lago svizzero non passa da 22 a 8 °C da un giorno all’altro. Secondo le medie Alplakes dell’Eawag per il 2023-2025, il Lemano perde circa 4 °C al mese tra settembre e novembre, e molti laghi dell’Altopiano seguono un ritmo simile (vedi <a href="{blog:quand-le-lac-se-refroidit-en-automne}">Quando il lago si raffredda in autunno</a>). Facendo il bagno regolarmente, scendi con lui, a piccoli gradini.',
          'È proprio ciò che raccomanda la SSS: fare il bagno regolarmente da fine estate. Anche Helsana, nella sua guida realizzata con la SSS e la Croce Rossa, consiglia uscite regolari in acqua già dall’estate. Il CHUV aggiunge che ci si può abituare al freddo a piccole dosi, per esempio sotto la doccia del mattino.'
        )],
        ['Prima di tutto, la salute', P(
          'La SSS e Helsana ricordano che nuotare in acqua fredda richiede una buona condizione fisica. Nel dubbio, consulta un medico prima di cominciare. Helsana precisa che chi ha problemi cardiovascolari o altri problemi di salute dovrebbe rinunciare o chiedere prima un parere medico. Il magazine del CHUV scrive che è sconsigliato a chi soffre di patologie cardiache.',
          'L’ingresso in acqua fredda provoca un riflesso: respiro mozzato, respirazione e battito che accelerano. È lo shock da freddo, spiegato in <a href="{blog:choc-thermique-eau-froide}">Shock termico: i primi 90 secondi</a>. Più l’acqua è fredda, più è forte: un motivo in più per procedere passo dopo passo.'
        )],
        ['La progressione, passo per passo', UL(
          '<strong>Regolarità prima della durata</strong>: meglio due o tre bagni brevi alla settimana che un bagno lungo ogni tanto. È la regolarità che abitua il corpo.',
          '<strong>Entrare lentamente</strong>: la SSS chiede di bagnarsi, prendersi il tempo e respirare in modo calmo e regolare, all’ingresso come per tutto il bagno.',
          '<strong>Accorciare quando l’acqua scende</strong>: d’estate nuoti a lungo, in autunno accorci. La SSS e Helsana danno una regola d’oro: temperatura dell’acqua in gradi = durata massima in minuti (5 °C = 5 minuti). È un tetto, non un obiettivo.',
          '<strong>Cominciare brevissimo</strong> quando l’acqua diventa fredda: qualche secondo, poi si allunga gradualmente, secondo la SSS.',
          '<strong>Testa fuori dall’acqua</strong> quando si raffredda, con una cuffia: la SSS consiglia di non immergere la testa.'),
          P('Per un piano settimana per settimana, vedi il nostro <a href="{blog:programme-4-semaines-bain-d-hiver}">programma di 4 settimane</a>.')],
        ['Ascoltare i segnali del corpo', P(
          'La regola più semplice viene dalla SSS e da Helsana: se non ti senti bene, esci subito. Helsana insiste anche sulla respirazione, che deve restare consapevole, calma e regolare, senza ansimare.',
          'Il Manuale MSD descrive i primi segni dell’ipotermia: brividi intensi, denti che battono, movimenti lenti e goffi, pensiero confuso, giudizio alterato. Se lo noti in te o in qualcun altro, è il segnale per uscire, asciugarsi e scaldarsi, non per «resistere ancora un po’». Lo stesso manuale nota che l’alcol favorisce la perdita di calore: la SSS chiede di non berne prima di entrare in acqua.'
        )],
        ['L’attrezzatura che arriva con l’autunno', P('La lista della SSS per l’acqua fredda è breve:'),
          UL('una <strong>cuffia</strong> (da nuoto, in neoprene o un berretto invernale);',
            'se necessario, <strong>guanti e calzari in neoprene</strong>;',
            'un <strong>ausilio al galleggiamento</strong>: boa da nuoto, sacca stagna, eventualmente un giubbotto;',
            'una <strong>bevanda tiepida</strong>;',
            'un <strong>asciugamano</strong> e <strong>vestiti asciutti e caldi</strong> per dopo.'),
          P('Tutto questo si aggiunge poco a poco, settimana dopo settimana. I dettagli sono in <a href="{blog:materiel-bain-d-hiver}">L’attrezzatura per il bagno invernale</a>.')],
        ['Mai da soli: trovare il proprio gruppo', P(
          'La SSS lo dice chiaramente: non entrare mai in acqua da solo, fatti accompagnare o unisciti a un gruppo. Helsana: porta sempre con te una seconda persona. Già d’estate nuotare da soli è un rischio: l’UPI rileva che circa una persona su cinque fa il bagno da sola e che in caso di malore o sfinimento spesso manca un aiuto rapido. In acqua fredda vale ancora di più.',
          'L’autunno è il momento giusto per trovare compagni di bagno: molti gruppi si formano a fine estate, e un gruppo aiuta anche a restare costanti. Idee in <a href="{blog:bain-d-hiver-en-groupe-suisse}">Il bagno invernale in gruppo</a>.'
        )],
        ['Dopo il bagno, l’altra metà dell’allenamento', P(
          'La SSS e Helsana danno le stesse indicazioni: asciugarsi bene, mettere vestiti caldi e asciutti, bere qualcosa di tiepido per scaldarsi dall’interno. La SSS aggiunge di evitare la doccia calda, i posti ventosi e gli sforzi sportivi intensi subito dopo.',
          'Scegli infine un posto facile: la SSS raccomanda un’entrata e un’uscita semplici e sicure, idealmente a gradini. Un pontile con una scaletta, una spiaggia in leggera pendenza, ed ecco una stagione che non si ferma più a settembre.'
        )],
      ],
    },
  }, true),

  // 4. Balades dans les vignobles
  A('balades-vignobles-bord-du-lac-automne', 'guide-lavaux', [
    'Illustration à la gouache : vignes en terrasses descendant vers un lac, murets de pierre, maisonnettes, arbres jaunis, petit port avec barques, montagnes et soleil jaune',
    'Gouache illustration: terraced vineyards running down to a lake, stone walls, small houses, yellowing trees, a little harbour with boats, mountains and a yellow sun',
    'Gouache-Illustration: Rebterrassen, die zu einem See abfallen, Steinmauern, kleine Häuser, gelb werdende Bäume, ein kleiner Hafen mit Booten, Berge und gelbe Sonne',
    'Illustrazione a guazzo: vigneti a terrazze che scendono verso un lago, muretti di pietra, casette, alberi ingialliti, un piccolo porto con barche, montagne e sole giallo',
  ], [LAVAUX, BIEL, VULLY, RANDO_NE, TI], {
    fr: {
      titre: 'Balades dans les vignobles au bord des lacs en automne',
      h1: 'Balades d’automne dans les vignobles au bord des lacs suisses',
      desc: 'Lavaux, lac de Bienne, Vully, Auvernier, Mendrisiotto : cinq balades dans les vignes au-dessus de l’eau, en train, bus ou bateau, avec les bons réflexes.',
      bref: 'En automne, les vignes au bord des lacs prennent leurs couleurs et les sentiers se vident. Voici cinq balades vérifiées, du <strong>Lavaux</strong> au <strong>Mendrisiotto</strong>, toutes accessibles en <strong>transports publics</strong>.',
      s: [
        ['Pourquoi l’automne est la saison des vignes', P(
          'Quand l’eau devient trop fraîche pour de longs bains, les rives des lacs offrent une autre saison : celle des vignes. Beaucoup de vignobles suisses descendent jusqu’à l’eau, sur les pentes ensoleillées, et les chemins qui les traversent sont faciles, souvent goudronnés, avec le lac en contrebas tout du long.',
          'Ce sont aussi des chemins de travail : la Région de Fribourg rappelle, pour le Vully, que les chemins viticoles servent aux vignerons pour accéder à leurs parcelles. En automne, c’est la saison des vendanges : laisse passer les tracteurs, ne gêne pas les équipes et ne touche pas au raisin, il appartient au vigneron. Nous ne donnons ici aucune date de fête des vendanges : elles changent chaque année, renseigne-toi auprès de l’office du tourisme local.'
        )],
        ['Lavaux, au-dessus du Léman', P(
          'Le Lavaux, entre Lausanne et Vevey, est inscrit au patrimoine mondial de l’UNESCO. MySwitzerland le présente comme le plus grand vignoble d’un seul tenant de Suisse, avec environ 800 hectares de terrasses, et cite des villages comme Saint-Saphorin, Epesses ou le Dézaley.',
          'Pour y monter sans voiture, le « Train des Vignes » relie Vevey à Puidoux-Chexbres en une douzaine de minutes, à travers les vignes. MySwitzerland mentionne aussi un itinéraire pédestre d’environ 32 km de Lausanne-Ouchy au château de Chillon, que l’on découpe facilement : une portion suffit pour un après-midi, avec retour en train depuis une gare du bord du lac. Pour finir par un bain si le temps le permet, vois <a href="{blog:plages-lavaux}">Les plages de Lavaux</a>.'
        )],
        ['Lac de Bienne : de Twann à Ligerz', P(
          'Sur la rive nord du lac de Bienne, les villages vignerons se suivent au pied du Jura. MySwitzerland décrit un sentier viticole balisé, en allemand et en français, qui part de Twann, juste après le pont sur la gorge de la Twannbach, et arrive à Ligerz, où se trouve le musée de la vigne. Compte environ une heure ; la saison indiquée va de mai à octobre.',
          'Le sentier est court : on peut le prolonger le long de la rive, puis rentrer en train, la ligne longeant le lac. En face, l’île Saint-Pierre se découvre depuis les vignes ; nous la présentons dans <a href="{blog:ile-saint-pierre-lac-de-bienne}">L’île Saint-Pierre</a>.'
        )],
        ['Le Vully, entre lac de Morat et lac de Neuchâtel', P(
          'Le Mont Vully sépare le lac de Morat du lac de Neuchâtel, et ses pentes côté Morat sont couvertes de vignes. La Région de Fribourg décrit un « Sentier viticole » facile de 5 km, environ 1 h 30, entre Sugiez et Môtier, balisé par des jalons « Sentier du vignoble », avec des panneaux sur la vigne, les cépages et les travaux de la saison.',
          'On peut partir de Sugiez, Praz ou Môtier. Accès : train TPF S20/S21 ou bus 530 jusqu’à la gare de Sugiez, retour en bus ; des bateaux desservent aussi Sugiez, Praz et Môtier. La Région de Fribourg signale un parcours sans obstacles pour les personnes à mobilité réduite en fauteuil électrique.'
        )],
        ['Auvernier, entre lac de Neuchâtel et vignes', P(
          'Sur la rive nord du lac de Neuchâtel, les vignes marquent le paysage. Suisse Rando propose une balade de 7 km, environ 1 h 40, de Boudry à Auvernier par le Sentier du lac, avec des plages comme celle de Colombier. Le départ et l’arrivée sont desservis par le tram Littorail depuis la place Pury à Neuchâtel.',
          'Suisse Rando précise que, comme dans beaucoup de localités de la rive nord, ce sont les vignes qui caractérisent le paysage au départ de Boudry. Auvernier, à l’arrivée, est un village vigneron au bord du lac : de quoi finir la balade près de l’eau.'
        )],
        ['Au Tessin : les vignobles du Mendrisiotto', P(
          'Au sud du lac de Lugano, le Mendrisiotto est, selon Ticino Turismo, la région du canton qui concentre le plus de vignes et de production de vin. Trois itinéraires en boucle y ont été créés pour le centenaire du merlot au Tessin, avec une trentaine de panneaux sur la viticulture. Chacun demande environ quatre heures ; ils sont décrits comme faciles.',
          'Ces itinéraires ne longent pas le lac : ils traversent les collines au-dessus. Les points de départ et les arrêts de transports publics sont indiqués sur les fiches de Ticino Turismo et par Mendrisiotto Turismo. En septembre, le lac de Lugano est encore le plus chaud des lacs suivis par Alplakes : une balade le matin, un bain l’après-midi, c’est possible. Vois <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Derniers bains de septembre</a>.'
        )],
        ['Avant de partir', UL(
          '<strong>Chaussures fermées</strong> : les chemins sont souvent en béton ou en pente, parfois glissants avec la rosée ou la pluie d’automne.',
          '<strong>Vérifie les horaires</strong> de bateau et de train : en automne, certaines lignes de bateau réduisent ou arrêtent leur service. Consulte l’horaire en ligne le jour même.',
          '<strong>Reste sur les chemins</strong> et respecte les parcelles et les vendangeurs.',
          '<strong>Prends une couche chaude</strong> : au bord de l’eau, le vent fraîchit vite en fin de journée.'),
          P('Pour d’autres idées quand l’eau devient vraiment froide, vois <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">Balades d’hiver au bord du lac en transports publics</a>.')],
      ],
    },
    en: {
      titre: 'Autumn walks in the lakeside vineyards of Switzerland',
      h1: 'Autumn walks in the vineyards along Swiss lakes',
      desc: 'Lavaux, Lake Biel, Vully, Auvernier, Mendrisiotto: five walks through the vines above the water, reachable by train, bus or boat, with the right habits.',
      bref: 'In autumn the lakeside vines change colour and the paths empty out. Here are five checked walks, from <strong>Lavaux</strong> to the <strong>Mendrisiotto</strong>, all reachable by <strong>public transport</strong>.',
      s: [
        ['Why autumn is vineyard season', P(
          'When the water gets too cool for long swims, the lakeshores offer another season: that of the vines. Many Swiss vineyards run down to the water on sunny slopes, and the paths through them are easy, often paved, with the lake below all the way.',
          'They are also working paths: for the Vully, the Fribourg Region points out that vineyard paths are used by winegrowers to reach their plots. Autumn is harvest time: let tractors pass, do not get in the way of the pickers and leave the grapes alone, they belong to the winegrower. We give no harvest festival dates here: they change every year, so check with the local tourist office.'
        )],
        ['Lavaux, above Lake Geneva', P(
          'Lavaux, between Lausanne and Vevey, is a UNESCO World Heritage site. MySwitzerland presents it as the largest contiguous vineyard in Switzerland, with about 800 hectares of terraces, and mentions villages such as Saint-Saphorin, Epesses or the Dézaley.',
          'To get up there without a car, the “Train des Vignes” links Vevey to Puidoux-Chexbres in about twelve minutes, through the vines. MySwitzerland also mentions a walking route of about 32 km from Lausanne-Ouchy to Chillon Castle, which is easy to split up: one section is enough for an afternoon, with a train back from a lakeside station. To finish with a swim if the weather allows, see <a href="{blog:plages-lavaux}">The beaches of Lavaux</a>.'
        )],
        ['Lake Biel: from Twann to Ligerz', P(
          'On the north shore of Lake Biel, wine villages follow one another at the foot of the Jura. MySwitzerland describes a signposted vineyard trail, in German and French, that starts in Twann just after the bridge over the Twannbach gorge and ends in Ligerz, home to the wine museum. Allow about an hour; the stated season runs from May to October.',
          'The trail is short: you can extend it along the shore, then return by train, as the line follows the lake. Opposite, St. Peter’s Island comes into view from the vines; we present it in <a href="{blog:ile-saint-pierre-lac-de-bienne}">St. Peter’s Island</a>.'
        )],
        ['The Vully, between Lake Murten and Lake Neuchâtel', P(
          'Mont Vully separates Lake Murten from Lake Neuchâtel, and its slopes on the Murten side are covered with vines. The Fribourg Region describes an easy 5 km “Sentier viticole”, about 1 h 30, between Sugiez and Môtier, marked by “Sentier du vignoble” posts, with panels on vines, grape varieties and seasonal work.',
          'You can start from Sugiez, Praz or Môtier. Access: TPF S20/S21 train or bus 530 to Sugiez station, return by bus; boats also serve Sugiez, Praz and Môtier. The Fribourg Region mentions a barrier-free route for people with reduced mobility using an electric wheelchair.'
        )],
        ['Auvernier, between Lake Neuchâtel and the vines', P(
          'On the north shore of Lake Neuchâtel, vines shape the landscape. Swiss Hiking Trails (Suisse Rando) suggests a 7 km walk, about 1 h 40, from Boudry to Auvernier along the lakeside path, passing beaches such as Colombier. Start and finish are served by the Littorail tram from Place Pury in Neuchâtel.',
          'Suisse Rando notes that, as in many places on the north shore, the vines define the landscape at the start in Boudry. Auvernier, at the finish, is a wine village on the lake: a good way to end the walk by the water.'
        )],
        ['In Ticino: the Mendrisiotto vineyards', P(
          'South of Lake Lugano, the Mendrisiotto is, according to Ticino Turismo, the area of the canton with the highest concentration of vineyards and wine production. Three circular routes were created there for the centenary of Merlot in Ticino, with around thirty panels on winegrowing. Each takes about four hours and they are described as easy.',
          'These routes do not follow the lake: they cross the hills above it. Starting points and public transport stops are given on Ticino Turismo’s route pages and by Mendrisiotto Turismo. In September, Lake Lugano is still the warmest of the lakes covered by Alplakes: a walk in the morning, a swim in the afternoon is possible. See <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Last swims of September</a>.'
        )],
        ['Before you set off', UL(
          '<strong>Closed shoes</strong>: paths are often concrete or steep, sometimes slippery with autumn dew or rain.',
          '<strong>Check boat and train timetables</strong>: in autumn, some boat lines reduce or stop service. Look at the online timetable on the day.',
          '<strong>Stay on the paths</strong> and respect the plots and the pickers.',
          '<strong>Bring a warm layer</strong>: by the water, the wind cools quickly at the end of the day.'),
          P('For more ideas when the water gets really cold, see <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">Winter lakeside walks by public transport</a>.')],
      ],
    },
    de: {
      titre: 'Herbstwanderungen durch die Reben an Schweizer Seen',
      h1: 'Herbstspaziergänge durch die Rebberge an Schweizer Seen',
      desc: 'Lavaux, Bielersee, Vully, Auvernier, Mendrisiotto: fünf Wanderungen durch die Reben über dem Wasser, mit Zug, Bus oder Schiff erreichbar, mit Tipps.',
      bref: 'Im Herbst färben sich die Reben an den Seeufern, und die Wege werden ruhiger. Hier fünf geprüfte Spaziergänge, vom <strong>Lavaux</strong> bis ins <strong>Mendrisiotto</strong>, alle mit dem <strong>öffentlichen Verkehr</strong> erreichbar.',
      s: [
        ['Warum der Herbst die Zeit der Reben ist', P(
          'Wenn das Wasser für lange Bäder zu kühl wird, bieten die Seeufer eine andere Saison: die der Reben. Viele Schweizer Rebberge reichen an sonnigen Hängen bis ans Wasser, und die Wege hindurch sind einfach, oft asphaltiert, mit dem See die ganze Zeit unter dir.',
          'Es sind auch Arbeitswege: Für den Vully erinnert die Region Freiburg daran, dass die Rebwege von den Winzerinnen und Winzern genutzt werden, um zu ihren Parzellen zu gelangen. Im Herbst ist Weinlese: Lass Traktoren vorbei, stör die Lesegruppen nicht und rühr die Trauben nicht an, sie gehören dem Winzer. Daten von Winzerfesten nennen wir hier keine: Sie ändern jedes Jahr, frag beim lokalen Tourismusbüro nach.'
        )],
        ['Lavaux, über dem Genfersee', P(
          'Das Lavaux zwischen Lausanne und Vevey gehört zum UNESCO-Welterbe. MySwitzerland bezeichnet es als grösstes zusammenhängendes Rebgebiet der Schweiz, mit rund 800 Hektaren Terrassen, und nennt Dörfer wie Saint-Saphorin, Epesses oder den Dézaley.',
          'Ohne Auto hinauf geht es mit dem «Train des Vignes», der Vevey in rund zwölf Minuten durch die Reben mit Puidoux-Chexbres verbindet. MySwitzerland erwähnt auch eine Wanderroute von etwa 32 km von Lausanne-Ouchy bis zum Schloss Chillon, die sich leicht aufteilen lässt: Ein Abschnitt reicht für einen Nachmittag, zurück geht es mit dem Zug ab einem Bahnhof am See. Wer bei schönem Wetter mit einem Bad abschliessen will, liest <a href="{blog:plages-lavaux}">Die Strände im Lavaux</a>.'
        )],
        ['Bielersee: von Twann nach Ligerz', P(
          'Am Nordufer des Bielersees reihen sich die Winzerdörfer am Jurafuss aneinander. MySwitzerland beschreibt einen signalisierten Rebenlehrpfad, auf Deutsch und Französisch, der in Twann gleich nach der Brücke über die Twannbachschlucht beginnt und in Ligerz endet, wo das Rebbaumuseum steht. Rechne mit etwa einer Stunde; als Saison sind Mai bis Oktober angegeben.',
          'Der Weg ist kurz: Du kannst ihn dem Ufer entlang verlängern und mit dem Zug zurückfahren, die Linie folgt dem See. Gegenüber zeigt sich aus den Reben die St. Petersinsel; wir stellen sie in <a href="{blog:ile-saint-pierre-lac-de-bienne}">Die St. Petersinsel</a> vor.'
        )],
        ['Der Vully, zwischen Murtensee und Neuenburgersee', P(
          'Der Mont Vully trennt den Murtensee vom Neuenburgersee, und seine Hänge auf der Murtenseite sind mit Reben bedeckt. Die Region Freiburg beschreibt einen einfachen «Sentier viticole» von 5 km, etwa 1 Std. 30, zwischen Sugiez und Môtier, markiert mit Pfosten «Sentier du vignoble», mit Tafeln zu Reben, Sorten und Arbeiten im Jahreslauf.',
          'Start in Sugiez, Praz oder Môtier. Anreise: Zug TPF S20/S21 oder Bus 530 bis Bahnhof Sugiez, zurück mit dem Bus; auch Schiffe bedienen Sugiez, Praz und Môtier. Die Region Freiburg nennt eine hindernisfreie Variante für Menschen mit eingeschränkter Mobilität im Elektrorollstuhl.'
        )],
        ['Auvernier, zwischen Neuenburgersee und Reben', P(
          'Am Nordufer des Neuenburgersees prägen die Reben die Landschaft. Schweizer Wanderwege schlagen eine Wanderung von 7 km vor, etwa 1 Std. 40, von Boudry nach Auvernier auf dem Seeuferweg, vorbei an Stränden wie jenem von Colombier. Start und Ziel erreichst du mit dem Tram Littorail ab Place Pury in Neuenburg.',
          'Schweizer Wanderwege halten fest, dass wie in vielen Orten am Nordufer die Reben die Landschaft beim Start in Boudry prägen. Auvernier am Ziel ist ein Winzerdorf am See: So endet der Spaziergang am Wasser.'
        )],
        ['Im Tessin: die Rebberge des Mendrisiotto', P(
          'Südlich des Luganersees ist das Mendrisiotto laut Ticino Turismo die Region des Kantons mit der grössten Dichte an Reben und Weinproduktion. Zum 100-Jahr-Jubiläum des Merlot im Tessin wurden dort drei Rundwege angelegt, mit rund dreissig Infotafeln zum Weinbau. Jeder dauert etwa vier Stunden; sie gelten als einfach.',
          'Diese Wege führen nicht am See entlang, sondern durch die Hügel darüber. Startpunkte und Haltestellen des öffentlichen Verkehrs stehen auf den Routenseiten von Ticino Turismo und bei Mendrisiotto Turismo. Im September ist der Luganersee noch der wärmste der von Alplakes erfassten Seen: morgens wandern, nachmittags baden, das geht. Siehe <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Die letzten Bäder im September</a>.'
        )],
        ['Bevor du losgehst', UL(
          '<strong>Geschlossene Schuhe</strong>: Die Wege sind oft betoniert oder steil, bei Herbsttau oder Regen manchmal rutschig.',
          '<strong>Fahrpläne prüfen</strong>: Im Herbst fahren manche Schiffslinien seltener oder gar nicht mehr. Schau am selben Tag im Online-Fahrplan nach.',
          '<strong>Auf den Wegen bleiben</strong> und Parzellen und Lesegruppen respektieren.',
          '<strong>Eine warme Schicht mitnehmen</strong>: Am Wasser wird der Wind gegen Abend schnell kühl.'),
          P('Weitere Ideen, wenn das Wasser richtig kalt wird: <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">Winterspaziergänge am See mit dem ÖV</a>.')],
      ],
    },
    it: {
      titre: 'Passeggiate d’autunno tra i vigneti in riva ai laghi',
      h1: 'Passeggiate d’autunno tra i vigneti sulle rive dei laghi svizzeri',
      desc: 'Lavaux, lago di Bienne, Vully, Auvernier, Mendrisiotto: cinque passeggiate tra le vigne sopra l’acqua, in treno, bus o battello, con le giuste attenzioni.',
      bref: 'In autunno le vigne in riva ai laghi cambiano colore e i sentieri si svuotano. Ecco cinque passeggiate verificate, dal <strong>Lavaux</strong> al <strong>Mendrisiotto</strong>, tutte raggiungibili con i <strong>mezzi pubblici</strong>.',
      s: [
        ['Perché l’autunno è la stagione delle vigne', P(
          'Quando l’acqua diventa troppo fresca per lunghi bagni, le rive dei laghi offrono un’altra stagione: quella delle vigne. Molti vigneti svizzeri scendono fino all’acqua su pendii soleggiati, e i sentieri che li attraversano sono facili, spesso asfaltati, con il lago sotto di te per tutto il percorso.',
          'Sono anche strade di lavoro: per il Vully, la Regione di Friburgo ricorda che i sentieri viticoli servono ai viticoltori per raggiungere le loro parcelle. In autunno è tempo di vendemmia: lascia passare i trattori, non intralciare le squadre e non toccare l’uva, appartiene al viticoltore. Qui non indichiamo date di feste della vendemmia: cambiano ogni anno, informati presso l’ente turistico locale.'
        )],
        ['Lavaux, sopra il Lemano', P(
          'Il Lavaux, tra Losanna e Vevey, è patrimonio mondiale dell’UNESCO. MySwitzerland lo presenta come il più grande vigneto continuo della Svizzera, con circa 800 ettari di terrazze, e cita villaggi come Saint-Saphorin, Epesses o il Dézaley.',
          'Per salire senza auto, il «Train des Vignes» collega Vevey a Puidoux-Chexbres in una dozzina di minuti, attraverso le vigne. MySwitzerland menziona anche un itinerario a piedi di circa 32 km da Lausanne-Ouchy al castello di Chillon, facile da dividere: un tratto basta per un pomeriggio, con rientro in treno da una stazione in riva al lago. Per finire con un bagno se il tempo lo permette, vedi <a href="{blog:plages-lavaux}">Le spiagge del Lavaux</a>.'
        )],
        ['Lago di Bienne: da Twann a Ligerz', P(
          'Sulla riva nord del lago di Bienne, i villaggi vinicoli si susseguono ai piedi del Giura. MySwitzerland descrive un sentiero viticolo segnalato, in tedesco e francese, che parte da Twann subito dopo il ponte sulla gola del Twannbach e arriva a Ligerz, dove si trova il museo della vite. Conta circa un’ora; la stagione indicata va da maggio a ottobre.',
          'Il sentiero è breve: puoi allungarlo lungo la riva e poi rientrare in treno, perché la linea costeggia il lago. Di fronte, dalle vigne si scopre l’isola di San Pietro; la presentiamo in <a href="{blog:ile-saint-pierre-lac-de-bienne}">L’isola di San Pietro</a>.'
        )],
        ['Il Vully, tra il lago di Morat e il lago di Neuchâtel', P(
          'Il Mont Vully separa il lago di Morat dal lago di Neuchâtel, e i suoi pendii sul lato di Morat sono coperti di vigne. La Regione di Friburgo descrive un facile «Sentier viticole» di 5 km, circa 1 h 30, tra Sugiez e Môtier, segnalato da paletti «Sentier du vignoble», con pannelli sulla vite, i vitigni e i lavori stagionali.',
          'Si può partire da Sugiez, Praz o Môtier. Accesso: treno TPF S20/S21 o bus 530 fino alla stazione di Sugiez, ritorno in bus; anche i battelli servono Sugiez, Praz e Môtier. La Regione di Friburgo segnala un percorso senza barriere per persone a mobilità ridotta in sedia a rotelle elettrica.'
        )],
        ['Auvernier, tra il lago di Neuchâtel e le vigne', P(
          'Sulla riva nord del lago di Neuchâtel, le vigne disegnano il paesaggio. Sentieri Svizzeri (Suisse Rando) propone una passeggiata di 7 km, circa 1 h 40, da Boudry ad Auvernier lungo il sentiero del lago, passando da spiagge come quella di Colombier. Partenza e arrivo sono serviti dal tram Littorail da Place Pury a Neuchâtel.',
          'Suisse Rando precisa che, come in molte località della riva nord, sono le vigne a caratterizzare il paesaggio alla partenza da Boudry. Auvernier, all’arrivo, è un villaggio vinicolo sul lago: un bel modo per finire la passeggiata vicino all’acqua.'
        )],
        ['In Ticino: i vigneti del Mendrisiotto', P(
          'A sud del lago di Lugano, il Mendrisiotto è, secondo Ticino Turismo, la regione del cantone con la maggiore concentrazione di vigneti e di produzione vinicola. Vi sono stati creati tre itinerari ad anello per il centenario del Merlot in Ticino, con una trentina di pannelli sulla viticoltura. Ognuno richiede circa quattro ore e sono descritti come facili.',
          'Questi itinerari non costeggiano il lago: attraversano le colline sopra. Punti di partenza e fermate dei mezzi pubblici sono indicati nelle schede di Ticino Turismo e da Mendrisiotto Turismo. A settembre il lago di Lugano è ancora il più caldo dei laghi seguiti da Alplakes: passeggiata al mattino e bagno al pomeriggio, si può. Vedi <a href="{blog:derniers-bains-de-septembre-lacs-les-plus-chauds}">Ultimi bagni di settembre</a>.'
        )],
        ['Prima di partire', UL(
          '<strong>Scarpe chiuse</strong>: i sentieri sono spesso in cemento o in pendenza, a volte scivolosi con la rugiada o la pioggia d’autunno.',
          '<strong>Controlla gli orari</strong> di battelli e treni: in autunno alcune linee di navigazione riducono o sospendono il servizio. Guarda l’orario online il giorno stesso.',
          '<strong>Resta sui sentieri</strong> e rispetta le parcelle e i vendemmiatori.',
          '<strong>Porta uno strato caldo</strong>: in riva all’acqua il vento rinfresca in fretta a fine giornata.'),
          P('Per altre idee quando l’acqua diventa davvero fredda, vedi <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">Passeggiate invernali in riva al lago con i mezzi pubblici</a>.')],
      ],
    },
  }),
];
