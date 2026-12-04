# Portfolio de Erwan Lemire

Site vitrine développé avec Next.js, TypeScript et export statique pour GitHub Pages.

La page « Parcours », accessible depuis le menu principal, représente le temps en
jours. Les cartes ont une hauteur minimale pour rester lisibles et les éléments
simultanés sont placés côte à côte, dans une ligne défilable horizontalement.
Les colonnes se partagent l'espace selon le nombre de voies nécessaires aux
éléments simultanés ; l'axe se décale lorsque les deux côtés sont déséquilibrés.
Un clic sur une carte ouvre l'entrée correspondante du portfolio et la met en évidence.
Les entrées sans dates précises utilisent des repères approximatifs : le 1er juillet
pour une année seule et le 1er février, avril, juillet ou octobre pour une saison.

Pour afficher une période précise, ajouter `timeline` à l'entrée dans
`data/portfolio.fr.ts` : `timeline: { start: '2026-01-01', end: '2026-03-25' }`.
Les dates sont inclusives et au format `YYYY-MM-DD` ; omettre `end` pour une date
ponctuelle. Le champ `period` (ou `date` pour une certification) reste le libellé
affiché dans le portfolio. Les données anglaises reprennent ces dates communes.

Auteur : Erwan Lemire
Date : 2025-07-21
Version : v1.0.0

---

## Table des matières

