export type Locale = 'fr' | 'en';

const fr = {
  metadata: {
    title: 'Erwan Lemire | Portfolio',
    description:
      "Portfolio d'Erwan Lemire, diplômé en génie des technologies de l'information spécialisé en réseau et cybersécurité.",
  },
  header: {
    homeLabel: "Retour à l'accueil",
    logoAlt: 'Logo Erwan Lemire',
    search: 'Rechercher',
    submitSearch: 'Aller',
    searchResults: 'Résultats de recherche',
    preferences: 'Langue et apparence',
    enableLight: 'Activer le mode jour',
    enableDark: 'Activer le mode nuit',
    light: 'Jour',
    dark: 'Nuit',
    switchToEnglish: 'Passer le site en anglais',
    englishShort: 'EN',
  },
  navigation: {
    label: 'Navigation des sections',
    profile: 'Profil',
    education: 'Formations',
    certifications: 'Certifications',
    experience: 'Expériences',
    projects: 'Projets',
    skills: 'Compétences',
    languages: 'Langues',
    contacts: 'Contacts',
  },
  timeline: {
    title: 'Parcours',
    back: 'Portfolio',
    intro: 'Un aperçu chronologique de mes expériences, certifications, formations et projets.',
    undated: 'Date non précisée',
  },
  profile: {
    information: 'Informations',
    specialty: 'Spécialité',
    location: 'Localisation',
    availability: 'Disponibilité',
    contacts: 'Contacts',
    email: 'Courriel',
  },
  sections: {
    education: {
      title: 'Formations',
      intro: "Le parcours académique qui soutient mon profil en technologies de l'information.",
    },
    certifications: {
      title: 'Certifications',
      intro: 'Les certifications professionnelles qui valident mes compétences techniques.',
    },
    experience: {
      title: 'Expériences',
      intro: 'Des mandats et stages qui démontrent la progression de mon profil sur le terrain.',
    },
    projects: {
      title: 'Projets',
      intro: 'Une sélection de travaux qui illustrent le mieux mon profil technique et méthodologique.',
    },
    skills: {
      title: 'Compétences',
      intro: 'Mes axes techniques principaux, organisés par domaine.',
    },
    languages: {
      title: 'Langues',
      intro: 'Les langues dans lesquelles je peux communiquer avec aisance.',
    },
    contacts: {
      title: 'Contacts',
      intro: 'Les moyens les plus simples pour me joindre et télécharger mon CV.',
    },
  },
  contacts: {
    email: 'Courriel',
    resume: 'CV',
    downloadResume: 'Télécharger le CV',
  },
  footer: {
    rights: '© 2026 Erwan Lemire. Tous droits réservés.',
  },
  languageLevels: {
    native: 'Langue maternelle',
    advanced: 'Avancé',
    intermediate: 'Intermédiaire',
    beginner: 'Débutant',
  },
} as const;

type WidenStrings<T> = T extends string ? string : { [K in keyof T]: WidenStrings<T[K]> };

export type TranslationDictionary = WidenStrings<typeof fr>;

const en: TranslationDictionary = {
  metadata: {
    title: 'Erwan Lemire | Portfolio',
    description:
      "Erwan Lemire's portfolio, an Information Technology Engineering graduate specializing in networking and cybersecurity.",
  },
  header: {
    homeLabel: 'Return to home',
    logoAlt: 'Erwan Lemire logo',
    search: 'Search',
    submitSearch: 'Go',
    searchResults: 'Search results',
    preferences: 'Language and appearance',
    enableLight: 'Enable light mode',
    enableDark: 'Enable dark mode',
    light: 'Light',
    dark: 'Dark',
    switchToEnglish: 'Switch site to French',
    englishShort: 'FR',
  },
  navigation: {
    label: 'Section navigation',
    profile: 'Profile',
    education: 'Education',
    certifications: 'Certifications',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    languages: 'Languages',
    contacts: 'Contact',
  },
  timeline: {
    title: 'Timeline',
    back: 'Portfolio',
    intro: 'A chronological overview of my experience, certifications, education and projects.',
    undated: 'Date not specified',
  },
  profile: {
    information: 'Information',
    specialty: 'Specialty',
    location: 'Location',
    availability: 'Availability',
    contacts: 'Contact',
    email: 'Email',
  },
  sections: {
    education: {
      title: 'Education',
      intro: 'The academic background supporting my information technology profile.',
    },
    certifications: {
      title: 'Certifications',
      intro: 'Professional certifications that validate my technical skills.',
    },
    experience: {
      title: 'Experience',
      intro: 'Assignments and internships that demonstrate my professional progression.',
    },
    projects: {
      title: 'Projects',
      intro: 'A selection of work that best illustrates my technical and methodological profile.',
    },
    skills: {
      title: 'Skills',
      intro: 'My main technical areas of expertise, organized by domain.',
    },
    languages: {
      title: 'Languages',
      intro: 'The languages in which I can communicate confidently.',
    },
    contacts: {
      title: 'Contact',
      intro: 'The simplest ways to reach me and download my resume.',
    },
  },
  contacts: {
    email: 'Email',
    resume: 'Resume',
    downloadResume: 'Download resume',
  },
  footer: {
    rights: '© 2026 Erwan Lemire. All rights reserved.',
  },
  languageLevels: {
    native: 'Native',
    advanced: 'Advanced',
    intermediate: 'Intermediate',
    beginner: 'Beginner',
  },
};

export const translations: Record<Locale, TranslationDictionary> = { fr, en };
