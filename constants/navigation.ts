export type SearchTarget = {
  id: string;
  label: string;
  keywords: string[];
};

export const SEARCH_TARGETS: SearchTarget[] = [
  { id: 'home', label: 'Accueil', keywords: ['accueil', 'début', 'profil', 'erwan', 'portfolio'] },
  { id: 'profile', label: 'Profil', keywords: ['profil', 'résumé', 'localisation', 'spécialité', 'disponibilité'] },
  {
    id: 'formations',
    label: 'Formations',
    keywords: ['formations', 'études', 'ets', 'collège', 'baccalauréat', 'dec'],
  },
  { id: 'certifications', label: 'Certifications', keywords: ['certifications', 'aws', 'diplôme'] },
  {
    id: 'experiences',
    label: 'Expériences',
    keywords: ['expérience', 'stage', 'kinessor', 'loto-quebec', 'mediavore'],
  },
  { id: 'projects', label: 'Projets', keywords: ['projets', 'llm', 'pentest', 'météo', 'plateforme'] },
  {
    id: 'skills',
    label: 'Compétences',
    keywords: ['compétences', 'sécurité', 'réseau', 'développement', 'automatisation'],
  },
  { id: 'languages', label: 'Langues', keywords: ['langues', 'français', 'anglais', 'langue'] },
  { id: 'contacts', label: 'Contacts', keywords: ['contact', 'email', 'github', 'linkedin', 'cv'] },
];

export const SCROLL_HIDE_THRESHOLD = 96;
export const SEARCH_RESULTS_LIMIT = 6;
