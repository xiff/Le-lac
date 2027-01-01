// Articles du blog, en français et en anglais. Chaque fait vient d'une source citée en bas d'article,
// ou des listes vérifiées de l'app (plages, lieux, loueurs), insérées ici depuis les mêmes fichiers.
// Liens dans le HTML : {plage:id}, {plages}, {app}, {blog:slug} ; le générateur les résout selon la langue.
import { SPOTS, REGIONS, lacDe } from '../spots.js';
import { texteLieu, villeDe } from '../traductions.js';
import { creerDe } from './articles.de.mjs';
import { creerIt } from './articles.it.mjs';
import { articlesLacs } from './articles.lacs.mjs';
import { articlesSaunas } from './articles.saunas.mjs';
import { articlesBaignade } from './articles.baignade.mjs';
import { articlesHiver } from './articles.hiver.mjs';
import { articlesHiver2a } from './articles.hiver2a.mjs';
import { retoucher } from './articles.liens.mjs';
import { articlesHiver2b } from './articles.hiver2b.mjs';
import { articlesHiver2c } from './articles.hiver2c.mjs';
import { articlesHiver2d } from './articles.hiver2d.mjs';
import { articlesPrintemps1 } from './articles.printemps1.mjs';
import { articlesPrintemps2 } from './articles.printemps2.mjs';
import { articlesPrintemps3 } from './articles.printemps3.mjs';
import { articlesPrintemps4 } from './articles.printemps4.mjs';
import { articlesPrintemps5 } from './articles.printemps5.mjs';
import { articlesPrintemps6 } from './articles.printemps6.mjs';
import { articlesPrintemps7 } from './articles.printemps7.mjs';
import { articlesEte1 } from './articles.ete1.mjs';
import { articlesEte2 } from './articles.ete2.mjs';
import { articlesEte3 } from './articles.ete3.mjs';
import { articlesEte4 } from './articles.ete4.mjs';
import { articlesEte5 } from './articles.ete5.mjs';
import { articlesEte6 } from './articles.ete6.mjs';
import { articlesEte7 } from './articles.ete7.mjs';
import { articlesEte8 } from './articles.ete8.mjs';
import { articlesEte9 } from './articles.ete9.mjs';
import { articlesEte10 } from './articles.ete10.mjs';
import { articlesEte11 } from './articles.ete11.mjs';
import { articlesEte12 } from './articles.ete12.mjs';
import { articlesEte13 } from './articles.ete13.mjs';
import { articlesEte14 } from './articles.ete14.mjs';
import { articlesEte15 } from './articles.ete15.mjs';
import { articlesEte16 } from './articles.ete16.mjs';
import { articlesEte17 } from './articles.ete17.mjs';
import { articlesEte18 } from './articles.ete18.mjs';
import { articlesEte19 } from './articles.ete19.mjs';
import { articlesEte20 } from './articles.ete20.mjs';
import { articlesEte21 } from './articles.ete21.mjs';
import { articlesEte22 } from './articles.ete22.mjs';
import { articlesEte23 } from './articles.ete23.mjs';
import { articlesEte24 } from './articles.ete24.mjs';
import { articlesEte25 } from './articles.ete25.mjs';
import { articlesEte26 } from './articles.ete26.mjs';
import { articlesEte27 } from './articles.ete27.mjs';
import { articlesEte28 } from './articles.ete28.mjs';
import { articlesEte29 } from './articles.ete29.mjs';
import { articlesEte30 } from './articles.ete30.mjs';
import { articlesEte31 } from './articles.ete31.mjs';
import { articlesEte32 } from './articles.ete32.mjs';
import { articlesEte33 } from './articles.ete33.mjs';
import { articlesEte34 } from './articles.ete34.mjs';
import { articlesEte35 } from './articles.ete35.mjs';
import { articlesEte36 } from './articles.ete36.mjs';
import { articlesEte37 } from './articles.ete37.mjs';
import { articlesEte38 } from './articles.ete38.mjs';
import { articlesEte39 } from './articles.ete39.mjs';
import { articlesEte40 } from './articles.ete40.mjs';
import { articlesEte41 } from './articles.ete41.mjs';
import { articlesEte42 } from './articles.ete42.mjs';
import { articlesEte43 } from './articles.ete43.mjs';
import { articlesEte44 } from './articles.ete44.mjs';
import { articlesEte45 } from './articles.ete45.mjs';
import { articlesEte46 } from './articles.ete46.mjs';
import { articlesEte47 } from './articles.ete47.mjs';
import { articlesEte48 } from './articles.ete48.mjs';
import { articlesEte49 } from './articles.ete49.mjs';
import { articlesEte50 } from './articles.ete50.mjs';
import { articlesEte51 } from './articles.ete51.mjs';
import { articlesEte52 } from './articles.ete52.mjs';
import { articlesEte53 } from './articles.ete53.mjs';
import { articlesEte54 } from './articles.ete54.mjs';
import { articlesEte55 } from './articles.ete55.mjs';
import { articlesEte56 } from './articles.ete56.mjs';
import { articlesEte57 } from './articles.ete57.mjs';
import { articlesEte58 } from './articles.ete58.mjs';
import { articlesEte59 } from './articles.ete59.mjs';
import { articlesEte60 } from './articles.ete60.mjs';
import { articlesEte61 } from './articles.ete61.mjs';
import { articlesEte62 } from './articles.ete62.mjs';
import { articlesEte63 } from './articles.ete63.mjs';
import { articlesEte64 } from './articles.ete64.mjs';
import { articlesEte65 } from './articles.ete65.mjs';
import { articlesEte66 } from './articles.ete66.mjs';
import { articlesEte67 } from './articles.ete67.mjs';
import { articlesEte68 } from './articles.ete68.mjs';
import { articlesEte69 } from './articles.ete69.mjs';
import { articlesEte70 } from './articles.ete70.mjs';
import { articlesEte71 } from './articles.ete71.mjs';
import { articlesEte72 } from './articles.ete72.mjs';
import { articlesEte73 } from './articles.ete73.mjs';
import { articlesEte74 } from './articles.ete74.mjs';
import { articlesEte75 } from './articles.ete75.mjs';
import { articlesEte76 } from './articles.ete76.mjs';
import { articlesEte77 } from './articles.ete77.mjs';
import { articlesEte78 } from './articles.ete78.mjs';
import { articlesEte79 } from './articles.ete79.mjs';
import { articlesEte80 } from './articles.ete80.mjs';
import { articlesEte81 } from './articles.ete81.mjs';
import { articlesEte82 } from './articles.ete82.mjs';
import { articlesEte83 } from './articles.ete83.mjs';
import { articlesEte84 } from './articles.ete84.mjs';
import { articlesEte85 } from './articles.ete85.mjs';
import { articlesEte86 } from './articles.ete86.mjs';
import { articlesEte87 } from './articles.ete87.mjs';
import { articlesEte88 } from './articles.ete88.mjs';
import { articlesEte89 } from './articles.ete89.mjs';
import { articlesEte90 } from './articles.ete90.mjs';
import { articlesEte91 } from './articles.ete91.mjs';
import { articlesEte92 } from './articles.ete92.mjs';
import { articlesPlus1 } from './articles.plus1.mjs';
import { articlesPlus2 } from './articles.plus2.mjs';
import { articlesPlus3 } from './articles.plus3.mjs';
import { articlesPlus4 } from './articles.plus4.mjs';
import { articlesPlus5 } from './articles.plus5.mjs';
import { articlesPlus6 } from './articles.plus6.mjs';
import { articlesPlus7 } from './articles.plus7.mjs';
import { articlesPlus8 } from './articles.plus8.mjs';
import { articlesNoel } from './articles.noel.mjs';
import { articlesTraversees } from './articles.traversees.mjs';
import { articlePilier } from './articles.pilier.mjs';
import { articleBadis } from './articles.badis.mjs';
import { articlesVilles, articlesLacs2 } from './articles.villes.mjs';
import { articlesComprendre } from './articles.comprendre.mjs';
import { articlesGuides } from './articles.guides.mjs';
import { articlesSecurite } from './articles.securite.mjs';
import { etoffer } from './articles.ajouts.mjs';
import { ajouterSaisons, articlesSaisons, articleComparatif, LACS_SAISONS, articlesHiverLacs, LACS_HIVER, articlesComparatifs2 } from './articles.saisons.mjs';
import { articlesActivites, articlesGuidesGe, articlesSecurite2, articleFluss, articlesGuidesOsm, articleCouchant, articlesLacsPratique, LACS_GUIDES, articlesComprendre2, articlesComprendre3, articlesSecurite3, articleQuagga, articleSecheresse2026, articleChaleurLacs, articlesMeteoBlog, articlesFribourg, articleReglesGeneve, articlesGrisons, articleSupRegeln, articleBergseen, articlePromenades, articleAccesGeneve, articleJetDeau, articleCgn, articlePaquis, articleFrauenbadi, articleChillon, articleIleRousseau, articleNiton, articleMouettes, articleBolDor, articleLacNoir, articleMythenquai, articleOeschinen, articleBlausee, articleCaumasee, articleStMoritzersee, articleSilsersee, articleDavosersee, articleHeidsee, articleWalensee, articleKloental, articleLauerzersee, articlePfaeffikersee, articleSihlsee, articleTuerlersee, articleChampex, articleTanay, articleOgoz, articleSaintPierre, articleBrenets, articleLungern, articleEngstlen, articleMelchsee, articleOberblegi, articleArnisee, articleTruebsee, articleBachalpsee, articleOberalpsee, articleGelmersee, articleGrimselsee, articleSalanfe, articleTailleres, articleDix, articleMauvoisin, articleMoiry, articleEmosson, articleHongrin, articleGruere, articleBrenetTer, articleMontsalvens, articleArnon, articlePoschiavo, articleVogorno, articlePiora, articleLuzzone, articleSambuco, articleUV, articleLepto, articleSchiffenen, articleRotsee, articleBurgaeschi, articleLuetzelsee, articleKatzensee, articleMoossee, articleInkwil, articleHuettwil, articleInterdits, articleWaegital, articleHaslisee, articleGoeschenen, articleLaax, articleBichelsee, articleSeelisberg, articleArosa, articleHuettnersee, articleLejMarsch, articleMarmorera, articlePalpuogna, articleAlpstein, articleGraeppelen, articleSchwendi, articleGolzeren, articleOberseeGL, articleBannalp, articleGuebsen, articleMurgseen, articleWichelsee, articleTremorgio, articleGotthard, articleLioson, articleDerborence, articleGeronde, articleChavonnes, articleToules, articleSauvabelin, articleLussy } from './articles.activites.mjs';
import { existsSync } from 'node:fs';
import { LIEUX } from '../lieux.js';
import { LOCATIONS } from '../locations.js';
import { valeurMatin, dateMatin, degMatin } from './matin.mjs';
import { illustrer, ILLUSTRATIONS } from './illustrations.mjs';
import { remplacerPhotos } from './photos-ia.mjs';

const ZONES = { geneve: 'Genève', nyon: 'La Côte', lausanne: 'Morges et Lausanne', vevey: 'Riviera', evian: 'Rive française' };
const LOCALE = { fr: 'fr-CH', en: 'en-GB', de: 'de-CH', it: 'it-CH' };
const region = (r, L) => REGIONS[L][r] ?? r;
const DEUX_PTS = (L) => (L === 'fr' ? ' : ' : ': '); // typographie française : espace avant les deux-points
const mois = (m, L) => new Date(2026, m - 1, 1).toLocaleDateString(LOCALE[L], { month: 'long' });
const saison = (x, L) => (x.mois ? ` (${{ fr: 'de {a} à {b}', en: '{a} to {b}', de: 'von {a} bis {b}', it: 'da {a} a {b}' }[L].replace('{a}', mois(x.mois[0], L)).replace('{b}', mois(x.mois[1], L))})` : '');
const nomSpot = (id) => SPOTS.find((s) => s.id === id)?.nom ?? id;

// Listes générées depuis les données de l'app : elles restent justes quand une plage ou un lieu est ajouté.
const listePlages = (filtre, L) => `<ul class="liste">\n${SPOTS.filter(filtre).map((s) => `  <li><a href="{plage:${s.id}}">${s.nom}</a></li>`).join('\n')}\n</ul>`;
const listeLieux = (filtre, L) => Object.entries(ZONES).map(([z, r]) => {
  const l = LIEUX.filter((x) => x.zone === z && filtre(x));
  return l.length ? `<h3>${region(r, L)}</h3>\n<ul class="liste">\n${l.map((x) => `  <li><strong>${x.nom}</strong>, ${villeDe(x.ville, L)}${saison(x, L)}${DEUX_PTS(L)}${texteLieu(x, L)}</li>`).join('\n')}\n</ul>` : '';
}).join('\n');
// Les articles parlent du Léman : on n'y liste que ses loueurs et saunas.
const duLeman = (l) => lacDe(SPOTS.find((s) => s.id === l.spot)) === 'leman';
const listeLoc = (acts, L, filtre = () => true) => `<ul class="liste">\n${LOCATIONS.filter((l) => duLeman(l) && l.activites.some((a) => acts.includes(a)) && filtre(l)).map((l) =>
  `  <li><strong><a href="${l.site ?? l.source}">${l.nom}</a></strong>, ${villeDe(l.ville, L)}${saison(l, L)}, ${{ fr: 'près de', en: 'near', de: 'bei', it: 'vicino a' }[L]} <a href="{plage:${l.spot}}">${nomSpot(l.spot)}</a>${DEUX_PTS(L)}${texteLieu(l, L, 'loc')}</li>`).join('\n')}\n</ul>`;

