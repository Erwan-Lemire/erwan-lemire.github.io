# Portfolio de Erwan Lemire

Site vitrine développé avec Next.js, TypeScript et export statique pour GitHub Pages.

Auteur : Erwan Lemire
Date : 2025-07-21
Version : v1.0.0

---

## Table des matières

- [Portfolio de Erwan Lemire](#portfolio-de-erwan-lemire)
  - [Table des matières](#table-des-matières)
  - [1. Structure](#1-structure)
  - [1. Prérequis](#1-prérequis)
  - [2. Installation](#2-installation)
  - [3. Démarrage](#3-démarrage)
  - [4. Build de production](#4-build-de-production)
  - [5. Replublication sur GitHub Pages](#5-replublication-sur-github-pages)
  - [6. Scripts](#6-scripts)
  - [7. Ressources](#7-ressources)

## 1. Structure

```text
├── app/                # App Router Next.js
    ├── globals.css     # Styles globaux
    ├── layout.tsx      # Layout global
    └── page.tsx        # Page d'accueil
├── data/               # Contenu du portfolio
├── public/assets/      # PDF et autres fichiers statiques servis par Next.js
└── .github/workflows/  # Déploiement GitHub Pages
```

## 1. Prérequis

- Node.js 20 ou plus récent
- npm

## 2. Installation

Installer les dépendances avec la commande suivante :

```bash
npm install
```

## 3. Démarrage

Lancer le serveur de développement avec la commande suivante :

```bash
npm run dev
```

Ouvrir ensuite dans le navigateur le lien suivant :
- http://localhost:3000

## 4. Build de production

Générer le site statique :

```bash
npm run build
```

Le site exporté est généré dans `out/` et peut être publié sur GitHub Pages.

## 5. Replublication sur GitHub Pages

- Modifier les fichiers dans le projet.
- Lancer le site en local avec `npm run dev` pour vérifier le rendu.
- Quand c’est bon, faire `git add`, `git commit`, puis `git push` sur la branche surveillée par GitHub Actions, généralement `main`.
- GitHub Actions rebuild automatiquement le site et redéploie GitHub Pages.

---

## 6. Scripts

| Commande        | Description                          |
|-----------------|--------------------------------------|
| `npm run dev`   | Démarrer le serveur de développement |
| `npm run build` | Construire le site statique          |
| `npm run lint`  | Vérifier le code avec ESLint         | 

---

## 7. Ressources
- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [GitHub Pages](https://pages.github.com/)
- [Markdown](https://www.markdownguide.org/)