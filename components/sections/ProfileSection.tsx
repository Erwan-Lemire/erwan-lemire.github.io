import { ContactIcon } from '@/components/ContactIcon';
import { useLocale } from '@/contexts/LocaleContext';
import { usePortfolio } from '@/hooks/usePortfolio';

export function ProfileSection() {
  const { t } = useLocale();
  const { profile } = usePortfolio();

  return (
    <section className="hero section-card" id="home">
      <div className="hero__brand">
        <h1>{profile.name}</h1>
        <p className="hero-copy">{profile.summary}</p>
      </div>

      <div className="profile-grid">
        <article className="info-card">
          <h3>{t.profile.information}</h3>
          <dl className="fact-list">
            <div>
              <dt>{t.profile.specialty}</dt>
              <dd>{profile.specialty}</dd>
            </div>
            <div>
              <dt>{t.profile.location}</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>{t.profile.availability}</dt>
              <dd>{profile.availability}</dd>
            </div>
          </dl>
        </article>

        <article className="info-card">
          <h3>{t.profile.contacts}</h3>
          <ul className="contact-links">
            <li>
              <span>{t.profile.email}</span>
              <a className="contact-link" href={`mailto:${profile.email}`}>
                <ContactIcon type="email" />
                <span className="contact-link__text">{profile.email}</span>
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
              <span>GitHub</span>
              <a className="contact-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
                <ContactIcon type="github" />
                <span className="contact-link__text">github.com/Erwan-Lemire</span>
              </a>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
