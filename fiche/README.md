# Fiche technique de Revelio : serveur des achats

Petit service (Cloudflare Worker + base D1) qui gère la bourse et la boutique de la fiche technique.

## Principe

- **Gallions gagnés** : ce sont les points natifs de Forumactif. Forumactif les crédite tout seul ; le serveur les **relit lui-même** sur `/uN` (ligne « Gallions » du profil). Le navigateur du membre ne transmet jamais de chiffre.
- **Dépenses** : la base D1 enregistre chaque achat (qui, quoi, prix, date). Rien n'est écrit dans Forumactif.
- **Bourse = points du profil − total des achats.** L'année reste celle du profil : acheter ne fait jamais reculer.
- **Débit immédiat et sûr** : l'achat est inscrit en une seule requête SQL, seulement si la bourse couvre le prix (et si un sort n'est pas déjà possédé). Doubles clics et onglets multiples ne peuvent pas dépenser deux fois. Les points sont relus sur le forum juste avant chaque achat ; si le forum ne répond pas, l'achat est refusé.
- **Qui achète** : à la première visite, le membre demande un code (`REVELIO-XXXX-XXXX`), le colle dans un champ de son profil, puis choisit le mot de passe de sa fiche (règlement, art. 5.5). Le serveur vérifie le code sur `/uN` (dans les champs du profil, pas dans la signature). Même chemin si le mot de passe est oublié.

## Routes

| Route | Rôle |
|---|---|
| `GET /catalogue` | articles en vente (`src/catalogue.json`) |
| `GET /bourse?uid=N` | `{ points, depense, bourse, annee }` |
| `GET /inventaire?uid=N` | achats du membre |
| `POST /liaison/code` `{ uid }` | code à coller dans le profil (valable 30 min, 5 par jour) |
| `POST /liaison/valider` `{ uid, mot_de_passe }` | vérifie le code sur le profil, fixe le mot de passe, ouvre une session |
| `POST /connexion` `{ uid, mot_de_passe }` | ouvre une session (30 jours ; 10 échecs par jour au plus) |
| `POST /deconnexion` | ferme la session |
| `POST /achat` `{ article }` | débit immédiat (en-tête `Authorization: Bearer <jeton>`) |

## Catalogue

`src/catalogue.json` : 152 sorts tirés de *sorts-par-annee* (proposition v1, années à valider), au prix d'exemple 60 G (1re) → 300 G (7e), plus 3 articles d'exemple (`"exemple": true`) à remplacer. Un article `"unique": true` ne s'achète qu'une fois. Modifier ce fichier puis pousser suffit : Cloudflare redéploie.

## Réglages (wrangler.toml)

- `LIBELLE_POINTS` : libellé de la ligne des points sur le profil (`Gallions` à confirmer sur /u2).
- `LIBELLE_ANNEE` : `Année scolaire`.
- `LIBELLE_CODE` : champ du profil où coller le code (vide = n'importe quel champ du profil).
- `ANNEE_SANS_CURSUS` : année retenue pour les personnages de faction (hypothèse : 7).

## Mise en route (pas encore faite)

1. Cloudflare > Workers & Pages > Create > Import a repository : `RevelioForum`, **Root directory `fiche`**, commande `npx wrangler deploy`. La base D1 est créée automatiquement, les tables au premier appel.
2. Vérifier sur le forum que la ligne des points est visible des invités sur `/uN`.
3. Conseillé : couper les **dons de points** entre membres dans l'ACP.

## Tests

`npm test` (Node 22+, base SQLite locale qui imite D1).
