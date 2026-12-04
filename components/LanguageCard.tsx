type LanguageCardProps = {
  name: string;
  level: string;
};

export function LanguageCard({ name, level }: LanguageCardProps) {
  return (
    <article className="language-card">
      <h3>{name}</h3>
      <p className="language-level">{level}</p>
    </article>
  );
}
