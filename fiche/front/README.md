# Fiche technique — front (Identité + Grimoire)

Branche `fiche-front`. **Rien n'est en ligne** : ces fichiers ne sont chargés par aucune page du forum.

## Fichiers
- `fiche.js` : script autonome (aucune dépendance). Se monte dans `<div id="rv-fiche"></div>`.
- `fiche.css` : styles, tous préfixés `.rvf` (n'affecte pas le reste du forum).
- `img/gallions.png`, `demo/catalogue.json` (copie du catalogue du serveur, pour la démo).
- `demo.html` : page d'essai en **mode démo** (Hermione Granger, 3e année, 640 G, 4 sorts appris). Aucun appel réseau.
  Lancer : `cd fiche/front && python3 -m http.server 8765` puis ouvrir `http://localhost:8765/demo.html`.

## Configuration
```html
<div id="rv-fiche"></div>
<script>window.RV_FICHE = { api: "https://revelio-fiche.w58v9gr74s.workers.dev", uid: 3, demo: false };</script>
<script src=".../fiche.js"></script>
```
`demo: true` (ou `?demo=1`) = données d'exemple. `uid` = fiche à afficher (par défaut : celle du jeton).
Le jeton de session est gardé dans `localStorage` (`rv_fiche_jeton`).

## Contrat d'appels (serveur Worker + D1)
| Appel | Usage dans le front |
|---|---|
| `POST /connexion` | écran de connexion (mot de passe de fiche ou code de liaison) → `{jeton}` |
| `GET /moi` | identifie le membre connecté (`uid`) |
| `GET /fiche?uid=N` | tout l'affichage : identité, `grimoire[]` (catalogue + état de chaque sort), `bourse {points, depense, solde}`, `annee`, `acces` |
| `POST /achat {type:"sort", id, qte:1}` | un appel par sort de la sélection, séquentiel ; puis relecture de `/fiche`. Débit immédiat côté serveur ; une erreur arrête la file et est affichée |

Origine autorisée côté serveur : `https://reveliorpg.forumactif.com` uniquement → le front doit être servi
depuis une page du forum (script jsDelivr épinglé dans `overall_header`, avec l'accord de Rhodes).

## Ce que le front attend de `/fiche` (et qui manque encore)
- `grimoire[].court` / `long` : descriptions courte et longue — **ajoutées dans `src/catalogue.json`** sur cette branche
  (109 reprises du guide « Sorts et sortilèges », 49 brouillons marqués `brouillon: true` à relire, 4 sans texte).
- `traits[]`, `faceclaim`, `citation`, `resume`, `motivation`, `karma` (`heroique|bon|neutre|mauvais|chaotique`) : affichés
  seulement s'ils existent dans la fiche ; sinon la zone est omise.
- Seuils de gallions par année (« gallions gagnés ») : absents de l'API, la frise n'affiche que l'année en cours et le total.
- Sorts sans `annee_min` (10 sorts d'événement) : étiquette « ÉVÉNEMENT », non achetables.
- Écusson/couleur de maison : lus dans `img/ecussons/` du dépôt (chemins à confirmer pour la page réelle).

## Décisions encore ouvertes
Prix réels des sorts (60 → 300 G = exemple), règle des sorts pour les factions (serveur : `ANNEE_SANS_CURSUS=7`),
création de la balise `[sort=Nom|Famille|Année]…[/sort]` dans l'ACP (non faite), pages Inventaire / Baguette / Boutique.
