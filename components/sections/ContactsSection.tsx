import { profile } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';

export function ContactsSection() {
  return (
    <section className="section-card" id="contacts">
      <SectionHeader
        title="Contacts"
        intro="Les moyens les plus simples pour me joindre et télécharger mon CV."
      />

      <ul className="contact-list">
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
        <li>
          <span>CV</span>
          <a href={profile.cvPath} target="_blank" rel="noreferrer">
            Télécharger le CV
          </a>
        </li>
      </ul>
    </section>
  );
}
