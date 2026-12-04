import type { Language } from '@/data/profile_template';
import { useLocale } from '@/contexts/LocaleContext';

type LanguageCardProps = Language & {
  id?: string;
};

export function LanguageCard({ name, level, id }: LanguageCardProps) {
  const { t } = useLocale();

  return (
    <article className="language-card" id={id}>
      <h3>{name}</h3>
      <p className="language-level">{t.languageLevels[level]}</p>
    </article>
  );
}
