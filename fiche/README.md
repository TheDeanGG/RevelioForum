# Fiche technique de Revelio : serveur

Cloudflare Worker + base D1. Portage de l'API `revelio-api` du banc d'essai, adaptée aux décisions suivantes :
gallions = points natifs de Forumactif (crédités automatiquement), une fiche par compte du forum, pas d'atouts ni de faiblesses, « gallions » au lieu de « mornilles ».

## Principe

- **Gallions gagnés** : le serveur relit lui-même la ligne « Gallions » du profil `/uN`. Le navigateur du membre ne transmet jamais de chiffre.
- **Registre** : seuls les mouvements faits par la fiche y sont inscrits (achats, corrections du staff). **Bourse = points du profil + registre.** Rien n'est écrit dans Forumactif, et l'année ne recule jamais quand on achète.
- **Débit immédiat et atomique** : l'achat (débit + sort ou objet + journal) est une transaction D1 ; la dépense n'est inscrite que si la bourse la couvre. Doubles clics et onglets multiples ne dépensent jamais deux fois. Les points sont relus juste avant chaque achat ; forum injoignable = achat refusé.
- **Mot de passe de la fiche** (règlement 5.5), connexion par pseudo ou numéro de membre. Deux façons de l'obtenir :
  1. **Seul** : le membre demande un code `REVELIO-XXXX-XXXX`, le colle dans un champ de son profil, puis choisit son mot de passe. Même chemin s'il l'oublie. Sa fiche est créée à ce moment, avec l'année de son profil.
  2. **Par le staff** : création de la fiche avec un mot de passe temporaire, à changer à la première connexion (comme dans le banc d'essai). Le staff peut aussi en régénérer un.

## Routes

**Public**
| Route | Rôle |
|---|---|
| `GET /catalogue` | sorts et objets |
| `GET /bourse?uid=N` | `{ points, depense, solde }` |
| `GET /fiche?uid=N` | fiche ; le détail dépend de l'accès : propriétaire et staff (tout), allié (identité + sorts maîtrisés), autres (refusé, ou comme un allié si `FICHE_PUBLIQUE=1`) |
| `POST /liaison/code` `{ uid }` | code à coller dans le profil (30 min, 5 par jour) |
| `POST /liaison/valider` `{ uid, mot_de_passe }` | vérifie le code sur le profil, fixe le mot de passe, ouvre une session |
| `POST /connexion` `{ pseudo \| uid, mot_de_passe }` | session de 30 jours (10 échecs par jour au plus) |
| `POST /deconnexion` | |

**Membre connecté** (`Authorization: Bearer <jeton>`)
| Route | Rôle |
|---|---|
| `GET /moi` | `{ uid, pseudo, staff, temporaire }` |
| `POST /mot-de-passe` `{ actuel, nouveau }` | 10 caractères minimum |
| `POST /achat` `{ type: 'sort'\|'objet', id, qte }` | débit immédiat |

**Staff** (uid listés dans `STAFF_UIDS`)
| Route | Rôle |
|---|---|
| `GET /admin/fiches?q=&filtre=toutes\|actives\|archivees\|supprimees` | liste |
| `POST /admin/fiches` `{ uid, pseudo, prenom, nom, … , gallions_depart, allies }` | création (+ mot de passe temporaire si le membre n'a pas de compte) |
| `GET / PUT / DELETE /admin/fiches/:uid` | voir, tout modifier (diff dans l'historique), supprimer (récupérable) |
| `POST /admin/fiches/:uid/archiver \| restaurer \| recuperer` | |
| `POST /admin/fiches/:uid/registre` `{ type: gain\|depense\|correction, montant, motif }` | bourse jamais négative |
| `POST /admin/fiches/:uid/sorts` `{ sort, forcer }` · `DELETE …/sorts/:sort` | accorder, forcer, retirer |
| `POST /admin/fiches/:uid/objets` `{ objet, qte, source }` · `DELETE …/objets/:objet?qte=` | |
| `POST /admin/fiches/:uid/evenements` `{ nom }` | un événement portant le nom d'un sort « É » le débloque |
| `POST /admin/fiches/:uid/mot-de-passe` | nouveau mot de passe temporaire |
| `GET /admin/fiches/:uid/historique` · `GET /admin/journal` | |

Champs d'une fiche : `prenom, nom, alias, age, groupe, sang, fonction, annee (0 = hors cursus), karma, allegeance, origine, motivation, resume, citation, patronus, baguette_bois, baguette_coeur, baguette_longueur, baguette_style, baguette_variante, baguette_souplesse, baguette_choisie (0/1), avatar_url`.

Choix de baguette : `POST /moi/baguette {bois, coeur, style, variante, souplesse, longueur (pouces)}`, une seule fois par fiche (409 ensuite) ; l'écran de la fiche l'impose à la première connexion des non-staff. Le staff peut corriger les champs ou rouvrir le choix avec `PUT /admin/fiches/:uid {baguette_choisie: 0}`. Les colonnes sont ajoutées automatiquement aux bases existantes.

## Catalogue (`src/catalogue.json`)

162 sorts tirés de *sorts-par-annee* (proposition v1) : 152 par année au prix d'exemple 60 G (1re) → 300 G (7e), 7 « É » (seulement par le staff), 3 interdits. Objets : 3 exemples (`"exemple": true`) à remplacer. Un objet avec `"prix": null` peut être offert par le staff mais pas acheté. Modifier le fichier et pousser suffit : Cloudflare redéploie.

## Réglages (wrangler.toml)

`LIBELLE_POINTS` (« Gallions », à confirmer sur /u2), `LIBELLE_ANNEE`, `LIBELLE_CODE` (champ où coller le code ; vide = n'importe quel champ du profil), `ANNEE_SANS_CURSUS` (hypothèse : 7), `STAFF_UIDS` (à remplir), `FICHE_PUBLIQUE`.

## Pas encore porté du banc d'essai

- Édition du catalogue depuis l'interface (ici : le fichier JSON).
- Sorts de lignée et sorts offerts à la création : prévus dans l'état des sorts (`lignee`, `par_defaut`), aucun sort ne les porte encore.
- Demandes de mot de passe oublié traitées par le staff : remplacées par la liaison par code.

## Mise en route

1. FAIT (2026-12-06) : Worker `revelio-fiche` créé dans Cloudflare (Workers Builds, dépôt `RevelioForum`, **branche de production `fiche-serveur`**, **Root directory `/fiche`**, commande `npx wrangler deploy`). Un push sur la branche redéploie. La base D1 est créée automatiquement, les tables au premier appel.
2. Remplir `STAFF_UIDS`. Vérifier que la ligne des points est visible des invités sur `/uN`.
3. Conseillé : couper les **dons de points** entre membres dans l'ACP.

## Tests

`npm test` (Node 22+, base SQLite locale qui imite D1) : 19 scénarios.

## Nouvelle fiche (`site/nouvelle/`)

Version de test, servie par le Worker à l'adresse `/nouvelle/`. L'ancienne fiche (`front/`) n'est pas touchée.

- `pont.js` relie la page au serveur : connexion, lecture des fiches, écritures. Sans lui, les autres scripts tournent en démonstration dans le navigateur.
- `STAFF_SEUL` en haut de `pont.js` ferme la page aux joueurs. Le mettre à `false` ouvre la fiche à tous.
- Les images (90 Mo) restent sur cette branche. Ne pas les mettre sur `main` : jsDelivr refuse les paquets de plus de 50 Mo et sert le CSS et le JS du forum.
- `src/objets-v53.json` et `src/patronus-v53.json` : objets et Patronus de la nouvelle fiche. Les objets sont à `vente: false`, seuls les membres du staff peuvent les acheter tant que les prix ne sont pas validés.
