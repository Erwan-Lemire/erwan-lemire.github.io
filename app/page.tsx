import { profile, projects, skills, timeline } from '@/data/profile';

const githubProfileUrl = 'https://github.com/Erwan-Lemire';

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero section-card" id="top">
        <p className="eyebrow">Portfolio / Génie TI / Réseau / Cybersécurité</p>
        <h1>{profile.name}</h1>
        <p className="hero-copy">{profile.summary}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Voir les projets
          </a>
          <a className="button button-secondary" href={githubProfileUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button button-secondary" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

        <dl className="hero-meta">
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
      </section>

      <header className="site-nav section-card">
        <nav aria-label="Navigation principale">
          <a href="#skills">Compétences</a>
          <a href="#projects">Projets</a>
          <a href="#experience">Parcours</a>
          <a href="#github">GitHub</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="section-grid" id="skills">
        <article className="section-card">
          <h2>Compétences</h2>
          <p className="section-intro">Un condensé de mes axes techniques principaux.</p>
          <div className="tag-list">
            {skills.map((skillGroup) => (
              <div className="skill-group" key={skillGroup.title}>
                <h3>{skillGroup.title}</h3>
                <ul>
                  {skillGroup.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>

        <article className="section-card" id="github">
          <h2>GitHub</h2>
          <p className="section-intro">Un profil public pour montrer le travail, les versions et la rigueur d’exécution.</p>
          <p>
            <a href={githubProfileUrl} target="_blank" rel="noreferrer">
              github.com/Erwan-Lemire
            </a>
          </p>
          <p>
            Le site vitrine est pensé pour être déployé sur GitHub Pages via export statique, avec une structure facile à
            maintenir.
          </p>
        </article>
      </section>

      <section className="section-card" id="projects">
        <h2>Projets</h2>
        <p className="section-intro">Sélection des projets les plus représentatifs de mon profil technique et méthodologique.</p>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <p className="project-context">{project.context}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="bullet-list">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="experience">
        <article className="section-card">
          <h2>Parcours</h2>
          <div className="timeline">
            {timeline.map((item) => (
              <div className="timeline-item" key={item.title}>
                <p className="timeline-date">{item.period}</p>
                <h3>{item.title}</h3>
                <p>{item.organization}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="section-card" id="contact">
          <h2>Contact</h2>
          <p className="section-intro">Le plus simple pour me joindre ou consulter mon CV.</p>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Téléphone</span>
              <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            </li>
            <li>
              <span>CV PDF</span>
              <a href={profile.cvPath} target="_blank" rel="noreferrer">
                Télécharger
              </a>
            </li>
          </ul>
        </article>
      </section>
    </main>
  );
}