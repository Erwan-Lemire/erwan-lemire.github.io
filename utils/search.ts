import { profile, formations, experiences, projects, skills, languages, certifications } from '@/data/profile';

export type SearchTarget = {
  id: string;
  label: string;
  keywords: string[];
  section: string; // La section parente
};

/**
 * Génère dynamiquement les cibles de recherche vers les ÉLÉMENTS SPÉCIFIQUES
 * Au lieu de rediriger vers une section, redirige vers un élément exact
 */
export function generateSearchTargets(): SearchTarget[] {
  const targets: SearchTarget[] = [];

  // Profil
  targets.push({
    id: 'profile',
    label: 'Profil',
    section: 'profile',
    keywords: [
      'profil',
      profile.name?.toLowerCase() || '',
      profile.location?.toLowerCase() || '',
      profile.specialty?.toLowerCase() || '',
      profile.email?.toLowerCase() || '',
    ].filter(Boolean),
  });

  // Formations
  formations.forEach((formation, idx) => {
    targets.push({
      id: `formation-${idx}`,
      label: formation.title,
      section: 'formations',
      keywords: [
        formation.title.toLowerCase(),
        formation.organization.toLowerCase(),
        formation.location?.toLowerCase() || '',
        formation.period?.toLowerCase() || '',
      ].filter(Boolean),
    });
  });

  // Certifications
  certifications.forEach((cert, idx) => {
    targets.push({
      id: `certification-${idx}`,
      label: cert.title,
      section: 'certifications',
      keywords: [
        cert.title.toLowerCase(),
        cert.issuer?.toLowerCase() || '',
        cert.date?.toLowerCase() || '',
      ].filter(Boolean),
    });
  });

  // Expériences
  experiences.forEach((exp, idx) => {
    targets.push({
      id: `experience-${idx}`,
      label: exp.title,
      section: 'experiences',
      keywords: [
        exp.title.toLowerCase(),
        exp.organization.toLowerCase(),
        exp.location?.toLowerCase() || '',
        exp.period?.toLowerCase() || '',
        exp.description?.toLowerCase() || '',
        ...(exp.tasks || []).map((t) => t.toLowerCase()),
      ].filter(Boolean),
    });
  });

  // Projets
  projects.forEach((project, idx) => {
    targets.push({
      id: `project-${idx}`,
      label: project.title,
      section: 'projects',
      keywords: [
        project.title.toLowerCase(),
        project.organization?.toLowerCase() || '',
        project.location?.toLowerCase() || '',
        project.period?.toLowerCase() || '',
        project.description?.toLowerCase() || '',
        ...(project.tasks || []).map((t) => t.toLowerCase()),
        ...(project.tags || []).map((tag) => tag.toLowerCase()),
      ].filter(Boolean),
    });
  });

  // Domaines de compétences
  skills.forEach((skillGroup, idx) => {
    targets.push({
      id: `skill-${idx}`,
      label: skillGroup.title,
      section: 'skills',
      keywords: [
        skillGroup.title.toLowerCase(),
        skillGroup.description?.toLowerCase() || '',
        ...skillGroup.items.map((item) => item.toLowerCase()),
      ].filter(Boolean),
    });
  });

  // Langues
  languages.forEach((lang, idx) => {
    targets.push({
      id: `language-${idx}`,
      label: `${lang.name} (${lang.level})`,
      section: 'languages',
      keywords: [
        lang.name.toLowerCase(),
        lang.level.toLowerCase(),
      ].filter(Boolean),
    });
  });

  // Contacts
  targets.push({
    id: 'contacts',
    label: 'Contacts',
    section: 'contacts',
    keywords: [
      'contacts',
      'contact',
      'email',
      profile.email?.toLowerCase() || '',
      'github',
      'linkedin',
      'cv',
    ].filter(Boolean),
  });

  return targets;
}