const IMG = {
  coupeDepart: { image: 'presentation/img/coupe-noel-depart.jpg', hauteur: 1071, alt: { fr: 'Nageurs sur le ponton de départ de la Coupe de Noël à Genève', en: 'Swimmers on the start pontoon of the Coupe de Noël in Geneva' },
    credit: { fr: 'La Coupe de Noël 2012, Genève', en: 'The 2012 Coupe de Noël, Geneva' }, auteur: 'Clément Bucco-Lechat', licence: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], page: 'https://commons.wikimedia.org/wiki/File:2012_Coupe_de_Noel_-_Geneva_12.JPG' },
  coupeBonnets: { image: 'presentation/img/coupe-noel-bonnets.jpg', hauteur: 1071, alt: { fr: 'Nageurs en bonnet dans le lac pendant la Coupe de Noël à Genève', en: 'Swimmers in caps in the lake during the Coupe de Noël in Geneva' },
    credit: { fr: 'La Coupe de Noël 2012, Genève', en: 'The 2012 Coupe de Noël, Geneva' }, auteur: 'Clément Bucco-Lechat', licence: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], page: 'https://commons.wikimedia.org/wiki/File:2012_Coupe_de_Noel_-_Geneva_09.JPG' },
  bise: { image: 'presentation/img/bise-geneve.jpg', hauteur: 1067, alt: { fr: 'Un ponton couvert de glace sur la rade de Genève après un coup de bise', en: 'A pontoon coated in ice on Geneva harbour after a spell of bise' },
    credit: { fr: 'Effet de la bise à Genève', en: 'The bise at work in Geneva' }, auteur: 'Patrick Nouhailler', licence: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], page: 'https://commons.wikimedia.org/wiki/File:Effet_de_la_Bise_a_Geneve_-_panoramio_(4).jpg' },
  satellite: { image: 'presentation/img/leman-satellite.jpg', hauteur: 1108, alt: { fr: 'Le Léman vu par le satellite Sentinel-2', en: 'Lake Geneva seen by the Sentinel-2 satellite' },
    credit: { fr: 'Le Léman vu par Sentinel-2, juin 2018', en: 'Lake Geneva seen by Sentinel-2, June 2018' }, auteur: 'Copernicus Sentinel-2, ESA', licence: ['CC BY-SA 3.0 IGO', 'https://creativecommons.org/licenses/by-sa/3.0/igo/'], page: 'https://commons.wikimedia.org/wiki/File:Lake_Geneva_by_Sentinel-2.jpg' },
  vidy: { image: 'presentation/img/vidy.jpg', hauteur: 1067, alt: { fr: 'La plage de Vidy à Lausanne, en été', en: 'Vidy beach in Lausanne, in summer' },
    credit: { fr: 'La plage de Vidy, Lausanne', en: 'Vidy beach, Lausanne' }, auteur: 'Gzzz', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Vidy_plage_Lausanne_2020_(1).jpg' },
  paquisEte: { image: 'presentation/img/paquis-ete.jpg', hauteur: 1200, alt: { fr: 'La jetée et le bassin des Bains des Pâquis à Genève, en été', en: 'The jetty and bathing area of the Bains des Pâquis in Geneva, in summer' },
    credit: { fr: 'Les Bains des Pâquis, Genève', en: 'The Bains des Pâquis, Geneva' }, auteur: 'Mourad Ben Abdallah', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Bains_des_P%C3%A2quis_-_JeP_2022_-_Jet%C3%A9e.jpg' },
  paddle: { image: 'presentation/img/paddle.jpg', hauteur: 1200, alt: { fr: 'Trois personnes en stand up paddle sur un lac au coucher du soleil', en: 'Three people stand-up paddling on a lake at sunset' },
    credit: { fr: 'Paddle sur le lac de Zurich', en: 'Paddling on Lake Zurich' }, auteur: 'Roland zh', licence: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], page: 'https://commons.wikimedia.org/wiki/File:%27Paddler%27_-_B%C3%BCrkliplatz_2012-08-08_19-28-38_(WB850F).JPG' },
  kite: { image: 'presentation/img/kite-zoug.jpg', hauteur: 900, alt: { fr: 'Un kitesurfeur sur le lac de Zoug, les Alpes enneigées au fond', en: 'A kitesurfer on Lake Zug, snowy Alps behind' },
    credit: { fr: 'Kitesurf sur le lac de Zoug', en: 'Kitesurfing on Lake Zug' }, auteur: 'Roy Egloff', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:CH.ZG.Zug_Brueggli_2021-05-25_Lake-Zug_Kitesurfing_01_16x9-R.jpg' },
  bateauSki: { image: 'presentation/img/bateau-ski.jpg', hauteur: 1067, alt: { fr: 'Un bateau de ski nautique amarré sur le Léman, des paddles au loin', en: 'A water-ski boat moored on Lake Geneva, paddleboarders in the distance' },
    credit: { fr: 'Bateau de ski nautique sur le Léman, Vaud', en: 'Water-ski boat on Lake Geneva, Vaud' }, auteur: 'Christian David', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Moored_ski_boat_and_paddleboarders,_Lake_Geneva,_Vaud.jpg' },
  yvoire: { image: 'presentation/img/yvoire.jpg', hauteur: 1150, alt: { fr: 'Le port et le front de lac d’Yvoire', en: 'The harbour and lakefront of Yvoire' },
    credit: { fr: 'Le front de lac d’Yvoire', en: 'The Yvoire lakefront' }, auteur: 'Zairon', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Yvoire_Front_du_Lac_6.jpg' },
  glace: { image: 'presentation/img/trou-glace.jpg', hauteur: 1067, alt: { fr: 'Une échelle de bain d’hiver plongeant dans un trou creusé dans la glace', en: 'A winter-swimming ladder going down into a hole cut in the ice' },
    credit: { fr: 'Bain d’hiver à Malmö, Suède', en: 'Winter swimming in Malmö, Sweden' }, auteur: 'Johan Jönsson (Julle)', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Trappa_Ribergsborgsstranden_brygga_10_vinterbad_februari_2021_01.jpg' },
  apresBain: { image: 'presentation/img/apres-bain.jpg', hauteur: 1067, alt: { fr: 'Un nageur d’hiver enveloppé dans une serviette boit une boisson chaude après le bain', en: 'A winter swimmer wrapped in a towel drinks something hot after the swim' },
    credit: { fr: 'Après la course, championnats du monde de nage hivernale, Rovaniemi 2014', en: 'After the race, Winter Swimming World Championships, Rovaniemi 2014' }, auteur: 'Udrekeli', licence: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], page: 'https://commons.wikimedia.org/wiki/File:Henri_kuprashvili_-_The_Winter_Swimming_2014.JPG' },
  ouchy: { image: 'presentation/img/ouchy.jpg', hauteur: 900, alt: { fr: 'Les quais d’Ouchy au bord du Léman', en: 'The Ouchy waterfront on Lake Geneva' },
    credit: { fr: 'Les quais d’Ouchy, Lausanne', en: 'The Ouchy waterfront, Lausanne' }, auteur: 'Gnu-Bricoleur', licence: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], page: 'https://commons.wikimedia.org/wiki/File:Quai_sur_lac.jpg' },
};
// Légendes et textes alternatifs en allemand et en italien : [alt de, alt it, légende de, légende it].
const IMG_DE_IT = {
  coupeDepart: ['Schwimmer auf dem Startponton der Coupe de Noël in Genf', 'Nuotatori sul pontile di partenza della Coupe de Noël a Ginevra', 'Die Coupe de Noël 2012, Genf', 'La Coupe de Noël 2012, Ginevra'],
  coupeBonnets: ['Schwimmer mit Badekappen im See bei der Coupe de Noël in Genf', 'Nuotatori con la cuffia nel lago durante la Coupe de Noël a Ginevra', 'Die Coupe de Noël 2012, Genf', 'La Coupe de Noël 2012, Ginevra'],
  bise: ['Ein eisbedeckter Steg in der Rade von Genf nach einem Bise-Stoss', 'Un pontile coperto di ghiaccio nella rada di Ginevra dopo un colpo di bise', 'Die Bise am Werk in Genf', 'La bise all’opera a Ginevra'],
  satellite: ['Der Genfersee vom Satelliten Sentinel-2 aus gesehen', 'Il Lemano visto dal satellite Sentinel-2', 'Der Genfersee, gesehen von Sentinel-2, Juni 2018', 'Il Lemano visto da Sentinel-2, giugno 2018'],
  vidy: ['Der Strand von Vidy in Lausanne im Sommer', 'La spiaggia di Vidy a Losanna, in estate', 'Der Strand von Vidy, Lausanne', 'La spiaggia di Vidy, Losanna'],
  paquisEte: ['Der Steg und das Becken der Bains des Pâquis in Genf im Sommer', 'Il molo e la vasca dei Bains des Pâquis a Ginevra, in estate', 'Die Bains des Pâquis, Genf', 'I Bains des Pâquis, Ginevra'],
  paddle: ['Drei Menschen beim Stand-up-Paddeln auf einem See bei Sonnenuntergang', 'Tre persone in stand up paddle su un lago al tramonto', 'Paddeln auf dem Zürichsee', 'Paddle sul lago di Zurigo'],
  kite: ['Ein Kitesurfer auf dem Zugersee, im Hintergrund verschneite Alpen', 'Un kitesurfista sul lago di Zugo, sullo sfondo le Alpi innevate', 'Kitesurfen auf dem Zugersee', 'Kitesurf sul lago di Zugo'],
  bateauSki: ['Ein Wasserskiboot am Genfersee vertäut, Paddler in der Ferne', 'Una barca da sci nautico ormeggiata sul Lemano, paddle in lontananza', 'Wasserskiboot auf dem Genfersee, Waadt', 'Barca da sci nautico sul Lemano, Vaud'],
  ouchy: ['Die Quais von Ouchy am Genfersee', 'I lungolaghi di Ouchy sul Lemano', 'Die Quais von Ouchy, Lausanne', 'I lungolaghi di Ouchy, Losanna'],
  yvoire: ['Der Hafen und die Seepromenade von Yvoire', 'Il porto e il lungolago di Yvoire', 'Die Seepromenade von Yvoire', 'Il lungolago di Yvoire'],
  glace: ['Eine Winterbade-Leiter, die in ein ins Eis gesägtes Loch führt', 'Una scaletta da bagno invernale che scende in un buco aperto nel ghiaccio', 'Winterbaden in Malmö, Schweden', 'Bagno invernale a Malmö, Svezia'],
  apresBain: ['Ein in ein Handtuch gehüllter Winterschwimmer trinkt nach dem Bad etwas Heisses', 'Un nuotatore invernale avvolto in un asciugamano beve qualcosa di caldo dopo il bagno', 'Nach dem Rennen, Weltmeisterschaften im Winterschwimmen, Rovaniemi 2014', 'Dopo la gara, campionati mondiali di nuoto invernale, Rovaniemi 2014'],
};
for (const [k, [ad, ai, cd, ci]] of Object.entries(IMG_DE_IT)) Object.assign(IMG[k].alt, { de: ad, it: ai }), Object.assign(IMG[k].credit, { de: cd, it: ci });

const SSS = ['Société Suisse de Sauvetage SSS, « Nager en eau froide »', 'https://www.slrg.ch/sites/default/files/2025-02/Fiche-nager-en-eau-froide-web.pdf'];
const ALPLAKES = ['Alplakes, Eawag (CC BY 4.0)', 'https://www.alplakes.eawag.ch'];
const OPENMETEO = ['Open-Meteo', 'https://open-meteo.com'];
const METEOSUISSE = ['MétéoSuisse, les vents du Léman', 'https://www.meteoschweiz.admin.ch/wetter/wetter-und-klima-von-a-bis-z/winde-genfersee.html'];
const CIPEL = ['CIPEL, carte des plages', 'https://www.cipel.org/carte-des-plages/'];
const GE_QUALITE = ['Canton de Genève, qualité de l’eau de baignade', 'https://www.ge.ch/plages-lieux-baignade-eaux-vives-geneve/qualite-eau-baignade'];
const GE_FAQ = ['Canton de Genève, questions sur la qualité sanitaire de l’eau de baignade', 'https://www.ge.ch/node/39189'];
const SITG = ['SITG, plages et qualité des eaux de baignade (opendata.swiss)', 'https://opendata.swiss/fr/dataset?q=ECO_PLAGES'];
const BPA = ['BPA, « Jamais sans bouée dans les lacs et les rivières » (communiqué, 9 juin 2026)', 'https://www.bfu.ch/media/beegi2ys/nageur_euses-40-pour-cent-n-ont-pas-d-aide-a-la-flottaison-jamais-sans-bouee-dans-les-lacs-et-les-rivieres.pdf'];
const RNLI = ['RNLI, « Float to live » : le choc du froid', 'https://rnli.org/news-and-media/2017/may/25/rnli-says-fight-your-instincts-not-the-water-to-help-stay-alive'];
const PORTSMOUTH = ['Université de Portsmouth, Float to Live en eau libre', 'https://www.port.ac.uk/news-events-and-blogs/news/inexperienced-water-users-can-float-to-live-in-open-water-conditions'];
const OSS_KIT = ['Outdoor Swimming Society, équipement d’hiver', 'https://www.outdoorswimmingsociety.com/swim-accessories-winter/'];
const AFTERDROP = ['220 Triathlon, se réchauffer après une nage en eau libre', 'https://www.220triathlon.com/gear/swim/how-to-warm-your-cold-body-up-after-open-water-swimming/'];
const ALERTDIVER = ['DAN Alert Diver, hypothermie', 'https://alertdiver.eu/fr_FR/articles/hypothermie/'];
const GE_KITE = ['Canton de Genève, paddle, windsurf, wingfoil, parawing et kitesurf', 'https://www.ge.ch/naviguer-geneve/paddle-windsurf-wingfoil-parawing-kitesurf'];
const GE_NAV = ['Canton de Genève, ski nautique, wakeboard et wakesurf', 'https://www.ge.ch/naviguer-geneve/ski-nautique-wakeboard-wakesurf'];

export const ARTICLES = [
  {
    slug: 'bain-d-hiver-leman', sante: true, publie: '2026-11-06', modifie: '2026-11-06', ...IMG.coupeDepart,
    sources: [SSS, ['BPA, « Jamais sans bouée dans les lacs et les rivières » (communiqué, 9 juin 2026)', 'https://www.bfu.ch/media/beegi2ys/nageur_euses-40-pour-cent-n-ont-pas-d-aide-a-la-flottaison-jamais-sans-bouee-dans-les-lacs-et-les-rivieres.pdf'],
      ['Bains des Rives, Lausanne (loisirs.ch)', 'https://www.loisirs.ch/activite/bains-des-rives-a-lausanne-sauna/'], ['Sauna Boats Genève', 'https://saunaboat-geneve.ch/fr/'], ALPLAKES],
    fr: {
      titre: 'Bain d’hiver dans le Léman : bien débuter à Genève et Lausanne',
      h1: 'Bain d’hiver dans le Léman : bien débuter',
      desc: 'Combien de temps rester dans l’eau, comment entrer, où se baigner et se réchauffer à Genève et Lausanne : le guide du bain d’hiver dans le Léman, avec l’eau du jour plage par plage.',
      bref: 'Le bain d’hiver se pratique dans le Léman quand l’eau passe sous 15 °C, en gros d’octobre à mai. La Société Suisse de Sauvetage (SSS) donne une règle simple : <strong>ne pas rester plus de minutes que l’eau n’a de degrés</strong> (5 °C = 5 minutes au maximum). Entrer lentement, garder la tête hors de l’eau avec un bonnet, ne jamais y aller seul, sortir au moindre malaise, puis se sécher et s’habiller chaudement, sans douche chaude.',
      html: (L) => `
<h2>Combien de temps peut-on rester dans l’eau froide ?</h2>
<p>La fiche « Nager en eau froide » de la SSS propose un repère facile à retenir : la température de l’eau en degrés donne la durée maximale de la baignade en minutes. À 10 °C, on ne dépasse pas 10 minutes ; à 5 °C, 5 minutes. C’est un maximum, pas un objectif : les premières fois, quelques brasses suffisent largement.</p>
<p><a href="#eau-du-jour">L’eau du jour</a> est affichée plus bas et, plage par plage, dans <a href="{app}">l’app Mon Lac</a>.</p>
<h2>Comment entrer dans l’eau froide sans danger ?</h2>
<ul class="liste">
  <li><strong>Entrer lentement</strong> pour laisser le corps s’habituer, sans sauter ni plonger.</li>
  <li><strong>Garder la tête hors de l’eau</strong> et porter un bonnet.</li>
  <li><strong>Ne jamais y aller seul</strong> : le Bureau de prévention des accidents (BPA) recommande aussi une aide à la flottaison, comme une bouée de natation.</li>
  <li><strong>Commencer très court</strong> : quelques secondes les premières fois, puis allonger peu à peu. L’idéal, selon la SSS, est de se baigner régulièrement dès la fin de l’été, pour que le corps suive la baisse de la température.</li>
  <li><strong>Ni alcool ni autre stupéfiant</strong> avant d’aller dans l’eau (SSS).</li>
  <li><strong>Sortir immédiatement</strong> si l’on se sent mal.</li>
  <li><strong>Être en bonne condition physique</strong> : la SSS rappelle que l’eau froide le demande. En cas de doute sur sa santé, on en parle à son médecin avant de commencer.</li>
</ul>
<h2>Que faire en sortant de l’eau ?</h2>
<p>Se sécher soigneusement et enfiler tout de suite des vêtements chauds et secs. La SSS déconseille la douche chaude juste après, les endroits exposés au vent et les gros efforts. Une boisson tiède aide à se réchauffer de l’intérieur.</p>
<h2>Où se baigner l’hiver à Genève et à Lausanne ?</h2>
<p><strong>Genève.</strong> Les <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> restent le rendez-vous des nageurs d’hiver ; leur buvette est ouverte toute l’année, avec la fondue l’hiver. En décembre, la <a href="{blog:coupe-de-noel-geneve}">Coupe de Noël</a> se nage dans la rade. Pour se réchauffer autrement, le Sauna Boats Genève propose un sauna flottant au départ du quai Gustave-Ador, près de la <a href="{plage:plage-des-eaux-vives}">plage des Eaux-Vives</a>.</p>
<p><strong>Lausanne.</strong> À Bellerive, les Bains des Rives installent d’octobre à mars des yourtes-saunas au bord du lac, avec un plongeon dans le Léman entre deux séances, près de la <a href="{plage:lausanne-bellerive}">plage de Bellerive</a>.</p>
<p>La <a href="{plages}">liste de toutes les plages</a> donne la température et le vent de chacune.</p>
<h2>Où se réchauffer dans un sauna au bord du Léman ?</h2>
${listeLoc(['sauna'], L)}
<p>Horaires, prix et réservation changent d’une saison à l’autre : à vérifier auprès de chaque lieu.</p>
<h2>Comment Mon Lac aide pour le bain d’hiver ?</h2>
<p>D’octobre à mai, dès que l’eau est sous 15 °C, la case « Baignade » de l’app devient « Bain d’hiver ». Sa note dépend surtout du vent : l’eau froide est le but, les rafales et les vagues beaucoup moins. Le <strong>défi bain d’hiver</strong> garde la date, la plage et la température de chaque bain, et l’historique se partage en un geste. Pour aller plus loin : <a href="{blog:choc-thermique-eau-froide}">les 90 premières secondes dans l’eau froide</a>, <a href="{blog:materiel-bain-d-hiver}">le matériel</a> et <a href="{blog:afterdrop-se-rechauffer}">se réchauffer après le bain</a>. Pour les chiffres, voir <a href="{blog:temperature-lac-leman}">comment la température du Léman est calculée</a>.</p>`,
    },
    en: {
      titre: 'Winter swimming in Lake Geneva: getting started in Geneva and Lausanne',
      h1: 'Winter swimming in Lake Geneva: getting started',
      desc: 'How long to stay in, how to get in, where to swim and warm up in Geneva and Lausanne: a guide to winter swimming in Lake Geneva, with today’s water temperature beach by beach.',
      bref: 'Winter swimming in Lake Geneva starts when the water drops below 15 °C, roughly from October to May. The Swiss Lifesaving Society (SLRG/SSS) gives a simple rule: <strong>stay in no more minutes than the water has degrees</strong> (5 °C = 5 minutes at most). Get in slowly, keep your head out of the water with a cap on, never go alone, get out at the first sign of feeling unwell, then dry off and dress warmly, without a hot shower.',
      html: (L) => `
<h2>How long can you stay in cold water?</h2>
<p>The Swiss Lifesaving Society’s cold-water sheet gives an easy rule of thumb: the water temperature in degrees is the maximum swim time in minutes. At 10 °C, no more than 10 minutes; at 5 °C, 5 minutes. It is a maximum, not a target: the first few times, a few strokes are plenty.</p>
<p><a href="#eau-du-jour">Today’s water temperature</a> is shown below, and beach by beach in <a href="{app}">the My Lake app</a>.</p>
<h2>How do you get into cold water safely?</h2>
<ul class="liste">
  <li><strong>Get in slowly</strong> to let your body adjust; no jumping or diving.</li>
  <li><strong>Keep your head out of the water</strong> and wear a cap.</li>
  <li><strong>Never go alone</strong>: the Swiss Council for Accident Prevention (BFU) also recommends a flotation aid such as a swim buoy.</li>
  <li><strong>Start very short</strong>: a few seconds the first few times, then build up gradually. Ideally, says the Swiss Lifesaving Society, you swim regularly from the end of summer, so your body follows the falling temperature.</li>
  <li><strong>No alcohol or other drugs</strong> before getting in (Swiss Lifesaving Society).</li>
  <li><strong>Get out straight away</strong> if you feel unwell.</li>
  <li><strong>Be in good physical shape</strong>: cold water demands it. If in doubt about your health, talk to your doctor first.</li>
</ul>
<h2>What should you do when you get out?</h2>
<p>Dry off thoroughly and put on warm, dry clothes right away. The lifesaving society advises against a hot shower straight after, windy spots and hard exercise. A warm drink helps you warm up from the inside.</p>
<h2>Where can you swim in winter in Geneva and Lausanne?</h2>
<p><strong>Geneva.</strong> The <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> are the winter swimmers’ meeting point; their café is open all year, with fondue in winter. In December, the <a href="{blog:coupe-de-noel-geneve}">Coupe de Noël</a> race is swum in the harbour. To warm up differently, Sauna Boats Genève runs a floating sauna from Quai Gustave-Ador, near <a href="{plage:plage-des-eaux-vives}">Eaux-Vives beach</a>.</p>
<p><strong>Lausanne.</strong> At Bellerive, the Bains des Rives set up lakeside yurt saunas from October to March, with a dip in the lake between sessions, near <a href="{plage:lausanne-bellerive}">Bellerive beach</a>.</p>
<p>The <a href="{plages}">list of all beaches</a> gives the water temperature and wind for each one.</p>
<h2>Where can you warm up in a sauna by Lake Geneva?</h2>
${listeLoc(['sauna'], L)}
<p>Hours, prices and booking change from season to season: check with each place.</p>
<h2>How does My Lake help with winter swimming?</h2>
<p>From October to May, once the water is below 15 °C, the app’s “Swimming” tile becomes “Winter swim”. Its rating depends mostly on the wind: cold water is the point, gusts and waves much less so. The <strong>winter swim challenge</strong> keeps the date, beach and water temperature of each swim, and your history can be shared in one tap. Read on: <a href="{blog:choc-thermique-eau-froide}">the first 90 seconds in cold water</a>, <a href="{blog:materiel-bain-d-hiver}">what to bring</a> and <a href="{blog:afterdrop-se-rechauffer}">warming up afterwards</a>. For the figures, see <a href="{blog:temperature-lac-leman}">how Lake Geneva’s temperature is calculated</a>.</p>`,
    },
  },
  {
    slug: 'bise-leman', publie: '2026-10-30', modifie: '2026-11-01', ...IMG.bise,
    sources: [METEOSUISSE, ['SISL, dossier technique « Le Léman »', 'https://sisl.ch/images/Dossiers_techniques/le_leman.pdf'], OPENMETEO],
    fr: {
      titre: 'La bise sur le Léman : ce qu’elle change pour la baignade, le paddle et le kite',
      h1: 'La bise sur le Léman, et ce qu’elle change sur l’eau',
      desc: 'D’où vient la bise, comment la reconnaître et à partir de quand elle gêne la baignade et le paddle, alors que kitesurfeurs, windsurfeurs et foilers l’attendent.',
      bref: 'La bise est un vent froid et sec qui souffle du nord-est. Pour MétéoSuisse, c’est <strong>le vent le plus caractéristique du Léman</strong> : elle s’installe quand une haute pression couvre les îles Britanniques et une basse pression l’Italie. Elle lève des vagues qui gênent la baignade, le paddle et les sorties en bateau, mais elle fait le bonheur des kitesurfeurs, des windsurfeurs et des foilers.',
      html: () => `
<h2>D’où vient la bise ?</h2>
<p>Selon MétéoSuisse, la bise s’établit lorsqu’une haute pression recouvre les îles Britanniques et une basse pression l’Italie. L’air froid est alors canalisé par le Plateau suisse, qui se resserre vers l’ouest, et accélère en arrivant sur le Léman.</p>
<h2>D’où souffle-t-elle sur le lac ?</h2>
<p>Sur le Petit-Lac (côté Genève) et le Grand-Lac, la bise souffle du <strong>nord-est</strong>. Sur le Haut-Lac, ralentie par les Alpes vaudoises, elle est déviée vers l’embouchure du Rhône et souffle plutôt du nord-nord-ouest (MétéoSuisse). La Société internationale de sauvetage du Léman (SISL) la décrit comme le vent le plus fréquent du lac, et note que la température baisse vite à son passage.</p>
<h2>Comment savoir s’il y a de la bise aujourd’hui ?</h2>
<p>Un vent de nord-est, froid et sec, qui forme des moutons sur le lac : c’est elle. Dans <a href="{app}">Mon Lac</a>, on parle de bise quand le vent vient du nord-est (entre 20 et 80°) et dépasse 15 km/h ; l’app l’annonce alors en haut de l’écran. La flèche du vent, plage par plage, montre d’où il souffle.</p>
<h2>Peut-on se baigner ou faire du paddle par bise ?</h2>
<p>Par bise forte, mieux vaut attendre : elle lève des vagues et du courant près des rives exposées. Voici les repères de l’app (ce ne sont pas des normes officielles) :</p>
<ul class="liste">
  <li><strong>Baignade</strong> : au-delà de 25 km/h de bise, la note ne dépasse pas « Bof ».</li>
  <li><strong>Paddle</strong> : la note baisse dès que les rafales passent 12 km/h, et devient « Non » au-delà de 28 km/h (voir <a href="{blog:paddle-leman}">le paddle sur le Léman</a>).</li>
  <li><strong>Sortie en bateau</strong> : plafonnée à « Bof » quand la bise dépasse 25 km/h.</li>
</ul>
<h2>Pourquoi les kitesurfeurs et les foilers aiment la bise ?</h2>
<p>Parce que c’est un vent établi et souvent soutenu. Dans l’app, le kitesurf est « Parfait » entre 22 et 40 km/h de vent, le windsurf entre 20 et 40 km/h. Pour le foil, une bise d’au moins 25 km/h donne une note « Parfait » : c’est le vent des <strong>downwinds</strong>, ces longues descentes portées par les vagues. Plus de détails dans <a href="{blog:kitesurf-windsurf-wingfoil-leman}">kitesurf, windsurf et wingfoil sur le Léman</a>.</p>`,
    },
    en: {
      titre: 'The bise on Lake Geneva: what it means for swimming, paddleboarding and kitesurfing',
      h1: 'The bise on Lake Geneva, and what it changes on the water',
      desc: 'Where the bise comes from, how to recognise it and when it spoils swimming and paddleboarding, while kitesurfers, windsurfers and foilers wait for it.',
      bref: 'The bise is a cold, dry wind blowing from the north-east. MeteoSwiss calls it <strong>Lake Geneva’s most characteristic wind</strong>: it sets in when high pressure covers the British Isles and low pressure sits over Italy. It whips up waves that spoil swimming, paddleboarding and boat trips, but kitesurfers, windsurfers and foilers love it.',
      html: () => `
<h2>Where does the bise come from?</h2>
<p>According to MeteoSwiss, the bise sets in when high pressure covers the British Isles and low pressure lies over Italy. The cold air is channelled by the Swiss Plateau, which narrows towards the west, and speeds up as it reaches Lake Geneva.</p>
<h2>Which direction does it blow from on the lake?</h2>
<p>On the Petit-Lac (the Geneva end) and the Grand-Lac, the bise blows from the <strong>north-east</strong>. On the Haut-Lac, slowed by the Vaud Alps, it is deflected towards the mouth of the Rhône and blows more from the north-north-west (MeteoSwiss). The Lake Geneva lifesaving society (SISL) describes it as the lake’s most frequent wind and notes that temperatures drop quickly when it arrives.</p>
<h2>How do you know if the bise is blowing today?</h2>
<p>A cold, dry north-easterly that raises whitecaps on the lake: that is the bise. In <a href="{app}">My Lake</a>, it counts as bise when the wind comes from the north-east (20 to 80°) and exceeds 15 km/h; the app then flags it at the top of the screen. The wind arrow for each beach shows where it is coming from.</p>
<h2>Can you swim or paddleboard when the bise blows?</h2>
<p>In a strong bise it is better to wait: it raises waves and currents along exposed shores. These are the app’s guidelines (not official standards):</p>
<ul class="liste">
  <li><strong>Swimming</strong>: above 25 km/h of bise, the rating stays at “Meh” at best.</li>
  <li><strong>Paddleboarding</strong>: the rating drops once gusts pass 12 km/h and becomes “No” above 28 km/h (see <a href="{blog:paddle-leman}">paddleboarding on Lake Geneva</a>).</li>
  <li><strong>Boat trip</strong>: capped at “Meh” when the bise exceeds 25 km/h.</li>
</ul>
<h2>Why do kitesurfers and foilers love the bise?</h2>
<p>Because it is steady and often strong. In the app, kitesurfing is “Perfect” between 22 and 40 km/h, windsurfing between 20 and 40 km/h. For foiling, a bise of at least 25 km/h gives a “Perfect” rating: it is the wind for <strong>downwinders</strong>, long runs carried by the waves. More in <a href="{blog:kitesurf-windsurf-wingfoil-leman}">kitesurfing, windsurfing and wing foiling on Lake Geneva</a>.</p>`,
    },
  },
  {
    slug: 'temperature-lac-leman', publie: '2026-10-22', modifie: '2026-10-22', ...IMG.satellite,
    sources: [['Eawag, « Cold shock in Lake Geneva: Alplakes shows why »', 'https://www.eawag.ch/en/info/portal/news/news-detail/cold-shock-in-lake-geneva-alplakes-shows-why'],
      ['Eawag, projet Alplakes', 'https://www.eawag.ch/fr/abteilung/surf/projekte/alplakes'], ALPLAKES,
      ['EGU 2026, précision des simulations des lacs suisses', 'https://meetingorganizer.copernicus.org/EGU26/EGU26-12579.html']],
    fr: {
      titre: 'Température du lac Léman : d’où viennent les chiffres et pourquoi ils varient',
      h1: 'Température du lac Léman : comment elle est mesurée, et pourquoi elle varie',
      desc: 'Comment l’eau du Léman est calculée à 70 cm devant chaque plage, pourquoi elle peut perdre plusieurs degrés en deux jours, et où la consulter en direct.',
      bref: 'Mon Lac affiche la température de l’eau <strong>à 70 cm sous la surface, devant chacune des 65 plages</strong>, mise à jour toutes les trois heures à partir du modèle Alplakes de l’Eawag. Elle peut différer de plusieurs degrés d’une plage à l’autre le même jour, et chuter brutalement quand un vent fort fait remonter l’eau froide du fond : c’est l’« upwelling ».',
      html: () => `
<h2>Comment la température du Léman est-elle calculée ?</h2>
<p>Les chiffres viennent d’<strong>Alplakes</strong>, la plateforme de l’Eawag (l’institut de recherche sur l’eau du domaine des EPF). Elle combine des modèles numériques des lacs et des données satellitaires pour calculer la température de l’eau à différentes profondeurs, avec des prévisions sur plusieurs jours. L’Eawag indique, pour les grands lacs, une erreur d’environ 1 °C en surface.</p>
<p>Mon Lac lit la valeur du modèle devant chaque plage, à 70 cm de profondeur, toutes les trois heures. Les données sont publiées sous licence CC BY 4.0.</p>
<h2>Pourquoi 70 cm sous la surface ?</h2>
<p>Parce que c’est à peu près l’eau dans laquelle on nage. La toute première pellicule de surface se réchauffe ou se refroidit très vite avec le soleil et l’air ; un peu plus bas, la valeur est plus stable et plus proche de ce que l’on ressent en entrant.</p>
<h2>Pourquoi l’eau n’a-t-elle pas la même température partout ?</h2>
<p>Le Léman est grand et profond, et le vent y déplace l’eau de surface. Quand un vent fort souffle longtemps dans la même direction, il pousse l’eau chaude de surface ; pour compenser, de l’eau froide profonde remonte près de certaines rives. Les scientifiques appellent ce phénomène l’<strong>upwelling</strong>.</p>
<ul class="liste">
  <li>En juin 2025, l’eau est passée de 19 à 11 °C en quelques jours près de Genève, sous un vent fort et persistant du sud-ouest ; Alplakes l’avait prévu plusieurs jours à l’avance (Eawag).</li>
  <li>Le record connu : fin juin 2017, l’eau des <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> est passée de 23 à tout juste 8 °C en deux jours (Eawag).</li>
</ul>
<p>Résultat : le même jour, deux plages peuvent afficher plusieurs degrés d’écart. <a href="#eau-du-jour">L’écart du moment</a> est calculé ci-dessous.</p>
<h2>Où voir la température du Léman en direct ?</h2>
<p>Dans l’<a href="{app}">app Mon Lac</a>, gratuite et sans compte, avec le vent, la bise et un verdict pour chaque activité. La <a href="{plages}">liste des 65 plages</a> donne aussi une page par plage, de Genève à Saint-Gingolph et d’Évian à Chens-sur-Léman.</p>`,
    },
    en: {
      titre: 'Lake Geneva water temperature: where the figures come from and why they vary',
      h1: 'Lake Geneva water temperature: how it is measured, and why it varies',
      desc: 'How Lake Geneva’s water is calculated 70 cm below the surface in front of each beach, why it can drop several degrees in two days, and where to check it live.',
      bref: 'My Lake shows the water temperature <strong>70 cm below the surface, in front of each of the 65 beaches</strong>, updated every three hours from Eawag’s Alplakes model. It can differ by several degrees from one beach to another on the same day, and drop sharply when a strong wind brings cold water up from the depths: this is called “upwelling”.',
      html: () => `
<h2>How is Lake Geneva’s temperature calculated?</h2>
<p>The figures come from <strong>Alplakes</strong>, the platform run by Eawag, the Swiss Federal Institute of Aquatic Science and Technology. It combines numerical lake models and satellite data to calculate water temperature at different depths, with forecasts several days ahead. Eawag reports an error of about 1 °C at the surface for large lakes.</p>
<p>My Lake reads the model value in front of each beach, at 70 cm depth, every three hours. The data are published under a CC BY 4.0 licence.</p>
<h2>Why 70 cm below the surface?</h2>
<p>Because that is roughly the water you swim in. The very top layer warms or cools very quickly with sun and air; a little deeper, the value is more stable and closer to what you feel when you get in.</p>
<h2>Why isn’t the water the same temperature everywhere?</h2>
<p>Lake Geneva is large and deep, and wind moves its surface water around. When a strong wind blows for a long time in the same direction, it pushes the warm surface water away; to compensate, cold deep water rises near some shores. Scientists call this <strong>upwelling</strong>.</p>
<ul class="liste">
  <li>In June 2025, the water near Geneva dropped from 19 to 11 °C within a few days under a strong, persistent south-westerly; Alplakes had forecast it several days ahead (Eawag).</li>
  <li>The known record: at the end of June 2017, the water at the <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> fell from 23 to barely 8 °C in two days (Eawag).</li>
</ul>
<p>As a result, two beaches can be several degrees apart on the same day. <a href="#eau-du-jour">The current spread</a> is calculated below.</p>
<h2>Where can you check Lake Geneva’s temperature live?</h2>
<p>In the <a href="{app}">My Lake app</a>, free and with no account, with wind, bise and a verdict for each activity. The <a href="{plages}">list of all 65 beaches</a> also has one page per beach, from Geneva to Saint-Gingolph and from Évian to Chens-sur-Léman.</p>`,
    },
  },
  {
    slug: 'qualite-eau-baignade-leman', publie: '2026-11-08', modifie: '2026-11-08', ...IMG.vidy,
    sources: [GE_QUALITE, GE_FAQ, SITG, CIPEL],
    fr: {
      titre: 'Qualité de l’eau de baignade au Léman : comment savoir si on peut se baigner',
      h1: 'Qualité de l’eau de baignade au Léman : comment la vérifier',
      desc: 'Qui analyse l’eau des plages du Léman, comment lire les classements, et pourquoi une analyse d’août ne dit rien de l’eau en novembre.',
      bref: 'La qualité de l’eau de baignade du Léman est suivie par les autorités : à Genève, le <strong>canton</strong> publie des analyses datées plage par plage ; autour du lac, la <strong>CIPEL</strong> publie une carte et un classement des plages. Une analyse ne vaut que pour le moment où elle a été faite : avant de se baigner, il faut regarder sa date. Mon Lac n’affiche une qualité que si l’analyse a moins de 30 jours, et renvoie sinon vers la source.',
      html: () => `
<h2>Qui contrôle la qualité de l’eau des plages du Léman ?</h2>
<p>À Genève, le canton analyse l’eau des plages et des lieux de baignade et publie les résultats ; ils sont aussi diffusés en données ouvertes par le système d’information du territoire genevois (SITG). Pour l’ensemble du lac, la Commission internationale pour la protection des eaux du Léman (CIPEL) publie une carte des plages avec leur classement. Selon le canton, une trentaine d’accès publics au lac, le Rhône en amont de sa jonction avec l’Arve et la plage de la Plaine à Dardagny sont contrôlés toutes les trois à quatre semaines, de mi-avril à fin septembre. Les sites dont l’eau est de mauvaise qualité bactériologique (plus de 1000 <i>E. coli</i> et plus de 300 entérocoques pour 100 ml) sont signalés par des panneaux d’interdiction de baignade.</p>
<h2>Comment lire le classement d’une plage ?</h2>
<p>Sur la carte de la CIPEL, les plages sont classées en quatre catégories : eau « de qualité excellente à bonne », « de qualité bonne à moyenne », « pouvant être momentanément polluée » et « de mauvaise qualité – ne pas se baigner » ; une plage peut aussi être « en cours de classification ». Les analyses genevoises portent des libellés voisins (« bonne », « moyenne », « peut être momentanément polluée »), avec la date du prélèvement. Quand une plage est notée « pouvant être momentanément polluée », la baignade est à éviter en particulier après un orage, quand les eaux de ruissellement arrivent au lac. Une eau « de mauvaise qualité » signifie qu’il ne faut pas se baigner.</p>
<h2>Pourquoi la date de l’analyse compte autant ?</h2>
<p>Parce que l’eau change : pluie, orage, vent et température modifient la situation d’une semaine à l’autre. Un prélèvement de l’été ne dit rien de l’eau en automne. C’est pourquoi l’<a href="{app}">app</a> n’affiche la qualité que si l’analyse date de moins de 30 jours ; le classement annuel ne dit rien de l’eau du jour et n’est donc pas affiché comme tel.</p>
<p>Hors saison, il n’y a plus d’analyse : en 2026, les derniers prélèvements genevois publiés datent du 31 août et du 1er septembre. D’octobre à mi-avril, l’app n’affiche donc aucune qualité pour les plages genevoises ; cela ne veut pas dire que l’eau est mauvaise, seulement qu’aucune mesure récente n’existe. En toute saison, le canton recommande de ne pas se baigner dans les 48 heures qui suivent de fortes pluies, des orages ou de la bise, y compris pour un <a href="{blog:bain-d-hiver-leman}">bain d’hiver</a>.</p>
<h2>Où vérifier la qualité de l’eau avant de se baigner ?</h2>
<ul class="liste">
  <li><strong>Plages genevoises</strong> : la page du canton consacrée à la qualité de l’eau de baignade.</li>
  <li><strong>Ailleurs sur le lac</strong> : la carte des plages de la CIPEL.</li>
  <li>Dans l’app, un lien en bas de page renvoie vers la bonne source selon la plage choisie.</li>
</ul>
<p>La <a href="{plages}">liste des plages</a> donne pour chacune la température de l’eau et le vent ; pour l’hiver, voir aussi <a href="{blog:bain-d-hiver-leman}">le guide du bain d’hiver</a>.</p>`,
    },
    en: {
      titre: 'Bathing water quality in Lake Geneva: how to know if you can swim',
      h1: 'Bathing water quality in Lake Geneva: how to check it',
      desc: 'Who tests the water at Lake Geneva’s beaches, how to read the ratings, and why an August test says nothing about the water in November.',
      bref: 'Lake Geneva’s bathing water is monitored by the authorities: in Geneva, the <strong>canton</strong> publishes dated test results beach by beach; around the lake, <strong>CIPEL</strong> publishes a beach map and ratings. A test only holds for the moment it was taken, so check its date before swimming. My Lake only shows water quality when the test is less than 30 days old, and otherwise links to the source.',
      html: () => `
<h2>Who checks the water quality at Lake Geneva’s beaches?</h2>
<p>In Geneva, the canton tests the water at beaches and swimming spots and publishes the results; they are also released as open data by the Geneva land information system (SITG). For the whole lake, the International Commission for the Protection of Lake Geneva (CIPEL) publishes a map of beaches with their ratings. According to the canton, about thirty public lake access points, the Rhône upstream of its confluence with the Arve and the Plaine beach at Dardagny are tested every three to four weeks, from mid-April to the end of September. Sites where the bacteriological quality is poor (more than 1,000 <i>E. coli</i> and more than 300 enterococci per 100 ml) are marked with no-swimming signs.</p>
<h2>How do you read a beach’s rating?</h2>
<p>On CIPEL’s map, beaches fall into four categories: “excellent to good” water, “good to fair” water, water that “may be temporarily polluted” and “poor water – do not swim”; a beach can also be “being classified”. Geneva’s own tests use similar labels (“good”, “fair”, “may be temporarily polluted”), with the date the sample was taken. When a beach is rated “may be temporarily polluted”, avoid swimming especially after a thunderstorm, when run-off reaches the lake. “Poor” water means you should not swim.</p>
<h2>Why does the date of the test matter so much?</h2>
<p>Because the water changes: rain, storms, wind and temperature alter things from one week to the next. A summer sample says nothing about the water in autumn. That is why the <a href="{app}">app</a> only shows water quality when the test is less than 30 days old; the annual rating says nothing about today’s water, so it is not shown as such.</p>
<p>Out of season there are no tests: in 2026, the last published Geneva samples date from 31 August and 1 September. From October to mid-April the app therefore shows no water quality for Geneva beaches; that does not mean the water is bad, only that there is no recent measurement. Whatever the season, the canton advises not to swim within 48 hours of heavy rain, thunderstorms or bise, and that includes a <a href="{blog:bain-d-hiver-leman}">winter swim</a>.</p>
<h2>Where can you check the water quality before swimming?</h2>
<ul class="liste">
  <li><strong>Geneva beaches</strong>: the canton’s bathing water quality page.</li>
  <li><strong>Elsewhere on the lake</strong>: CIPEL’s beach map.</li>
  <li>In the app, a link at the bottom of the page points to the right source for the chosen beach.</li>
</ul>
<p>The <a href="{plages}">beach list</a> gives the water temperature and wind for each one; for winter, see also <a href="{blog:bain-d-hiver-leman}">the winter swimming guide</a>.</p>`,
    },
  },
  {
    slug: 'plages-geneve', publie: '2026-10-27', modifie: '2026-11-08', ...IMG.paquisEte,
    sources: [GE_QUALITE, ['Canton de Genève, « Accès à l’eau et consignes de baignade »', 'https://www.ge.ch/plages-lieux-baignade-eaux-vives-geneve/acces-eau-consignes-baignade'], ['Bains des Pâquis, « Plage »', 'https://aubp.ch/bains-et-sports/plage/'], ['Bains des Pâquis, « Baigneurs d’hiver »', 'https://aubp.ch/bains-et-sports/baigneurs-dhiver/'], ['Genève-Plage, « Horaires & tarifs »', 'https://geneve-plage.ch/horaires-tarifs/'], ALPLAKES],
    fr: {
      titre: 'Où se baigner à Genève : les plages du canton, une par une',
      h1: 'Où se baigner à Genève : toutes les plages du canton',
      desc: 'Des Bains des Pâquis à Hermance, les plages genevoises du Léman avec leurs buvettes, et la température de l’eau du jour pour chacune.',
      bref: 'Le canton de Genève compte <strong>' + SPOTS.filter((s) => s.region === 'Genève').length + ' plages et lieux de baignade suivis par Mon Lac</strong>, de Pregny-Chambésy et Versoix sur la rive droite à Cologny, Corsier-Port et Hermance sur la rive gauche, en passant par les Bains des Pâquis et Genève-Plage au cœur de la ville. Chacun a sa page avec la température de l’eau à 70 cm et le vent du jour.',
      html: (L) => `
<h2>Quelles sont les plages de Genève ?</h2>
<p>Voici toutes les plages genevoises suivies par l’app, avec un lien vers leur page (eau, vent, verdict du jour) :</p>
${listePlages((s) => s.region === 'Genève', L)}
<h2>Où se baigner au centre de Genève ?</h2>
<p>Au cœur de la rade, les <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> sur la rive droite et la <a href="{plage:plage-des-eaux-vives}">plage des Eaux-Vives</a> sur la rive gauche sont à deux pas du centre. Un peu plus loin sur la rive gauche, <a href="{plage:geneve-plage}">Genève-Plage</a> et <a href="{plage:baby-plage}">Baby-Plage</a> complètent l’offre.</p>
<h2>Combien coûte l’entrée, et quand est-ce ouvert ?</h2>
<p>Selon le canton, la plupart des plages publiques sont gratuites et accessibles en toute saison ; deux lieux font payer l’entrée. Tarifs relevés le 22 décembre 2026 :</p>
<ul class="liste">
  <li><strong>Bains des Pâquis</strong> : l’été, 2 francs dès 16 ans, 1 franc pour les enfants, l’AVS et l’AI, gratuit avant 6 ans. De mi-septembre à fin mai, les vestiaires des baigneurs d’hiver sont ouverts de 9h à 20h30, pour 2 francs.</li>
  <li><strong>Genève-Plage</strong> : ouverte du 14 mai au 27 septembre en 2026. Entrée à 7 francs dès 16 ans, 3.50 francs de 6 à 15 ans ; 4.50 francs pour les adultes dès 17h en semaine, hors jours fériés. Les dates de 2027 ne sont pas encore affichées sur son site.</li>
  <li><strong>Plage des Eaux-Vives</strong> : gratuite, 400 mètres de plage et un parc de deux hectares.</li>
</ul>
<h2>Quelles plages sont surveillées ?</h2>
<p>Trois seulement, d’après le canton : les Bains des Pâquis, Genève-Plage et la plage d’Hermance, et uniquement pendant leurs horaires d’ouverture. Partout ailleurs, il n’y a pas de maître-nageur.</p>
<h2>Où boire un verre au bord de l’eau à Genève ?</h2>
${listeLieux((x) => x.zone === 'geneve', L)}
<h2>Peut-on se baigner partout ?</h2>
<p>Avant de se baigner, il faut vérifier la qualité de l’eau auprès du canton, qui publie des analyses datées plage par plage : voir <a href="{blog:qualite-eau-baignade-leman}">comment vérifier la qualité de l’eau</a>. Les contrôles ont lieu toutes les trois à quatre semaines, de mi-avril à fin septembre : hors de cette période, il n’y a pas d’analyse récente. En rivière, le canton déconseille fortement la baignade en toute saison, sauf dans le <a href="{blog:baignade-rhone-geneve}">Rhône</a> en amont de sa jonction avec l’Arve. L’hiver, les plus courageux pratiquent le <a href="{blog:bain-d-hiver-leman}">bain d’hiver</a>.</p>`,
    },
    en: {
      titre: 'Where to swim in Geneva: every beach in the canton',
      h1: 'Where to swim in Geneva: all the canton’s beaches',
      desc: 'From the Bains des Pâquis to Hermance, Geneva’s Lake Geneva beaches with their cafés, and today’s water temperature for each one.',
      bref: 'The canton of Geneva has <strong>' + SPOTS.filter((s) => s.region === 'Genève').length + ' beaches and swimming spots covered by My Lake</strong>, from Pregny-Chambésy and Versoix on the right bank to Cologny, Corsier-Port and Hermance on the left bank, with the Bains des Pâquis and Genève-Plage in the heart of the city. Each has its own page with the water temperature at 70 cm and today’s wind.',
      html: (L) => `
<h2>What are Geneva’s beaches?</h2>
<p>Here are all the Geneva beaches covered by the app, with a link to each page (water, wind, today’s verdict):</p>
${listePlages((s) => s.region === 'Genève', L)}
<h2>Where can you swim in central Geneva?</h2>
<p>Right in the harbour, the <a href="{plage:bains-des-paquis}">Bains des Pâquis</a> on the right bank and <a href="{plage:plage-des-eaux-vives}">Eaux-Vives beach</a> on the left bank are a short walk from the centre. A little further along the left bank, <a href="{plage:geneve-plage}">Genève-Plage</a> and <a href="{plage:baby-plage}">Baby-Plage</a> complete the picture.</p>
<h2>How much does it cost, and when is it open?</h2>
<p>According to the canton, most public beaches are free and accessible all year round; two places charge for entry. Prices checked on 22 December 2026:</p>
<ul class="liste">
  <li><strong>Bains des Pâquis</strong>: in summer, 2 francs from age 16, 1 franc for children and for AVS/AI pensioners, free under 6. From mid-September to the end of May, the winter swimmers’ changing rooms are open from 9 am to 8.30 pm, for 2 francs.</li>
  <li><strong>Genève-Plage</strong>: open from 14 May to 27 September in 2026. Entry is 7 francs from age 16 and 3.50 francs from 6 to 15; adults pay 4.50 francs after 5 pm on weekdays, except public holidays. The 2027 dates are not on its website yet.</li>
  <li><strong>Eaux-Vives beach</strong>: free, with 400 metres of beach and a two-hectare park.</li>
</ul>
<h2>Which beaches have lifeguards?</h2>
<p>Only three, according to the canton: the Bains des Pâquis, Genève-Plage and Hermance beach, and only during their opening hours. Everywhere else, there is no lifeguard.</p>
<h2>Where can you have a drink by the water in Geneva?</h2>
${listeLieux((x) => x.zone === 'geneve', L)}
<h2>Can you swim anywhere?</h2>
<p>Before swimming, check the water quality with the canton, which publishes dated tests beach by beach: see <a href="{blog:qualite-eau-baignade-leman}">how to check water quality</a>. Tests are run every three to four weeks from mid-April to the end of September: outside that period there is no recent result. In rivers, the canton strongly advises against swimming in any season, except in the <a href="{blog:baignade-rhone-geneve}">Rhône</a> upstream of its confluence with the Arve. In winter, the bravest go <a href="{blog:bain-d-hiver-leman}">winter swimming</a>.</p>`,
    },
  },
  {
    slug: 'paddle-leman', publie: '2026-10-26', modifie: '2026-10-30', ...IMG.paddle,
    sources: [OPENMETEO, ['État de Genève, « Paddle, windsurf, wingfoil, parawing et kitesurf »', 'https://www.ge.ch/naviguer-geneve/paddle-windsurf-wingfoil-parawing-kitesurf'], ...LOCATIONS.filter((l) => l.activites.includes('paddle')).map((l) => [l.nom, l.site ?? l.source])],
    fr: {
      titre: 'Paddle sur le Léman : quand le lac est assez calme, et où louer',
      h1: 'Paddle sur le Léman : quand sortir et où louer',
      desc: 'À partir de quel vent le paddle devient difficile sur le Léman, comment lire les rafales, et les loueurs de paddle de Genève à Saint-Gingolph.',
      bref: 'Pour le paddle, ce sont <strong>les rafales</strong> qui comptent. Dans Mon Lac, le paddle est « Parfait » jusqu’à 12 km/h de rafales, « Bien » jusqu’à 20 km/h, « Bof » jusqu’à 28 km/h et déconseillé au-delà ; la pluie ou un air sous 8 °C font perdre un cran. Par bise, mieux vaut rester près du bord ou attendre.',
      html: (L) => `
<h2>Quel vent maximum pour faire du paddle ?</h2>
<p>Debout sur une planche, on offre beaucoup de prise au vent, et les vagues déstabilisent vite. Ce sont les repères de l’<a href="{app}">app</a> (pas des normes officielles) :</p>
<ul class="liste">
  <li><strong>Parfait</strong> : rafales jusqu’à 12 km/h, le lac est un miroir.</li>
  <li><strong>Bien</strong> : jusqu’à 20 km/h, quelques vaguelettes.</li>
  <li><strong>Bof</strong> : jusqu’à 28 km/h, ça secoue.</li>
  <li><strong>Non</strong> : au-delà, ou en cas d’orage.</li>
</ul>
<p>La pluie ou un air sous 8 °C font perdre un cran. Le vent du jour, plage par plage, est dans l’app ; la <a href="{blog:bise-leman}">bise</a> mérite une attention particulière.</p>
<h2>Où louer un paddle sur le Léman ?</h2>
${listeLoc(['paddle'], L)}
<p>Prix, horaires et disponibilités changent : à vérifier auprès du loueur avant d’y aller.</p>
<h2>Quelles règles respecter sur l’eau ?</h2>
<p>Sur les eaux genevoises, l’État de Genève demande au moins une aide à la flottaison par personne à plus de 300 m de la rive, le nom et l’adresse du propriétaire à un endroit visible de la planche et, de nuit ou par mauvaise visibilité, un feu blanc visible de tous les côtés (un feu à éclats suffit pour un paddle). Le paddle est interdit dans la rade, en aval de la ligne partant de la digue nord du Port-Noir, et près des débarcadères, sauf zones réservées. La nuit, l’app note le paddle « Non » : sans lumière, personne ne vous voit sur l’eau.</p>
<h2>Quelle plage choisir pour débuter ?</h2>
<p>Une plage avec une entrée facile et un endroit abrité du vent du jour : la flèche de vent de chaque <a href="{plages}">page de plage</a> aide à choisir la rive la moins exposée.</p>`,
    },
    en: {
      titre: 'Paddleboarding on Lake Geneva: when the lake is calm enough, and where to rent',
      h1: 'Paddleboarding on Lake Geneva: when to go and where to rent',
      desc: 'At what wind speed paddleboarding gets hard on Lake Geneva, how to read gusts, and paddleboard rentals from Geneva to Saint-Gingolph.',
      bref: 'For paddleboarding, <strong>gusts</strong> are what matter. In My Lake, paddleboarding is “Perfect” up to 12 km/h of gusts, “Good” up to 20 km/h, “Meh” up to 28 km/h and not advised beyond; rain or air below 8 °C costs one notch. When the bise blows, stay close to shore or wait.',
      html: (L) => `
<h2>What is the maximum wind for paddleboarding?</h2>
<p>Standing on a board, you catch a lot of wind, and waves quickly throw you off balance. These are the <a href="{app}">app</a>’s guidelines (not official standards):</p>
<ul class="liste">
  <li><strong>Perfect</strong>: gusts up to 12 km/h, the lake is like glass.</li>
  <li><strong>Good</strong>: up to 20 km/h, a few ripples.</li>
  <li><strong>Meh</strong>: up to 28 km/h, it gets choppy.</li>
  <li><strong>No</strong>: beyond that, or in a thunderstorm.</li>
</ul>
<p>Rain or air below 8 °C costs one notch. Today’s wind for each beach is in the app; the <a href="{blog:bise-leman}">bise</a> deserves special attention.</p>
<h2>Where can you rent a paddleboard on Lake Geneva?</h2>
${listeLoc(['paddle'], L)}
<p>Prices, hours and availability change: check with the rental place before you go.</p>
<h2>What rules apply on the water?</h2>
<p>On Geneva’s waters, the State of Geneva requires at least one buoyancy aid per person beyond 300 m from the shore, the owner’s name and address in a visible place on the board and, at night or in poor visibility, a white light visible all round (a flashing light is enough on a paddleboard). Paddleboarding is banned in the harbour, downstream of the line from the Port-Noir north breakwater, and near landing stages, except in designated areas. At night the app rates paddleboarding “No”: without a light, nobody can see you on the water.</p>
<h2>Which beach is best for beginners?</h2>
<p>A beach with easy access and shelter from the day’s wind: the wind arrow on each <a href="{plages}">beach page</a> helps you pick the least exposed shore.</p>`,
    },
  },
  {
    slug: 'kitesurf-windsurf-wingfoil-leman', publie: '2026-11-01', modifie: '2026-11-01', ...IMG.kite,
    sources: [METEOSUISSE, GE_KITE, OPENMETEO, ...LOCATIONS.filter((l) => l.activites.some((a) => ['windsurf', 'wing'].includes(a))).map((l) => [l.nom, l.site ?? l.source])],
    fr: {
      titre: 'Kitesurf, windsurf et wingfoil sur le Léman : le bon vent et les bons spots',
      h1: 'Kitesurf, windsurf et wingfoil sur le Léman',
      desc: 'Quelle force de vent pour le kitesurf, le windsurf et le foil sur le Léman, pourquoi la bise fait les meilleurs downwinds, et où louer ou apprendre.',
      bref: 'Les sports de glisse au vent ont besoin d’un vent établi. Dans Mon Lac, le <strong>kitesurf</strong> est « Parfait » entre 22 et 40 km/h, le <strong>windsurf</strong> entre 20 et 40 km/h, et le <strong>foil</strong> dès 12 km/h, ou par bise d’au moins 25 km/h pour le downwind. La bise, vent de nord-est le plus caractéristique du Léman selon MétéoSuisse, est leur meilleure alliée.',
      html: (L) => `
<h2>Quelle force de vent pour chaque discipline ?</h2>
<ul class="liste">
  <li><strong>Kitesurf</strong> : « Parfait » de 22 à 40 km/h, « Bien » de 16 à 45 km/h ; une note de moins si les rafales dépassent le vent moyen de plus de 20 km/h, et « Non » au-delà de 55 km/h de rafales.</li>
  <li><strong>Windsurf</strong> : « Parfait » de 20 à 40 km/h, « Bien » de 15 à 45 km/h ; il supporte mieux les rafales, jusqu’à 60 km/h.</li>
  <li><strong>Foil</strong> : peu de vent suffit, « Parfait » de 12 à 30 km/h ; sans vent, reste le pump foil.</li>
</ul>
<p>Ce sont les repères de l’<a href="{app}">app</a>, pas des normes : le niveau de chacun et la taille du matériel comptent autant.</p>
<h2>Pourquoi la bise est idéale pour le downwind ?</h2>
<p>La <a href="{blog:bise-leman}">bise</a> souffle du nord-est, de façon régulière et souvent forte, et lève une houle qui court sur le lac. Pour le foil, une bise d’au moins 25 km/h donne une note « Parfait » : de quoi enchaîner de longues descentes portées par les vagues. Sur le Haut-Lac, elle tourne au nord-nord-ouest (MétéoSuisse).</p>
<h2>Quelles règles respecter sur l’eau ?</h2>
<p>D’après l’ordonnance fédérale sur la navigation intérieure, que résume le canton de Genève, la planche à voile (wingfoil et parawing compris) et le kitesurf ne sont autorisés que <strong>de jour et par temps clair, de 8 h au plus tôt à 21 h au plus tard</strong> ; c’est pourquoi l’app note le kitesurf et le windsurf « Non » la nuit. Au-delà de 300 m de la rive, il faut au moins une aide à la flottaison par personne, et planches et ailes doivent porter, bien visibles, le nom et l’adresse de leur propriétaire. À Genève, le kitesurf est interdit en aval d’une ligne Vengeron–Tour-Carrée, la planche à voile en aval d’une ligne Port-Noir–Perle-du-Lac, et les deux aux abords des débarcadères.</p>
<h2>Où louer ou apprendre le windsurf et le wingfoil ?</h2>
${listeLoc(['windsurf', 'wing'], L)}
<p>Pour le kitesurf, nous n’avons pas encore de loueur vérifié ; les spots se choisissent selon la direction du vent, visible sur chaque <a href="{plages}">page de plage</a>.</p>`,
    },
    en: {
      titre: 'Kitesurfing, windsurfing and wing foiling on Lake Geneva: the right wind and the right spots',
      h1: 'Kitesurfing, windsurfing and wing foiling on Lake Geneva',
      desc: 'How much wind for kitesurfing, windsurfing and foiling on Lake Geneva, why the bise makes the best downwinders, and where to rent or learn.',
      bref: 'Wind sports need a steady wind. In My Lake, <strong>kitesurfing</strong> is “Perfect” between 22 and 40 km/h, <strong>windsurfing</strong> between 20 and 40 km/h, and <strong>foiling</strong> from 12 km/h, or in a bise of at least 25 km/h for downwinders. The bise, the north-easterly MeteoSwiss calls Lake Geneva’s most characteristic wind, is their best friend.',
      html: (L) => `
<h2>How much wind for each sport?</h2>
<ul class="liste">
  <li><strong>Kitesurfing</strong>: “Perfect” from 22 to 40 km/h, “Good” from 16 to 45 km/h; one notch lower if gusts exceed the mean wind by more than 20 km/h, and “No” above 55 km/h of gusts.</li>
  <li><strong>Windsurfing</strong>: “Perfect” from 20 to 40 km/h, “Good” from 15 to 45 km/h; it copes better with gusts, up to 60 km/h.</li>
  <li><strong>Foiling</strong>: little wind is enough, “Perfect” from 12 to 30 km/h; with no wind, there is still pump foiling.</li>
</ul>
<p>These are the <a href="{app}">app</a>’s guidelines, not standards: skill level and gear size matter just as much.</p>
<h2>Why is the bise ideal for downwinders?</h2>
<p>The <a href="{blog:bise-leman}">bise</a> blows from the north-east, steadily and often strongly, and raises a swell that runs down the lake. For foiling, a bise of at least 25 km/h gives a “Perfect” rating: enough for long runs carried by the waves. On the Haut-Lac it turns north-north-west (MeteoSwiss).</p>
<h2>What rules apply on the water?</h2>
<p>Under the federal inland navigation ordinance, as summarised by the Canton of Geneva, sailboards (including wing foils and parawings) and kites are allowed <strong>only in daylight and clear weather, from 8 am at the earliest to 9 pm at the latest</strong>; that is why the app rates kitesurfing and windsurfing “No” at night. More than 300 m from the shore, you need at least one flotation aid per person, and boards and wings must clearly show the owner’s name and address. In Geneva, kitesurfing is banned downstream of a line from Vengeron to the Tour-Carrée, sailboards downstream of a line from Port-Noir to the Perle-du-Lac, and both near landing stages.</p>
<h2>Where can you rent or learn windsurfing and wing foiling?</h2>
${listeLoc(['windsurf', 'wing'], L)}
<p>For kitesurfing, we do not have a verified rental place yet; spots depend on the wind direction, shown on each <a href="{plages}">beach page</a>.</p>`,
    },
  },
  {
    slug: 'wakeboard-wakesurf-ski-nautique-leman', publie: '2026-10-23', modifie: '2026-10-23', ...IMG.bateauSki,
    sources: [GE_NAV, ...LOCATIONS.filter((l) => l.activites.some((a) => ['wakeboard', 'wakesurf', 'ski'].includes(a))).map((l) => [l.nom, l.source])],
    fr: {
      titre: 'Wakeboard, wakesurf et ski nautique sur le Léman : les écoles et clubs',
      h1: 'Wakeboard, wakesurf et ski nautique sur le Léman',
      desc: 'De Pregny à Thonon, les écoles et clubs qui sortent le bateau pour le wakeboard, le wakesurf et le ski nautique, et pourquoi il faut un lac lisse.',
      bref: 'Derrière un bateau, c’est <strong>un lac lisse</strong> qui fait une belle session : dans Mon Lac, le wakeboard et le ski nautique sont « Parfaits » jusqu’à 15 km/h de rafales, le wakesurf jusqu’à 10 km/h. Selon le canton de Genève, la pratique est libre sur le Léman, dans le respect des règles de sécurité. Écoles et clubs vérifiés ci-dessous, de Genève à Montreux et sur la rive française.',
      html: (L) => `
<h2>Pourquoi faut-il un lac lisse ?</h2>
<p>Le wakeboard et le ski nautique se pratiquent tirés par un bateau ; le wakesurf, lui, se surfe sur la vague du sillage, sans corde. Le clapot brouille cette vague et rend la glisse inconfortable. Les repères de l’<a href="{app}">app</a> :</p>
<ul class="liste">
  <li><strong>Wakeboard et ski nautique</strong> : « Parfait » jusqu’à 15 km/h de rafales, « Bien » jusqu’à 25, « Bof » jusqu’à 32.</li>
  <li><strong>Wakesurf</strong> : plus exigeant, « Parfait » jusqu’à 10 km/h, « Bien » jusqu’à 18, « Bof » jusqu’à 25.</li>
</ul>
<p>La pluie ou un air sous 10 °C font perdre un cran. Les matins calmes sont souvent les meilleurs.</p>
<h2>Où faire du wakeboard, du wakesurf ou du ski nautique ?</h2>
${listeLoc(['wakeboard', 'wakesurf', 'ski'], L)}
<p>Tarifs, saisons et horaires sont à vérifier auprès de chaque école.</p>
<h2>Faut-il un permis ?</h2>
<p>Pour une sortie avec une école ou un pilote, non : c’est lui qui conduit le bateau. Le canton de Genève précise que la pratique est libre sur le Léman, et que les règles visent la sécurité des autres usagers ; elles concernent surtout ceux qui utilisent leur propre bateau.</p>
<h2>Quelles règles respecter sur le Léman ?</h2>
<p>Le canton de Genève les résume ainsi :</p>
<ul class="liste">
  <li><strong>Loin des rives</strong> : interdit sur les cours d’eau et dans la zone riveraine des 300 mètres, sauf sur les plans d’eau réservés à cet effet ; à Genève, interdit aussi en aval d’une ligne entre la digue nord du Port-Noir et le débarcadère de la Perle-du-Lac.</li>
  <li><strong>50 mètres au moins</strong> entre le bateau, la personne tractée et tout autre bateau ou baigneur.</li>
  <li><strong>Deux personnes à bord</strong> : le pilote est accompagné d’une personne chargée de la corde, qui surveille la personne tractée.</li>
  <li><strong>De jour seulement</strong>, par temps clair, de 8 h au plus tôt à 21 h au plus tard ; c’est pourquoi l’app note ces activités « Non » la nuit.</li>
  <li><strong>Deux skieurs au plus</strong> derrière le même bateau, et une corde de traction non élastique.</li>
</ul>`,
    },
    en: {
      titre: 'Wakeboarding, wakesurfing and water-skiing on Lake Geneva: schools and clubs',
      h1: 'Wakeboarding, wakesurfing and water-skiing on Lake Geneva',
      desc: 'From Pregny to Thonon, the schools and clubs that take the boat out for wakeboarding, wakesurfing and water-skiing, and why you need a glassy lake.',
      bref: 'Behind a boat, <strong>a glassy lake</strong> makes a good session: in My Lake, wakeboarding and water-skiing are “Perfect” up to 15 km/h of gusts, wakesurfing up to 10 km/h. According to the canton of Geneva, these sports can be practised freely on Lake Geneva, within safety rules. Verified schools and clubs below, from Geneva to Montreux and on the French shore.',
      html: (L) => `
<h2>Why do you need a glassy lake?</h2>
<p>Wakeboarding and water-skiing are done towed by a boat; wakesurfing is surfed on the wake wave, without a rope. Chop scrambles that wave and makes riding uncomfortable. The <a href="{app}">app</a>’s guidelines:</p>
<ul class="liste">
  <li><strong>Wakeboarding and water-skiing</strong>: “Perfect” up to 15 km/h of gusts, “Good” up to 25, “Meh” up to 32.</li>
  <li><strong>Wakesurfing</strong>: more demanding, “Perfect” up to 10 km/h, “Good” up to 18, “Meh” up to 25.</li>
</ul>
<p>Rain or air below 10 °C costs one notch. Calm mornings are often the best.</p>
<h2>Where can you go wakeboarding, wakesurfing or water-skiing?</h2>
${listeLoc(['wakeboard', 'wakesurf', 'ski'], L)}
<p>Prices, seasons and hours should be checked with each school.</p>
<h2>Do you need a licence?</h2>
<p>Not for an outing with a school or a driver: they drive the boat. The canton of Geneva states that these sports are free on Lake Geneva and that the rules aim at the safety of other lake users; they mostly concern people using their own boat.</p>
<h2>What rules apply on Lake Geneva?</h2>
<p>The canton of Geneva sums them up as follows:</p>
<ul class="liste">
  <li><strong>Away from the shore</strong>: banned on rivers and within the 300-metre shore zone, except on stretches of water set aside for it; in Geneva, also banned downstream of a line from the north breakwater of Port-Noir to the Perle-du-Lac landing stage.</li>
  <li><strong>At least 50 metres</strong> between the boat, the person being towed and any other boat or swimmer.</li>
  <li><strong>Two people on board</strong>: the driver is accompanied by a person in charge of the rope, who watches the person being towed.</li>
  <li><strong>Daylight only</strong>, in clear weather, from 8 am at the earliest to 9 pm at the latest; that is why the app rates these activities “No” at night.</li>
  <li><strong>No more than two skiers</strong> behind the same boat, and a tow rope that is not elastic.</li>
</ul>`,
    },
  },
  {
    slug: 'buvettes-restaurants-bord-du-leman', publie: '2026-10-20', modifie: '2026-10-27', ...IMG.ouchy,
    sources: [['Genève Tourisme', 'https://www.geneve.com'], ['Lausanne Tourisme', 'https://www.lausanne-tourisme.ch'], ['Montreux Riviera', 'https://www.montreuxriviera.com'],
      ['La Côte Tourisme', 'https://www.lacote-tourisme.ch'], ['MySwitzerland', 'https://www.myswitzerland.com'], ['Haute-Savoie Mont-Blanc Tourisme', 'https://hautesavoiemontblanc-tourisme.com']],
    fr: {
      titre: 'Buvettes et restos au bord du Léman : nos adresses les pieds dans l’eau',
      h1: 'Buvettes et restaurants au bord du Léman, région par région',
      desc: 'Les terrasses au bord de l’eau de Genève, La Côte, Lausanne, la Riviera et la rive française, avec leurs saisons d’ouverture.',
      bref: 'Mon Lac recense <strong>' + LIEUX.filter((x) => ZONES[x.zone]).length + ' buvettes et restaurants au bord du Léman</strong>, vérifiés auprès des offices du tourisme et des sites des lieux : des Bains des Pâquis à Genève aux quais de Vevey, de la Guinguette de Vidy à la plage de Sciez. Beaucoup de buvettes ne sont ouvertes qu’à la belle saison : la période est indiquée quand elle est connue.',
      html: (L) => `
<h2>Où boire un verre ou manger au bord du Léman ?</h2>
${listeLieux(() => true, L)}
<h2>Les buvettes sont-elles ouvertes toute l’année ?</h2>
<p>Non : beaucoup ouvrent seulement d’avril ou mai à septembre, selon la météo. Les saisons ci-dessus viennent des offices du tourisme ou des sites des lieux ; horaires et saisons changent, un coup de fil avant d’y aller évite les déceptions. L’onglet « Sortir » de l’<a href="{app}">app</a> indique « Fermé jusqu’en… » hors saison.</p>
<h2>Un lieu manque ?</h2>
<p>L’onglet « Sortir » de l’app propose un petit formulaire pour suggérer une adresse, relue avant ajout. Pour choisir la plage d’à côté, voir la <a href="{plages}">liste des plages</a> et, à Genève, <a href="{blog:plages-geneve}">toutes les plages du canton</a>.</p>`,
    },
    en: {
      titre: 'Lakeside cafés and restaurants on Lake Geneva: our feet-in-the-water picks',
      h1: 'Cafés and restaurants on the shores of Lake Geneva, region by region',
      desc: 'Waterside terraces in Geneva, La Côte, Lausanne, the Riviera and the French shore, with their opening seasons.',
      bref: 'My Lake lists <strong>' + LIEUX.filter((x) => ZONES[x.zone]).length + ' cafés and restaurants on the shores of Lake Geneva</strong>, checked against tourist offices and the places’ own websites: from the Bains des Pâquis in Geneva to the Vevey waterfront, from the Guinguette de Vidy to Sciez beach. Many beach cafés only open in the warm season: the period is shown when known.',
      html: (L) => `
<h2>Where can you eat or drink by Lake Geneva?</h2>
${listeLieux(() => true, L)}
<h2>Are beach cafés open all year?</h2>
<p>No: many only open from April or May to September, depending on the weather. The seasons above come from tourist offices or the places’ websites; hours and seasons change, so a phone call before you go avoids disappointment. The “Go out” tab in the <a href="{app}">app</a> shows “Closed until…” out of season.</p>
<h2>Is a place missing?</h2>
<p>The app’s “Go out” tab has a short form to suggest a place, reviewed before it is added. To pick a nearby beach, see the <a href="{plages}">beach list</a> and, in Geneva, <a href="{blog:plages-geneve}">all the canton’s beaches</a>.</p>`,
    },
  },
  {
    slug: 'plages-leman-rive-francaise', publie: '2026-11-05', modifie: '2026-11-08', ...IMG.yvoire,
    sources: [ALPLAKES, CIPEL, ['ARS Auvergne-Rhône-Alpes, « Le contrôle sanitaire des eaux de baignade »', 'https://www.auvergne-rhone-alpes.ars.sante.fr/le-controle-sanitaire-des-eaux-de-baignade-mene-par-lars-auvergne-rhone-alpes'], ['Ministère de la Santé, Baignades', 'https://baignades.sante.gouv.fr'], ['Haute-Savoie Mont-Blanc Tourisme', 'https://hautesavoiemontblanc-tourisme.com']],
    fr: {
      titre: 'Plages du Léman côté français : d’Évian à Chens-sur-Léman',
      h1: 'Les plages du Léman côté français, d’Évian à Chens-sur-Léman',
      desc: 'Les plages de la rive française du Léman, de Meillerie à Chens-sur-Léman, avec la température de l’eau du jour, les restos et les écoles de wake autour.',
      bref: 'Mon Lac suit <strong>' + SPOTS.filter((s) => s.region === 'Rive française').length + ' plages sur la rive française du Léman</strong>, en Haute-Savoie : de Meillerie et Évian à l’est jusqu’à Yvoire, Messery et Chens-sur-Léman près de la frontière genevoise. Chacune a sa page avec l’eau à 70 cm et le vent du jour ; la qualité de l’eau se vérifie sur la carte des plages de la CIPEL.',
      html: (L) => `
<h2>Quelles sont les plages de la rive française ?</h2>
${listePlages((s) => s.region === 'Rive française', L)}
<h2>Où manger au bord de l’eau côté français ?</h2>
${listeLieux((x) => x.zone === 'evian', L)}
<h2>Que faire sur l’eau côté français ?</h2>
${listeLoc(['paddle', 'kayak', 'pedalo', 'bateau', 'wakeboard', 'wakesurf', 'ski', 'wing'], L, (l) => SPOTS.find((s) => s.id === l.spot)?.region === 'Rive française')}
<h2>Comment vérifier la qualité de l’eau ?</h2>
<p>Pour les plages françaises, l’app n’a pas d’analyse récente : elle renvoie vers la carte des plages de la CIPEL. Les résultats officiels, plage par plage, sont ceux de l’Agence régionale de santé (ARS) Auvergne-Rhône-Alpes : en saison d’été, elle fait analyser l’eau une première fois 10 à 20 jours avant l’ouverture, puis toutes les deux semaines, et publie les résultats sur place et sur le <a href="https://baignades.sante.gouv.fr">site Baignades du ministère de la Santé</a>. Voir <a href="{blog:qualite-eau-baignade-leman}">comment vérifier la qualité de l’eau</a>. La température du jour de chaque plage est dans l’<a href="{app}">app</a>.</p>`,
    },
    en: {
      titre: 'Lake Geneva beaches on the French side: from Évian to Chens-sur-Léman',
      h1: 'Lake Geneva beaches on the French shore, from Évian to Chens-sur-Léman',
      desc: 'Beaches on the French shore of Lake Geneva, from Meillerie to Chens-sur-Léman, with today’s water temperature, restaurants and wake schools nearby.',
      bref: 'My Lake covers <strong>' + SPOTS.filter((s) => s.region === 'Rive française').length + ' beaches on the French shore of Lake Geneva</strong>, in Haute-Savoie: from Meillerie and Évian in the east to Yvoire, Messery and Chens-sur-Léman near the Geneva border. Each has its own page with the water at 70 cm and today’s wind; water quality can be checked on CIPEL’s beach map.',
      html: (L) => `
<h2>What are the beaches on the French shore?</h2>
${listePlages((s) => s.region === 'Rive française', L)}
<h2>Where can you eat by the water on the French side?</h2>
${listeLieux((x) => x.zone === 'evian', L)}
<h2>What is there to do on the water on the French side?</h2>
${listeLoc(['paddle', 'kayak', 'pedalo', 'bateau', 'wakeboard', 'wakesurf', 'ski', 'wing'], L, (l) => SPOTS.find((s) => s.id === l.spot)?.region === 'Rive française')}
<h2>How do you check the water quality?</h2>
<p>For French beaches, the app has no recent test results: it links to CIPEL’s beach map. The official results, beach by beach, come from the Auvergne-Rhône-Alpes regional health agency (ARS): during the summer season it has the water tested 10 to 20 days before opening, then every two weeks, and posts the results on site and on the <a href="https://baignades.sante.gouv.fr">French Health Ministry’s Baignades website</a>. See <a href="{blog:qualite-eau-baignade-leman}">how to check water quality</a>. Today’s temperature for each beach is in the <a href="{app}">app</a>.</p>`,
    },
  },
  {
    slug: 'choc-thermique-eau-froide', sante: true, publie: '2026-10-19', modifie: '2026-11-02', ...IMG.glace,
    sources: [RNLI, PORTSMOUTH, SSS, BPA],
    fr: {
      titre: 'Choc thermique : les 90 premières secondes dans l’eau froide du Léman',
      h1: 'Choc thermique : bien vivre les 90 premières secondes dans l’eau froide',
      desc: 'Ce que fait le corps en entrant dans une eau à 10 °C, pourquoi il ne faut pas plonger, comment respirer pendant la première minute, et pourquoi voir un médecin avant de commencer.',
      bref: 'En entrant dans une eau froide, le corps réagit par un <strong>choc thermique</strong> : respiration haletante qu’on ne contrôle plus, cœur qui s’emballe, tension qui monte. Selon la RNLI, ce choc dure environ <strong>60 à 90 secondes</strong> ; c’est le moment le plus risqué. D’où les règles : voir un médecin avant de commencer, ne jamais plonger, entrer lentement en contrôlant sa respiration, ne jamais être seul, et, si l’on se retrouve dans l’eau sans l’avoir voulu, flotter le temps que le choc passe.',
      html: () => `
<h2>Que se passe-t-il dans le corps en entrant dans l’eau froide ?</h2>
<p>Au contact de l’eau froide, la peau déclenche une réaction réflexe : une forte inspiration involontaire, puis une respiration rapide et difficile à maîtriser ; le cœur accélère et la tension monte. La RNLI, le service de sauvetage britannique, appelle ce phénomène le <em>cold water shock</em> et rappelle qu’une grande partie des décès en eau froide survient dans les premières minutes, à cause de ce choc et non de l’hypothermie.</p>
<h2>Combien de temps dure le choc thermique ?</h2>
<p>Environ 60 à 90 secondes selon la RNLI. Ensuite, la respiration se calme et on reprend le contrôle. C’est pourquoi les premières fois, on reste près du bord et on ne cherche pas à nager tout de suite.</p>
<h2>Pourquoi ne faut-il pas plonger ?</h2>
<p>Parce qu’une inspiration réflexe la tête sous l’eau peut faire avaler de l’eau. La Société Suisse de Sauvetage (SSS) recommande d’entrer lentement, sans plonger, de garder la tête hors de l’eau et de porter un bonnet.</p>
<h2>Comment entrer dans l’eau froide pas à pas ?</h2>
<ul class="liste">
  <li><strong>Avec quelqu’un</strong> : un binôme sur la berge ou dans l’eau (SSS, BPA).</li>
  <li><strong>Lentement</strong>, en marchant, en soufflant longuement pour garder une respiration régulière.</li>
  <li><strong>Brièvement</strong> : la SSS conseille de commencer par quelques secondes et d’allonger peu à peu ; elle fixe le maximum à autant de minutes que de degrés.</li>
  <li><strong>Sortir</strong> au moindre malaise, en cas de frissons intenses ou de doigts engourdis.</li>
</ul>
<h2>Que faire si l’on tombe dans l’eau froide ?</h2>
<p>La RNLI enseigne le réflexe <strong>« Float to Live »</strong> : ne pas se débattre, basculer la tête en arrière, oreilles dans l’eau, écarter bras et jambes et respirer calmement le temps que le choc passe, puis appeler à l’aide ou rejoindre le bord. Une étude de l’Université de Portsmouth a montré que ces consignes aident aussi des personnes peu expérimentées à flotter en lac et en mer.</p>
<h2>Faut-il voir un médecin avant de commencer ?</h2>
<p>Oui, c’est le premier réflexe : le choc thermique sollicite fortement le cœur. En cas de problème cardiaque ou de tension, on demande un avis médical avant le premier bain. Pour habituer le corps, l’idéal, selon la SSS, est d’aller dans l’eau régulièrement dès la fin de l’été, en suivant la baisse de la température. Certains nageurs terminent aussi leurs douches par quelques dizaines de secondes d’eau froide ; ce n’est pas une garantie, juste une façon douce de découvrir la sensation.</p>
<p>Pour la suite : <a href="{blog:respiration-eau-froide}">respirer dans l’eau froide</a>, <a href="{blog:programme-4-semaines-bain-d-hiver}">un programme de 4 semaines pour débuter</a>, <a href="{blog:materiel-bain-d-hiver}">le matériel du bain d’hiver</a> et <a href="{blog:afterdrop-se-rechauffer}">se réchauffer après le bain</a>. L’eau du jour, plage par plage, est dans l’<a href="{app}">app</a>.</p>`,
    },
    en: {
      titre: 'Cold water shock: the first 90 seconds in Lake Geneva’s cold water',
      h1: 'Cold water shock: getting through the first 90 seconds',
      desc: 'What your body does when you enter 10 °C water, why you should not dive in, how to breathe during the first minute, and why to see a doctor before you start.',
      bref: 'Entering cold water triggers <strong>cold water shock</strong>: uncontrollable gasping, a racing heart and rising blood pressure. According to the RNLI, it lasts about <strong>60 to 90 seconds</strong>, the riskiest moment. Hence the rules: see a doctor before starting, never dive in, get in slowly while controlling your breathing, never go alone, and if you end up in the water unexpectedly, float until the shock passes.',
      html: () => `
<h2>What happens to your body when you enter cold water?</h2>
<p>When cold water hits the skin, it triggers a reflex: a sharp involuntary gasp, then fast breathing that is hard to control; the heart speeds up and blood pressure rises. The RNLI, the UK lifeboat charity, calls this cold water shock and points out that many cold-water deaths happen in the first minutes, because of this shock rather than hypothermia.</p>
<h2>How long does cold water shock last?</h2>
<p>About 60 to 90 seconds, according to the RNLI. After that, breathing settles and you regain control. That is why, the first few times, you stay close to the edge and do not try to swim straight away.</p>
<h2>Why shouldn’t you dive in?</h2>
<p>Because a reflex gasp with your head underwater can make you swallow water. The Swiss Lifesaving Society advises getting in slowly, without diving, keeping your head out of the water and wearing a cap.</p>
<h2>How do you get into cold water step by step?</h2>
<ul class="liste">
  <li><strong>With someone</strong>: a buddy on the shore or in the water (Swiss Lifesaving Society, BFU).</li>
  <li><strong>Slowly</strong>, walking in and breathing out long and slow to keep your breathing steady.</li>
  <li><strong>Briefly</strong>: the Swiss Lifesaving Society advises starting with a few seconds and building up gradually; it sets the maximum at as many minutes as degrees.</li>
  <li><strong>Get out</strong> at the first sign of feeling unwell, intense shivering or numb fingers.</li>
</ul>
<h2>What should you do if you fall into cold water?</h2>
<p>The RNLI teaches <strong>“Float to Live”</strong>: don’t thrash, tilt your head back with your ears underwater, spread your arms and legs and breathe calmly until the shock passes, then call for help or make for the shore. A University of Portsmouth study showed these instructions also help inexperienced people float in lakes and the sea.</p>
<h2>Should you see a doctor before starting?</h2>
<p>Yes, that comes first: cold water shock puts real strain on the heart. With any heart or blood pressure condition, get medical advice before your first dip. To get your body used to it, the Swiss Lifesaving Society says the ideal is to swim regularly from the end of summer, following the falling temperature. Some swimmers also end their showers with a few tens of seconds of cold water; it is no guarantee, just a gentle way to discover the sensation.</p>
<p>Next: <a href="{blog:respiration-eau-froide}">breathing in cold water</a>, <a href="{blog:programme-4-semaines-bain-d-hiver}">a 4-week programme to get started</a>, <a href="{blog:materiel-bain-d-hiver}">what to bring for winter swimming</a> and <a href="{blog:afterdrop-se-rechauffer}">warming up afterwards</a>. Today’s water, beach by beach, is in the <a href="{app}">app</a>.</p>`,
    },
  },
  {
    slug: 'materiel-bain-d-hiver', sante: true, publie: '2026-10-29', modifie: '2026-11-06', ...IMG.coupeBonnets,
    sources: [OSS_KIT, SSS, BPA],
    fr: {
      titre: 'Matériel pour le bain d’hiver : la liste complète avant d’aller au Léman',
      h1: 'Le matériel du bain d’hiver, de la tête aux pieds',
      desc: 'Bonnet, chaussons et gants en néoprène, bouée, tapis pour se changer, cape et thermos : tout ce qu’il faut emporter pour un bain d’hiver dans le Léman, et pourquoi.',
      bref: 'Pour un bain d’hiver, l’essentiel tient dans un sac : <strong>un maillot, un bonnet, des chaussons et éventuellement des gants en néoprène</strong> (les pieds et les mains refroidissent vite), <strong>une bouée de natation</strong> pour être visible et se reposer, puis pour la sortie <strong>une serviette, une cape ou un peignoir chaud, des vêtements faciles à enfiler, un tapis pour se changer et une boisson chaude</strong>. Et surtout, un binôme.',
      html: () => `
<h2>Que porter dans l’eau froide ?</h2>
<ul class="liste">
  <li><strong>Un maillot confortable</strong>, ou une combinaison si l’on veut nager plus longtemps.</li>
  <li><strong>Un bonnet</strong> : la Société Suisse de Sauvetage recommande d’en porter un et de garder la tête hors de l’eau. Bonnet de bain, bonnet en néoprène ou simple bonnet d’hiver : sa fiche sur l’eau froide accepte les trois.</li>
  <li><strong>Des chaussons en néoprène</strong> : les pieds souffrent vite du froid, et les galets du Léman ne pardonnent pas.</li>
  <li><strong>Des gants en néoprène</strong> si les mains engourdissent ; plus ils sont épais, plus ils protègent, mais plus les doigts perdent en agilité. L’Outdoor Swimming Society les cite avec les chaussons parmi les accessoires d’hiver utiles.</li>
  <li><strong>Une bouée de natation</strong> colorée : le Bureau de prévention des accidents (BPA) la recommande en eau libre, pour être vu et pouvoir s’y appuyer en cas de besoin. Un sac étanche gonflé joue le même rôle ; la SSS cite aussi le gilet de natation.</li>
</ul>
<h2>Que prévoir pour la sortie de l’eau ?</h2>
<ul class="liste">
  <li><strong>Une grande serviette</strong> et une <strong>cape ou un peignoir chaud</strong> pour se changer à l’abri du vent.</li>
  <li><strong>Des vêtements amples, faciles à enfiler</strong> avec des doigts froids : couches superposées, pas de boutons compliqués, bonnet et chaussettes chaudes.</li>
  <li><strong>Un tapis pour se changer</strong>, pour ne pas poser les pieds sur les cailloux ou l’herbe gelée.</li>
  <li><strong>Une thermos de boisson chaude</strong> : la SSS conseille une boisson tiède pour se réchauffer de l’intérieur. Pas d’alcool.</li>
</ul>
<h2>Quel est l’équipement le plus important ?</h2>
<p>Un binôme. La SSS et le BPA sont formels : on ne nage jamais seul en eau libre, encore moins en eau froide. Le reste du matériel rend le bain plus agréable ; la présence de quelqu’un le rend plus sûr.</p>
<h2>Où acheter ou louer ce matériel près du Léman ?</h2>
<p>Les magasins de sport et de surf de la région proposent bonnets, chaussons et gants en néoprène. Pour se réchauffer sur place, certains lieux ont un sauna, comme les Bains des Rives à Bellerive (Lausanne) l’hiver : voir le <a href="{blog:bain-d-hiver-leman}">guide du bain d’hiver</a>.</p>
<p>Avant de partir : <a href="{blog:choc-thermique-eau-froide}">les 90 premières secondes dans l’eau froide</a>. En sortant : <a href="{blog:afterdrop-se-rechauffer}">bien se réchauffer</a>. L’eau du jour est dans l’<a href="{app}">app</a>.</p>`,
    },
    en: {
      titre: 'Winter swimming kit: the complete list before heading to Lake Geneva',
      h1: 'Winter swimming kit, from head to toe',
      desc: 'Cap, neoprene socks and gloves, swim buoy, changing mat, robe and flask: everything to bring for a winter swim in Lake Geneva, and why.',
      bref: 'For a winter swim, the essentials fit in one bag: <strong>a swimsuit, a cap, neoprene socks and possibly gloves</strong> (feet and hands chill fast), <strong>a swim buoy</strong> to be seen and rest on, then for getting out <strong>a towel, a warm robe or changing cape, easy-to-put-on clothes, a changing mat and a hot drink</strong>. And above all, a buddy.',
      html: () => `
<h2>What should you wear in cold water?</h2>
<ul class="liste">
  <li><strong>A comfortable swimsuit</strong>, or a wetsuit if you want to swim longer.</li>
  <li><strong>A cap</strong>: the Swiss Lifesaving Society advises wearing one and keeping your head out of the water. Swim cap, neoprene cap or an ordinary woolly hat: its cold-water sheet accepts all three.</li>
  <li><strong>Neoprene socks</strong>: feet feel the cold fast, and Lake Geneva’s pebbles are unforgiving.</li>
  <li><strong>Neoprene gloves</strong> if your hands go numb; thicker means warmer but less dexterity. The Outdoor Swimming Society lists them, with socks, among useful winter accessories.</li>
  <li><strong>A brightly coloured swim buoy</strong>: the Swiss Council for Accident Prevention (BFU) recommends one in open water, to be seen and to lean on if needed. An inflated dry bag does the same job; the Lifesaving Society also mentions a swim vest.</li>
</ul>
<h2>What do you need for getting out?</h2>
<ul class="liste">
  <li><strong>A large towel</strong> and a <strong>warm robe or changing cape</strong> to change out of the wind.</li>
  <li><strong>Loose clothes that are easy to put on</strong> with cold fingers: layers, no fiddly buttons, a hat and warm socks.</li>
  <li><strong>A changing mat</strong>, so your feet stay off stones or frozen grass.</li>
  <li><strong>A flask of hot drink</strong>: the lifesaving society suggests a warm drink to warm up from the inside. No alcohol.</li>
</ul>
<h2>What is the most important piece of kit?</h2>
<p>A buddy. The Swiss Lifesaving Society and the BFU are clear: never swim alone in open water, even less so in cold water. The rest of the kit makes the swim more pleasant; having someone there makes it safer.</p>
<h2>Where can you buy or rent kit near Lake Geneva?</h2>
<p>Local sports and surf shops sell neoprene caps, socks and gloves. To warm up on site, some places have a sauna, like the Bains des Rives at Bellerive (Lausanne) in winter: see the <a href="{blog:bain-d-hiver-leman}">winter swimming guide</a>.</p>
<p>Before you go: <a href="{blog:choc-thermique-eau-froide}">the first 90 seconds in cold water</a>. Afterwards: <a href="{blog:afterdrop-se-rechauffer}">warming up properly</a>. Today’s water is in the <a href="{app}">app</a>.</p>`,
    },
  },
  {
    slug: 'afterdrop-se-rechauffer', sante: true, publie: '2026-11-02', modifie: '2026-11-06', ...IMG.apresBain,
    sources: [SSS, AFTERDROP, ALERTDIVER],
    fr: {
      titre: 'Afterdrop : pourquoi on a encore plus froid après un bain d’hiver, et comment se réchauffer',
      h1: 'Afterdrop : bien se réchauffer après un bain d’hiver',
      desc: 'Pourquoi le corps continue de se refroidir une dizaine de minutes après la sortie de l’eau, comment se changer, quoi boire, et ce qu’il vaut mieux éviter, comme la douche chaude.',
      bref: 'L’<strong>afterdrop</strong>, c’est le refroidissement qui continue <strong>après</strong> la sortie de l’eau : on peut avoir plus froid dix minutes après être sorti qu’au moment de sortir, avec frissons, voire vertiges. Pour bien se réchauffer : se sécher et s’habiller vite et chaudement, boire une boisson tiède, bouger doucement sans gros effort, et rester au chaud et au calme une quinzaine de minutes. La Société Suisse de Sauvetage déconseille la douche chaude juste après.',
      html: () => `
<h2>Qu’est-ce que l’afterdrop ?</h2>
<p>C’est la baisse de la température du corps qui se poursuit alors qu’on est déjà sorti de l’eau et qu’on se trouve au sec. Les guides de nage en eau libre la situent souvent une dizaine de minutes après la sortie ; elle peut durer plus longtemps après un bain long. On le ressent par une vague de froid, des frissons qui redoublent, parfois des vertiges.</p>
<h2>Comment se réchauffer après un bain d’hiver ?</h2>
<ul class="liste">
  <li><strong>Se changer tout de suite</strong> : enlever le maillot mouillé, se sécher et enfiler des vêtements chauds et secs, à l’abri du vent (SSS).</li>
  <li><strong>Couvrir la tête, les mains et les pieds</strong> : bonnet, gants, chaussettes chaudes.</li>
  <li><strong>Boire chaud</strong> : la SSS recommande une boisson tiède pour se réchauffer de l’intérieur.</li>
  <li><strong>Bouger doucement</strong> : marcher, piétiner. La SSS déconseille les gros efforts, et l’exercice intense peut accentuer l’afterdrop (DAN Alert Diver).</li>
  <li><strong>Rester au chaud et au calme</strong> une quinzaine de minutes avant de reprendre la route, surtout à vélo ou au volant.</li>
</ul>
<h2>Pourquoi éviter la douche chaude juste après ?</h2>
<p>La Société Suisse de Sauvetage la déconseille juste après un bain en eau froide. On se réchauffe d’abord en s’habillant et en buvant chaud ; la douche viendra plus tard, une fois le corps revenu à une température normale.</p>
<h2>Quand faut-il s’inquiéter ?</h2>
<p>Si les frissons ne s’arrêtent pas, si la personne devient confuse, maladroite ou somnolente, il faut la mettre au chaud et appeler les secours (144 en Suisse, 15 ou 112 en France) : ce sont des signes d’hypothermie, qui demandent un réchauffement encadré.</p>
<p>À lire aussi : <a href="{blog:choc-thermique-eau-froide}">les 90 premières secondes dans l’eau froide</a> et <a href="{blog:materiel-bain-d-hiver}">le matériel du bain d’hiver</a>. Le <a href="{blog:bain-d-hiver-leman}">guide du bain d’hiver</a> donne les plages et les saunas du Léman.</p>`,
    },
    en: {
      titre: 'Afterdrop: why you feel colder after a winter swim, and how to warm up',
      h1: 'Afterdrop: warming up properly after a winter swim',
      desc: 'Why your body keeps cooling for about ten minutes after getting out, how to change, what to drink, and what to avoid, such as a hot shower.',
      bref: '<strong>Afterdrop</strong> is the cooling that continues <strong>after</strong> you leave the water: you can feel colder ten minutes after getting out than when you got out, with shivering or even dizziness. To warm up: dry off and dress quickly and warmly, have a warm drink, move gently without hard effort, and stay warm and calm for about fifteen minutes. The Swiss Lifesaving Society advises against a hot shower straight after.',
      html: () => `
<h2>What is afterdrop?</h2>
<p>It is the drop in body temperature that continues once you are already out of the water and dry. Open-water swimming guides often place it about ten minutes after getting out; it can last longer after a long swim. You feel it as a wave of cold, stronger shivering, sometimes dizziness.</p>
<h2>How do you warm up after a winter swim?</h2>
<ul class="liste">
  <li><strong>Change straight away</strong>: take off your wet swimsuit, dry off and put on warm, dry clothes, out of the wind (Swiss Lifesaving Society).</li>
  <li><strong>Cover your head, hands and feet</strong>: hat, gloves, warm socks.</li>
  <li><strong>Drink something warm</strong>: the lifesaving society recommends a warm drink to warm up from the inside.</li>
  <li><strong>Move gently</strong>: walk, stamp your feet. Avoid hard exercise, which can make afterdrop worse (DAN Alert Diver).</li>
  <li><strong>Stay warm and calm</strong> for about fifteen minutes before heading off, especially by bike or car.</li>
</ul>
<h2>Why avoid a hot shower straight after?</h2>
<p>The Swiss Lifesaving Society advises against it right after a cold-water swim. Warm up first by dressing and drinking something hot; the shower can come later, once your body is back to normal.</p>
<h2>When should you worry?</h2>
<p>If the shivering does not stop, or the person becomes confused, clumsy or drowsy, get them somewhere warm and call emergency services (144 in Switzerland, 15 or 112 in France): these are signs of hypothermia, which needs supervised rewarming.</p>
<p>Also read: <a href="{blog:choc-thermique-eau-froide}">the first 90 seconds in cold water</a> and <a href="{blog:materiel-bain-d-hiver}">winter swimming kit</a>. The <a href="{blog:bain-d-hiver-leman}">winter swimming guide</a> lists Lake Geneva’s beaches and saunas.</p>`,
    },
  },
];
// Traductions allemandes et italiennes (scripts/articles.de.mjs, articles.it.mjs) ; un article sans traduction n'existe pas dans cette langue.
const TRAD = { de: creerDe({ listePlages, listeLieux, listeLoc, nbLieux: LIEUX.filter((x) => ZONES[x.zone]).length, nbRive: SPOTS.filter((s) => s.region === 'Rive française').length, SPOTS }), it: creerIt({ listePlages, listeLieux, listeLoc, nbLieux: LIEUX.filter((x) => ZONES[x.zone]).length, nbRive: SPOTS.filter((s) => s.region === 'Rive française').length, SPOTS }) };
for (const a of ARTICLES) for (const l of ['de', 'it']) if (TRAD[l][a.slug]) a[l] = TRAD[l][a.slug];
ARTICLES.push(...articlesLacs(listePlages), ...articlesSaunas(listePlages), ...articlesBaignade(), ...articlesHiver(), ...articlesNoel(), ...articlesTraversees(), articlePilier(), articleBadis(), ...articlesVilles(), ...articlesLacs2());
// Illustration propre à chaque article si blog/img/ia/<nom>.jpg existe (voir IMAGES-IA.md), sinon l'image neutre du site : rien à changer au code quand les images arrivent.
const NEUTRE_ALT = { fr: 'Un ponton sur un lac calme au coucher du soleil', en: 'A jetty on a calm lake at sunset', de: 'Ein Steg an einem ruhigen See bei Sonnenuntergang', it: 'Un pontile su un lago calmo al tramonto' };
const LEGENDE_IA = { fr: 'Illustration générée par IA', en: 'AI-generated illustration', de: 'KI-generierte Illustration', it: 'Illustrazione generata dall’IA' };
const DEJA = new Set(ARTICLES.map((a) => a.slug));
for (const { img, altIA, ...a } of [...articlesSaisons(DEJA), ...articleComparatif(), ...articlesHiverLacs(), ...articlesComparatifs2(), ...articlesComprendre(), ...articlesGuides(), ...articlesSecurite(), ...articlesActivites(), ...articlesGuidesGe(), ...articlesSecurite2(), articleFluss(), ...articlesGuidesOsm(), articleCouchant(), ...articlesLacsPratique(), ...articlesComprendre2(), ...articlesComprendre3(), ...articlesSecurite3(), ...articleQuagga(), ...articleSecheresse2026(), ...articleChaleurLacs(), ...articlesMeteoBlog(), ...articlesFribourg(), ...articleReglesGeneve(), ...articlesGrisons(), ...articleSupRegeln(), ...articleBergseen(), ...articlePromenades(), ...articleAccesGeneve(), ...articleJetDeau(), ...articleCgn(), ...articlePaquis(), ...articleFrauenbadi(), ...articleChillon(), ...articleIleRousseau(), ...articleNiton(), ...articleMouettes(), ...articleBolDor(), ...articleLacNoir(), ...articleMythenquai(), ...articleOeschinen(), ...articleBlausee(), ...articleCaumasee(), ...articleStMoritzersee(), ...articleSilsersee(), ...articleDavosersee(), ...articleHeidsee(), ...articleWalensee(), ...articleKloental(), ...articleLauerzersee(), ...articlePfaeffikersee(), ...articleSihlsee(), ...articleTuerlersee(), ...articleChampex(), ...articleTanay(), ...articleOgoz(), ...articleSaintPierre(), ...articleBrenets(), ...articleLungern(), ...articleEngstlen(), ...articleMelchsee(), ...articleOberblegi(), ...articleArnisee(), ...articleTruebsee(), ...articleBachalpsee(), ...articleOberalpsee(), ...articleGelmersee(), ...articleGrimselsee(), ...articleSalanfe(), ...articleTailleres(), ...articleDix(), ...articleMauvoisin(), ...articleMoiry(), ...articleEmosson(), ...articleHongrin(), ...articleGruere(), ...articleBrenetTer(), ...articleMontsalvens(), ...articleArnon(), ...articlePoschiavo(), ...articleVogorno(), ...articlePiora(), ...articleLuzzone(), ...articleSambuco(), ...articleUV(), ...articleLepto(), ...articleSchiffenen(), ...articleRotsee(), ...articleBurgaeschi(), ...articleLuetzelsee(), ...articleKatzensee(), ...articleMoossee(), ...articleInkwil(), ...articleHuettwil(), ...articleInterdits(), ...articleWaegital(), ...articleHaslisee(), ...articleGoeschenen(), ...articleLaax(), ...articleBichelsee(), ...articleSeelisberg(), ...articleArosa(), ...articleHuettnersee(), ...articleLejMarsch(), ...articleMarmorera(), ...articlePalpuogna(), ...articleAlpstein(), ...articleGraeppelen(), ...articleSchwendi(), ...articleGolzeren(), ...articleOberseeGL(), ...articleBannalp(), ...articleGuebsen(), ...articleMurgseen(), ...articleWichelsee(), ...articleTremorgio(), ...articleGotthard(), ...articleLioson(), ...articleDerborence(), ...articleGeronde(), ...articleChavonnes(), ...articleToules(), ...articleSauvabelin(), ...articleLussy(), ...articlesHiver2a(), ...articlesHiver2b(), ...articlesHiver2c(), ...articlesHiver2d(), ...articlesPrintemps1(), ...articlesPrintemps2(), ...articlesPrintemps3(), ...articlesPrintemps4(), ...articlesPrintemps5(), ...articlesPrintemps6(), ...articlesPrintemps7(), ...articlesEte1(), ...articlesEte2(), ...articlesEte3(), ...articlesEte4(), ...articlesEte5(), ...articlesEte6(), ...articlesEte7(), ...articlesEte8(), ...articlesEte9(), ...articlesEte10(), ...articlesPlus1(), ...articlesPlus2(), ...articlesPlus3(), ...articlesPlus4(), ...articlesPlus5(), ...articlesPlus6(), ...articlesPlus7(), ...articlesPlus8(), ...articlesEte11(), ...articlesEte12(), ...articlesEte13(), ...articlesEte14(), ...articlesEte15(), ...articlesEte16(), ...articlesEte17(), ...articlesEte18(), ...articlesEte19(), ...articlesEte20(), ...articlesEte21(), ...articlesEte22(), ...articlesEte23(), ...articlesEte24(), ...articlesEte25(), ...articlesEte26(), ...articlesEte27(), ...articlesEte28(), ...articlesEte29(), ...articlesEte30(), ...articlesEte31(), ...articlesEte32(), ...articlesEte33(), ...articlesEte34(), ...articlesEte35(), ...articlesEte36(), ...articlesEte37(), ...articlesEte38(), ...articlesEte39(), ...articlesEte40(), ...articlesEte41(), ...articlesEte42(), ...articlesEte43(), ...articlesEte44(), ...articlesEte45(), ...articlesEte46(), ...articlesEte47(), ...articlesEte48(), ...articlesEte49(), ...articlesEte50(), ...articlesEte51(), ...articlesEte52(), ...articlesEte53(), ...articlesEte54(), ...articlesEte55(), ...articlesEte56(), ...articlesEte57(), ...articlesEte58(), ...articlesEte59(), ...articlesEte60(), ...articlesEte61(), ...articlesEte62(), ...articlesEte63(), ...articlesEte64(), ...articlesEte65(), ...articlesEte66(), ...articlesEte67(), ...articlesEte68(), ...articlesEte69(), ...articlesEte70(), ...articlesEte71(), ...articlesEte72(), ...articlesEte73(), ...articlesEte74(), ...articlesEte75(), ...articlesEte76(), ...articlesEte77(), ...articlesEte78(), ...articlesEte79(), ...articlesEte80(), ...articlesEte81(), ...articlesEte82(), ...articlesEte83(), ...articlesEte84(), ...articlesEte85(), ...articlesEte86(), ...articlesEte87(), ...articlesEte88(), ...articlesEte89(), ...articlesEte90(), ...articlesEte91(), ...articlesEte92()]) {
  const propre = existsSync(new URL(`../blog/img/ia/${img}.jpg`, import.meta.url));
  ARTICLES.push({ ...a, image: `blog/img/ia/${propre ? img : 'og-image'}.jpg`, hauteur: propre ? 893 : 768,
    alt: propre ? { fr: altIA[0], en: altIA[1], de: altIA[2], it: altIA[3] } : NEUTRE_ALT, credit: {}, creditHtml: { ...LEGENDE_IA } });
}
// Dates de publication (et de mise à jour quand elle diffère), réparties sur les deux semaines du 28 octobre au 12 novembre 2026.
const DATES = {
  'choc-thermique-eau-froide': ['2026-10-28', '2026-11-17'], 'plages-lac-zurich': ['2026-10-28', '2026-11-13'],
  'temperature-lac-neuchatel': ['2026-10-28', '2026-11-24'], 'plages-lac-neuchatel': ['2026-10-28', '2026-12-29'],
  'saunas-bord-du-leman': ['2026-10-29', '2026-11-24'], 'buvettes-restaurants-bord-du-leman': ['2026-10-29', '2026-12-01'],
  'plages-lac-lugano': ['2026-10-29', '2026-11-13'], 'temperature-lac-zurich': ['2026-10-30', '2026-11-24'],
  'plages-lac-bienne': ['2026-10-30', '2026-11-13'], 'bise-leman': ['2026-10-30', '2026-11-02'],
  'plages-lac-thoune': ['2026-10-30', '2026-11-13'], 'temperature-lac-lugano': ['2026-10-31', '2026-11-24'],
  'plages-lac-joux': ['2026-10-31', '2026-11-13'], 'bain-d-hiver-leman': ['2026-10-31', '2026-11-17'],
  'paddle-leman': ['2026-11-01', '2026-12-01'], 'plages-lac-constance': ['2026-11-01', '2026-11-13'],
  'temperature-lac-bienne': ['2026-11-01', '2026-11-24'], 'plages-lac-morat': ['2026-11-02', '2026-11-13'],
  'plages-geneve': ['2026-11-02', '2026-12-22'], 'plages-lac-majeur': ['2026-11-02', '2026-11-13'],
  'bain-d-hiver-zurich': ['2026-11-02', '2026-12-29'], 'plages-lac-lucerne': ['2026-11-03', '2026-11-13'],
  'temperature-lac-thoune': ['2026-11-03'], 'kitesurf-windsurf-wingfoil-leman': ['2026-11-03', '2026-11-17'],
  'plages-lac-gruyere': ['2026-11-04', '2026-11-13'], 'temperature-lac-gruyere': ['2026-11-04'],
  'plages-lac-zoug': ['2026-11-04', '2026-11-13'], 'materiel-bain-d-hiver': ['2026-11-05', '2026-12-15'],
  'plages-lac-brienz': ['2026-11-05', '2026-11-13'], 'saunas-lac-de-zurich': ['2026-11-05', '2026-12-29'],
  'plages-lac-bret': ['2026-11-05', '2026-11-13'], 'temperature-lac-leman': ['2026-11-06'],
  'temperature-lac-constance': ['2026-11-06'], 'plages-lac-hallwil': ['2026-11-06', '2026-11-13'],
  'plages-leman-rive-francaise': ['2026-11-07', '2026-12-15'], 'plages-lac-sion': ['2026-11-07', '2026-11-13'],
  'temperature-lac-joux': ['2026-11-07', '2026-11-24'], 'plages-lac-aegeri': ['2026-11-07', '2026-11-13'],
  'wakeboard-wakesurf-ski-nautique-leman': ['2026-11-08', '2026-12-08'], 'plages-lac-greifensee': ['2026-11-08', '2026-11-13'],
  'saunas-flottants-bateaux-saunas-suisse': ['2026-11-08', '2026-12-15'], 'qualite-eau-baignade-leman': ['2026-11-09', '2026-12-08'],
  'plages-lac-sarnen': ['2026-11-09', '2026-11-13'], 'temperature-lac-majeur': ['2026-11-09'],
  'plages-lac-silvaplana': ['2026-11-10', '2026-11-13'], 'afterdrop-se-rechauffer': ['2026-11-10', '2026-11-12'],
  'plages-lac-brenets': ['2026-11-10'], 'temperature-lac-lucerne': ['2026-11-10', '2026-11-24'],
  'plages-lac-sempach': ['2026-11-11', '2026-11-13'], 'bain-d-hiver-neuchatel-bienne-morat': ['2026-11-11', '2026-12-29'],
  'temperature-lac-morat': ['2026-11-11', '2026-11-24'], 'plages-lac-untersee': ['2026-11-12', '2026-11-13'],
  'temperature-lac-brienz': ['2026-11-12'], 'plages-lac-baldegg': ['2026-11-12', '2026-11-13'],
  'coupe-de-noel-geneve': ['2026-11-15'],
  'ou-se-baigner-en-suisse': ['2026-11-29'], 'badis-zurich': ['2026-12-04'], 'baden-in-luzern': ['2026-12-11'], 'lidi-di-lugano': ['2026-12-18'], 'badis-am-zugersee': ['2026-12-29'], 'baden-am-bodensee': ['2027-01-05'], 'lidi-lago-maggiore': ['2027-01-12'], 'seeueberquerung-zurich': ['2026-12-02'], 'limmatschwimmen-zurich': ['2026-12-09'], 'seeueberquerung-luzern': ['2026-12-16'], 'traversata-lago-di-lugano': ['2026-12-22'], 'bienfaits-bain-froid': ['2026-11-15'], 'respiration-eau-froide': ['2026-11-15'], 'programme-4-semaines-bain-d-hiver': ['2026-11-15'],
  'neoprene-bain-d-hiver': ['2026-11-15'], 'bain-d-hiver-en-groupe-suisse': ['2026-11-15', '2026-12-22'],
  // « Comprendre le lac » : deux par jour, thèmes mélangés ; un article daté d'un jour futur n'est publié qu'à cette date (voir plus bas).
  'vents-du-leman': ['2026-11-16'], 'lacs-les-plus-chauds-et-les-plus-froids': ['2026-11-16'],
  'seiches-leman': ['2026-11-17'], 'microclimat-du-leman': ['2026-11-17'],
  'foehn-suisse-lacs': ['2026-11-18'], 'niveau-du-leman': ['2026-11-18'],
  'stratification-thermocline-lac': ['2026-11-19'], 'rechauffement-du-leman': ['2026-11-19'],
  'brassage-du-lac': ['2026-11-20'], 'seiches-internes-leman': ['2026-11-20'],
  // Guides locaux du Léman : deux par jour, Lausanne et Lavaux d'abord, puis Riviera et La Côte.
  'plages-lausanne': ['2026-11-21'], 'plages-lavaux': ['2026-11-21'], 'plages-riviera': ['2026-11-22'], 'plages-la-cote': ['2026-11-22'],
  'plages-transports-publics-leman': ['2026-11-23'],
  // Sécurité et santé : deux par jour, thèmes mélangés ; la prudence en tête (maximes de la SSS le 23).
  'maximes-baignade-sss': ['2026-11-23'],
  'puces-de-canard-dermatite-du-baigneur': ['2026-11-24'], 'matelas-pneumatiques-bouees-eau-profonde': ['2026-11-24'],
  'cyanobacteries-baignade-lac': ['2026-11-25'], 'nager-seul-eau-libre': ['2026-11-25'],
  'enfants-au-bord-de-l-eau': ['2026-11-26'], 'feux-de-tempete-leman': ['2026-11-26'],
  'plonger-sauter-eau-inconnue': ['2026-11-27'], 'crampes-hypothermie-sejour-prolonge-eau-froide': ['2026-11-27'],
  'manger-boire-bronzer-avant-de-se-baigner': ['2026-11-28'],
  // Activités, guides genevois, sécurité (articles.activites.mjs) : un tous les trois ou quatre jours, de fin novembre à mi-janvier, thèmes alternés.
  'orage-sur-le-lac': ['2026-11-30'], 'paddle-lacs-suisses': ['2026-12-03'], 'baignade-rhone-geneve': ['2026-12-06'],
  'noyade-que-faire': ['2026-12-08'], 'louer-bateau-sans-permis': ['2026-12-12'], 'gilet-de-sauvetage-choisir': ['2026-12-14'],
  'kayak-lacs-suisses': ['2026-12-17'], 'flussschwimmen-aare-rhein-limmat': ['2026-12-20'], 'plages-gratuites-geneve': ['2026-12-23'],
  'bouee-nage-eau-libre': ['2026-12-27'], 'kitesurf-silvaplana': ['2026-12-31'], 'canicule-baignade': ['2027-01-03'],
  'pedalo-lacs-suisses': ['2027-01-07'], 'voile-windsurf-wingfoil-lacs-suisses': ['2027-01-10'],
  // Guides tirés d'OpenStreetMap (osm-plages.json).
  'plages-de-sable-leman': ['2027-01-14'], 'plages-familles-leman': ['2027-01-17'], 'plages-chiens-leman': ['2027-01-21'], 'coucher-de-soleil-leman': ['2027-01-24'],
};
// Guides pratiques par lac (articles.activites.mjs) : un tous les 3 jours à partir du 27 janvier 2027.
// Température mois par mois : comparatif le 1er décembre, puis un lac tous les 3 jours après les guides pratiques.
DATES['quel-lac-pour-quel-mois'] ??= ['2026-12-01'];
// Comprendre le lac (suite) : en saison, les jours impairs de décembre et janvier.
Object.assign(DATES, { 'lacs-les-plus-doux-en-hiver': ['2026-12-07'], 'saison-de-baignade-20-degres': ['2027-04-20'], 'lacs-qui-fument-brouillard-evaporation': ['2026-12-05'], 'gel-des-lacs-suisses-seegfroerni': ['2026-12-11'], 'brise-de-lac-sechard-oberwind': ['2027-01-15'], 'brouillard-mer-de-brouillard-lacs': ['2026-12-13'], 'glace-noire-lacs-engadine': ['2026-12-19'], 'alcool-et-baignade': ['2027-04-26'], 'apnee-plongee-libre-lac': ['2027-05-02'], 'moule-quagga-lacs-suisses': ['2027-04-08'], 'niveau-des-lacs-secheresse-2026': ['2026-11-23'], 'vagues-de-chaleur-et-lacs': ['2026-12-21'], 'ete-2026-le-plus-chaud': ['2026-11-25'], 'patiner-lac-gele-suisse': ['2026-12-28'], 'qualite-eau-baignade-fribourg': ['2027-05-08'], 'chiens-cyanobacteries-lacs': ['2027-05-14'], 'regles-paddle-kite-ski-nautique-geneve': ['2026-12-04'], 'eisbaden-graubuenden': ['2026-12-09'], 'badeseen-graubuenden': ['2027-05-20'], 'hundefreundliche-badeseen-graubuenden': ['2027-05-26'], 'regles-stand-up-paddle-suisse': ['2027-04-14'], 'bergseen-graubuenden-baden': ['2027-06-01'], 'seeuferpromenaden-graubuenden': ['2027-04-02'], 'acces-lac-geneve-liste-officielle': ['2026-11-27'], 'jet-d-eau-geneve': ['2027-01-19'], 'bateaux-belle-epoque-cgn-leman': ['2027-03-16'], 'bains-des-paquis-histoire': ['2026-12-15'], 'frauenbadi-zuerich-stadthausquai': ['2027-05-30'], 'chillon-ile-de-peilz-baignade': ['2027-02-14'], 'ile-rousseau-geneve': ['2027-03-25'], 'pierres-du-niton-altitude-suisse': ['2027-02-24'], 'mouettes-genevoises-bateaux-rade': ['2027-04-23'], 'bol-d-or-mirabaud-regate-leman': ['2027-05-28'], 'lac-noir-schwarzsee-fribourg': ['2027-01-23'], 'strandbad-mythenquai-zuerich': ['2027-06-04'], 'oeschinensee-kandersteg-baden': ['2027-06-07'], 'blausee-kandertal': ['2027-06-10'], 'caumasee-flims-baden': ['2027-06-13'], 'st-moritzersee-eis-white-turf': ['2027-01-29'], 'silsersee-sils-maloja': ['2027-06-16'], 'davosersee-segeln-surfen': ['2027-06-19'], 'heidsee-lenzerheide-baden': ['2027-06-22'], 'walensee-quinten-baden': ['2027-06-25'], 'kloentalersee-glarus': ['2027-06-28'], 'lauerzersee-seebaeder': ['2027-07-01'], 'pfaeffikersee-zuercher-oberland': ['2027-07-04'], 'sihlsee-einsiedeln': ['2027-07-07'], 'tuerlersee-baden-rundweg': ['2027-07-10'], 'champex-lac-valais': ['2027-07-13'], 'lac-de-tanay-vouvry': ['2027-07-16'], 'ile-d-ogoz-lac-de-la-gruyere': ['2027-03-28'], 'ile-saint-pierre-lac-de-bienne': ['2027-04-30'], 'lac-des-brenets-saut-du-doubs': ['2027-05-03'], 'lungerersee-obwalden': ['2027-05-06'], 'engstlensee-engstlenalp': ['2027-07-19'], 'melchsee-frutt': ['2027-07-22'], 'oberblegisee-glarus': ['2027-07-25'], 'arnisee-uri': ['2027-07-28'], 'truebsee-engelberg': ['2027-07-31'], 'bachalpsee-grindelwald': ['2027-08-03'], 'oberalpsee-andermatt': ['2027-08-06'], 'gelmersee-grimsel': ['2027-08-09'], 'grimselsee-grimselpass': ['2027-08-12'], 'lac-de-salanfe-dents-du-midi': ['2027-08-15'], 'lac-des-tailleres-la-brevine': ['2027-05-09'], 'lac-des-dix-grande-dixence': ['2027-08-18'], 'lac-de-mauvoisin-val-de-bagnes': ['2027-08-21'], 'lac-de-moiry-grimentz': ['2027-08-24'], 'lac-d-emosson-finhaut': ['2027-08-27'], 'lac-de-l-hongrin': ['2027-08-30'], 'etang-de-la-gruere-franches-montagnes': ['2027-05-12'], 'lac-brenet-lac-ter-vallee-de-joux': ['2027-09-02'], 'lac-de-montsalvens-broc-charmey': ['2027-09-05'], 'lac-d-arnon-arnensee-gsteig': ['2027-09-08'], 'lago-di-poschiavo-puschlav': ['2027-09-11'], 'lago-di-vogorno-diga-verzasca': ['2027-05-15'], 'val-piora-lago-ritom-cadagno': ['2027-09-14'], 'lago-di-luzzone-valle-di-blenio': ['2027-09-17'], 'lago-del-sambuco-fusio': ['2027-09-20'], 'indice-uv-plage-lac': ['2027-05-18'], 'leptospirose-baignade-eau-douce': ['2027-05-21'], 'lac-de-schiffenen-fribourg': ['2027-09-23'], 'rotsee-luzern-rudern-badi': ['2027-05-24'], 'burgaeschisee-strandbad': ['2027-05-27'], 'luetzelsee-hombrechtikon': ['2027-05-30'], 'katzensee-zuerich-strandbad': ['2027-06-02'], 'moossee-moosseedorf': ['2027-06-05'], 'inkwilersee-pfahlbauten': ['2027-09-26'], 'huettwilersee-seebachtal': ['2027-06-08'], 'petits-lacs-baignade-interdite': ['2027-06-11'], 'waegitalersee-innerthal': ['2027-09-29'], 'mettmenhaslisee-seebad': ['2027-06-14'], 'goescheneralpsee-uri': ['2027-10-02'], 'laaxersee-strandbad': ['2027-06-17'], 'bichelsee-strandbad': ['2027-06-20'], 'seelisbergsee-uri': ['2027-06-23'], 'untersee-arosa-strandbad': ['2027-06-26'], 'huettnersee-waedenswil': ['2027-06-29'], 'lej-marsch-champfer': ['2027-07-02'], 'lai-da-marmorera-julier': ['2027-10-05'], 'palpuognasee-albula': ['2027-10-08'], 'alpstein-seealpsee-saemtisersee-faehlensee': ['2027-07-05'], 'graeppelensee-toggenburg': ['2027-07-08'], 'schwendiseen-wildhaus': ['2027-07-11'], 'golzerensee-maderanertal': ['2027-10-11'], 'obersee-naefels-glarus': ['2027-10-14'], 'bannalpsee-nidwalden': ['2027-10-17'], 'guebsensee-st-gallen': ['2027-07-14'], 'murgseen-quarten': ['2027-10-20'], 'wichelsee-alpnach': ['2027-10-23'], 'lago-tremorgio-leventina': ['2027-10-26'], 'lacs-du-gothard-lucendro-sella': ['2027-10-29'], 'lac-lioson-col-des-mosses': ['2027-07-17'], 'lac-de-derborence-foret-vierge': ['2027-07-20'], 'lac-de-geronde-sierre': ['2027-07-23'], 'lac-des-chavonnes-villars': ['2027-07-26'], 'lac-des-toules-solaire-flottant': ['2027-11-01'], 'lac-de-sauvabelin-lausanne': ['2027-11-04'], 'lac-de-lussy-chatel-saint-denis': ['2027-11-07'] });
// Bain d'hiver par lac : en pleine saison froide, un tous les 2 jours à partir du 2 décembre 2026 (jours pairs, en alternance avec le reste).
LACS_HIVER().forEach((l, i) => { DATES[`bain-d-hiver-lac-${l}`] ??= [new Date(Date.UTC(2026, 11, 2 + 2 * i)).toISOString().slice(0, 10)]; });
LACS_SAISONS().filter((l) => !DEJA.has(`temperature-lac-${l}`)).forEach((l, i) => { DATES[`temperature-lac-${l}`] ??= [new Date(Date.UTC(2027, 2, 25 + 3 * i)).toISOString().slice(0, 10)]; });
LACS_GUIDES.forEach((l, i) => { DATES[`lac-${l}-sable-familles-coucher-de-soleil`] ??= [new Date(Date.UTC(2027, 0, 27 + 3 * i)).toISOString().slice(0, 10)]; });
// Replanification du 23 novembre 2026 (demande de l'éditeur) : bains d'hiver tout de suite, le reste réparti régulièrement jusqu'au 30 avril 2027, dans l'ordre prévu.
{
  const REPLAN = '2026-11-23', FIN = Date.UTC(2027, 3, 30), hiver = (s) => s.startsWith('bain-d-hiver-') || s === 'lacs-les-plus-doux-en-hiver' || s === 'eisbaden-graubuenden';
  const futurs = ARTICLES.filter((a) => DATES[a.slug]?.[0] > REPLAN).sort((x, y) => DATES[x.slug][0].localeCompare(DATES[y.slug][0]));
  const reste = futurs.filter((a) => !hiver(a.slug)), debut = Date.UTC(2026, 10, 24), pas = (FIN - debut) / Math.max(1, reste.length - 1);
  for (const a of futurs) if (hiver(a.slug)) DATES[a.slug] = [REPLAN];
  reste.forEach((a, i) => { DATES[a.slug] = [new Date(debut + Math.round(i * pas / 864e5) * 864e5).toISOString().slice(0, 10)]; });
}
// Articles d'hiver du 9 décembre 2026 (articles.hiver2*.mjs), resserrés du 10 au 14 décembre à la demande de l'éditeur : datés après la replanification pour ne pas décaler les articles déjà programmés.
Object.assign(DATES, { 'marches-de-noel-bord-des-lacs': ['2026-12-10'], 'bains-du-nouvel-an-suisse': ['2026-12-10'], 'bain-d-hiver-qui-doit-demander-avis-medical': ['2026-12-11'],
  'fondue-vue-sur-le-lac-buvettes-ouvertes-en-hiver': ['2026-12-11', '2027-01-01'], 'pourquoi-le-lac-est-plus-chaud-que-l-air-en-hiver': ['2026-12-12'], 'prix-saunas-bains-d-hiver-suisse': ['2026-12-12', '2026-12-29'],
  'balades-d-hiver-bord-du-lac-transports-publics': ['2026-12-13'], 'bise-noire-bise-claire': ['2026-12-13'], 'oiseaux-d-hiver-lacs-suisses': ['2026-12-14'], 'bain-d-hiver-avec-des-enfants': ['2026-12-14'] });
Object.assign(DATES, { 'combien-de-temps-dans-l-eau-froide-selon-la-temperature': ['2027-02-02'], 'trop-froid-apres-le-bain-que-faire': ['2027-02-05'], 'bain-froid-sommeil-stress-immunite-science': ['2027-02-09'], 'pourquoi-le-leman-ne-gele-jamais': ['2027-02-12'], 'sac-du-bain-d-hiver-check-list': ['2027-02-16'], 'nager-rhone-aar-en-hiver': ['2027-02-19'], 'abonnements-sauna-bain-d-hiver-prix': ['2027-02-23'], 'lac-le-plus-froid-de-suisse-en-hiver': ['2027-02-26'], 'pourquoi-le-lac-reste-froid-au-printemps': ['2027-03-02'], 'premier-bain-de-l-annee-a-partir-de-quand': ['2027-03-05'], 'quand-l-eau-atteint-15-et-18-degres': ['2027-03-08'], 'peche-lacs-suisses-permis-par-canton': ['2027-03-11'], 'lacs-de-montagne-degel-quand-y-monter': ['2027-03-14'], 'cygnes-et-petits-au-printemps-garder-ses-distances': ['2027-03-17'], 'pollen-algues-mousse-sur-le-lac-au-printemps': ['2027-03-20'], 'paques-bord-du-lac-idees-temps-incertain': ['2027-03-23'], 'terrasses-soleil-bord-du-lac-printemps': ['2027-03-26'], 'crues-de-printemps-niveau-des-lacs-plages-fermees': ['2027-03-30'], 'acheter-ou-louer-paddle-comparatif': ['2027-04-02'], 'debuter-wing-foil-ecoles-spots-suisse': ['2027-04-05'], 'tour-du-lac-a-velo': ['2027-04-08'], 'pique-nique-barbecue-bord-du-lac': ['2027-04-11'], 'kayak-printemps-eau-froide': ['2027-04-14'], 'vents-de-printemps-regates': ['2027-04-17'], 'nettoyage-des-rives-benevoles-lac': ['2027-04-20'], 'lever-de-soleil-lacs-suisses': ['2027-04-23'], 'ouverture-piscines-bains-lac-2027-dates': ['2027-04-26'], 'premiere-traversee-lac-a-la-nage-preparer': ['2027-04-29'] }); // février-avril : articles pratiques et de saison
Object.assign(DATES, {'moustiques-taons-tiques-bord-du-lac': ['2027-05-04'], 'creme-solaire-et-lacs': ['2027-05-11'], 'otite-du-baigneur-oreilles': ['2027-05-17'], 'algues-herbiers-nager-dans-les-plantes': ['2027-05-23'], 'nager-le-crawl-en-lac-debuter': ['2027-05-29'], 's-orienter-en-eau-libre-reperes': ['2027-05-13'], 'lunettes-de-natation-eau-libre-choisir': ['2027-05-19'], 'baignade-de-nuit-securite': ['2027-05-25'], 'plages-accessibles-fauteuil-roulant': ['2027-06-03'], 'lacs-de-baignade-en-train-sans-voiture': ['2027-06-09'], 'plages-ombragees-arbres-canicule': ['2027-06-15'], 'plages-toboggan-plongeoir-enfants': ['2027-06-21'], 'snorkeling-lacs-suisses': ['2027-06-06'], 'plongee-bouteille-lacs-suisses': ['2027-06-12'], 'couleur-des-lacs-turquoise-pourquoi': ['2027-06-18'], 'silure-et-brochet-poissons-des-lacs': ['2027-06-24'], 'regles-de-navigation-distance-baigneurs': ['2027-06-27'], 'bateaux-electriques-location-lacs': ['2027-07-03'], 'camping-bord-du-lac-suisse': ['2027-07-09'], 'bivouac-camper-sauvage-bord-du-lac-regles': ['2027-07-15'], 'feux-d-artifice-1er-aout-bord-du-lac': ['2027-07-21'], 'cinema-open-air-bord-du-lac': ['2027-07-27'], 'proteger-telephone-cles-objets-plage': ['2027-07-30'], 'chien-qui-nage-precautions-lac': ['2027-07-06'], 'randonnee-et-baignade-lac-de-montagne-securite': ['2027-07-24'], 'triathlon-lacs-suisses-debuter': ['2027-07-18'], 'boire-l-eau-du-lac-eau-potable': ['2027-08-02'], 'lac-ou-piscine-que-choisir': ['2027-08-07'], 'nettoyer-secher-materiel-especes-invasives': ['2027-08-11'], 'trousse-premiers-secours-plage': ['2027-08-16'], 'paddle-avec-enfant-ou-chien': ['2027-08-20'], 'eau-chaude-en-surface-froide-en-dessous': ['2027-08-25'], 'derniers-bains-de-septembre-lacs-les-plus-chauds': ['2027-09-01'], 'quand-le-lac-se-refroidit-en-automne': ['2027-09-07'], 'passer-du-bain-d-ete-au-bain-d-hiver': ['2027-09-13'], 'balades-vignobles-bord-du-lac-automne': ['2027-09-19'], 'couleurs-d-automne-lacs-de-montagne': ['2027-10-03'], 'migration-oiseaux-automne-lacs': ['2027-10-13'], 'tempetes-d-automne-vagues-lac': ['2027-10-24'], 'ranger-hiverner-paddle-kayak-materiel': ['2027-11-05']}); // mai-novembre : articles pratiques d'été et d'automne
Object.assign(DATES, {'comment-on-mesure-la-temperature-du-lac': ['2027-09-03'], 'pourquoi-les-lacs-suisses-sont-si-propres': ['2027-09-09'], 'microplastiques-lacs-suisses': ['2027-09-15'], 'lacs-les-plus-profonds-de-suisse': ['2027-09-21'], 'palafittes-unesco-lacs-suisses': ['2027-09-25'], 'legendes-et-monstres-des-lacs-suisses': ['2027-09-28'], 'lacs-de-barrage-baignade-pourquoi-c-est-interdit': ['2027-10-01'], 'lac-souterrain-de-saint-leonard': ['2027-10-06'], 'castors-au-bord-des-lacs': ['2027-10-09'], 'roselieres-pourquoi-les-proteger': ['2027-10-15'], 'ecrevisses-invasives-lacs': ['2027-10-18'], 'oiseaux-nicheurs-ete-grebes-foulques': ['2027-10-21'], 'debuter-l-aviron-lacs-suisses': ['2027-10-27'], 'clubs-nage-eau-libre-suisse': ['2027-10-30'], 'courir-autour-du-lac-parcours': ['2027-11-02'], 'dragon-boat-et-pirogue-lacs': ['2027-11-08'], 'activites-enfants-bord-du-lac-sans-baignade': ['2027-11-10'], 'apprendre-a-nager-enfants-cours': ['2027-11-12'], 'anniversaire-enfant-au-bord-du-lac': ['2027-11-14'], 'jeux-de-plage-enfants': ['2027-11-16'], 'vestiaires-douches-casiers-bains-de-lac': ['2027-11-18'], 'topless-naturisme-regles-plages-suisses': ['2027-11-20'], 'photographier-a-la-plage-droit-a-l-image': ['2027-11-22'], 'venir-a-la-plage-a-velo': ['2027-11-24'], 'que-faire-au-bord-du-lac-en-novembre': ['2027-11-26'], 'photographier-les-lacs-en-hiver': ['2027-11-28'], 'premiers-bains-froids-de-novembre-reperes': ['2027-11-30'], 'calendrier-annuel-du-baigneur-suisse': ['2027-12-02'], 'se-baigner-cote-france-italie-lacs-frontaliers': ['2027-11-06'], 'bateaux-de-ligne-lacs-suisses-guide': ['2027-12-04'], 'cartes-journalieres-abonnements-bateaux-lacs': ['2027-11-09'], 'croisieres-coucher-de-soleil-lacs': ['2027-12-06']}); // septembre-décembre : sciences, patrimoine, nature, sport, familles, pratique
Object.assign(DATES, {'camps-cours-nautiques-ete-enfants': ['2027-04-04'], 'permis-bateau-suisse-categories': ['2027-04-21'], 'brevet-sauvetage-sss-plus-pool-lac-riviere': ['2027-04-27'], 'traversees-a-la-nage-suisse-romande': ['2027-05-01'], 'correction-des-eaux-du-jura': ['2027-05-02'], 'barques-du-leman-voiles-latines': ['2027-05-03'], 'tour-d-un-lac-a-pied-sentiers': ['2027-05-05'], 'plages-surveillees-suisse-gardiens-de-bain': ['2027-05-06'], 'filets-de-perche-d-ou-vient-le-poisson': ['2027-05-07'], 'teleski-nautique-wakeboard-cable-estavayer': ['2027-05-08'], 'festivals-ete-bord-des-lacs-suisses': ['2027-05-09'], 'pont-de-bois-rapperswil-hurden': ['2027-05-10'], 'joran-lacs-neuchatel-bienne-morat': ['2027-05-12'], 'egelsee-bubikon-moorbad': ['2027-05-14'], 'lac-des-joncs-les-paccots': ['2027-05-15'], 'iles-de-brissago-jardin-botanique': ['2027-05-16'], 'ile-ufenau-lac-de-zurich': ['2027-05-18'], 'wohlensee-berne-baignade': ['2027-05-20'], 'efoil-lacs-suisses-interdit': ['2027-05-21'], 'noyade-seche-noyade-secondaire': ['2027-05-22'], 'sauveteurs-benevoles-leman-sisl': ['2027-05-24'], 'munitions-immergees-lacs-suisses': ['2027-05-26'], 'lentilles-de-contact-baignade-lac': ['2027-05-27'], 'aareschwimmen-berne-marzili-eichholz': ['2027-05-28'], 'lauenensee-gstaad-reserve-gelten-iffigen': ['2027-05-30'], 'egelsee-bergdietikon-argovie': ['2027-05-31'], 'crestasee-flims-trin': ['2027-06-01'], 'lago-di-saoseo-val-da-camp': ['2027-06-02'], 'voralpsee-grabs': ['2027-06-04'], 'talalpsee-kerenzerberg-filzbach': ['2027-06-05'], 'epaves-des-lacs-suisses': ['2027-06-07'], 'rivieres-tessin-verzasca-maggia-dangers': ['2027-06-08'], 'hinterstockensee-oberstockensee-stockhorn': ['2027-06-10'], 'bettmersee-bettmeralp-aletsch': ['2027-06-11'], 'lac-de-la-moubra-crans-montana': ['2027-06-13'], 'riffelsee-cinq-lacs-zermatt': ['2027-06-14'], 'baignade-doubs-saint-ursanne': ['2027-06-16'], 'lai-nair-tarasp-scuol': ['2027-06-17'], 'lac-retaud-col-du-pillon': ['2027-06-19'], 'laegh-da-cavloc-maloja': ['2027-06-20'], 'se-couper-les-pieds-lac-moules-tetanos': ['2027-06-22'], 'seebergsee-diemtigtal-zweisimmen': ['2027-06-23'], 'jour-de-pluie-musees-bord-des-lacs': ['2027-06-25'], 'meduses-d-eau-douce-lacs-suisses': ['2027-06-26'], 'lago-bianco-col-de-la-bernina': ['2027-06-28'], 'lac-bleu-arolla-la-gouille': ['2027-06-29'], 'daubensee-col-de-la-gemmi-leukerbad': ['2027-07-01'], 'lacs-de-fully-sorniot': ['2027-07-02'], 'guepes-abeilles-plage-piqure-allergie': ['2027-07-04'], 'eclipse-solaire-2-aout-2027-suisse': ['2027-07-12'], 'rheinschwimmen-bale-wickelfisch': ['2027-07-14'], 'chutes-du-rhin-rhybadi-schaffhouse': ['2027-07-16'], 'perseides-etoiles-filantes-bord-du-lac': ['2027-08-04'], 'mattmark-saas-almagell-barrage': ['2027-08-17'], 'nouveaux-lacs-glaciaires-suisse': ['2027-08-24'], 'tsunami-du-leman-563-tauredunum': ['2027-09-04']}); // avril-septembre 2027 : rivières, lacs de montagne, été, sports, santé, patrimoine (articles.ete11 à ete24, rédigés le 19 décembre 2026)
Object.assign(DATES, {"drone-bord-du-lac-regles": ["2027-06-30"], "bateaux-gonflables-canots-bouees-tractees": ["2027-07-05"], "megots-cigarette-plage-lac": ["2027-07-07"], "musique-enceinte-bruit-plage": ["2027-07-08"], "aare-boeoetle-thoune-berne-schwaebis": ["2027-07-10"], "reussschwimmen-lucerne-reuss": ["2027-07-11"], "baignade-sarine-fribourg-motta": ["2027-07-13"], "rhin-stein-am-rhein-diessenhofen-baignade": ["2027-07-17"], "lac-de-montorge-sion": ["2027-07-19"], "lej-da-staz-baignade-saint-moritz-pontresina": ["2027-07-20"], "sufnersee-sufers-rheinwald": ["2027-07-22"], "lago-di-cama-mesolcina": ["2027-07-23"], "lac-de-tseuzier-anzere": ["2027-07-25"], "lago-di-lei-barrage-suisse-lac-italien": ["2027-07-26"], "lac-du-grand-saint-bernard-hospice": ["2027-07-28"], "lacs-de-fenetre-val-ferret": ["2027-07-29"]}); // articles.ete25 à ete28
Object.assign(DATES, {"rhone-entree-leman-delta-bataillere": ["2027-07-31"], "lac-de-constance-sans-frontiere-condominium": ["2027-08-01"], "d-ou-viennent-les-lacs-suisses": ["2027-08-03"], "pourquoi-le-lac-sent-mauvais-gout-de-terre": ["2027-08-05"], "coup-de-soleil-que-faire": ["2027-08-06"], "lucite-allergie-au-soleil-lac": ["2027-08-08"], "mal-de-mer-bateau-paddle-lac": ["2027-08-09"], "assurance-responsabilite-civile-bateau-paddle-kite": ["2027-08-10"], "bateaux-a-vapeur-lacs-suisses": ["2027-08-12"], "sommets-vue-lacs-train-telepherique": ["2027-08-13"], "chateaux-bord-des-lacs-a-visiter": ["2027-08-14"], "villages-pittoresques-bord-des-lacs": ["2027-08-15"], "klingnauer-stausee-reserve-oiseaux": ["2027-08-18"], "flachsee-unterlunkhofen-reuss": ["2027-08-19"], "lago-di-muzzano-lugano": ["2027-08-21"], "lac-de-perolles-fribourg": ["2027-08-22"]}); // articles.ete29 à ete32
Object.assign(DATES, {"totensee-col-du-grimsel": ["2027-08-23"], "illsee-oberems-chandolin": ["2027-08-26"], "lac-de-louvie-val-de-bagnes": ["2027-08-27"], "lac-de-cleuson-nendaz": ["2027-08-28"], "truite-lacustre-migration-frai-rivieres": ["2027-10-25"], "oxygene-au-fond-du-leman-et-des-lacs": ["2027-02-15"], "fete-des-vendanges-neuchatel-corso-bord-du-lac": ["2027-09-05"], "alarme-eau-sirenes-barrages-suisse": ["2027-01-27"], "bebe-a-la-plage-soleil-eau-froide": ["2027-08-29"], "grossesse-baignade-lac-enceinte": ["2027-08-30"], "seniors-baignade-lac-coeur-eau-froide": ["2027-08-31"], "beach-volley-bord-des-lacs-suisses": ["2027-09-02"], "francois-alphonse-forel-limnologie-leman": ["2027-09-06"], "lousonna-vidy-ville-romaine-lausanne": ["2027-09-08"], "phares-des-lacs-paquis-lindau": ["2027-09-10"], "place-amarrage-bateau-liste-attente": ["2027-01-12"]}); // articles.ete33 à ete36
Object.assign(DATES, {"etang-de-lucelle-abbaye-jura": ["2027-05-23"], "etang-des-royes-franches-montagnes": ["2027-06-13"], "lago-di-origlio-lugano": ["2027-06-20"], "lac-de-moron-barrage-chatelot": ["2027-09-11"], "martin-pecheur-lacs-rivieres": ["2027-04-25"], "libellules-rives-lacs": ["2027-06-27"], "couleuvres-bord-de-l-eau": ["2027-07-04"], "migration-crapauds-grenouilles-printemps": ["2027-02-09"], "hodler-leman-lac-de-thoune": ["2027-05-16"], "turner-rigi-lac-des-quatre-cantons": ["2027-09-12"], "courbet-la-tour-de-peilz-chillon": ["2027-08-15"], "segantini-engadine-saint-moritz-maloja": ["2027-01-17"], "lacs-du-san-bernardino-moesola-isola-doss": ["2027-06-24"], "lago-del-naret-laghetti-fusio": ["2027-07-14"], "lacs-de-robiei-val-bavona": ["2027-06-14"], "lago-di-morghirolo-campo-tencia": ["2027-08-08"]}); // articles.ete37 à ete40
Object.assign(DATES, {"heron-cendre-bord-des-lacs": ["2027-03-07"], "grand-cormoran-lacs-suisses": ["2027-11-17"], "harle-bievre-canard-plongeur": ["2027-04-11"], "retour-de-la-loutre-en-suisse": ["2027-02-07"], "omble-chevalier-lacs-suisses": ["2027-12-05"], "coregones-fera-palee-felchen": ["2027-05-02"], "projet-lac-inventaire-poissons-lacs": ["2027-09-14"], "chauves-souris-crepuscule-lacs": ["2027-07-25"], "expo-02-arteplages-trois-lacs-ce-qu-il-en-reste": ["2027-05-15"], "landi-1939-lac-de-zurich-traces": ["2027-05-06"], "expo-64-vidy-lausanne-ce-qu-il-en-reste": ["2027-04-30"], "quais-de-zurich-1887-buerkli": ["2027-07-11"], "escale-au-port-dormir-sur-son-bateau": ["2027-06-26"], "naviguer-de-nuit-feux-bateau-paddle": ["2027-07-24"], "bord-du-lac-public-rives-privees-marchepied": ["2027-06-06"], "entretenir-laver-bateau-sans-polluer-lac": ["2027-04-18"]}); // articles.ete41 à ete44
Object.assign(DATES, {"parapente-biplace-interlaken-lacs-thoune-brienz": ["2027-06-07"], "observer-les-etoiles-observatoires-bord-du-lac": ["2027-09-16"], "via-ferrata-au-dessus-du-lac-san-salvatore-leysin": ["2027-06-21"], "trottinette-niederhorn-lac-de-thoune": ["2027-05-30"], "faire-pipi-dans-le-lac-hygiene-baigneurs": ["2027-07-01"], "tatouage-piercing-plaie-se-baigner-au-lac": ["2027-06-10"], "urticaire-au-froid-baignade-lac": ["2027-05-27"], "doigts-fripes-apres-la-baignade": ["2027-08-02"], "bacs-du-rhin-bale-faehri": ["2027-07-09"], "croisieres-gourmandes-brunch-fondue-lacs": ["2027-01-24"], "bateau-fauteuil-roulant-poussette-velo": ["2027-06-03"], "croisieres-rivieres-aar-rhin": ["2027-05-08"], "street-parade-zurich-lac-baignade": ["2027-08-07"], "insel-ligerz-schwimmen-lac-de-bienne": ["2027-06-28"], "traversee-lac-majeur-dirinella-brissago": ["2027-07-03"], "seenachtfest-kreuzlingen-feux-bateaux": ["2027-08-06"]}); // articles.ete45 à ete48
Object.assign(DATES, {"alplakes-modeles-des-lacs-comment-lire": ["2027-05-20"], "avis-de-tempete-lacs-suisse-alemanique": ["2027-04-03"], "donnees-hydrologiques-ofev-niveau-debit-lacs": ["2027-03-25"], "vent-moyen-rafales-beaufort-mesures": ["2027-04-21"], "drei-weieren-saint-gall-bains-dreilinden": ["2027-06-05"], "chapfensee-mels-heidiland": ["2027-07-07"], "husemersee-ossingen-weinland": ["2027-07-16"], "wilersee-menzingen-zoug": ["2027-07-21"], "sentiers-nature-grande-caricaie-enfants": ["2027-04-28"], "places-de-jeux-bord-du-lac": ["2027-06-16"], "bolle-di-magadino-enfants": ["2027-04-14"], "naturstation-silberweide-greifensee": ["2027-05-12"], "lac-de-bretaye-villars": ["2027-07-12"], "lac-de-morgins-portes-du-soleil": ["2027-06-01"], "lac-noir-tracouet-nendaz": ["2027-06-22"], "etangs-de-bonfol-ajoie": ["2027-03-29"]}); // articles.ete49 à ete52
Object.assign(DATES, {"pfas-poissons-lacs-suisses": ["2027-05-26"], "micropolluants-stations-d-epuration-lacs": ["2027-03-31"], "gobie-a-taches-noires-rhin": ["2027-04-20"], "pesticides-chlorothalonil-lacs-suisses": ["2027-06-09"], "burgseeli-goldswil-interlaken": ["2027-06-19"], "hinterburgseeli-axalp-brienz": ["2027-07-22"], "gantrischseeli-gurnigel": ["2027-07-13"], "lobsigensee-seedorf-palafittes": ["2027-05-24"], "laghetto-di-astano-malcantone": ["2027-06-29"], "gole-della-breggia-parc-mendrisiotto": ["2027-05-05"], "lagh-da-palu-alp-grum-cavaglia": ["2027-08-10"], "lago-albigna-diga-bregaglia": ["2027-08-25"], "annee-sans-ete-1816-cologny-frankenstein": ["2027-06-16"], "charlie-chaplin-vevey-corsier-manoir-statue": ["2027-04-16"], "freddie-mercury-montreux-statue-queen-studio": ["2027-09-02"], "nabokov-montreux-palace-papillons-leman": ["2027-04-23"]}); // articles.ete53 à ete56
Object.assign(DATES, {"peche-avec-enfant-attestation-sana": ["2027-04-10"], "tailles-minimales-periodes-protection-poissons": ["2027-03-13"], "peche-a-la-traine-bateau-regles": ["2027-01-30"], "bien-etre-poisson-peche-etourdir-relacher": ["2027-05-29"], "plage-yverdon-les-bains": ["2027-06-11"], "schwimmbad-hoernli-kreuzlingen": ["2027-04-29"], "lido-walenstadt-walensee": ["2027-07-17"], "lido-melide-lac-de-lugano": ["2027-05-31"], "aareschwimmen-soleure": ["2027-06-18"], "flussbad-schwaebis-thoune": ["2027-05-09"], "parkbad-muensingen-aar": ["2027-06-23"], "birskoepfli-birs-bale-baignade": ["2027-07-19"], "ile-schwanau-lac-de-lauerz": ["2027-04-04"], "ile-lutzelau-lac-de-zurich": ["2027-05-22"], "ile-de-werd-stein-am-rhein": ["2027-09-18"], "ile-de-salagnon-clarens": ["2027-07-08"]}); // articles.ete57 à ete60
Object.assign(DATES, {"epilepsie-baignade-lac": ["2027-06-05"], "asthme-baignade-lac-eau-froide": ["2027-05-15"], "diabete-hypoglycemie-baignade-lac": ["2027-07-03"], "stomie-baignade-lac": ["2027-06-26"], "journee-sans-voiture-leman-lausanne-cully": ["2027-06-27"], "journee-sans-voiture-lac-de-morat-vully": ["2027-07-24"], "journee-sans-voiture-lac-de-thoune-oberhofen": ["2027-08-07"], "journee-sans-voiture-lac-de-lugano-caslano": ["2027-07-11"], "piscine-bellerive-plage-lausanne": ["2027-05-08"], "strandbad-bienne-plage": ["2027-05-16"], "strandbad-thoune": ["2027-04-24"], "seebad-utoquai-zurich": ["2027-05-25"], "musee-du-leman-nyon": ["2027-01-16"], "aquatis-lausanne-aquarium-eau-douce": ["2027-02-13"], "musee-des-transports-lucerne-navigation": ["2027-06-06"], "latenium-hauterive-lac-de-neuchatel": ["2027-04-17"]}); // articles.ete61 à ete64
Object.assign(DATES, {"journee-sans-voiture-lac-des-quatre-cantons-weggis": ["2027-06-13"], "journee-sans-voiture-lac-de-zurich-rapperswil": ["2027-07-04"], "journee-sans-voiture-lac-de-neuchatel-estavayer": ["2027-07-18"], "journee-sans-voiture-lac-de-brienz-iseltwald": ["2027-07-31"], "geneve-plage-cologny-port-noir": ["2027-05-20"], "strandbad-morat-murten": ["2027-06-02"], "piscines-nid-du-cro-neuchatel": ["2027-06-09"], "strandbad-brienz-lac-de-brienz": ["2027-06-16"], "estavayer-le-lac-bord-du-lac": ["2027-08-14"], "iseltwald-lac-de-brienz": ["2027-06-20"], "ermatingen-untersee": ["2027-05-12"], "rolle-bord-du-leman": ["2027-08-21"], "seemuseum-kreuzlingen-lac-de-constance": ["2027-01-23"], "musee-urgeschichten-zoug-palafittes": ["2027-02-06"], "nouveau-musee-bienne-collection-lacustre-schwab": ["2027-02-27"], "museum-murten-moulin-palafittes-lac-de-morat": ["2027-04-10"]}); // articles.ete65 à ete68
Object.assign(DATES, {"la-neuveville-lac-de-bienne": ["2027-05-27"], "brunnen-lac-des-quatre-cantons": ["2027-07-01"], "stafa-lac-de-zurich": ["2027-06-24"], "ascona-lac-majeur": ["2027-05-06"], "journee-sans-voiture-lac-de-bienne-la-neuveville": ["2027-06-19"], "journee-sans-voiture-lac-de-zoug-walchwil": ["2027-07-10"], "journee-sans-voiture-walensee-walenstadt": ["2027-07-25"], "journee-sans-voiture-untersee-steckborn": ["2027-08-08"], "frei-und-seebad-spiez": ["2027-05-23"], "strandbad-buchhorn-arbon": ["2027-05-30"], "seebad-sempach": ["2027-05-13"], "piscine-vevey-corseaux-plage": ["2027-06-12"], "quais-d-ouchy-lausanne-promenade": ["2027-05-02"], "quai-ostervald-neuchatel-promenade": ["2027-06-30"], "quais-de-lucerne-nationalquai-promenade": ["2027-05-18"], "lungolago-lugano-promenade-parco-ciani": ["2027-04-25"]}); // articles.ete69 à ete72
Object.assign(DATES, {"hermance-bord-du-leman": ["2027-06-29"], "le-landeron-lac-de-bienne": ["2027-09-04"], "vitznau-lac-des-quatre-cantons": ["2027-07-14"], "bissone-lac-de-lugano": ["2027-07-28"], "erlebnisbad-seefeld-park-sarnen": ["2027-04-22"], "strandbad-aegeribad-oberaegeri": ["2027-05-05"], "strandbad-seerose-meisterschwanden": ["2027-05-26"], "plage-de-preverenges": ["2027-06-14"], "journee-sans-voiture-leman-geneve-nyon": ["2027-06-08"], "journee-sans-voiture-leman-montreux-villeneuve": ["2027-07-06"], "journee-sans-voiture-lac-de-hallwil-beinwil": ["2027-07-21"], "journee-sans-voiture-lac-des-quatre-cantons-beckenried": ["2027-08-04"], "promenade-bord-du-lac-zoug-katastrophenbucht": ["2027-06-22"], "quai-perdonnet-vevey-promenade": ["2027-04-28"], "lungolago-locarno-muralto-promenade": ["2027-03-27"], "seepromenade-rorschach-kornhaus-badhuette": ["2027-05-19"]}); // articles.ete73 à ete76
Object.assign(DATES, {"sigriswil-gunten-lac-de-thoune": ["2027-07-07"], "arth-lac-de-zoug": ["2027-06-01"], "meilen-lac-de-zurich": ["2027-06-04"], "brissago-lac-majeur": ["2027-07-30"], "strandbad-boenigen-lac-de-brienz": ["2027-06-17"], "strandbad-stansstad-lac-des-quatre-cantons": ["2027-06-07"], "badi-roeoesli-bottighofen": ["2027-07-02"], "lido-brissago-lac-majeur": ["2027-05-21"], "museo-della-pesca-caslano-lac-de-lugano": ["2027-04-15"], "musee-des-douanes-gandria-lac-de-lugano": ["2027-04-13"], "museum-histoire-naturelle-neuchatel-a-l-eau": ["2027-01-27"], "maison-de-la-riviere-tolochenaz-boiron": ["2027-03-20"], "quais-de-morges-parc-independance-tulipes": ["2027-03-25"], "quais-de-montreux-clarens-territet-promenade": ["2027-04-08"], "promenade-bord-du-lac-thoune-schadau-bonstettenpark": ["2027-05-28"], "seeburgpark-kreuzlingen-promenade-lac": ["2027-07-05"]}); // articles.ete77 à ete80
Object.assign(DATES, {"journee-sans-voiture-lac-d-aegeri-oberaegeri": ["2027-06-26"], "journee-sans-voiture-lac-de-thoune-spiez": ["2027-07-17"], "journee-sans-voiture-lac-de-sarnen-sachseln": ["2027-08-01"], "journee-sans-voiture-lac-de-joux-le-pont": ["2027-08-14"], "twann-douanne-lac-de-bienne": ["2027-06-05"], "saint-prex-bord-du-leman": ["2027-06-27"], "hilterfingen-lac-de-thoune": ["2027-07-12"], "kusnacht-lac-de-zurich": ["2027-07-23"], "mont-pelerin-funiculaire-vevey-leman": ["2027-05-08"], "chaumont-funiculaire-neuchatel-belvedere": ["2027-05-15"], "macolin-funiculaire-bienne-belvedere": ["2027-06-10"], "harder-kulm-funiculaire-interlaken-deux-lacs": ["2027-06-03"], "strandbad-flueelen-lac-d-uri": ["2027-04-30"], "strandbad-huenenberg-lac-de-zoug": ["2027-05-11"], "strandbad-rietliau-waedenswil": ["2027-05-22"], "lido-riva-san-vitale-lac-de-lugano": ["2027-06-09"]}); // articles.ete81 à ete84
Object.assign(DATES, {"quais-de-geneve-mont-blanc-jardin-anglais": ["2027-04-17"], "quais-de-nyon-rive-promenade": ["2027-05-01"], "seepromenade-rapperswil-hafen-kapuzinerschanz": ["2027-06-06"], "seepromenade-arbon-seepark-revitalisation": ["2027-07-09"], "morcote-lac-de-lugano": ["2027-05-04"], "gersau-lac-des-quatre-cantons": ["2027-07-04"], "auvernier-lac-de-neuchatel": ["2027-07-18"], "weesen-walensee": ["2027-08-11"], "seebad-romanshorn-lac-de-constance": ["2027-04-29"], "strandbad-uster-greifensee": ["2027-05-09"], "lido-ascona-lac-majeur": ["2027-06-15"], "seebad-richterswil-lac-de-zurich": ["2027-07-15"], "monte-generoso-cremaillere-capolago-lac-de-lugano": ["2027-04-03"], "cardada-cimetta-locarno-lac-majeur-belvedere": ["2027-04-20"], "stanserhorn-cabrio-funiculaire-lac-des-quatre-cantons": ["2027-06-20"], "zugerberg-funiculaire-zoug-belvedere": ["2027-10-02"]}); // articles.ete85 à ete88
Object.assign(DATES, {"strandboden-bienne-promenade-lac": ["2027-05-29"], "quais-yverdon-thiele-parc-des-rives": ["2027-06-23"], "seequai-brunnen-promenade-othmar-schoeck": ["2027-09-11"], "quai-de-brienz-seepromenade": ["2027-06-13"], "musee-traditions-barques-leman-saint-gingolph": ["2027-07-03"], "fenetre-archeologique-parkhaus-opera-zurich-palafittes": ["2027-10-16"], "centre-visite-station-ornithologique-sempach": ["2027-03-13"], "chateau-oberhofen-musee-parc-lac-de-thoune": ["2027-05-12"], "strandbad-sursee-lac-de-sempach": ["2027-05-25"], "strandbad-baumen-pfaeffikon-pfaeffikersee": ["2027-04-27"], "piscine-colovray-nyon-leman": ["2027-06-16"], "seebad-horw-lac-des-quatre-cantons": ["2027-07-08"], "gandria-lac-de-lugano": ["2027-05-14"], "lutry-bord-du-leman": ["2027-09-18"], "cudrefin-lac-de-neuchatel": ["2027-07-20"], "sempach-lac-de-sempach": ["2027-05-20"]}); // articles.ete89 à ete92
for (const a of ARTICLES) [a.publie, a.modifie = a.publie] = DATES[a.slug]; // température de l'eau par lac, déjà en quatre langues
etoffer(ARTICLES); // compléments sourcés (scripts/articles.ajouts.mjs)
ajouterSaisons(ARTICLES); // température mois par mois (scripts/articles.saisons.mjs)
// Publication programmée : les pages sont régénérées toutes les 3 h (eau.yml) ; un article ne sort qu'à partir de sa date (UTC).
export const AUJOURDHUI = process.env.BLOG_DATE ?? new Date().toISOString().slice(0, 10); // BLOG_DATE : pour prévisualiser une date
retoucher(ARTICLES, AUJOURDHUI); // renvois vers les articles d'hiver récents, une retouche par jour (scripts/articles.liens.mjs)
ARTICLES.splice(0, ARTICLES.length, ...ARTICLES.filter((a) => a.publie <= AUJOURDHUI));
// Illustrations IA en tête (scripts/illustrations.mjs), ajoutées le 13 novembre 2026.
// Température du Léman : l'eau du matin (plus froide et plus chaude des plages) en tête de l'article, chaque jour.
{
  const leman = ARTICLES.find((a) => a.slug === 'temperature-lac-leman'), vv = SPOTS.filter((x) => lacDe(x) === 'leman').map((x) => valeurMatin(x.id)).filter((v) => v != null);
  const M = { fr: (d, a, b) => `Ce matin (${d}), l’eau du Léman allait de <strong>${a}</strong> à <strong>${b}</strong> selon la plage, à 70 cm sous la surface (modèle Alplakes).`, en: (d, a, b) => `This morning (${d}), Lake Geneva’s water ranged from <strong>${a}</strong> to <strong>${b}</strong> depending on the beach, 70 cm below the surface (Alplakes model).`, de: (d, a, b) => `Heute Morgen (${d}) lag das Wasser im Genfersee zwischen <strong>${a}</strong> und <strong>${b}</strong>, je nach Badeplatz, 70 cm unter der Oberfläche (Modell Alplakes).`, it: (d, a, b) => `Stamattina (${d}) l’acqua del Lemano andava da <strong>${a}</strong> a <strong>${b}</strong> secondo la spiaggia, a 70 cm sotto la superficie (modello Alplakes).` };
  if (leman && vv.length) for (const L of Object.keys(M)) if (leman[L]) { const h = leman[L].html; leman[L] = { ...leman[L], html: (l) => `<p class="matin">${M[L](dateMatin(L), degMatin(Math.min(...vv), L), degMatin(Math.max(...vv), L))}</p>\n${h(l)}` }; }
}
// Un changement d'image ne compte pas comme une mise à jour : la date « mis à jour » reste celle du texte.
ARTICLES.forEach((a, i) => { if (ILLUSTRATIONS[a.slug]) ARTICLES[i] = illustrer(a); });
// Photos Creative Commons remplacées par une illustration au style du site dès qu'elle existe (scripts/photos-ia.mjs).
remplacerPhotos(ARTICLES);
