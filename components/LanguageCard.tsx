type LanguageCardProps = {
  name: string;
  level: string;
  id?: string;
};

export function LanguageCard({ name, level, id }: LanguageCardProps) {
  return (
    <article className="language-card" id={id}>
      <h3>{name}</h3>
      <p className="language-level">{level}</p>
    </article>
  );
}
