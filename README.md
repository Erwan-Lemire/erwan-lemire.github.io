# Portfolio de Erwan Lemire

Site vitrine développé avec Next.js, TypeScript et export statique pour GitHub Pages.

---

## Table des matières

- [Portfolio de Erwan Lemire](#portfolio-de-erwan-lemire)
  - [Table des matières](#table-des-matières)
  - [1. Prérequis](#1-prérequis)
  - [2. Installation](#2-installation)
  - [3. Démarrage local](#3-démarrage-local)
  - [4. Build de production](#4-build-de-production)
  - [5. Scripts disponibles](#5-scripts-disponibles)
  - [6. Structure](#6-structure)
  - [Ressources](#ressources)

## 1. Prérequis

- Node.js 20 ou plus récent
- npm

## 2. Installation

Installer les dépendances avec la commande suivante :

```bash
npm install
```

## 3. Démarrage local

Lancer le serveur de développement avec la commande suivante :

```bash
npm run dev
```

Ouvrir ensuite dans le navigateur le lien suivant :
- http://localhost:3000

## 4. Build de production

Générer le site statique:

```bash
npm run build
```

Le site exporté est généré dans `out/` et peut être publié sur GitHub Pages.

## 5. Scripts disponibles

- `npm run dev` : démarre le serveur de développement
- `npm run build` : construit le site statique
- `npm run lint` : vérifie le code avec ESLint

## 6. Structure

```text
app/                # App Router Next.js
data/               # Contenu du portfolio
public/assets/      # PDF et autres fichiers statiques servis par Next.js
.github/workflows/  # Déploiement GitHub Pages
```

## Ressources
- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [GitHub Pages](https://pages.github.com/)
- [Markdown](https://www.markdownguide.org/)