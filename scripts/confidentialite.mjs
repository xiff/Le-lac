// Génère confidentialite/ et images/ (fr), puis en|de|it/ : les pages « Confidentialité » et « Utilisation des images ».
// images/ : page vers laquelle pointent license et acquireLicensePage des illustrations du blog (Search Console, métadonnées d'image).
// Chaque affirmation vient du code du site ou d'une page officielle lue le 15 novembre 2026 (voir SOURCES dans TODO.md) ;
// relancer ce script après toute modification, et changer MAJ quand le contenu change vraiment.
import { writeFile, mkdir } from 'node:fs/promises';
import { pied, langues } from './pied.mjs';

const BASE = 'https://monlac.ch/', MAJ = '2026-12-11', MAJ_IMAGES = '2026-11-30';
const SUF = { fr: '', en: 'en/', de: 'de/', it: 'it/' }, LANGUES = Object.keys(SUF);
const NOM = { fr: 'Mon Lac', en: 'My Lake', de: 'Mein See', it: 'Il mio lago' };
const MAIL = 'contact@monlac.ch';
const date = (L, maj) => new Date(maj).toLocaleDateString({ fr: 'fr-CH', en: 'en-GB', de: 'de-CH', it: 'it-CH' }[L], { day: 'numeric', month: 'long', year: 'numeric' });
const a = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;

