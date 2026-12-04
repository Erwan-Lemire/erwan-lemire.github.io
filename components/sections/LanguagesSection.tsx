import { languages } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { LanguageCard } from '@/components/LanguageCard';

export function LanguagesSection() {
  return (
    <section className="section-card" id="languages">
      <SectionHeader
        title="Langues"
        intro="Les langues dans lesquelles je peux communiquer avec aisance."
      />

      <div className="languages-grid">
        {languages.map((language, idx) => (
          <LanguageCard
            key={language.name}
            id={`language-${idx}`}
            name={language.name}
            level={language.level}
          />
        ))}
      </div>
    </section>
  );
}

