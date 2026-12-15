# Réseaux sociaux Mon Lac : principe, plan et choses à faire

Mis à jour le 15 décembre 2026. Stratégie détaillée (doc partagé) : https://claude.ai/artifact/DReeKT287D5GDLrC7amy5u

## Le principe

Instagram et TikTok ont **un seul but** : amener des baigneurs à ouvrir monlac.ch.

- **Le moteur** : la donnée que personne d'autre n'a. L'eau de chaque plage toutes les 3 h (modèle Alplakes, Eawag), publiée chaque matin en story « L'eau ce matin ».
- **Le complément** : 3 carrousels par semaine, tirés des articles du blog déjà vérifiés et sourcés (387 articles).
- **Zéro geste quotidien pour l'éditeur** : tout est généré par `scripts/social.mjs` et publié par **WoopSocial**, piloté par une tâche planifiée.
- **Un seul jeu d'images pour les deux réseaux** : les carrousels 1080 × 1350 passent tels quels en mode photo sur TikTok.

## Ce que l'éditeur doit faire (une seule fois, environ 25 minutes)

Personne d'autre ne peut faire ces étapes : elles demandent ton téléphone, ton identité et ton accord sur chaque réseau.

- [ ] **Instagram**
  - Créer le compte `@monlac.ch`, ou le nom libre le plus proche.
  - Le passer en **compte professionnel**, catégorie « Site web ».
- [ ] **TikTok** : créer le compte avec le même nom.
- [ ] **Bio des deux comptes** :
  - lien `monlac.ch` ;
  - phrase « L'eau de 220 plages suisses, toutes les 3 h ».
- [ ] **WoopSocial**
  - Créer un compte sur WoopSocial.
  - Y **connecter Instagram et TikTok** : c'est toi qui dois donner l'accès sur chaque réseau.
  - Générer une **clé d'API** dans WoopSocial.
- [ ] **Dire « c'est prêt » à Claude.** La clé se transmet par le formulaire sécurisé que Claude ouvre, **jamais dans le chat**.

## Ce que Claude fait ensuite

- [ ] **Vérifier sur le site officiel de WoopSocial** :
  - les prix réels ;
  - ce que contient l'offre choisie : API, nombre de comptes, posts par mois ;
  - l'adresse de l'API.
- [ ] **Brancher** `scripts/social.mjs` sur l'API WoopSocial : envoi des images, de la légende et de l'heure de publication.
- [ ] **Héberger les images.** Si WoopSocial demande une URL publique, les images sont mises en ligne sur monlac.ch.
- [ ] **Premier post de test**, montré à l'éditeur **avant** publication.
- [ ] **Créer la tâche planifiée quotidienne** (7 h, heure suisse) :
  1. Elle génère la story « L'eau ce matin » avec les données du jour.
  2. Elle génère le carrousel prévu ce jour-là (lundi, mercredi, vendredi).
  3. Elle les envoie à WoopSocial avec l'heure de publication.
  4. Elle notifie l'éditeur **seulement en cas d'échec**.
