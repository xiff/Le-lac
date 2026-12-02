// Notes 0–3 par activité à partir des conditions : 0 = non, 1 = bof, 2 = bien, 3 = parfait.
// c = { eau: °C|null, air: °C, vent: km/h, rafales: km/h, dir: degrés, code: code météo WMO, jour: false la nuit }

export const estBise = (c) => c.dir >= 20 && c.dir <= 80 && c.vent >= 15;
const orage = (c) => c.code >= 95;
const pluie = (c) => c.code >= 61;

// Qualité CIPEL (c.qualite) : 4 = ne pas se baigner, 3 = eau pouvant être momentanément polluée.
const eauSaine = (c, n) => (c.qualite === 4 ? 0 : c.qualite === 3 ? Math.min(n, 1) : n);

export function baignade(c) {
  if (orage(c)) return 0;
  const eau = c.eau ?? 15;
  let n = eau >= 22 ? 3 : eau >= 19 ? 2 : eau >= 16 ? 1 : 0;
  if (c.rafales > 40 || (estBise(c) && c.vent > 25)) n = Math.min(n, 1);
  if (pluie(c) || c.air < 15) n = Math.max(0, n - 1);
  return eauSaine(c, n);
}

export function paddle(c) {
  if (orage(c)) return 0;
  let n = c.rafales <= 12 ? 3 : c.rafales <= 20 ? 2 : c.rafales <= 28 ? 1 : 0;
  if (pluie(c) || c.air < 8) n = Math.max(0, n - 1);
  return n;
}

export function voile(c) {
  if (orage(c) || c.rafales > 55) return 0;
  if (c.vent >= 18 && c.vent <= 35) return 3;
  if (c.vent >= 12 && c.vent <= 42) return 2;
  return c.vent >= 8 ? 1 : 0;
}

// Les « nageurs d'hiver » : l'eau froide est le but, on regarde surtout le vent.
export function hiver(c) {
  if (orage(c) || c.eau == null || c.eau >= 15) return 0; // eau inconnue : on ne promet rien aux braves
  return eauSaine(c, c.rafales <= 20 ? 3 : c.rafales <= 35 ? 2 : 1);
}

// Une seule case pour l'eau : d'octobre à mai, sous 15°, la baignade devient un bain d'hiver.
// c.mois (1-12) peut être fourni ; sinon le mois en cours.
export const moisHiver = (m) => m >= 10 || m <= 5;
export const estHiver = (c) => c.eau != null && c.eau < 15 && moisHiver(c.mois ?? new Date().getMonth() + 1);
// Clé de texte d'une activité (nom, phrases) : « hiver » pour la baignade en mode bain d'hiver.
export const cle = (a, c) => (a.id === 'baignade' && estHiver(c) ? 'hiver' : a.id);

// La nuit (entre le coucher et le lever du soleil de la plage, d'après is_day) :
//  - 'loi'   : réservé au jour par l'ordonnance fédérale sur la navigation intérieure (wakesurf, ski nautique, planche à voile, kite et engins tractés) ;
//  - 'noir'  : aucune règle trouvée, mais sans éclairage on ne voit pas la personne sur l'eau (paddle, foil).
// Pas concernés : la baignade (aucune règle), la voile et le bateau (on y navigue la nuit, feux allumés).
export const NUIT = { windsurf: 'loi', kite: 'loi', wakeboard: 'loi', wakesurf: 'loi', ski: 'loi', paddle: 'noir', foil: 'noir' };
const avecNuit = (a) => (NUIT[a.id] ? { ...a, note: (c) => (c.jour === false ? 0 : a.note(c)) } : a);

export const ACTIVITES = [
  { id: 'baignade', note: (c) => (estHiver(c) ? hiver(c) : baignade(c)) },
  { id: 'paddle', note: paddle },
  { id: 'voile', note: voile },
].map(avecNuit);

// Kite : il faut du vent établi ; la bise, régulière, lui convient bien.
export function kite(c) {
  if (orage(c) || c.rafales > 55) return 0;
  let n = c.vent >= 22 && c.vent <= 40 ? 3 : c.vent >= 16 && c.vent <= 45 ? 2 : c.vent >= 12 ? 1 : 0;
  if (n && c.rafales - c.vent > 20) n--; // vent trop irrégulier
  return n;
}
// Derrière un bateau : seule la vague du sillage compte, le lac doit être lisse (encore plus en wakesurf).
const sillage = ([parfait, bien, bof]) => (c) => {
  if (orage(c)) return 0;
  let n = c.rafales <= parfait ? 3 : c.rafales <= bien ? 2 : c.rafales <= bof ? 1 : 0;
  if (pluie(c) || c.air < 10) n = Math.max(0, n - 1);
  return n;
};
export const wakeboard = sillage([15, 25, 32]);
export const wakesurf = sillage([10, 18, 25]);
export const ski = sillage([15, 25, 32]); // ski nautique : comme le wakeboard

