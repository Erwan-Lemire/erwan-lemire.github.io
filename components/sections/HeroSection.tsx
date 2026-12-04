import Image from 'next/image';
import { profile } from '@/data/profile';

export function HeroSection() {
  return (
    <section className="hero section-card" id="home">
      <div className="hero__brand">
        <h1>{profile.name}</h1>
        <p className="hero-copy">{profile.summary}</p>
      </div>

      <div className="profile-grid">
        <article className="info-card">
          <h3>Détails</h3>
          <dl className="fact-list">
            <div>
              <dt>Localisation</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Spécialité</dt>
              <dd>{profile.specialty}</dd>
            </div>
            <div>
              <dt>Disponibilité</dt>
              <dd>{profile.availability}</dd>
            </div>
          </dl>
        </article>

        <article className="info-card">
          <h3>Contacts directs</h3>
          <ul className="contact-links">
            <li>
              <span>Courriel</span>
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
          </ul>
        </article>
      </div>
    </section>
  );
}
