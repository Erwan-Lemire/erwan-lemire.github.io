import { useLocale } from '@/contexts/LocaleContext';

type SectionNavProps = {
  framed?: boolean;
  homePage?: boolean;
};

export function SectionNav({ framed = true, homePage = true }: SectionNavProps) {
  const { t } = useLocale();
  const prefix = homePage ? '' : '/';

  return (
    <nav
      className={`section-nav${framed ? ' section-card' : ''}`}
      aria-label={t.navigation.label}
    >
      <div className="section-nav__inner">
        <a href={`${prefix}#home`}>{t.navigation.profile}</a>
        <a href={`${prefix}#formations`}>{t.navigation.education}</a>
        <a href={`${prefix}#certifications`}>{t.navigation.certifications}</a>
        <a href={`${prefix}#experiences`}>{t.navigation.experience}</a>
        <a href={`${prefix}#projects`}>{t.navigation.projects}</a>
        <a href={`${prefix}#skills`}>{t.navigation.skills}</a>
        <a href={`${prefix}#languages`}>{t.navigation.languages}</a>
        <a href={`${prefix}#contacts`}>{t.navigation.contacts}</a>
      </div>
    </nav>
  );
}