// Windsurf : plus de vent que la voile, et il supporte les rafales.
export function windsurf(c) {
  if (orage(c) || c.rafales > 60) return 0;
  return c.vent >= 20 && c.vent <= 40 ? 3 : c.vent >= 15 && c.vent <= 45 ? 2 : c.vent >= 11 ? 1 : 0;
}
// Foil : peu de vent suffit (wing), et la grosse bise fait les meilleurs downwinds ; sans vent, reste le pump foil.
export function foil(c) {
  if (orage(c) || c.rafales > 60) return 0;
  if (estBise(c) && c.vent >= 25) return 3;
  return c.vent >= 12 && c.vent <= 30 ? 3 : c.vent >= 8 && c.vent <= 38 ? 2 : 1;
}
// Sortie en bateau à moteur : lac calme, pas d'orage.
export function bateau(c) {
  if (orage(c)) return 0;
  let n = c.rafales <= 20 ? 3 : c.rafales <= 30 ? 2 : c.rafales <= 40 ? 1 : 0;
  if (estBise(c) && c.vent > 25) n = Math.min(n, 1);
  if (pluie(c)) n = Math.max(0, n - 1);
  return n;
}
// Activités à activer dans les réglages ; ACTIVITES reste la sélection par défaut (pages de plage, présentation).
export const TOUTES = [...ACTIVITES, { id: 'windsurf', note: windsurf }, { id: 'foil', note: foil }, { id: 'kite', note: kite },
  { id: 'wakeboard', note: wakeboard }, { id: 'wakesurf', note: wakesurf }, { id: 'ski', note: ski }, { id: 'bateau', note: bateau }].map(avecNuit);

