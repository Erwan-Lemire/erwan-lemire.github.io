import { useLocale } from '@/contexts/LocaleContext';
import { usePortfolio } from '@/hooks/usePortfolio';
import { SectionHeader } from '@/components/SectionHeader';
import { ContactIcon } from '@/components/ContactIcon';

export function ContactsSection() {
  const { t } = useLocale();
  const { profile } = usePortfolio();

  return (
    <section className="section-card" id="contacts">
      <SectionHeader
        title={t.sections.contacts.title}
        intro={t.sections.contacts.intro}
      />

      <ul className="contact-list">
        <li>
          <span>{t.contacts.email}</span>
          <a className="contact-link" href={`mailto:${profile.email}`}>
            <ContactIcon type="email" />
            <span className="contact-link__text">{profile.email}</span>
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a className="contact-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
            <ContactIcon type="github" />
            <span className="contact-link__text">github.com/Erwan-Lemire</span>
          </a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a className="contact-link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            <ContactIcon type="linkedin" />
            <span className="contact-link__text">linkedin.com/in/erwan-lemire</span>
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
