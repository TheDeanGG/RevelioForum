# Choixpeau IA de Revelio

Petit service (Cloudflare Worker) qui garde la clé Anthropic et répond au forum.

- **Membres** : le quiz `<div id="rv-quiz"></div>` garde ses 7 questions, puis ajoute une étape libre (« Qui es-tu, au fond ? » + étudiant ou non). Le Choixpeau IA lit le tout et rend un verdict **indicatif** dans sa voix (maison, et faction pour un non-étudiant). Si le service ne répond pas ou si la limite du jour est atteinte, le quiz classique prend le relais.
- **Staff** : sur une fiche de présentation, un encadré visible des admins et modérateurs seulement : « Consulter le Choixpeau » → scores par maison, faction, indices, points d'attention, puis le BBCode `RÉPARTITION DU CHOIXPEAU` prêt à coller (la cérémonie se joue ensuite pour le membre). C'est le staff qui tranche.
- **Tant que `window.RV_CHOIXPEAU_URL` n'est pas défini, rien ne change sur le forum.**

## Mise en route (une fois)

1. **Clé Anthropic** : sur https://console.anthropic.com, créer un compte, ajouter du crédit (5 $ minimum), régler un **plafond mensuel** (Settings > Limits), puis créer une clé d'API (Settings > API keys). Ne la colle nulle part ailleurs que dans l'étape 3.
2. **Cloudflare** : créer un compte gratuit sur https://dash.cloudflare.com.
3. **Déployer depuis GitHub (sans terminal)** : Compute > Workers & Pages > Create > Import a repository, choisir `RevelioForum`, branche `choixpeau-ia` (puis `main` après fusion), **Root directory : `choixpeau`**, commande de déploiement `npx wrangler deploy`. L'espace KV des compteurs est créé tout seul.
4. **Secrets** : dans le Worker > Settings > Variables and Secrets > Add, type **Secret** :
   - `ANTHROPIC_API_KEY` : la clé Anthropic ;
   - `STAFF_CODE` : un mot de passe pour le staff.
   Puis relancer un déploiement. L'adresse du Worker est du type `https://revelio-choixpeau.<compte>.workers.dev`.
   (Variante en ligne de commande : `npm install`, `npx wrangler login`, `npx wrangler secret put ANTHROPIC_API_KEY`, `npx wrangler secret put STAFF_CODE`, `npx wrangler deploy`.)
5. **Brancher le forum** : dans le template `overall_header`, avant le `<script>` de revelio.js :
   ```html
   <script>window.RV_CHOIXPEAU_URL = 'https://revelio-choixpeau.<compte>.workers.dev';</script>
   ```
   puis mettre à jour le hash jsDelivr de revelio.js et revelio.css.

## Réglages (wrangler.toml)

- `MODEL` : `claude-opus-5-5` (≈ 2-3 centimes par verdict) ou `claude-haiku-5-5` (≈ 20 fois moins cher).
- `LIMIT_MEMBER` (3/jour), `LIMIT_IP` (10/jour), `LIMIT_STAFF` (60/jour).
- Les prompts sont dans `src/prompts.js` (maisons, factions, voix du Choixpeau).

> Déploiement : Cloudflare Workers Builds, branche de production `choixpeau-ia`, Root directory `choixpeau`.