// Phrases par activité et par note, avec un peu de caractère.
export const PHRASES = {
  fr: {
    baignade: ['Même les cygnes hésitent.', 'Pour les courageux.', 'Ça se baigne sans crier.', 'L’eau est bonne, promis.'],
    paddle: ['Reste au bistrot.', 'Ça secoue un peu.', 'Quelques vaguelettes.', 'Lac d’huile.'],
    voile: ['Pas un souffle, ou bien trop.', 'Petit temps.', 'De quoi s’amuser.', 'Ça souffle juste comme il faut.'],
    hiver: ['L’eau est trop douce, c’est de la triche.', 'Ça mord.', 'Gelé mais faisable.', 'Idéal pour se geler avec style.'],
    kite: ['Pas de quoi lever une aile.', 'Juste de quoi tirer un bord.', 'Ça tire bien.', 'Vent établi, décollage garanti.'],
    wakeboard: ['Trop de clapot derrière le bateau.', 'Ça tape un peu.', 'Sillage propre.', 'Lac lisse, sillage parfait.'],
    wakesurf: ['La vague du bateau se noie dans le clapot.', 'Vague brouillée.', 'Belle vague derrière le bateau.', 'Miroir : vague de rêve.'],
    windsurf: ['Pas de quoi planer.', 'Juste de quoi tirer des bords.', 'Ça plane.', 'Planning assuré, harnais conseillé.'],
    foil: ['Trop violent pour voler.', 'Pump foil, ou rien.', 'Ça vole.', 'Vol parfait, ou downwind de rêve.'],
    ski: ['Trop de clapot pour skier.', 'Ça secoue.', 'Bonne glisse derrière le bateau.', 'Plan d’eau miroir.'],
    bateau: ['Reste au port.', 'Ça tape un peu.', 'Belle sortie en vue.', 'Lac calme : cap où tu veux.'],
  },
  en: {
    baignade: ['Even the swans are thinking twice.', 'For the brave.', 'You’ll survive without shrieking.', 'The water’s lovely, honestly.'],
    paddle: ['Best enjoyed from the café.', 'A bit choppy.', 'A few ripples.', 'Glassy.'],
    voile: ['Either no wind or far too much.', 'Light breeze.', 'Enough to have some fun.', 'Spot-on breeze.'],
    hiver: ['Too mild to count, really.', 'It’ll take your breath away.', 'Freezing, but doable.', 'Perfect for freezing in style.'],
    kite: ['Not enough wind to fly a kite.', 'Just about enough for a reach.', 'Pulling nicely.', 'Steady wind: you’ll be airborne.'],
    wakeboard: ['Too choppy behind the boat.', 'A bit bumpy.', 'Clean wake.', 'Glassy water, perfect wake.'],
    wakesurf: ['The wake gets lost in the chop.', 'Messy wave.', 'Nice wave off the back of the boat.', 'Glassy: the wave of your dreams.'],
    windsurf: ['Not enough to get planing.', 'Just enough for a few runs.', 'Planing conditions.', 'Planing all day, harness on.'],
    foil: ['Too rough to fly.', 'Pump foiling or nothing.', 'Up and flying.', 'Perfect flying, or a dream downwinder.'],
    ski: ['Too choppy to ski.', 'Bumpy.', 'Good skiing behind the boat.', 'Mirror-flat water.'],
    bateau: ['Best stay in the harbour.', 'A bit bumpy.', 'Good day for a trip out.', 'Calm water: go wherever you like.'],
  },
  de: {
    baignade: ['Sogar die Schwäne überlegen es sich zweimal.', 'Nur für Mutige.', 'Geht ohne Kreischen.', 'Das Wasser ist herrlich, ehrlich.'],
    paddle: ['Heute lieber im Café.', 'Etwas unruhig.', 'Ein paar kleine Wellen.', 'Spiegelglatt.'],
    voile: ['Entweder kein Wind oder viel zu viel.', 'Leichte Brise.', 'Genug für ein bisschen Spass.', 'Wind genau richtig.'],
    hiver: ['Zu mild, das zählt nicht richtig.', 'Das nimmt dir den Atem.', 'Eiskalt, aber machbar.', 'Perfekt, um stilvoll zu frieren.'],
    kite: ['Zu wenig Wind für den Kite.', 'Reicht knapp für einen Schlag.', 'Zieht schön.', 'Konstanter Wind: Du hebst ab.'],
    wakeboard: ['Zu viel Kabbelwasser hinter dem Boot.', 'Etwas holprig.', 'Saubere Welle.', 'Glattes Wasser, perfekte Welle.'],
    wakesurf: ['Die Bootswelle geht im Kabbelwasser unter.', 'Unsaubere Welle.', 'Schöne Welle hinter dem Boot.', 'Spiegelglatt: die Welle deiner Träume.'],
    windsurf: ['Zu wenig zum Gleiten.', 'Reicht für ein paar Schläge.', 'Gleitwind.', 'Gleiten den ganzen Tag, Trapez an.'],
    foil: ['Zu wild zum Fliegen.', 'Pumpfoilen oder nichts.', 'Es fliegt.', 'Perfekter Flug oder ein Traum-Downwinder.'],
    ski: ['Zu unruhig für Wasserski.', 'Holprig.', 'Gutes Fahren hinter dem Boot.', 'Spiegelglattes Wasser.'],
    bateau: ['Heute lieber im Hafen bleiben.', 'Etwas holprig.', 'Guter Tag für eine Ausfahrt.', 'Ruhiges Wasser: Fahr, wohin du willst.'],
  },
  it: {
    baignade: ['Persino i cigni ci pensano due volte.', 'Per i coraggiosi.', 'Si entra senza urlare.', 'L’acqua è bellissima, parola.'],
    paddle: ['Meglio goderselo dal bar.', 'Un po’ mosso.', 'Qualche increspatura.', 'Liscio come l’olio.'],
    voile: ['O niente vento o fin troppo.', 'Brezza leggera.', 'Abbastanza per divertirsi.', 'Vento perfetto.'],
    hiver: ['Troppo mite, non vale.', 'Toglie il fiato.', 'Gelida, ma si fa.', 'Perfetta per congelarsi con stile.'],
    kite: ['Troppo poco vento per il kite.', 'Basta appena per un bordo.', 'Tira bene.', 'Vento costante: si decolla.'],
    wakeboard: ['Troppo mosso dietro la barca.', 'Un po’ irregolare.', 'Onda pulita.', 'Acqua liscia, onda perfetta.'],
    wakesurf: ['L’onda della barca si perde nel mosso.', 'Onda disordinata.', 'Bella onda dietro la barca.', 'Specchio d’acqua: l’onda dei sogni.'],
    windsurf: ['Non basta per planare.', 'Basta per qualche bordo.', 'Si plana.', 'Planata tutto il giorno, trapezio addosso.'],
    foil: ['Troppo agitato per volare.', 'Pump foil o niente.', 'Si vola.', 'Volo perfetto, o un downwind da sogno.'],
    ski: ['Troppo mosso per lo sci nautico.', 'Irregolare.', 'Buona sciata dietro la barca.', 'Acqua liscia come uno specchio.'],
    bateau: ['Meglio restare in porto.', 'Un po’ mosso.', 'Bella giornata per un’uscita.', 'Acqua calma: vai dove vuoi.'],
  },
};

