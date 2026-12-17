# Portfolio de Fitia

Site vitrine d'Ambinintsoa Fitia Rakotoarimalala, développeuse frontend junior. Une seule page, en français (`/`), anglais (`/en/`) et malgache (`/mg/`).

## Démarrer

Il faut [Node.js](https://nodejs.org) 22 ou plus récent.

```bash
npm install
npm run dev      # http://localhost:3000
```

Autres commandes : `npm run lint` vérifie le code, `npm run build` génère le site statique dans `out/`.

## Modifier le contenu

| Je veux changer… | Fichier |
| --- | --- |
| Les textes | `src/content/fr.ts`, `en.ts`, `mg.ts` |
| Les liens, les projets, les technologies | `src/content/site.ts` |
| Les couleurs et les polices | `src/app/globals.css` (bloc `@theme`) |

**Ajouter une capture.** Dépose l'image dans `public/images/` (1600 px de large, en WebP), puis ajoute-la au projet dans `site.ts` avec ses dimensions : `image: { src: "/images/mon-projet.webp", width: 1600, height: 800 }`. Sans capture, le nom du projet s'affiche à la place.

**Ajouter le CV.** Dépose `cv-fitia.pdf` dans `public/`, puis écris `cv: "/cv-fitia.pdf"` dans `site.ts`. Le bouton apparaît tout seul.

**Ajouter un défi technique.** Remplis `challenge` pour le projet dans les trois fichiers de langue.

**Masquer un projet.** Passe `published` à `false` dans `site.ts`.

**Ajouter un projet.** Ajoute son identifiant à `ProjectId` dans `types.ts`, sa fiche dans `site.ts` et ses textes dans les trois langues. TypeScript signale ce qui manque.

## Comprendre le code

```
src/
  app/            pages, métadonnées, sitemap, page 404
  content/        tous les textes et les données
  components/
    layout/       en-tête, pied de page, défilement, langues
    sections/     une section de la page par fichier
    ui/           fil lumineux, curseur, boutons, textes animés
  lib/            GSAP, langues, métadonnées
```

- **La règle des 100vh** : sur ordinateur, chaque section tient dans un écran. La variante `fit:` s'active à partir de 901 × 600 px, et les tailles utilisent `--u` (`globals.css`), qui diminue quand la fenêtre est basse. Sur mobile, les sections gardent leur hauteur naturelle.
- **Le fil** (`ui/Thread.tsx`) : relève la position des repères `ThreadMarker`, construit une courbe SVG qui les relie, puis en dessine une partie selon le défilement (`stroke-dashoffset`).
- **Les icônes** (`content/tech.ts`) : chaque nom de technologie est associé à son logo, issu de Simple Icons. Pour en ajouter une, complète cette liste.
- **Les projets à l'horizontale** (`sections/Projects.tsx`) : ScrollTrigger fige la section (`pin`) et convertit le défilement vertical en déplacement horizontal.
- **Les boutons** (`ui/MagneticLink.tsx`) : deux ressorts de Motion suivent la position du curseur.
- **L'accessibilité** : les conditions de `lib/gsap.ts` coupent les animations si le visiteur a demandé moins de mouvement.

## Mettre en ligne

Le site est statique : Vercel, Netlify ou tout autre hébergeur convient.

1. Envoie le projet sur un dépôt GitHub.
2. Importe le dépôt dans Vercel.
3. Ajoute la variable `NEXT_PUBLIC_SITE_URL` avec l'adresse finale, par exemple `https://mon-domaine.com`, sans `/` à la fin. Elle sert au référencement et à l'image de partage.

Avant la mise en ligne :

- [ ] Accord d'AllForOne pour présenter Tikety, sinon `published: false`
- [ ] Relecture de la version malgache
- [ ] CV en PDF
"# portofolio" 
