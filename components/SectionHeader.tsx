type SectionHeaderProps = {
  title: string;
  intro: string;
};

export function SectionHeader({ title, intro }: SectionHeaderProps) {
  return (
    <div className="section-heading">
      <h2 className="section-title">{title}</h2>
      <p className="section-intro">{intro}</p>
    </div>
  );
}