- [ ] **Bilan à 4 semaines** : visites venues des réseaux (Cloudflare Web Analytics), piliers à garder ou à réduire.
- [ ] **Préparer les réponses types** aux commentaires courants (« c'est mesuré où ? », « et ma plage ? »).

## Le plan de publication

| Réseau | Format | Rythme | Heure |
| --- | --- | --- | --- |
| Instagram | Story « L'eau ce matin » | Tous les jours | 7 h 30 |
| Instagram | Carrousel d'article | Lundi, mercredi, vendredi | 18 h |
| TikTok | Même carrousel en mode photo | Lundi, mercredi, vendredi | 18 h |
| TikTok | « L'eau ce matin » en image | Samedi et dimanche | 8 h |

L'été (juin à août), la story passe à deux par jour : matin et midi. Pas de vidéo filmée pour l'instant.

### Piliers de contenu

| Pilier | Part | Exemples |
| --- | --- | --- |
| L'eau du jour | 40 % | Story quotidienne, lac le plus chaud ce matin |
| Se baigner sans risque | 25 % | Choc thermique, afterdrop, orage, nager seul |
| Où aller | 20 % | Plages par lac, lacs de montagne, lacs en train |
| Comprendre le lac | 15 % | Bise, lac qui fume, couleur turquoise |

### Les 4 premières semaines (12 carrousels déjà prêts)

La semaine 1 commence le lundi qui suit la mise en route.

| Semaine | Lundi | Mercredi | Vendredi |
| --- | --- | --- | --- |
| 1 | `bain-d-hiver-leman` | `choc-thermique-eau-froide` | `bise-leman` |
| 2 | `afterdrop-se-rechauffer` | `lacs-qui-fument-brouillard-evaporation` | `materiel-bain-d-hiver` |
| 3 | `bain-d-hiver-qui-doit-demander-avis-medical` | `lacs-les-plus-doux-en-hiver` | `saunas-bord-du-leman` |
| 4 | `bienfaits-bain-froid` | `gel-des-lacs-suisses-seegfroerni` | `bains-du-nouvel-an-suisse` |

Si la mise en route a lieu après le 1er janvier, le carrousel des bains du Nouvel An est remplacé par le prochain article d'hiver publié. Après 4 semaines, la file continue avec les articles du blog selon leur date de publication, en alternant les piliers.

## Légendes et voix

- On **tutoie**, on donne **le chiffre d'abord**, avec un brin d'humour et jamais d'alarme.
- **Première ligne** : le fait. Par exemple « 7,5 °C à Vidy ce matin ».
- **Corps** : deux phrases reprises du résumé de l'article, sans rien ajouter.
- **Fin** : « Tout l'article (et ses sources) : lien en bio ».
- **Hashtags** : 4 à 6, toujours dans les mêmes familles :
  - lieu (`#lacleman`) ;
  - activité (`#baignade`, `#bainfroid`) ;
  - pays (`#suisse`) ;
  - marque (`#monlac`).

## Règles à ne jamais enfreindre

- **Aucun fait** qui ne soit pas déjà sur le site avec sa source. **Aucun conseil de santé** sans source officielle.
- **Températures** : toujours « eau à 70 cm, modèle Alplakes », jamais présentées comme une mesure prise à la plage.
- **Aucune promesse de sécurité** : « le lac a toujours le dernier mot ».
- **Pas de visage**, pas de photo d'inconnus, pas de musique sous droits.
- **Images** : uniquement les illustrations existantes (`blog/img/ia/`). Jamais de nouvelle génération payante sans l'accord de l'éditeur (voir `CLAUDE.md`).
- **Pas d'achat d'abonnés**, pas de concours « tague trois amis », pas de publicité payée sans décision de l'éditeur.

## Mesure

**Le chiffre qui compte** : les visites sur monlac.ch venues d'Instagram et de TikTok, dans **Cloudflare Web Analytics** (sites référents).

| Quand | Ce qu'on regarde | Décision |
| --- | --- | --- |
| Après 4 semaines | Visites venues des réseaux, carrousels les plus enregistrés | Garder les 2 piliers qui amènent le plus de visites |
| Après 3 mois | Même chose, réseau par réseau | Arrêter un réseau qui n'amène presque rien ; décider d'un compte en allemand |
| Début juin | Effet de la story d'été | Passer à deux stories par jour si l'audience suit |

Aucun objectif chiffré n'est fixé d'avance, faute d'historique. Les premiers seuils seront posés sur les vrais chiffres après 4 semaines.

## L'outil : `scripts/social.mjs`

```bash
node scripts/social.mjs eau                # story du jour → social/out/AAAA-MM-JJ-eau.png + .txt
node scripts/social.mjs carrousel <slug>   # carrousel d'article → social/out/<slug>-1..N.png + <slug>.txt
```

- Le rendu passe par le Chromium de Playwright (déjà installé dans les sessions cloud).
- Le dossier `social/out/` n'est pas versionné.
- La story montre 8 plages sur 6 lacs : Pâquis, Vidy, Vevey, Neuchâtel, Bienne, Zurich Mythenquai, Lucerne et Lugano. Pour changer la liste, modifier `VITRINE` dans le script.

## WoopSocial : ce qu'on sait (à revérifier au branchement)

- **Connecteur pour IA** : un serveur MCP permet à un agent IA de publier ou de programmer sur Instagram, TikTok et d'autres réseaux (https://github.com/WoopSocial/mcp).
- **API et automatisations** : une API classique, et une intégration avec Make et Zapier.
- **Prix** : un site d'avis, pas la page officielle, donne gratuit, Pro à 19 $ par mois et Business à 49 $. Il n'est pas confirmé que l'API soit incluse dans l'offre gratuite.

## Historique

- 15 décembre 2026 :
  - stratégie écrite ;
  - générateur de visuels créé ;
  - premier lot de 12 carrousels et de la story produit (envoyé en zip) ;
  - WoopSocial choisi comme outil de publication.
