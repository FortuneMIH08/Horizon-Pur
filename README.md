# HORIZON PUR — From Waste to Wealth

Horizon Pur est un prototype web de valorisation des déchets. Il aide à explorer des pistes de produits et de réemploi à partir d'une matière sélectionnée.

## Fonctionnalités du prototype
- Ajout d'une photo du déchet (JPG, PNG, WEBP, 5 Mo maximum).
- Sélection de la matière, de son état et d'une quantité indicative.
- Suggestions de pistes de valorisation issues d'une base de connaissances.
- Conseils de prudence et niveau de difficulté indicatif.

> Transparence : cette version ne reconnaît pas encore automatiquement la matière depuis la photo. L'utilisateur sélectionne la matière. La reconnaissance par IA devra être intégrée et évaluée séparément avant toute présentation comme fonctionnalité opérationnelle.

## Installation
1. Installer Node.js.
2. Dans le dossier du projet, exécuter `npm install`.
3. Copier `.env.example` vers `.env` (facultatif).
4. Exécuter `npm start`.
5. Ouvrir `http://localhost:3000`.

## Technologies
Node.js, Express, Multer, HTML, CSS et JavaScript.

## Sécurité et limites
Les suggestions sont des pistes générales, pas des instructions industrielles certifiées. Vérifier la composition, la contamination et l'état des matériaux. Ne pas découper, broyer, chauffer ou fondre des matériaux sans équipement, formation et installations adaptés.
