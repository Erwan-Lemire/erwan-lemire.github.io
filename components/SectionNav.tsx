import { useLocale } from '@/contexts/LocaleContext';

type SectionNavProps = {
  framed?: boolean;
};

export function SectionNav({ framed = true }: SectionNavProps) {
  const { t } = useLocale();

  return (
    <nav
      className={`section-nav${framed ? ' section-card' : ''}`}
      aria-label={t.navigation.label}
    >
      <div className="section-nav__inner">
        <a href="#home">{t.navigation.profile}</a>
        <a href="#formations">{t.navigation.education}</a>
        <a href="#certifications">{t.navigation.certifications}</a>
        <a href="#experiences">{t.navigation.experience}</a>
        <a href="#projects">{t.navigation.projects}</a>
        <a href="#skills">{t.navigation.skills}</a>
        <a href="#languages">{t.navigation.languages}</a>
        <a href="#contacts">{t.navigation.contacts}</a>
      </div>
    </nav>
  );
}