// Phrase d'une activité : la nuit, celle de la règle de nuit (voir NUIT) ; sinon celle de la note.
const PHRASES_NUIT = {
  fr: { loi: 'Réservé au jour : pas de ça dans le noir.', noir: 'Il fait nuit : on ne te voit pas sur l’eau.' },
  en: { loi: 'Daytime only: not allowed after dark.', noir: 'It’s dark: nobody can see you on the water.' },
  de: { loi: 'Nur tagsüber erlaubt, nicht nach Einbruch der Dunkelheit.', noir: 'Es ist dunkel: Auf dem Wasser sieht dich niemand.' },
  it: { loi: 'Solo di giorno: vietato dopo il tramonto.', noir: 'È buio: sull’acqua nessuno ti vede.' },
};
export const phrase = (a, c, n, langue) => (c.jour === false && NUIT[a.id] ? PHRASES_NUIT[langue][NUIT[a.id]] : PHRASES[langue][cle(a, c)][n]);

// La phrase du jour en haut de l'écran.
// Titres du verdict : plusieurs variantes par situation, tirage différent à chaque affichage.
// a(e) = « à 12° » (ou rien si l'eau est inconnue).
const a = (e) => (e == null ? '' : ` à ${e}°`), at = (e) => (e == null ? '' : ` at ${e}°`), ad = (e) => (e == null ? '' : ` bei ${e}°`), ai = (e) => (e == null ? '' : ` a ${e}°`);
const TITRES = {
  fr: {
    nuit: [() => 'Il fait nuit. Le lac dort, rendez-vous demain.', () => 'Nuit noire : la planche reste au sec.', () => 'Les cygnes dorment. Reviens à l’aube.'],
    orage: [() => 'Orage sur le lac. On rentre.', () => 'Ça gronde. Tout le monde au sec.', () => 'Orage : le lac attendra, toi tu rentres.'],
    bise: [() => 'La bise est là. Accroche ton bonnet.', () => 'Bise en vue : le lac fait des vagues.', () => 'La bise souffle. Journée chocolat chaud.'],
    terrasse: [() => 'Journée terrasse plutôt que plouf.', () => 'Le lac est grognon. Va plutôt voir les terrasses.', () => 'Pas le jour pour l’eau. Un verre au bord, plutôt ?'],
    canicule: [(e) => `Canicule. Le lac est ta clim${e == null ? '' : `, eau à ${e}°`}.`, (e) => `Trop chaud pour réfléchir. File au lac${e == null ? '' : `, eau à ${e}°`}.`, (e) => `Canicule : tout le monde à l’eau${e == null ? '' : `, elle est à ${e}°`}.`],
    chaude: [(e) => `Eau à ${e}°. C’est presque un bain.`, (e) => `Eau à ${e}°. Même les frileux y vont.`, (e) => `Eau à ${e}°. Le lac se prend pour la Méditerranée.`],
    gel: [(e) => `Il gèle. Eau${a(e)} : rendez-vous des braves.`, (e) => `Il gèle dehors. L’eau${a(e)} paraît presque chaude.`, (e) => `Il gèle. Eau${a(e)}. Le sauna juste après, c’est permis.`],
    baignade: [(e) => `Plouf : l’eau est${e == null ? ' bonne' : ` à ${e}°`}.`, (e) => `Eau${a(e)}. Le maillot, c’est maintenant.`, (e) => `Eau${a(e)}. Le lac t’attend, la serviette aussi.`, (e) => `Eau${a(e)}. On se baigne, on verra le reste après.`],
    paddle: [() => 'Lac d’huile. Sors le paddle.', () => 'Pas une ride sur l’eau. La planche t’attend.', () => 'Lac plat comme une crêpe. Paddle obligatoire.', () => 'Calme plat : idéal pour voir les cygnes de près.'],
    voile: [() => 'Ça souffle. Cap sur le large.', () => 'Du vent comme on l’aime. Hisse la voile.', () => 'Le lac moutonne juste ce qu’il faut. À la barre !', () => 'Beau vent : le lac joue à l’océan.'],
    kite: [() => 'Vent établi. Sors l’aile.', () => 'Ça tire bien : journée kite.', () => 'Le vent est là, les kiteurs aussi.'],
    wakeboard: [() => 'Lac lisse. Wakeboard derrière le bateau.', () => 'Sillage propre : en piste.', () => 'Pas une ride : le bateau t’attend.'],
    windsurf: [() => 'Ça plane. Sors la planche.', () => 'Vent de planche : harnais et grand sourire.', () => 'Journée windsurf, le lac moutonne.'],
    foil: [() => 'Ça vole : sors le foil.', () => 'Bise de downwind : foil au programme.', () => 'Le foil décolle aujourd’hui.'],
    ski: [() => 'Lac lisse. Ski nautique derrière le bateau.', () => 'Plan d’eau miroir pour le ski.', () => 'Pas une ride : chausse les skis.'],
    bateau: [() => 'Lac calme. Belle sortie en bateau.', () => 'Mets les gaz : le lac est à toi.', () => 'Temps de bateau : cap sur une crique.'],
    wakesurf: [() => 'Lac miroir. Vague de rêve en wakesurf.', () => 'Pas de clapot : la vague du bateau est parfaite.', () => 'Calme plat : surfe le sillage.'],
    hiver: [(e) => `Eau${a(e)}. Parfait pour les braves.`, (e) => `Eau${a(e)}. Bonnet obligatoire, courage aussi.`, (e) => `Eau${a(e)}. Trois minutes et tu deviens une légende.`, (e) => `Eau${a(e)}. Les cygnes, eux, n’hésitent pas.`, (e) => `Eau${a(e)}. Ça pique, ça réveille, ça se raconte.`],
  },
  en: {
    nuit: [() => 'It’s dark. The lake’s asleep, back tomorrow.', () => 'Pitch dark: boards stay on the shore.', () => 'The swans have gone to bed. Come back at sunrise.'],
    orage: [() => 'Storm over the lake. Time to head in.', () => 'Storm brewing. Everyone stay dry.', () => 'Storm: the lake will still be there tomorrow.'],
    bise: [() => 'The bise is up. Hang on to your hat.', () => 'The bise is blowing and the lake is all waves.', () => 'Bise day. Hot chocolate weather.'],
    terrasse: [() => 'More of a terrace day than a swimming day.', () => 'The lake’s in a mood. Find a terrace instead.', () => 'Not one for the water. A drink by the lake, perhaps?'],
    canicule: [(e) => `Heatwave. The lake is nature’s air con${e == null ? '' : `: water ${e}°`}.`, (e) => `Too hot to think. Head for the lake${e == null ? '' : `: water ${e}°`}.`, (e) => `Heatwave: everybody in${e == null ? '' : `, the water’s ${e}°`}.`],
    chaude: [(e) => `Water at ${e}°. It’s practically a bath.`, (e) => `Water at ${e}°. No excuses this time.`, (e) => `Water at ${e}°. The lake thinks it’s the Med.`],
    gel: [(e) => `Below freezing. Water${at(e)}: a job for the brave.`, (e) => `Freezing outside. The water${at(e)} feels almost warm.`, (e) => `Below freezing. Water${at(e)}. A sauna afterwards is allowed.`],
    baignade: [(e) => `In you go: the water’s${e == null ? ' lovely' : ` ${e}°`}.`, (e) => `Water${at(e)}. Get your swimsuit on.`, (e) => `Water${at(e)}. The lake’s ready, and so is your towel.`, (e) => `Water${at(e)}. Swim now, think later.`],
    paddle: [() => 'Glassy water. Get the paddleboard out.', () => 'Not a ripple. Your board is waiting.', () => 'Flat as a pancake. Paddleboard time.', () => 'Dead calm: perfect for getting up close to the swans.'],
    voile: [() => 'Good breeze. Off you sail.', () => 'Just the wind we like. Hoist the sails.', () => 'A few whitecaps, just right. Take the helm!', () => 'Great wind: the lake thinks it’s the sea.'],
    kite: [() => 'Steady wind. Get the kite out.', () => 'Pulling nicely: it’s a kite day.', () => 'The wind’s here, and so are the kiters.'],
    wakeboard: [() => 'Glassy water. Wakeboarding behind the boat.', () => 'Clean wake: let’s go.', () => 'Not a ripple: the boat’s waiting.'],
    windsurf: [() => 'Planing conditions. Get the board out.', () => 'Proper windsurfing wind: harness on, big grin.', () => 'Windsurfing day: whitecaps on the lake.'],
    foil: [() => 'Flying weather: get the foil out.', () => 'Bise for a downwinder: foil time.', () => 'Foils up today.'],
    ski: [() => 'Glassy water. Waterskiing behind the boat.', () => 'Mirror-flat water for skiing.', () => 'Not a ripple: skis on.'],
    bateau: [() => 'Calm lake. Lovely day for a boat trip.', () => 'Open her up: the lake is all yours.', () => 'Boating weather: find yourself a quiet cove.'],
    wakesurf: [() => 'Glassy water. Dream wave for wakesurfing.', () => 'No chop: the wake is perfect.', () => 'Dead calm: surf the wake.'],
    hiver: [(e) => `Water${at(e)}. Perfect for the brave.`, (e) => `Water${at(e)}. Woolly hat essential, courage too.`, (e) => `Water${at(e)}. Three minutes in and you’re a legend.`, (e) => `Water${at(e)}. The swans aren’t thinking twice.`, (e) => `Water${at(e)}. It stings, it wakes you up, and it makes a great story.`],
  },
  de: {
    nuit: [() => 'Es ist dunkel. Der See schläft, bis morgen.', () => 'Stockdunkel: Die Bretter bleiben an Land.', () => 'Die Schwäne schlafen schon. Komm bei Sonnenaufgang wieder.'],
    orage: [() => 'Gewitter über dem See. Ab ins Trockene.', () => 'Ein Gewitter zieht auf. Alle bleiben im Trockenen.', () => 'Gewitter: Der See ist morgen auch noch da.'],
    bise: [() => 'Die Bise ist da. Halt deine Mütze fest.', () => 'Die Bise bläst, der See schlägt Wellen.', () => 'Bisentag. Wetter für heisse Schokolade.'],
    terrasse: [() => 'Eher ein Terrassen- als ein Badetag.', () => 'Der See hat schlechte Laune. Such dir lieber eine Terrasse.', () => 'Kein Tag fürs Wasser. Vielleicht ein Drink am See?'],
    canicule: [(e) => `Hitzewelle. Der See ist die beste Klimaanlage${e == null ? '' : `: Wasser ${e}°`}.`, (e) => `Zu heiss zum Denken. Ab an den See${e == null ? '' : `: Wasser ${e}°`}.`, (e) => `Hitzewelle: alle ins Wasser${e == null ? '' : `, es hat ${e}°`}.`],
    chaude: [(e) => `Wasser ${e}°. Fast schon eine Badewanne.`, (e) => `Wasser ${e}°. Diesmal gibt es keine Ausreden.`, (e) => `Wasser ${e}°. Der See hält sich fürs Mittelmeer.`],
    gel: [(e) => `Minusgrade. Wasser${ad(e)}: ein Job für Mutige.`, (e) => `Draussen friert es. Das Wasser${ad(e)} fühlt sich fast warm an.`, (e) => `Minusgrade. Wasser${ad(e)}. Sauna danach ist erlaubt.`],
    baignade: [(e) => `Rein mit dir: Das Wasser hat${e == null ? ' eine gute Temperatur' : ` ${e}°`}.`, (e) => `Wasser${ad(e)}. Badehose an.`, (e) => `Wasser${ad(e)}. Der See ist bereit, dein Badetuch auch.`, (e) => `Wasser${ad(e)}. Erst schwimmen, dann denken.`],
    paddle: [() => 'Spiegelglattes Wasser. Hol das SUP raus.', () => 'Keine Welle. Dein Board wartet.', () => 'Flach wie ein Pfannkuchen. Zeit fürs SUP.', () => 'Totale Flaute: perfekt, um den Schwänen nahe zu kommen.'],
    voile: [() => 'Guter Wind. Leinen los.', () => 'Genau der Wind, den wir mögen. Segel setzen.', () => 'Ein paar Schaumkronen, genau richtig. Ans Steuer!', () => 'Super Wind: Der See spielt Meer.'],
    kite: [() => 'Konstanter Wind. Hol den Kite raus.', () => 'Zieht schön: Heute ist Kitetag.', () => 'Der Wind ist da, die Kiter auch.'],
    wakeboard: [() => 'Glattes Wasser. Wakeboarden hinter dem Boot.', () => 'Saubere Welle: los geht’s.', () => 'Keine Welle: Das Boot wartet.'],
    windsurf: [() => 'Gleitwind. Hol das Brett raus.', () => 'Richtiger Windsurf-Wind: Trapez an, breites Grinsen.', () => 'Windsurftag: Schaumkronen auf dem See.'],
    foil: [() => 'Flugwetter: Hol das Foil raus.', () => 'Bise für einen Downwinder: Foil-Zeit.', () => 'Heute heben die Foils ab.'],
    ski: [() => 'Glattes Wasser. Wasserski hinter dem Boot.', () => 'Spiegelglattes Wasser für Wasserski.', () => 'Keine Welle: Ski an.'],
    bateau: [() => 'Ruhiger See. Schöner Tag für eine Bootsfahrt.', () => 'Gib Gas: Der See gehört dir.', () => 'Bootswetter: Such dir eine ruhige Bucht.'],
    wakesurf: [() => 'Glattes Wasser. Traumwelle zum Wakesurfen.', () => 'Kein Kabbelwasser: Die Welle ist perfekt.', () => 'Totale Flaute: Surf die Bootswelle.'],
    hiver: [(e) => `Wasser${ad(e)}. Perfekt für Mutige.`, (e) => `Wasser${ad(e)}. Wollmütze Pflicht, Mut auch.`, (e) => `Wasser${ad(e)}. Drei Minuten drin und du bist eine Legende.`, (e) => `Wasser${ad(e)}. Die Schwäne überlegen nicht lange.`, (e) => `Wasser${ad(e)}. Es sticht, es weckt auf, und es gibt eine gute Geschichte.`],
  },
  it: {
    nuit: [() => 'È buio. Il lago dorme, ci vediamo domani.', () => 'Buio pesto: le tavole restano a riva.', () => 'I cigni sono già a letto. Torna all’alba.'],
    orage: [() => 'Temporale sul lago. Si rientra.', () => 'Arriva un temporale. Tutti all’asciutto.', () => 'Temporale: il lago sarà ancora lì domani.'],
    bise: [() => 'È arrivata la bise. Tieniti il berretto.', () => 'Soffia la bise e il lago è tutto onde.', () => 'Giornata di bise. Tempo da cioccolata calda.'],
    terrasse: [() => 'Più una giornata da terrazza che da tuffo.', () => 'Il lago è di cattivo umore. Meglio una terrazza.', () => 'Non è giornata per l’acqua. Un aperitivo in riva al lago?'],
    canicule: [(e) => `Canicola. Il lago è il condizionatore migliore${e == null ? '' : `: acqua a ${e}°`}.`, (e) => `Troppo caldo per pensare. Tutti al lago${e == null ? '' : `: acqua a ${e}°`}.`, (e) => `Canicola: tutti in acqua${e == null ? '' : `, è a ${e}°`}.`],
    chaude: [(e) => `Acqua a ${e}°. Quasi una vasca da bagno.`, (e) => `Acqua a ${e}°. Stavolta niente scuse.`, (e) => `Acqua a ${e}°. Il lago si crede il Mediterraneo.`],
    gel: [(e) => `Si gela. Acqua${ai(e)}: roba da coraggiosi.`, (e) => `Fuori si gela. L’acqua${ai(e)} sembra quasi calda.`, (e) => `Si gela. Acqua${ai(e)}. Dopo, la sauna è concessa.`],
    baignade: [(e) => `Tuffati: l’acqua è${e == null ? ' bella' : ` a ${e}°`}.`, (e) => `Acqua${ai(e)}. Fuori il costume.`, (e) => `Acqua${ai(e)}. Il lago è pronto, e anche il tuo asciugamano.`, (e) => `Acqua${ai(e)}. Prima il tuffo, poi i pensieri.`],
    paddle: [() => 'Acqua liscia. Tira fuori il SUP.', () => 'Nemmeno un’increspatura. La tavola ti aspetta.', () => 'Piatto come una tavola. È l’ora del SUP.', () => 'Calma piatta: perfetta per avvicinare i cigni.'],
    voile: [() => 'Buon vento. Si salpa.', () => 'Proprio il vento che ci piace. Issa le vele.', () => 'Qualche cresta bianca, il giusto. Al timone!', () => 'Vento splendido: il lago gioca a fare il mare.'],
    kite: [() => 'Vento costante. Tira fuori il kite.', () => 'Tira bene: giornata da kite.', () => 'Il vento c’è, e anche i kiter.'],
    wakeboard: [() => 'Acqua liscia. Wakeboard dietro la barca.', () => 'Onda pulita: si parte.', () => 'Nemmeno un’increspatura: la barca ti aspetta.'],
    windsurf: [() => 'Si plana. Tira fuori la tavola.', () => 'Vento da windsurf: trapezio e sorriso.', () => 'Giornata da windsurf: creste bianche sul lago.'],
    foil: [() => 'Tempo da volo: tira fuori il foil.', () => 'Bise da downwind: è l’ora del foil.', () => 'Oggi i foil decollano.'],
    ski: [() => 'Acqua liscia. Sci nautico dietro la barca.', () => 'Acqua a specchio per lo sci.', () => 'Nemmeno un’increspatura: sci ai piedi.'],
    bateau: [() => 'Lago calmo. Bella giornata per un giro in barca.', () => 'Dai gas: il lago è tutto tuo.', () => 'Tempo da barca: cercati una baia tranquilla.'],
    wakesurf: [() => 'Acqua liscia. Onda da sogno per il wakesurf.', () => 'Niente mosso: l’onda è perfetta.', () => 'Calma piatta: surfa la scia.'],
    hiver: [(e) => `Acqua${ai(e)}. Perfetta per i coraggiosi.`, (e) => `Acqua${ai(e)}. Berretto di lana obbligatorio, coraggio pure.`, (e) => `Acqua${ai(e)}. Tre minuti dentro e diventi una leggenda.`, (e) => `Acqua${ai(e)}. I cigni non ci pensano due volte.`, (e) => `Acqua${ai(e)}. Punge, sveglia e fa una bella storia.`],
  },
};

