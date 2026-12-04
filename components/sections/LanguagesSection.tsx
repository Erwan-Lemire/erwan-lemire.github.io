import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { LanguageCard } from '@/components/LanguageCard';
import { getIndexedSearchTargetId } from '@/utils';

export function LanguagesSection() {
  const { locale, t } = useLocale();
  const { languages } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="languages">
      <SectionHeader
        title={t.sections.languages.title}
        intro={t.sections.languages.intro}
      />

      <div className="languages-grid">
        {languages.map((language, idx) => (
          <LanguageCard
            key={language.name}
            id={getIndexedSearchTargetId('language', idx)}
            name={language.name}
            level={language.level}
          />
        ))}
      </div>
    </section>
  );
}

