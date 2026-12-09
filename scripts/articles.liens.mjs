// Retouches de décembre 2026 : une phrase par article ancien, qui renvoie vers un article d'hiver récent sur le même sujet.
// Chaque retouche n'apparaît qu'à sa date (une par jour, après la publication de l'article cité) et devient la date « mis à jour le ».
// Insérée avant le dernier paragraphe (le renvoi vers l'app), comme les compléments de articles.ajouts.mjs.
const RETOUCHES = {
  'bain-d-hiver-leman': ['2026-12-14', {
    fr: 'Une question revient souvent au bord de l’eau : faut-il voir son médecin avant de commencer ? Nous avons rassemblé ce qu’en disent les spécialistes dans <a href="{blog:bain-d-hiver-qui-doit-demander-avis-medical}">qui doit demander un avis médical</a>, et ce qui change avec des enfants dans <a href="{blog:bain-d-hiver-avec-des-enfants}">le bain d’hiver en famille</a>.',
    en: 'One question keeps coming up at the water’s edge: should you see a doctor before you start? We gathered what the specialists say in <a href="{blog:bain-d-hiver-qui-doit-demander-avis-medical}">who should get medical advice first</a>, and what changes with children in <a href="{blog:bain-d-hiver-avec-des-enfants}">winter swimming with kids</a>.',
    de: 'Eine Frage hört man am Ufer immer wieder: Muss ich vorher zum Arzt? Was Fachleute dazu sagen, steht in <a href="{blog:bain-d-hiver-qui-doit-demander-avis-medical}">wer vorher ärztlichen Rat holen sollte</a>, und was mit Kindern anders ist, in <a href="{blog:bain-d-hiver-avec-des-enfants}">Winterbaden mit Kindern</a>.',
    it: 'Una domanda torna spesso in riva al lago: bisogna sentire il medico prima di cominciare? Abbiamo raccolto cosa dicono gli specialisti in <a href="{blog:bain-d-hiver-qui-doit-demander-avis-medical}">chi deve chiedere un parere medico</a>, e cosa cambia con i bambini in <a href="{blog:bain-d-hiver-avec-des-enfants}">il bagno invernale in famiglia</a>.' }],
  'saunas-bord-du-leman': ['2026-12-15', {
    fr: 'Vous êtes nombreux à nous demander combien ça coûte vraiment : les tarifs de la saison, lieu par lieu, sont maintenant dans <a href="{blog:prix-saunas-bains-d-hiver-suisse}">le prix des saunas au bord du lac</a>.',
    en: 'Many of you ask what it really costs: this season’s prices, place by place, are now in <a href="{blog:prix-saunas-bains-d-hiver-suisse}">lakeside sauna prices</a>.',
    de: 'Viele fragen uns, was das wirklich kostet: Die Preise dieser Saison, Ort für Ort, stehen jetzt in <a href="{blog:prix-saunas-bains-d-hiver-suisse}">Saunapreise am See</a>.',
    it: 'In tanti ci chiedete quanto costa davvero: i prezzi della stagione, luogo per luogo, sono ora in <a href="{blog:prix-saunas-bains-d-hiver-suisse}">i prezzi delle saune in riva al lago</a>.' }],
  'buvettes-restaurants-bord-du-leman': ['2026-12-16', {
    fr: 'En hiver, la carte change et beaucoup de terrasses ferment. Pour une fondue avec le lac sous les yeux, voici <a href="{blog:fondue-vue-sur-le-lac-buvettes-ouvertes-en-hiver}">les adresses ouvertes en hiver</a>.',
    en: 'In winter, menus change and many terraces close. For a fondue with the lake in view, here are <a href="{blog:fondue-vue-sur-le-lac-buvettes-ouvertes-en-hiver}">the places open in winter</a>.',
    de: 'Im Winter ändert die Karte, und viele Terrassen schliessen. Für ein Fondue mit Seeblick gibt es hier <a href="{blog:fondue-vue-sur-le-lac-buvettes-ouvertes-en-hiver}">die Adressen, die im Winter offen haben</a>.',
    it: 'D’inverno il menù cambia e molte terrazze chiudono. Per una fonduta con vista sul lago, ecco <a href="{blog:fondue-vue-sur-le-lac-buvettes-ouvertes-en-hiver}">i locali aperti d’inverno</a>.' }],
  'bise-leman': ['2026-12-17', {
    fr: 'On entend parfois parler de « bise noire » ou de « bise claire » : la différence, et ce qu’elle change pour une baignade, est expliquée dans <a href="{blog:bise-noire-bise-claire}">bise noire ou bise claire</a>.',
    en: 'You may hear people talk about “bise noire” or “bise claire”: the difference, and what it means for a swim, is explained in <a href="{blog:bise-noire-bise-claire}">dark bise or clear bise</a>.',
    de: 'Manchmal hört man von «schwarzer» oder «heller» Bise: Den Unterschied und was er fürs Baden bedeutet, erklären wir in <a href="{blog:bise-noire-bise-claire}">schwarze oder helle Bise</a>.',
    it: 'A volte si sente parlare di «bise nera» o «bise chiara»: la differenza, e cosa cambia per un bagno, è spiegata in <a href="{blog:bise-noire-bise-claire}">bise nera o bise chiara</a>.' }],
  'plages-transports-publics-leman': ['2026-12-18', {
    fr: 'Hors saison, les mêmes trains et bateaux mènent à de belles promenades au bord de l’eau : nous en avons choisi neuf dans <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">les balades d’hiver en transports publics</a>.',
    en: 'Out of season, the same trains and boats lead to lovely lakeside walks: we picked nine in <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">winter walks by public transport</a>.',
    de: 'Ausserhalb der Saison führen dieselben Züge und Schiffe zu schönen Spaziergängen am Wasser: Neun davon stehen in <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">Winterspaziergänge mit dem ÖV</a>.',
    it: 'Fuori stagione, gli stessi treni e battelli portano a belle passeggiate in riva al lago: ne abbiamo scelte nove in <a href="{blog:balades-d-hiver-bord-du-lac-transports-publics}">le passeggiate d’inverno con i mezzi pubblici</a>.' }],
  'coupe-de-noel-geneve': ['2026-12-19', {
    fr: 'La Coupe passée, le rendez-vous suivant des baigneurs d’hiver tombe le 1er janvier : où plonger pour commencer l’année, c’est dans <a href="{blog:bains-du-nouvel-an-suisse}">le bain du Nouvel An</a>.',
    en: 'Once the Coupe is over, winter swimmers’ next date is 1 January: where to take the plunge to start the year is in <a href="{blog:bains-du-nouvel-an-suisse}">the New Year’s swim</a>.',
    de: 'Nach der Coupe ist der nächste Termin der Winterschwimmer der 1. Januar: Wo man ins neue Jahr springt, steht in <a href="{blog:bains-du-nouvel-an-suisse}">das Neujahrsbad</a>.',
    it: 'Dopo la Coupe, il prossimo appuntamento dei nuotatori d’inverno è il 1° gennaio: dove tuffarsi per cominciare l’anno è in <a href="{blog:bains-du-nouvel-an-suisse}">il bagno di Capodanno</a>.' }],
  'lacs-les-plus-doux-en-hiver': ['2026-12-20', {
    fr: 'Et si vous vous demandez pourquoi l’eau reste plus chaude que l’air tout l’hiver, l’explication est dans <a href="{blog:pourquoi-le-lac-est-plus-chaud-que-l-air-en-hiver}">pourquoi le lac est plus chaud que l’air</a>.',
    en: 'And if you wonder why the water stays warmer than the air all winter, the explanation is in <a href="{blog:pourquoi-le-lac-est-plus-chaud-que-l-air-en-hiver}">why the lake is warmer than the air</a>.',
    de: 'Und falls du dich fragst, warum das Wasser den ganzen Winter wärmer bleibt als die Luft: Die Erklärung steht in <a href="{blog:pourquoi-le-lac-est-plus-chaud-que-l-air-en-hiver}">warum der See wärmer ist als die Luft</a>.',
    it: 'E se ti chiedi perché l’acqua resta più calda dell’aria per tutto l’inverno, la spiegazione è in <a href="{blog:pourquoi-le-lac-est-plus-chaud-que-l-air-en-hiver}">perché il lago è più caldo dell’aria</a>.' }],
};

export function retoucher(articles, aujourdhui) {
  for (const a of articles) {
    const x = RETOUCHES[a.slug];
    if (!x || x[0] > aujourdhui) continue;
    const [date, t] = x;
    if (!a.modifie || a.modifie < date) a.modifie = date;
    for (const L of Object.keys(t)) {
      if (!a[L]?.html) continue;
      const html = a[L].html, bloc = `<p>${t[L]}</p>\n`;
      a[L] = { ...a[L], html: (l) => { const s = html(l), i = s.lastIndexOf('<p>'); return i > 0 && s.slice(i).includes('{app}') ? s.slice(0, i) + bloc + s.slice(i) : `${s}\n${bloc}`; } };
    }
  }
}