// tirage : n'importe quel entier ; chaque valeur donne une variante (0 = la première).
// acts : activités affichées (la baignade y est toujours).
export function verdict(c, langue = 'fr', tirage = 0, acts = ACTIVITES) {
  const T = TITRES[langue] ?? TITRES.fr;
  const e = c.eau == null ? null : Math.round(c.eau);
  const t = (k) => { const v = T[k]; return v[((tirage % v.length) + v.length) % v.length](e); };
  if (c.code >= 95) return { titre: t('orage'), act: null };
  if (c.jour === false) return { titre: t('nuit'), act: null };
  const notes = acts.map((a) => ({ a, n: a.note(c) })).sort((x, y) => y.n - x.n);
  const top = notes[0];
  if (estBise(c) && !['voile', 'kite', 'windsurf', 'foil'].includes(top.a.id)) return { titre: t('bise'), act: null };
  if (top.n < 2) return { titre: t('terrasse'), act: null, sortir: true };
  const k = cle(top.a, c);
  if (k === 'baignade' && c.air >= 30) return { titre: t('canicule'), act: 'baignade' };
  if (k === 'baignade' && c.eau >= 25) return { titre: t('chaude'), act: 'baignade' };
  if (k === 'hiver' && c.air <= 0) return { titre: t('gel'), act: 'baignade' };
  return { titre: t(k), act: top.a.id };
}

