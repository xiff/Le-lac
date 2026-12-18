# Réseaux sociaux Mon Lac : principe, plan et choses à faire

Mis à jour le 18 décembre 2026. Stratégie détaillée (doc partagé) : https://claude.ai/artifact/DReeKT287D5GDLrC7amy5u

## Le principe

Instagram et TikTok ont **un seul but** : amener des baigneurs à ouvrir monlac.ch.

- **Le moteur** : la donnée que personne d'autre n'a. L'eau de chaque plage toutes les 3 h (modèle Alplakes, Eawag), publiée chaque matin en story « L'eau ce matin ».
- **Le complément** : 3 carrousels par semaine, tirés des articles du blog déjà vérifiés et sourcés (387 articles).
- **On ne publie pas en automatique au départ.** Claude prépare tout (`scripts/social.mjs`) et le dépose en **brouillon** dans WoopSocial ; l'éditeur relit et publie. L'automatique viendra seulement après quelques semaines sans correction (voir « Les deux phases »).
- **Un seul jeu d'images pour les deux réseaux** : les carrousels 1080 × 1350 passent tels quels en mode photo sur TikTok.

## Les deux phases

Publier en automatique dès le premier jour, sur des comptes neufs, est déconseillé : une erreur part en ligne sans que personne ne l'ait vue, les réseaux surveillent de près les comptes neufs qui publient par robot, et on n'a encore aucune idée de ce qui marche.

| | Phase 1 : brouillons relus | Phase 2 : publication programmée |
| --- | --- | --- |
| Quand | Les 4 premières semaines au moins | Seulement après accord explicite de l'éditeur |
| Claude | Génère les visuels et crée les posts en **brouillon** dans WoopSocial (TikTok : envoi dans la boîte de réception de l'appli, à finir à la main) | Crée les posts **programmés** à l'heure prévue |
| Éditeur | Relit, corrige si besoin, publie (environ 5 minutes par jour) | Jette un œil une fois par semaine |
| Pour passer à la suite | Deux semaines d'affilée sans correction de fond | — |

La story quotidienne « L'eau ce matin » reste en phase 1 plus longtemps si besoin : c'est elle qui porte des chiffres du jour.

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
  - [ ] Créer un compte WoopSocial **à part, au nom de contact@monlac.ch** (celui de contact@mamontagne.ch reste pour Ma Montagne).
  - [ ] Relier ce compte à Claude : dans les connecteurs de claude.ai, déconnecter WoopSocial puis le reconnecter en se connectant avec contact@monlac.ch. Le 18 décembre 2026, le connecteur était encore relié au compte Ma Montagne.
  - [ ] Y **connecter Instagram et TikTok** : c'est toi qui dois donner l'accès sur chaque réseau. Au 18 décembre, **aucun compte n'est encore connecté** dans WoopSocial.
- [ ] **Phase 1, chaque jour** : relire les brouillons, publier.

## Ce que Claude fait ensuite

- [ ] Vérifier que le connecteur WoopSocial est bien sur contact@monlac.ch avant tout envoi (sinon, ne rien créer).
- [ ] **Premier brouillon de test**, une fois Instagram et TikTok connectés, montré à l'éditeur.
- [ ] **Phase 1 : tâche planifiée quotidienne** (7 h, heure suisse) :
  1. Elle génère la story « L'eau ce matin » avec les données du jour.
  2. Elle génère le carrousel prévu ce jour-là (lundi, mercredi, vendredi).
  3. Elle les dépose dans WoopSocial **en brouillon** (jamais en publication directe).
  4. Elle notifie l'éditeur que les brouillons sont prêts, ou en cas d'échec.
- [ ] **Phase 2**, seulement sur accord de l'éditeur : la même tâche programme les posts au lieu de les laisser en brouillon.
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
- **Mention IA** : ces illustrations sont générées par IA. Chaque post coche l'option « contenu généré par IA » quand le réseau la propose (Instagram, TikTok) et la légende se termine par « Illustration générée par IA ».
- **Pas d'achat d'abonnés**, pas de concours « tague trois amis », pas de publicité payée sans décision de l'éditeur.

## Mesure

**Le chiffre qui compte** : les visites sur monlac.ch venues d'Instagram et de TikTok, dans **Cloudflare Web Analytics** (sites référents). Les navigateurs intégrés des applis cachent souvent la provenance : le lien en bio porte donc une marque par réseau (`monlac.ch/?utm_source=instagram`, `?utm_source=tiktok`), à vérifier dans Cloudflare dès la première semaine.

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

## WoopSocial : ce qu'on sait

- **Connecteur pour IA** : branché le 18 décembre 2026. Il permet de créer des posts en brouillon, de les programmer ou de les publier, et de lire les statistiques.
- **Brouillons** : un post peut être créé en brouillon. Sur TikTok, le mode « envoi dans la boîte de réception » laisse finir la publication dans l'appli.
- **API et automatisations** : une API classique, et une intégration avec Make et Zapier.
- **Prix** : un site d'avis, pas la page officielle, donne gratuit, Pro à 19 $ par mois et Business à 49 $. Il n'est pas confirmé que l'API soit incluse dans l'offre gratuite.

## Historique

- 15 décembre 2026 :
  - stratégie écrite ;
  - générateur de visuels créé ;
  - premier lot de 12 carrousels et de la story produit (envoyé en zip) ;
  - WoopSocial choisi comme outil de publication.
- 18 décembre 2026 : WoopSocial branché à Claude ; plan corrigé en deux phases (brouillons relus d'abord, automatique ensuite).
