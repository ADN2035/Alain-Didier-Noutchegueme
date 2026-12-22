# Site d'Alain Didier Noutchegueme

Le code de mon site personnel : https://adn2035.github.io/Alain-Didier-Noutchegueme/

J'y présente ma recherche en géométrie spectrale, mon travail de consultant en IA, deux outils que j'ai construits (Carnet et Nkap) et mes chroniques.

C'est un site statique, fait avec [Astro](https://astro.build) et Tailwind CSS, et publié par GitHub Pages.

## Le lancer chez soi

Il faut Node.js 22.12 ou plus.

| Commande | Effet |
| :--- | :--- |
| `npm install` | installe les dépendances |
| `npm run dev` | ouvre le site sur `http://localhost:4321/Alain-Didier-Noutchegueme/` |
| `npm run build` | compile le site dans `dist/` |
| `npm run preview` | montre le site compilé |

## Où se trouvent les choses

- `src/pages/` : les pages. Chaque fichier devient une adresse du site.
- `src/data/anciennes-adresses.mjs` : les adresses du blog, qui a déménagé sur [Guèyordim](https://adn2035.github.io/gueyordim/).
- `src/data/chroniques.ts` : la liste des chroniques.
- `src/layouts/Layout.astro` : le menu, le pied de page et les métadonnées.
- `public/` : les PDF et les images.

## Ajouter une chronique

1. Déposer le PDF dans `public/`, par exemple `public/marcheur.pdf`. Réduire la photo avant de compiler le LaTeX, sinon le fichier pèse plus de 10 Mo.
2. Fabriquer les images de ses pages (sur Mac) : `osascript -l JavaScript scripts/apercus.js marcheur`
3. Ajouter la chronique en tête de `src/data/chroniques.ts`, avec une `adresse` courte (elle ne doit plus changer une fois partagée). La page Chroniques, la page de la chronique et l'accueil suivent tout seuls.

## Deux pièges

- Les liens internes et les images s'écrivent avec le préfixe `/Alain-Didier-Noutchegueme/`. Sans lui, ils marchent parfois en local et donnent une erreur 404 en ligne.
- Le serveur respecte la casse des noms de fichiers : `Photo.jpg` et `photo.jpg` sont deux fichiers différents.

Un envoi sur `main` publie le site.