// Saison de bain d'hiver : de septembre à août, ex. « 2026-2027 ».
export const saison = (d) => { const a = d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1; return `${a}-${a + 1}`; };

// Lecture défensive d'une réponse Open-Meteo (o = current, ou hourly avec l'index i).
// Renvoie null si une valeur indispensable manque : mieux vaut « pas de données » qu'un NaN.
export function lire(o, i, eau) {
  const v = (k) => { const x = i == null ? o?.[k] : o?.[k]?.[i]; return x == null || x === '' ? NaN : Number(x); };
  const c = { eau: Number.isFinite(eau) ? eau : null, air: v('temperature_2m'), vent: v('wind_speed_10m'), rafales: v('wind_gusts_10m'), dir: v('wind_direction_10m'), code: v('weather_code') };
  if (![c.air, c.vent].every(Number.isFinite)) return null;
  if (!Number.isFinite(c.rafales)) c.rafales = c.vent * 1.5; // rafales inconnues : estimation prudente plutôt que 0
  if (!Number.isFinite(c.dir)) c.dir = 0;
  if (!Number.isFinite(c.code)) c.code = 0;
  c.jour = v('is_day') !== 0; // is_day d'Open-Meteo, propre à la plage ; valeur absente : on suppose le jour
  return c;
}

// Qualité de l'eau affichable : seulement une analyse datée de moins de 30 jours (aujourd'hui les analyses
// genevoises). Le classement annuel de la CIPEL ne dit rien de l'eau du jour : on ne l'affiche pas.
export function qualiteRecente(q, maintenant = Date.now()) {
  if (!q?.date) return null;
  const [j, m, a] = String(q.date).split('-').map(Number);
  const t = Date.UTC(a, m - 1, j);
  return Number.isFinite(t) && maintenant - t >= 0 && maintenant - t <= 30 * 86400e3 ? q : null;
}
