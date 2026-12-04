import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';

export function ContactsSection() {
  const { locale, t } = useLocale();
  const { profile } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="contacts">
      <SectionHeader
        title={t.sections.contacts.title}
        intro={t.sections.contacts.intro}
      />

      <ul className="contact-list">
        <li>
          <span>{t.contacts.email}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            github.com/Erwan-Lemire
          </a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            linkedin.com/in/erwan-lemire
          </a>
        </li>
        <li>
          <span>{t.contacts.resume}</span>
          <a href={profile.cvPath} target="_blank" rel="noreferrer">
            {t.contacts.downloadResume}
          </a>
        </li>
      </ul>
    </section>
  );
}
