import { portfolioByLocale } from '@/data/profile';
import { translations, type Locale } from '@/i18n/translations';
import { getIndexedSearchTargetId, type IndexedSearchTarget } from './searchTargetIds';
import { getProjectsInDisplayOrder } from './projectOrder';

export type SearchTarget = {
  id: string;
  label: string;
  keywords: string[];
  section: string;
};

function normalizeKeywords(values: Array<string | undefined>): string[] {
  return values.filter((value): value is string => Boolean(value)).map((value) => value.toLowerCase());
}

function mapTargets<T>(
  items: T[],
  type: IndexedSearchTarget,
  section: string,
  getLabel: (item: T) => string,
  getKeywords: (item: T) => Array<string | undefined>,
): SearchTarget[] {
  return items.map((item, index) => ({
    id: getIndexedSearchTargetId(type, index),
    label: getLabel(item),
    section,
    keywords: normalizeKeywords(getKeywords(item)),
  }));
}

export function generateSearchTargets(locale: Locale = 'fr'): SearchTarget[] {
  const { profile, formations, experiences, projects, skills, languages, certifications } =
    portfolioByLocale[locale];
  const t = translations[locale];

  return [
    {
      id: 'home',
      label: t.navigation.profile,
      section: 'profile',
      keywords: normalizeKeywords([
        t.navigation.profile,
        profile.name,
        profile.location,
        profile.specialty,
        profile.email,
      ]),
    },
    ...mapTargets(
      formations,
      'formation',
      'formations',
      (formation) => formation.title,
      (formation) => [
        formation.title,
        formation.organization,
        formation.location,
        formation.period,
      ],
    ),
    ...mapTargets(
      certifications,
      'certification',
      'certifications',
      (certification) => certification.title,
      (certification) => [certification.title, certification.issuer, certification.date],
    ),
    ...mapTargets(
      experiences,
      'experience',
      'experiences',
      (experience) => experience.title,
      (experience) => [
        experience.title,
        experience.organization,
        experience.location,
        experience.period,
        experience.description,
        ...experience.tasks,
      ],
    ),
    ...mapTargets(
      getProjectsInDisplayOrder(projects),
      'project',
      'projects',
      (project) => project.title,
      (project) => [
        project.title,
        project.organization,
        project.location,
        project.period,
        project.description,
        ...project.tasks,
        ...project.tags,
      ],
    ),
    ...mapTargets(
      skills,
      'skill',
      'skills',
      (skill) => skill.title,
      (skill) => [skill.title, skill.description, ...skill.items],
    ),
    ...mapTargets(
      languages,
      'language',
      'languages',
      (language) => `${language.name} (${t.languageLevels[language.level]})`,
      (language) => [language.name, t.languageLevels[language.level]],
    ),
    {
      id: 'contacts',
      label: t.navigation.contacts,
      section: 'contacts',
      keywords: normalizeKeywords([
        t.navigation.contacts,
        'contact',
        'email',
        profile.email,
        'github',
        'linkedin',
        t.contacts.resume,
      ]),
    },
  ];
}
