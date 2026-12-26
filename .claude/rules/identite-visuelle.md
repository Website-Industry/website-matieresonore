---
paths:
  - "app/**/*.{css,tsx}"
  - "components/**/*.tsx"
---

# Identité visuelle

## Concept

Matière Sonore = l'eau comme matière physique, milieu d'immersion totale.
Pas de culture marine, pas d'ambiance bord de mer. La physique de l'eau :
ondes, propagation, cercles concentriques, transparence, profondeur.
Le bleu justifie la couleur. Les ondes SVG justifient les formes.
"Plongeons dans la musique" = l'invitation à entrer dans ce milieu.

## Textes de référence

- Titre principal : "Plongeons dans la musique."
- Tagline : "Ressentir ce qu'on comprend. Comprendre ce qu'on ressent."
- Sous-titre de position : "Un carnet d'immersions sonores par Marc Charton"

## Ambiance et typographie

- Light mode, fond crème chaud
- Gabarito partout, titres et texte (décision du 26/12/2026 : Syne était trop large). Titres en 700 et 800, texte en 400 et 500, 600 pour insister
- Passer par `--font-titres` et `--font-texte`, jamais par le nom de la police : elle se change dans `app/layout.tsx` et `app/globals.css`
- Accueil : le titre, puis un mur en mosaïque serrée, bord à bord, sans séparer le Blog et le Labo (décision du 26/12/2026). La couleur de l'espace se lit sur les tuiles de titre et sur le titre au survol. Les listes classiques vivent dans `/blog` et `/labo`
- Au survol d'une tuile : elle grossit, les autres s'effacent, le titre de sa page apparaît. Au clic, la page s'ouvre
- En-tête collant sur toutes les pages : marque en cercles concentriques et nom à gauche, liens Blog et Labo à droite soulignés à la couleur de leur type

## Palette

- `--bg-base` : #f7f4ef (fond crème chaud, jamais blanc pur)
- `--bg-card` : #ffffff (cartes, contraste sur le crème)
- `--bg-dark` : #0d1a2e (sections sombres éventuelles, blocs de code)
- `--text-primary` : #0d1a2e
- `--text-muted` : #556677
- `--accent-blue` : #0096c7 (bleu électrique, couleur signature globale)
- `--accent-purple` : #7b2fff (violet, accent secondaire)
- `--line` : rgba(13, 26, 46, 0.1) (filets et bordures discrètes)

## Accents par type

- Blog : `--accent-blog` #f2601e et `--accent-blog-ink` #c2410c
- Labo : `--accent-labo` #1fb866 et `--accent-labo-ink` #0f7a43
- Les tons `-ink` servent au petit texte, les tons vifs aux surfaces, bordures et grands titres
- Exception : sur fond sombre, le petit texte prend le ton vif, car le ton `-ink` n'y est pas assez lisible
- Tags : contour en ton vif, texte en ton `-ink`, jamais de texte blanc sur un ton vif

## Motifs

- Ondes SVG en arrière-plan, motif physique récurrent : hero, thumbnails de cards
- Cercles concentriques : ils évoquent la propagation d'une onde dans l'eau, pas la décoration

## Règles

- Le bleu est la couleur signature : liens, tags actifs, ondes, highlights
- Le violet vient jouer avec le bleu, jamais seul en dominante
- Cartes toujours fond blanc sur fond crème, jamais d'alternance dans une grille
- Le blanc peut apparaître en interaction : retournement de carte au clic
- Toujours le style Matière Sonore : une maquette ou une page proposée (HTML d'un projet Claude, cheat sheet, page externe) apporte son contenu et son comportement, jamais son style. Palette, typographies et cartes sont celles de ce fichier, sur le Blog comme dans le Labo

## Sections sombres : les parties pratiques

Une page peut alterner fond crème et bande sombre. La bande sombre signale la partie où l'on manipule : module interactif, instrument, jeu, exercice.

- Fond `--bg-dark` (#0d1a2e), en bande pleine largeur qui touche les bords de l'écran, contenu centré comme le reste de la page
- Réservée aux parties pratiques, pas à la décoration : une ou deux bandes par page au plus, le texte d'explication reste sur le crème
- Texte clair (#e8eaf0, secondaire #b0b4c0) ; bleu et violet passent à leurs tons lumineux (#33b5e0, #a77bff), le petit texte prend le ton vif (voir Accents par type)
- Boutons et contrôles pensés pour le sombre : bouton principal plein en bleu lumineux, boutons secondaires en contour
- Le blanc et le crème n'y apparaissent que comme matière de l'objet manipulé (touches de clavier, cartes qu'on retourne)
- Espacement généreux au-dessus et en dessous, pour que la bande se lise comme un objet à part
- Exemple de référence : le prototype « Une gamme, c'est une formule » (décision du 17/12/2026)

## Mode sombre (à venir)

Pas encore en place. Piste validée par Marc, tirée de la maquette de la page Intervalles, à adapter aux accents du site le moment venu :

- Fond `#111317`, cartes `#1c1f26`, cartes au survol `#22262f`, fond de zone dépliée `#161820`
- Texte `#e8eaf0`, texte secondaire `#b0b4c0`, texte discret `#7a7e8a`
- Bordures `#2a2d36`