- [Portfolio de Erwan Lemire](#portfolio-de-erwan-lemire)
  - [Table des matières](#table-des-matières)
  - [1. Structure](#1-structure)
  - [2. Architecture](#2-architecture)
    - [Vue d'ensemble](#vue-densemble)
    - [Couches architecturales](#couches-architecturales)
      - [1. **Couche Présentation** (`app/page.tsx`)](#1-couche-présentation-apppagetsx)
      - [2. **Couche Hooks Personnalisés** (`hooks/`)](#2-couche-hooks-personnalisés-hooks)
      - [3. **Couche Composants** (`components/`)](#3-couche-composants-components)
      - [4. **Couche Sections** (`components/sections/`)](#4-couche-sections-componentssections)
      - [5. **Couche Données** (`data/`)](#5-couche-données-data)
      - [6. **Couche Constantes** (`constants/`)](#6-couche-constantes-constants)
      - [7. **Couche Utilitaires** (`utils/`)](#7-couche-utilitaires-utils)
    - [Flux de données](#flux-de-données)
    - [Principes appliqués](#principes-appliqués)
  - [3. Prérequis](#3-prérequis)
  - [4. Installation](#4-installation)
  - [5. Démarrage](#5-démarrage)
  - [6. Build de production](#6-build-de-production)
  - [7. Republication sur GitHub Pages](#7-republication-sur-github-pages)
  - [8. Scripts](#8-scripts)
  - [9. Ressources](#9-ressources)

## 1. Structure

```text
├── app/                      # App Router Next.js
│   ├── globals.css          # Styles globaux
│   ├── layout.tsx           # Layout global
│   └── page.tsx             # Page d'accueil (44 lignes)
├── components/              # Composants React
│   ├── Header.tsx           # En-tête avec navigation et recherche
│   ├── sections/            # Sections principales du portfolio
│   │   ├── HeroSection.tsx
│   │   ├── FormationsSection.tsx
│   │   ├── ExperiencesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── LanguagesSection.tsx
│   │   ├── ContactsSection.tsx
│   │   └── FooterSection.tsx
│   └── [Composants réutilisables] # TimelineItem, ProjectCard, etc.
├── hooks/                   # Hooks personnalisés
│   ├── usePortfolio.ts      # Données pour la langue active
│   ├── useSearchNavigation.ts
│   └── useScrollHide.ts
├── data/                    # Données du portfolio
│   ├── portfolio.fr.ts      # Données françaises et champs communs
│   ├── portfolio.en.ts      # Traductions anglaises
│   └── portfolio.ts         # Accès aux données par langue
├── constants/               # Constantes globales
│   └── navigation.ts        # Cibles de recherche et configurations
├── utils/                   # Fonctions utilitaires
│   └── scroll.ts            # Helpers de scrolling
├── public/assets/           # PDF et fichiers statiques
└── .github/workflows/       # Déploiement GitHub Pages
```

## 2. Architecture

### Vue d'ensemble

L'architecture utilise une **séparation des responsabilités en couches** pour maintenir le code maintenable et scalable.

```
HomePage (44 lignes)
  ├─→ Hooks Personnalisés (Logique métier)
  │    ├─ useSearchNavigation (Gestion recherche)
  │    └─ useScrollHide (Gestion visibilité header)
  │
  ├─→ Header Component (Navigation + Recherche)
  │
  └─→ 8 Sections Indépendantes
       └─ Chaque section accède aux données par usePortfolio
```

### Couches architecturales

#### 1. **Couche Présentation** (`app/page.tsx`)
- Composant principal très simple (44 lignes)
- Charge les hooks pour la logique
- Instancie les sections indépendantes
- Orchestre l'affichage du Header

```typescript
export default function HomePage() {
  const { navVisible } = useScrollHide();
  const { query, searchOpen, searchResults, ... } = useSearchNavigation();

  return (
    <main>
      <Header {...props} />
      <HeroSection />
      <FormationsSection />
      {/* ... 6 autres sections */}
    </main>
  );
}
```

#### 2. **Couche Hooks Personnalisés** (`hooks/`)

**`usePortfolio.ts`** - Fournit les données du portfolio dans la langue active via `getPortfolio`.

**`useSearchNavigation.ts`** - Gère toute la logique de recherche
- État : `query`, `searchOpen`, `searchResults`
- Filtre les résultats en temps réel sur `label` et `keywords`
- Mémoïse les résultats pour optimiser les performances
- Fournit les handlers : `handleSearchSubmit`, `handleSearchResultClick`

**`useScrollHide.ts`** - Gère la visibilité du header
- Écoute les événements scroll en mode passif
- Compare la position de scroll pour détecter direction (haut/bas)
- Affiche le header si scroll up ou proche du top (< 96px)
- Cache le header si scroll down

#### 3. **Couche Composants** (`components/`)

**Header.tsx** (95 lignes)
- Reçoit l'état et les handlers depuis HomePage via props
- Logo et navigation principale (8 liens)
- Formulaire de recherche avec dropdown de résultats
- Classe CSS conditionnelle pour animation de cachage

**Composants Réutilisables**
- `TimelineItem.tsx` - Élément timeline (expériences, formations)
- `ProjectCard.tsx` - Carte de projet
- `SkillGroup.tsx` - Groupes de compétences
- `LanguageCard.tsx` - Cartes de langue
- `SectionHeader.tsx` - En-têtes de sections

#### 4. **Couche Sections** (`components/sections/`)

8 sections **complètement indépendantes** :
- `HeroSection.tsx` - Profil + détails + contacts directs
- `FormationsSection.tsx` - Timeline des formations
- `ExperiencesSection.tsx` - Timeline des expériences professionnelles
- `ProjectsSection.tsx` - Galerie de projets
- `SkillsSection.tsx` - Groupes de compétences par catégorie
- `LanguagesSection.tsx` - Langues maîtrisées
- `ContactsSection.tsx` - Points de contact additionnels
- `FooterSection.tsx` - Pied de page

Les liens courriel, GitHub et LinkedIn sont accompagnés d'icônes dans le profil et la section Contacts.

Chaque section :
- Obtient ses données dans la langue active avec `usePortfolio`
- Utilise les composants réutilisables
- Rend sans dépendre de props complexes de HomePage

#### 5. **Couche Données** (`data/`)

**`portfolio.fr.ts`** contient les données françaises et les champs communs ; **`portfolio.en.ts`** contient les traductions anglaises. **`portfolio.ts`** fournit l'accès par langue.
```typescript
import { getPortfolio } from '@/data/portfolio';

const portfolio = getPortfolio('fr');
const { profile, formations, experiences, projects, skills, languages } = portfolio;
```

Les sections utilisent `usePortfolio`, et la recherche utilise aussi `getPortfolio` pour accéder aux données de la langue demandée.
Pour ajouter ou modifier une entrée, conserver son identifiant unique dans le fichier français et renseigner sa traduction avec le même identifiant dans le fichier anglais. Les types vérifient que chaque identifiant possède une traduction.
Pour associer une page à une formation, renseigner son champ facultatif `link` dans le fichier français ; il est partagé entre les deux langues.

#### 6. **Couche Constantes** (`constants/`)

**`navigation.ts`** - Centralise les configurations
```typescript
export const SEARCH_TARGETS = [
  { id: 'home', label: 'Accueil', keywords: [...] },
  { id: 'formations', label: 'Formations', keywords: [...] },
  // ... 8 cibles au total
];
export const SCROLL_HIDE_THRESHOLD = 96;      // px
export const SEARCH_RESULTS_LIMIT = 6;        // résultats max
```

#### 7. **Couche Utilitaires** (`utils/`)

**`scroll.ts`** - Helpers réutilisables
```typescript
export function scrollToSection(id: string): void {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
```

### Flux de données

```
1. User interagit avec Header
        ↓
2. Callback déclenche handler dans HomePage
        ↓
3. Hook met à jour l'état (useSearchNavigation)
        ↓
4. HomePage re-render avec nouvel état
        ↓
5. Header re-render avec nouvelles props
        ↓
6. Sections restent stables (données statiques)
```

### Principes appliqués

- **Single Responsibility Principle** : Chaque composant/hook a une responsabilité unique
- **DRY (Don't Repeat Yourself)** : Les hooks et composants sont réutilisables
- **Composition over Inheritance** : Structure modulaire
- **Separation of Concerns** : Logique métier (hooks) vs UI (composants)
- **Source centralisée** : un fichier par langue et un point d'accès commun

## 3. Prérequis

- Node.js 20 ou plus récent
- npm

## 4. Installation

Installer les dépendances avec la commande suivante :

```bash
npm install
```

## 5. Démarrage

Lancer le serveur de développement avec la commande suivante :

```bash
npm run dev
```

Ouvrir ensuite dans le navigateur le lien suivant :
- http://localhost:3000

## 6. Build de production

Générer le site statique :

```bash
npm run build
```

Le site exporté est généré dans `out/` et peut être publié sur GitHub Pages.

## 7. Republication sur GitHub Pages

- Modifier les fichiers dans le projet.
- Lancer le site en local avec `npm run dev` pour vérifier le rendu.
- Quand c’est bon, faire `git add`, `git commit`, puis `git push` sur la branche surveillée par GitHub Actions, soit `main`.
- GitHub Actions rebuild automatiquement le site et redéploie GitHub Pages.

---

## 8. Scripts

| Commande        | Description                          |
|-----------------|--------------------------------------|
| `npm run dev`   | Démarrer le serveur de développement |
| `npm run build` | Construire le site statique          |
| `npm run lint`  | Vérifier le code avec ESLint         | 

---

## 9. Ressources
- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [GitHub Pages](https://pages.github.com/)
- [Markdown](https://www.markdownguide.org/)