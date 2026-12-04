import Image from 'next/image';
import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';

export function ProfileSection() {
  const { locale, t } = useLocale();
  const { profile } = portfolioByLocale[locale];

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
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                linkedin.com/in/erwan-lemire
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                github.com/Erwan-Lemire
              </a>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
