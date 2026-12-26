# Matière Sonore

Consignes pour tout agent de code, quel que soit l'outil. `CLAUDE.md` ne fait qu'importer ce fichier : ne rien y écrire d'autre.

## Le projet

Blog et labo personnels de Marc Charton, musicien et formateur : théorie, piano, découvertes, réflexions.
Site public. Lecteur curieux et autonome, débutant ou confirmé, qui veut comprendre en profondeur.
L'accueil plonge directement dans les contenus : un mur de tous les schémas, instruments et titres, Blog et Labo mélangés. Pas de landing page marketing.
Le dépôt est la mémoire du projet : rien ne doit dépendre de la mémoire auto ni d'un poste.
Le pourquoi éditorial vit hors du dépôt, dans le dossier Drive du projet (voir « Où trouver quoi »).

## Stack et commandes

- Next.js (App Router), TypeScript, Tailwind CSS, en ligne sur https://website-matieresonore.vercel.app, production sur `main`
- Dépôt : https://github.com/Website-Industry/website-matieresonore
- `npm install`, `npm run dev`, `npm run build`, `npm run start`

## Structure

- `app/page.tsx` : accueil, le titre puis le mur (`components/Mur.tsx`, ordre des tuiles dans `lib/mur.ts`)
- `app/blog/page.tsx`, `app/labo/page.tsx` : les deux listes
- `public/vignettes/` et `lib/vignettes.json` : les images du mur, générées par `npm run vignettes`, jamais modifiées à la main. À relancer dans la même PR quand une page est ajoutée ou qu'un de ses visuels change (mode d'emploi en tête de `scripts/vignettes.mjs`). Pour qu'un schéma ou un instrument aille sur le mur, lui donner un `id` et `data-vignette` (ou `vignette="identifiant"` sur une `Carte`) : la tuile ouvre la page à cet endroit Sans vignette, une page apparaît sur le mur par son titre
- `app/blog/<slug>/page.tsx`, `app/labo/<slug>/page.tsx` : une page TSX par contenu
- `lib/registre.ts` : registre unique et typé de toutes les pages (slug, type, titre, date, extrait, tags), seule source des listes et des métadonnées
- Blog et Labo ne se distinguent que sur le plan éditorial. Une page à la fois blog et labo vit sous un seul préfixe et apparaît dans les deux listes

## Conventions

- Français partout : UI, commits, commentaires
- Commits conventionnels en français, tous les préfixes classiques (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`…), plus `content:` pour les publications
- Une feature, une branche, une PR. Branche et PR nommées clairement d'après la feature (par exemple `feat/accueil-ondes`, PR « feat: cercles concentriques animés sur l'accueil »), jamais un nom généré
- Une fois une PR mergée, sa branche est terminée : tout nouveau travail part d'une nouvelle branche créée depuis `main` à jour, jamais d'un push sur une branche déjà mergée
- En fin de travail sur une feature, ouvrir la PR (ou rappeler à Marc de le faire) et vérifier qu'elle contient bien tous les commits
- MVP d'abord : on ne complexifie que si un vrai besoin l'exige
- Terrain d'apprentissage Claude Code : avant chaque action importante, expliquer ce qui va être fait et pourquoi
- Une session de travail donne un nouveau fichier dans `journal/`, quand Marc le demande
- Source unique : une information vit à un seul endroit. Le technique dans le dépôt, le pourquoi éditorial dans le dossier Drive du projet, vers lequel on pointe sans recopier

## Skills

- Une skill par dossier, à plat : `.claude/skills/<nom>/SKILL.md`
- Skills de tiers : préfixées `vendor-` et jamais modifiées

## Interdits

- Installer des dépendances lourdes sans demander
- Créer des fichiers de config complexes sans expliquer pourquoi
- Sur-architecturer : simple et lisible avant tout
- Inventer du faux contenu : toujours un placeholder explicite à la place
- Mentionner Ghost-Note sur le site ailleurs que dans l'à propos
- Pousser sur `main` ce qui ne compile pas : `main` part en production
- Le tiret long (U+2014) dans les textes du site

## Où trouver quoi

Le chargement automatique des règles est propre à Claude Code, et n'existe pas partout (les fils de projet cloud l'ignorent) : si une règle n'est pas en contexte, la lire avant de modifier les chemins indiqués.

- `.claude/rules/identite-visuelle.md` : chargée en travaillant sur `app/**/*.{css,tsx}` ou `components/**/*.tsx`. À lire avant toute modification visuelle
- `.claude/rules/blog.md` : chargée en travaillant sur `app/blog/**`. À lire avant de créer ou modifier une page du Blog
- `.claude/rules/labo.md` : chargée en travaillant sur `app/labo/**`. À lire avant de créer ou modifier une page du Labo
- `.claude/settings.json` : permissions de Claude Code, chargées au démarrage. À lire pour savoir ce qui est autorisé ou refusé
- `journal/` : historique et apprentissage. À ne lire que sur demande
- Issues GitHub du dépôt : seul endroit du reste à faire (labels `fonctionnalité`, `amélioration`, `bug`, `idée`, `article`). À lire avant de proposer la suite ; jamais de liste de tâches dans un fichier du dépôt
- Dossier Drive du projet (privé, connecteur Google Drive) : le pourquoi éditorial et les briefs. Lire `contexte-matiere-sonore.md` en début de session ; briefs de session dans `briefs/`, nommés `brief-AAAA-MM-JJ.md` ; brouillons d'articles dans `fiches/`, maquettes HTML dans `prototypes/`
- Trouver ce dossier : son identifiant est dans la variable d'environnement `MATIERE_SONORE_DRIVE_FOLDER_ID`, jamais versionnée. Absente ou Drive inaccessible : demander à Marc, ne rien deviner
