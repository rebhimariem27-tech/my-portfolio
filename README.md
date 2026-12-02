# Jack — 3D Creator

Landing page portfolio 3D (React 19 + TypeScript + TanStack Start + Tailwind CSS v4 + Framer Motion + Lucide React).

## Prérequis

- Node.js 20+ (ou Bun 1.1+)

## Installation

```sh
npm install       # ou : bun install
```

## Lancer en développement

```sh
npm run dev       # ou : bun run dev
```

Puis ouvre l'URL affichée dans le terminal (par défaut http://localhost:8080).

## Scripts

| Script            | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | Serveur de développement (Vite) |
| `npm run build`   | Build de production             |
| `npm run preview` | Prévisualiser le build          |
| `npm run lint`    | ESLint                          |
| `npm run format`  | Prettier                        |

## Structure

```text
src/
  routes/
    __root.tsx              Layout racine (polices Google Kanit, providers)
    index.tsx               Page d'accueil : assemble les 5 sections
  components/
    portfolio/
      HeroSection.tsx       Navbar, titre géant, portrait magnétique
      MarqueeSection.tsx    Deux rangées de GIF défilant au scroll
      AboutSection.tsx      Texte révélé caractère par caractère
      ServicesSection.tsx   Liste de services (fond blanc)
      ProjectsSection.tsx   Cartes projets empilées en sticky
      FadeIn.tsx            Wrapper d'animation à l'apparition
      Magnet.tsx            Effet magnétique au survol
      AnimatedText.tsx      Révélation de texte au scroll
      Buttons.tsx           ContactButton / LiveProjectButton
    ui/                     Composants shadcn/ui
  hooks/  lib/  styles.css  Utilitaires, thème et styles globaux
public/                     Assets statiques
```

## Ouvrir dans VS Code

```sh
code .
```

VS Code proposera automatiquement les extensions recommandées (Tailwind CSS IntelliSense, ESLint, Prettier).