const TXT = {
  fr: {
    titre: 'Confidentialité', desc: 'Ce que monlac.ch enregistre, chez qui, et comment l’effacer : sans compte, sans cookie, sans publicité.',
    chapo: 'En deux phrases : monlac.ch n’a ni compte, ni cookie, ni publicité, et garde tes choix dans ton navigateur. Quelques services extérieurs reçoivent ton adresse IP quand ta page se charge ; voici lesquels et pourquoi.',
    maj: 'Dernière mise à jour', ariane: 'Fil d’Ariane', retour: 'Ouvrir l’app',
    s: [
      ['Qui est responsable', `<p>monlac.ch (« ${NOM.fr} ») est un site d’information indépendant, sans publicité ni abonnement. Pour toute question sur tes données : ${a('mailto:' + MAIL, MAIL)}.</p>`],
      ['Ce que nous ne faisons pas', `<ul><li>Pas de compte, pas d’inscription, pas de lettre d’information.</li><li>Pas de cookie, pas de publicité, pas de pistage entre sites.</li><li>Pas de base de données d’utilisateurs : nous ne pouvons pas te retrouver, ni retrouver ton journal de bains.</li></ul>`],
      ['Ce qui reste sur ton appareil', `<p>Ces informations sont enregistrées dans ton navigateur (<em>localStorage</em>), jamais envoyées chez nous : ta plage, ta langue, tes activités, tes favoris, ton journal de bains (date, plage, température de l’eau), quelques réglages d’affichage (avis déjà lus, date du dernier export) et un compteur qui varie les phrases du titre.</p><p><b>Pour les effacer :</b> retire un bain avec le « × » de « Mon historique », ou vide les données du site dans les réglages de ton navigateur. Dans ce cas, ton journal disparaît et nous ne pouvons pas le retrouver : exporte-le de temps en temps.</p>`],
      ['Ta position', `<p>« Trouver ma plage » calcule la plage la plus proche dans ton navigateur, seulement quand tu appuies sur le bouton. Ta position n’est jamais envoyée : la météo est demandée avec les coordonnées de la plage.</p>`],
      ['Proposer un lieu', `<p>Le formulaire « Un bar ou un resto manque ? » n’envoie rien lui-même : il ouvre ton application de messagerie avec un message prérempli. Si tu l’envoies, nous recevons ton adresse email et ton texte, uniquement pour examiner ta proposition.</p>`],
      ['Mesure d’audience et hébergement', `<p>Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis). Pour savoir combien de personnes l’utilisent, nous utilisons Cloudflare Web Analytics (Cloudflare, Inc., États-Unis), sans cookie et sans suivi d’un site à l’autre. Comme pour toute visite d’un site web, ces prestataires reçoivent des données techniques, notamment ton adresse IP, la page consultée et des informations sur ton navigateur. Ils les traitent pour faire fonctionner le service et produire des statistiques agrégées, selon leurs propres politiques : ${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub')}, ${a('https://www.cloudflare.com/privacypolicy/', 'Cloudflare')}.</p><p>Ces données peuvent être traitées hors de Suisse, notamment aux États-Unis. Ces prestataires indiquent encadrer ces transferts par des garanties reconnues, comme les clauses contractuelles types ou le Data Privacy Framework. Nous mesurons la fréquentation sur la base de notre intérêt légitime à savoir si le site sert, et ne recevons que des chiffres globaux, qui ne permettent pas de t’identifier.</p>`],
      ['Services extérieurs appelés par ton navigateur', `<ul><li><b>Open-Meteo</b> (OpenMeteo GmbH, Bürglen UR, Suisse) fournit la météo. Ton navigateur lui envoie les coordonnées de la plage et, comme toute requête, ton adresse IP. Open-Meteo indique ne pas utiliser de cookie, et conserver ses journaux, qui peuvent contenir des coordonnées, 90 jours. ${a('https://open-meteo.com/en/terms', 'Conditions et confidentialité')}.</li><li><b>existenz.ch</b> (Christian Studer, Bureau für digitale Existenz) ne sert qu’en secours, pour la température du lac à Genève quand notre modèle n’a pas de valeur. Il relaie des données de l’Office fédéral de l’environnement. Ton adresse IP lui parvient avec la requête ; nous n’avons trouvé aucune déclaration de confidentialité publiée sur ce service. ${a('https://existenz.ch/apiservice/', 'Présentation')}.</li></ul><p>L’eau (Alplakes, Eawag), la qualité (CIPEL, canton de Genève) et les autres sources sont lues par nos serveurs, pas par ton navigateur. Les liens vers des sites extérieurs ne sont chargés que si tu cliques.</p>`],
      ['Tes droits', `<p>Tu peux demander l’accès, la rectification ou l’effacement de tes données, ou t’opposer à leur traitement, en écrivant à ${a('mailto:' + MAIL, MAIL)}. Comme nous ne tenons aucun fichier d’utilisateurs, ces demandes concernent surtout les emails reçus. Tu peux aussi t’adresser au Préposé fédéral à la protection des données et à la transparence (Suisse) ou à l’autorité de protection des données de ton pays (en France, la CNIL).</p>`],
      ['Changements', `<p>Si ces pratiques changent, cette page est mise à jour et la date ci-dessous aussi.</p>`],
    ],
  },
  en: {
    titre: 'Privacy', desc: 'What monlac.ch records, who receives it, and how to erase it: no account, no cookie, no ads.',
    chapo: 'In two sentences: monlac.ch has no account, no cookie and no ads, and keeps your choices in your browser. A few outside services receive your IP address when a page loads; here is which ones and why.',
    maj: 'Last updated', ariane: 'Breadcrumb', retour: 'Open the app',
    s: [
      ['Who is responsible', `<p>monlac.ch (“${NOM.en}”) is an independent information site with no ads and no subscription. For any question about your data: ${a('mailto:' + MAIL, MAIL)}.</p>`],
      ['What we don’t do', `<ul><li>No account, no sign-up, no newsletter.</li><li>No cookies, no ads, no tracking across sites.</li><li>No user database: we cannot find you, nor your swim log.</li></ul>`],
      ['What stays on your device', `<p>This information is saved in your browser (<em>localStorage</em>) and never sent to us: your beach, language, activities, favourites, your swim log (date, beach, water temperature), a few display settings (notices already read, date of your last export) and a counter that varies the headline wording.</p><p><b>To erase it:</b> remove a swim with the “×” in “My history”, or clear the site’s data in your browser settings. If you do, your log is gone and we cannot recover it: export it from time to time.</p>`],
      ['Your location', `<p>“Find my beach” works out the nearest beach inside your browser, only when you press the button. Your location is never sent: the weather is requested with the beach’s coordinates.</p>`],
      ['Suggesting a place', `<p>The “A bar or restaurant is missing?” form sends nothing itself: it opens your email app with a pre-filled message. If you send it, we receive your email address and your text, only to review your suggestion.</p>`],
      ['Audience measurement and hosting', `<p>The site is hosted by GitHub Pages (GitHub, Inc., United States). To know how many people use it, we use Cloudflare Web Analytics (Cloudflare, Inc., United States), without cookies and without cross-site tracking. As with any website visit, these providers receive technical data, including your IP address, the page viewed and information about your browser. They process it to run the service and produce aggregated statistics, under their own policies: ${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub')}, ${a('https://www.cloudflare.com/privacypolicy/', 'Cloudflare')}.</p><p>This data may be processed outside Switzerland, notably in the United States. These providers state that they cover such transfers with recognised safeguards, such as standard contractual clauses or the Data Privacy Framework. We measure traffic on the basis of our legitimate interest in knowing whether the site is useful, and only receive overall figures that cannot identify you.</p>`],
      ['Outside services called by your browser', `<ul><li><b>Open-Meteo</b> (OpenMeteo GmbH, Bürglen UR, Switzerland) provides the weather. Your browser sends it the beach’s coordinates and, as with any request, your IP address. Open-Meteo states it uses no cookies and keeps its logs, which may contain coordinates, for 90 days. ${a('https://open-meteo.com/en/terms', 'Terms and privacy')}.</li><li><b>existenz.ch</b> (Christian Studer, Bureau für digitale Existenz) is only a fallback, for the lake temperature at Geneva when our model has no value. It relays data from the Swiss Federal Office for the Environment. Your IP address reaches it with the request; we found no published privacy statement for this service. ${a('https://existenz.ch/apiservice/', 'Overview')}.</li></ul><p>Water data (Alplakes, Eawag), water quality (CIPEL, canton of Geneva) and other sources are read by our servers, not by your browser. Links to outside sites load only if you click.</p>`],
      ['Your rights', `<p>You can ask for access, correction or erasure of your data, or object to its processing, by writing to ${a('mailto:' + MAIL, MAIL)}. Since we keep no user file, such requests mostly concern emails received. You may also contact the Federal Data Protection and Information Commissioner (Switzerland) or the data protection authority of your country (in France, the CNIL).</p>`],
      ['Changes', `<p>If these practices change, this page and the date below are updated.</p>`],
    ],
  },
  de: {
    titre: 'Datenschutz', desc: 'Was monlac.ch speichert, wer es erhält und wie du es löschst: ohne Konto, ohne Cookie, ohne Werbung.',
    chapo: 'In zwei Sätzen: monlac.ch hat kein Konto, keine Cookies und keine Werbung und behält deine Auswahl in deinem Browser. Einige externe Dienste erhalten beim Laden einer Seite deine IP-Adresse; hier steht, welche und warum.',
    maj: 'Zuletzt aktualisiert', ariane: 'Brotkrumen', retour: 'App öffnen',
    s: [
      ['Wer verantwortlich ist', `<p>monlac.ch («${NOM.de}») ist eine unabhängige Informationsseite ohne Werbung und ohne Abo. Bei Fragen zu deinen Daten: ${a('mailto:' + MAIL, MAIL)}.</p>`],
      ['Was wir nicht tun', `<ul><li>Kein Konto, keine Anmeldung, kein Newsletter.</li><li>Keine Cookies, keine Werbung, kein seitenübergreifendes Tracking.</li><li>Keine Nutzerdatenbank: Wir können dich und dein Badetagebuch nicht wiederfinden.</li></ul>`],
      ['Was auf deinem Gerät bleibt', `<p>Diese Angaben werden in deinem Browser gespeichert (<em>localStorage</em>) und nie an uns gesendet: dein Strand, deine Sprache, deine Aktivitäten, deine Favoriten, dein Badetagebuch (Datum, Strand, Wassertemperatur), einige Anzeigeeinstellungen (bereits gelesene Hinweise, Datum des letzten Exports) und ein Zähler, der die Titelsätze abwechselt.</p><p><b>Zum Löschen:</b> Entferne ein Bad mit dem «×» unter «Mein Verlauf» oder lösche die Websitedaten in den Browsereinstellungen. Dann ist dein Tagebuch weg und wir können es nicht wiederherstellen: Exportiere es ab und zu.</p>`],
      ['Dein Standort', `<p>«Meinen Strand finden» berechnet den nächsten Strand in deinem Browser, nur wenn du die Taste drückst. Dein Standort wird nie gesendet: Das Wetter wird mit den Koordinaten des Strands abgefragt.</p>`],
      ['Einen Ort vorschlagen', `<p>Das Formular «Es fehlt eine Bar oder ein Restaurant?» sendet selbst nichts: Es öffnet deine E-Mail-App mit einer vorbereiteten Nachricht. Wenn du sie abschickst, erhalten wir deine E-Mail-Adresse und deinen Text, nur um deinen Vorschlag zu prüfen.</p>`],
      ['Besuchermessung und Hosting', `<p>Die Seite wird von GitHub Pages (GitHub, Inc., USA) gehostet. Um zu wissen, wie viele Personen sie nutzen, verwenden wir Cloudflare Web Analytics (Cloudflare, Inc., USA), ohne Cookies und ohne seitenübergreifendes Tracking. Wie bei jedem Website-Besuch erhalten diese Anbieter technische Daten, insbesondere deine IP-Adresse, die besuchte Seite und Angaben zu deinem Browser. Sie verarbeiten sie, um den Dienst zu betreiben und zusammengefasste Statistiken zu erstellen, gemäss ihren eigenen Richtlinien: ${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub')}, ${a('https://www.cloudflare.com/privacypolicy/', 'Cloudflare')}.</p><p>Diese Daten können ausserhalb der Schweiz verarbeitet werden, insbesondere in den USA. Die Anbieter geben an, solche Übermittlungen durch anerkannte Garantien wie Standardvertragsklauseln oder das Data Privacy Framework abzusichern. Wir messen die Nutzung aufgrund unseres berechtigten Interesses, zu wissen, ob die Seite nützt, und erhalten nur Gesamtzahlen, die dich nicht identifizieren.</p>`],
      ['Externe Dienste, die dein Browser aufruft', `<ul><li><b>Open-Meteo</b> (OpenMeteo GmbH, Bürglen UR, Schweiz) liefert das Wetter. Dein Browser sendet die Koordinaten des Strands und, wie bei jeder Anfrage, deine IP-Adresse. Open-Meteo gibt an, keine Cookies zu verwenden und seine Protokolle, die Koordinaten enthalten können, 90 Tage aufzubewahren. ${a('https://open-meteo.com/en/terms', 'Bedingungen und Datenschutz')}.</li><li><b>existenz.ch</b> (Christian Studer, Bureau für digitale Existenz) dient nur als Reserve, für die Seetemperatur in Genf, wenn unser Modell keinen Wert hat. Es leitet Daten des Bundesamts für Umwelt weiter. Deine IP-Adresse erreicht den Dienst mit der Anfrage; wir haben keine veröffentlichte Datenschutzerklärung für diesen Dienst gefunden. ${a('https://existenz.ch/apiservice/', 'Übersicht')}.</li></ul><p>Wasserdaten (Alplakes, Eawag), Wasserqualität (CIPEL, Kanton Genf) und andere Quellen liest unser Server, nicht dein Browser. Links zu externen Seiten werden nur geladen, wenn du klickst.</p>`],
      ['Deine Rechte', `<p>Du kannst Auskunft, Berichtigung oder Löschung deiner Daten verlangen oder der Bearbeitung widersprechen, indem du an ${a('mailto:' + MAIL, MAIL)} schreibst. Da wir keine Nutzerdatei führen, betreffen solche Anfragen vor allem erhaltene E-Mails. Du kannst dich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (Schweiz) oder an die Datenschutzbehörde deines Landes wenden (in Frankreich die CNIL).</p>`],
      ['Änderungen', `<p>Ändern sich diese Praktiken, werden diese Seite und das Datum unten aktualisiert.</p>`],
    ],
  },
  it: {
    titre: 'Privacy', desc: 'Cosa registra monlac.ch, chi lo riceve e come cancellarlo: senza account, senza cookie, senza pubblicità.',
    chapo: 'In due frasi: monlac.ch non ha account, cookie né pubblicità e tiene le tue scelte nel tuo browser. Alcuni servizi esterni ricevono il tuo indirizzo IP quando una pagina si carica; ecco quali e perché.',
    maj: 'Ultimo aggiornamento', ariane: 'Percorso', retour: 'Apri l’app',
    s: [
      ['Chi è responsabile', `<p>monlac.ch («${NOM.it}») è un sito d’informazione indipendente, senza pubblicità né abbonamento. Per qualsiasi domanda sui tuoi dati: ${a('mailto:' + MAIL, MAIL)}.</p>`],
      ['Cosa non facciamo', `<ul><li>Nessun account, nessuna registrazione, nessuna newsletter.</li><li>Nessun cookie, nessuna pubblicità, nessun tracciamento tra siti.</li><li>Nessun database di utenti: non possiamo ritrovare né te né il tuo diario dei bagni.</li></ul>`],
      ['Cosa resta sul tuo dispositivo', `<p>Queste informazioni sono salvate nel tuo browser (<em>localStorage</em>) e mai inviate a noi: la tua spiaggia, la lingua, le attività, i preferiti, il diario dei bagni (data, spiaggia, temperatura dell’acqua), alcune impostazioni di visualizzazione (avvisi già letti, data dell’ultima esportazione) e un contatore che varia le frasi del titolo.</p><p><b>Per cancellarle:</b> rimuovi un bagno con la «×» di «La mia cronologia», oppure cancella i dati del sito nelle impostazioni del browser. In tal caso il diario sparisce e non possiamo recuperarlo: esportalo ogni tanto.</p>`],
      ['La tua posizione', `<p>«Trova la mia spiaggia» calcola la spiaggia più vicina nel tuo browser, solo quando premi il pulsante. La tua posizione non viene mai inviata: il meteo è richiesto con le coordinate della spiaggia.</p>`],
      ['Proporre un luogo', `<p>Il modulo «Manca un bar o un ristorante?» non invia nulla da solo: apre la tua app di posta con un messaggio precompilato. Se lo invii, riceviamo il tuo indirizzo email e il tuo testo, solo per esaminare la proposta.</p>`],
      ['Misurazione del pubblico e hosting', `<p>Il sito è ospitato da GitHub Pages (GitHub, Inc., Stati Uniti). Per sapere quante persone lo usano, usiamo Cloudflare Web Analytics (Cloudflare, Inc., Stati Uniti), senza cookie e senza tracciamento tra siti. Come per ogni visita a un sito web, questi fornitori ricevono dati tecnici, in particolare il tuo indirizzo IP, la pagina visitata e informazioni sul tuo browser. Li trattano per far funzionare il servizio e produrre statistiche aggregate, secondo le proprie politiche: ${a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub')}, ${a('https://www.cloudflare.com/privacypolicy/', 'Cloudflare')}.</p><p>Questi dati possono essere trattati fuori dalla Svizzera, in particolare negli Stati Uniti. I fornitori dichiarano di inquadrare tali trasferimenti con garanzie riconosciute, come le clausole contrattuali tipo o il Data Privacy Framework. Misuriamo la frequentazione sulla base del nostro interesse legittimo a sapere se il sito è utile, e riceviamo solo cifre complessive che non permettono di identificarti.</p>`],
      ['Servizi esterni chiamati dal tuo browser', `<ul><li><b>Open-Meteo</b> (OpenMeteo GmbH, Bürglen UR, Svizzera) fornisce il meteo. Il tuo browser gli invia le coordinate della spiaggia e, come ogni richiesta, il tuo indirizzo IP. Open-Meteo indica di non usare cookie e di conservare i propri registri, che possono contenere coordinate, per 90 giorni. ${a('https://open-meteo.com/en/terms', 'Condizioni e privacy')}.</li><li><b>existenz.ch</b> (Christian Studer, Bureau für digitale Existenz) serve solo come riserva, per la temperatura del lago a Ginevra quando il nostro modello non ha valori. Inoltra dati dell’Ufficio federale dell’ambiente. Il tuo indirizzo IP lo raggiunge con la richiesta; non abbiamo trovato alcuna informativa sulla privacy pubblicata per questo servizio. ${a('https://existenz.ch/apiservice/', 'Presentazione')}.</li></ul><p>I dati sull’acqua (Alplakes, Eawag), la qualità (CIPEL, cantone di Ginevra) e le altre fonti sono letti dai nostri server, non dal tuo browser. I link a siti esterni si caricano solo se clicchi.</p>`],
      ['I tuoi diritti', `<p>Puoi chiedere accesso, rettifica o cancellazione dei tuoi dati, o opporti al loro trattamento, scrivendo a ${a('mailto:' + MAIL, MAIL)}. Poiché non teniamo alcun archivio di utenti, queste richieste riguardano soprattutto le email ricevute. Puoi anche rivolgerti all’Incaricato federale della protezione dei dati e della trasparenza (Svizzera) o all’autorità per la protezione dei dati del tuo paese (in Francia, la CNIL).</p>`],
      ['Modifiche', `<p>Se queste pratiche cambiano, questa pagina e la data qui sotto vengono aggiornate.</p>`],
    ],
  },
};
// Conditions décidées par l'éditeur le 30 novembre 2026 : réutilisation des illustrations sur demande.
const T_IMAGES = {
  fr: { titre: 'Utilisation des images', desc: 'Les illustrations de monlac.ch sont générées par IA : comment les réutiliser, et la licence des photos et des cartes.',
    chapo: 'Les illustrations du site sont générées par IA pour Mon Lac. Pour en réutiliser une, il suffit de nous écrire.', maj: 'Dernière mise à jour', ariane: 'Fil d’Ariane', retour: 'Ouvrir l’app',
    s: [
      ['Les illustrations', `<p>Les illustrations du blog et du site sont générées par intelligence artificielle (Gemini, de Google) pour ${NOM.fr}, puis choisies par la rédaction. Ce ne sont pas des photos et elles ne doivent jamais être présentées comme telles. Gemini y ajoute un filigrane invisible (SynthID) : ne le retirez pas.</p>`],
      ['Les réutiliser', `<p>La réutilisation se fait sur demande : écrivez à ${a('mailto:' + MAIL, MAIL)} en indiquant l’image et l’usage prévu. Si nous l’acceptons, la mention à afficher est « Illustration générée par IA · ${NOM.fr} (monlac.ch) ».</p>`],
      ['Photos et cartes', `<p>Les photos venues de Wikimedia Commons gardent leur propre licence et leur auteur, indiqués sous chaque image. Les cartes des lacs sont tirées d’OpenStreetMap (© contributeurs OpenStreetMap, licence ODbL).</p>`],
    ] },
  en: { titre: 'Image use', desc: 'The illustrations on monlac.ch are AI-generated: how to reuse them, and the licence of photos and maps.',
    chapo: 'The site’s illustrations are AI-generated for My Lake. To reuse one, just write to us.', maj: 'Last updated', ariane: 'Breadcrumb', retour: 'Open the app',
    s: [
      ['The illustrations', `<p>The blog and site illustrations are generated by artificial intelligence (Google’s Gemini) for ${NOM.en}, then selected by the editors. They are not photos and must never be presented as such. Gemini adds an invisible watermark (SynthID): do not remove it.</p>`],
      ['Reusing them', `<p>Reuse is on request: write to ${a('mailto:' + MAIL, MAIL)} naming the image and the intended use. If we agree, the credit to show is “AI-generated illustration · ${NOM.en} (monlac.ch)”.</p>`],
      ['Photos and maps', `<p>Photos from Wikimedia Commons keep their own licence and author, shown under each image. The lake maps come from OpenStreetMap (© OpenStreetMap contributors, ODbL licence).</p>`],
    ] },
  de: { titre: 'Verwendung der Bilder', desc: 'Die Illustrationen auf monlac.ch sind KI-generiert: wie man sie weiterverwendet, und die Lizenz der Fotos und Karten.',
    chapo: 'Die Illustrationen der Website sind für Mein See mit KI erstellt. Wer eine weiterverwenden möchte, schreibt uns einfach.', maj: 'Zuletzt aktualisiert', ariane: 'Brotkrumen', retour: 'App öffnen',
    s: [
      ['Die Illustrationen', `<p>Die Illustrationen im Blog und auf der Website werden für ${NOM.de} mit künstlicher Intelligenz (Gemini von Google) erstellt und von der Redaktion ausgewählt. Es sind keine Fotos, und sie dürfen nie als solche ausgegeben werden. Gemini fügt ein unsichtbares Wasserzeichen (SynthID) hinzu: bitte nicht entfernen.</p>`],
      ['Weiterverwendung', `<p>Die Weiterverwendung ist auf Anfrage möglich: Schreib an ${a('mailto:' + MAIL, MAIL)} und nenne das Bild und die geplante Verwendung. Wenn wir zustimmen, lautet der Vermerk «KI-generierte Illustration · ${NOM.de} (monlac.ch)».</p>`],
      ['Fotos und Karten', `<p>Fotos von Wikimedia Commons behalten ihre eigene Lizenz und ihren Urheber, die unter jedem Bild stehen. Die Seekarten stammen von OpenStreetMap (© OpenStreetMap-Mitwirkende, Lizenz ODbL).</p>`],
    ] },
  it: { titre: 'Uso delle immagini', desc: 'Le illustrazioni di monlac.ch sono generate dall’IA: come riutilizzarle, e la licenza di foto e mappe.',
    chapo: 'Le illustrazioni del sito sono generate con l’IA per Il mio lago. Per riutilizzarne una, basta scriverci.', maj: 'Ultimo aggiornamento', ariane: 'Percorso', retour: 'Apri l’app',
    s: [
      ['Le illustrazioni', `<p>Le illustrazioni del blog e del sito sono generate con l’intelligenza artificiale (Gemini di Google) per ${NOM.it}, poi scelte dalla redazione. Non sono foto e non vanno mai presentate come tali. Gemini aggiunge una filigrana invisibile (SynthID): non rimuoverla.</p>`],
      ['Riutilizzarle', `<p>Il riutilizzo è su richiesta: scrivi a ${a('mailto:' + MAIL, MAIL)} indicando l’immagine e l’uso previsto. Se siamo d’accordo, la dicitura da mostrare è «Illustrazione generata dall’IA · ${NOM.it} (monlac.ch)».</p>`],
      ['Foto e mappe', `<p>Le foto di Wikimedia Commons mantengono la propria licenza e il proprio autore, indicati sotto ogni immagine. Le mappe dei laghi provengono da OpenStreetMap (© contributori di OpenStreetMap, licenza ODbL).</p>`],
    ] },
};
const OG = { fr: 'fr_CH', en: 'en_GB', de: 'de_CH', it: 'it_CH' };
const MARQUE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const pageConfidentialite = (L) => page(L, 'confidentialite', TXT, MAJ);
export const pageImages = (L) => page(L, 'images', T_IMAGES, MAJ_IMAGES);

