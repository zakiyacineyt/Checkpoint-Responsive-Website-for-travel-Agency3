# Checkpoint: Pages Bootstrap

Fichiers créés:
- `index.html` — Page responsive pour un restaurant (Le Délice)
- `travel.html` — Page d'atterrissage pour une agence de voyage (Voyages Évasion)
- `styles.css` — Styles partagés et personnalisations
- `scripts.js` — Comportements JS (smooth scrolling, collapse navbar, scrollspy)

Comment tester localement:
1. Ouvrir `index.html` ou `travel.html` dans votre navigateur (double-clic) ou servir via un petit serveur (ex: `Live Server` dans VS Code).
2. Vérifier le logo et le favicon (dans `img/`), tester la navigation (collapse sur mobile), et le scrollspy en cliquant sur les liens internes.
3. Redimensionner la fenêtre ou utiliser les outils de dev pour tester les points de rupture.

Notes:
- Les images sont chargées via Unsplash (URLs) pour prototypage, mais j'ai ajouté des illustrations SVG originales dans `img/` (ex: `restaurant-hero.svg`, `travel-hero.svg`, `illustration-*.svg`).
  - Pour un site de production: téléchargez/convertissez les images photo en WebP, ajoutez `width`/`height` et servez via un CDN ou localement dans `img/`.
- Bootstrap 5 (CDN) et Font Awesome (CDN) sont inclus.

Modifications faciles:
- Remplacez les images par des locales si souhaité (mettre dans un dossier `img/` et modifier les `src`).
- Ajustez les couleurs dans `styles.css`.
