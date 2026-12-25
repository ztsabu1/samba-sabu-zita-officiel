# Portfolio de Zita SAMBA SABU — Ingénierie IA & Data Science

Portfolio statique en français et en anglais, sans framework ni étape de compilation. Les styles et les interactions sont partagés par les pages HTML.

## Structure

```text
portfolio-zita/
├── index.html          # Page d’accueil par défaut
├── accueil.html        # Accueil
├── About.html          # À propos
├── projets.html        # Projets et mini-jeux
├── competences.html    # Compétences
├── parcours.html       # Parcours
├── services.html       # Services
├── actualite.html      # Actualités
├── contact.html        # Contact
├── css/
│   └── style.css       # Feuille de style partagée
├── js/
│   └── site.js         # Navigation et fonctionnalités partagées
└── README.md
```

Ouvrir `index.html` ou `accueil.html`, puis utiliser la navigation pour passer d’une page à l’autre. Le site peut aussi être servi tel quel par GitHub Pages, Netlify, Vercel ou un autre hébergeur statique.

## Styles

Le projet d’origine utilise du CSS classique, et non Tailwind CSS. Les règles de son bloc `<style>` ont été déplacées dans `css/style.css` sans changer les couleurs, la mise en page, les animations ni les points de rupture. Les règles du mini-jeu de mémoire sont également définies dans cette feuille de style.

Les commentaires de `css/style.css` repèrent les thèmes, les composants et les styles adaptatifs. Des styles ponctuels présents dans le HTML et les éléments générés par JavaScript sont conservés afin de préserver le rendu initial.

## Pages et navigation

Les huit rubriques ont chacune une adresse HTML dédiée. Elles partagent la même structure et le même contenu de site afin de conserver les interactions et le rendu de la version d’origine. `js/site.js` détermine la rubrique à afficher selon le nom du fichier ouvert. Les anciens liens avec un fragment (`#accueil`, `#projets`, etc.) restent pris en charge.

Pour ajouter ou renommer une page, mettre à jour les liens de navigation et l’objet `PAGE_FILES` dans `js/site.js`.

## Fonctionnalités

- Huit rubriques : accueil, à propos, projets, compétences, parcours, services, actualité et contact.
- Thèmes clair, sombre, émeraude, rose, océan, onyx et fuchsia, mémorisés dans le navigateur.
- Interface en français et en anglais.
- Démonstration interactive de k-means, projets filtrables et cinq mini-jeux.
- Animations de fond, bannières illustrées et effets adaptés aux préférences de réduction des mouvements.
- Formulaires ouvrant le logiciel de messagerie via `mailto:` ; aucun serveur n’est requis.
- Polices Google Fonts (Bricolage Grotesque et Instrument Sans), avec des polices de secours.

## Personnalisation

- Modifier les contenus et données dans `js/site.js` (`P`, `S`, `T`, `N`, `DICT`).
- Modifier les thèmes et composants dans `css/style.css`.
- Mettre à jour l’adresse `CONTACT` dans `js/site.js`.
- Adapter les liens LinkedIn et GitHub dans le script.

Les textes et coordonnées actuels sont des exemples à personnaliser.