function page(L, dossier, T, maj) {
  const t = T[L], r = SUF[L] ? '../../' : '../', url = `${BASE}${dossier}/${SUF[L]}`;
  const urls = Object.fromEntries(LANGUES.map((l) => [l, `${BASE}${dossier}/${SUF[l]}`]));
  const liens = Object.fromEntries(LANGUES.map((l) => [l, (SUF[L] ? '../' : '') + SUF[l]]));
  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.titre)} · ${NOM[L]}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
${LANGUES.map((l) => `<link rel="alternate" hreflang="${l}" href="${urls[l]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${urls.fr}">
<meta property="og:title" content="${esc(t.titre)} · ${NOM[L]}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${OG[L]}">
<meta name="theme-color" content="#0d4a5c">
<link rel="icon" href="${r}favicon.ico" sizes="48x48">
<link rel="icon" href="${r}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${r}plage/plage.css">
<link rel="preload" href="${r}fonts/young-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}fonts/onest-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "1329ae5d379f4f489474d2d6dbb22fbf"}'></script>
</head>
<body>
<header>
  <div class="haut"><a class="marque" translate="no" href="${r}?lang=${L}">${MARQUE}${NOM[L]}</a>${langues(L, liens)}</div>
  <h1>${esc(t.titre)}</h1>
  <p class="chapo">${esc(t.chapo)}</p>
</header>
<main class="article legal">
${t.s.map(([h, c]) => `  <h2>${h}</h2>\n  ${c}`).join('\n')}
  <p class="releve">${t.maj} : <time datetime="${maj}">${date(L, maj)}</time></p>
  <a class="bouton" href="${r}?lang=${L}">${t.retour}</a>
</main>
${pied(L, r)}
</body>
</html>
`;
}

if (process.argv[1].endsWith('confidentialite.mjs')) {
  for (const [dossier, f] of [['confidentialite', pageConfidentialite], ['images', pageImages]]) for (const L of LANGUES) {
    const dir = new URL(`../${dossier}/${SUF[L]}`, import.meta.url);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), f(L));
  }
  console.log('confidentialite et images : 8 pages écrites');
}
