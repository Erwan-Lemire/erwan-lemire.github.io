"use client";

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';

import { formations, profile, projects, skills, travails } from '@/data/profile';

type SearchTarget = {
  id: string;
  label: string;
  keywords: string[];
};

const searchTargets: SearchTarget[] = [
  { id: 'home', label: 'Accueil', keywords: ['accueil', 'début', 'profil', 'erwan', 'portfolio'] },
  { id: 'profile', label: 'Profil', keywords: ['profil', 'résumé', 'localisation', 'spécialité', 'disponibilité', 'email'] },
  { id: 'skills', label: 'Compétences', keywords: ['compétences', 'sécurité', 'réseau', 'développement', 'automatisation', 'projets'] },
  { id: 'projects', label: 'Projets', keywords: ['projets', 'llm', 'pentest', 'météo', 'plateforme', 'fastapi', 'react'] },
  { id: 'travails', label: 'Expériences', keywords: ['expérience', 'stage', 'kinessor', 'loto-quebec', 'mediavore'] },
  { id: 'formations', label: 'Formations', keywords: ['formations', 'études', 'ets', 'collège', 'dep', 'dec'] },
  { id: 'contacts', label: 'Contacts', keywords: ['contact', 'email', 'github', 'linkedin', 'cv'] },
];

function scrollToSection(id: string) {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const previousScrollY = useRef(0);

  useEffect(() => {
    previousScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < previousScrollY.current;

      setNavVisible(scrollingUp || currentScrollY < 96);
      previousScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return searchTargets.filter((target) => target.id !== 'home').slice(0, 6);
    }

    return searchTargets
      .filter((target) => {
        if (target.label.toLowerCase().includes(normalizedQuery)) {
          return true;
        }

        return target.keywords.some((keyword) => keyword.includes(normalizedQuery) || normalizedQuery.includes(keyword));
      })
      .slice(0, 6);
  }, [query]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const target = searchResults[0] ?? searchTargets[0];
    setSearchOpen(false);
    scrollToSection(target.id);
  };

  return (
    <main className="page-shell">
      <header className={`site-nav section-card ${navVisible ? '' : 'site-nav--hidden'}`}>
        <div className="site-nav__inner">
          <a className="brand-lockup" href="#home" aria-label="Retour à l’accueil">
            <span className="brand-lockup__mark">
              <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={36} height={36} priority />
            </span>
            <span className="brand-lockup__text">Erwan Lemire</span>
          </a>

          <nav className="site-nav__links" aria-label="Navigation principale">
            <a href="#home">Accueil</a>
            <a href="#profile">Profil</a>
            <a href="#skills">Compétences</a>
            <a href="#projects">Projets</a>
            <a href="#formations">Formations</a>
            <a href="#contacts">Contacts</a>
          </nav>

          <form className="site-nav__search" onSubmit={handleSearchSubmit} role="search">
            <label className="sr-only" htmlFor="portfolio-search">
              Rechercher une section
            </label>
            <div className="search-shell">
              <input
                id="portfolio-search"
                name="portfolio-search"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => {
                  window.setTimeout(() => {
                    if (!query.trim()) {
                      setSearchOpen(false);
                    }
                  }, 120);
                }}
                placeholder="Rechercher une section"
                autoComplete="off"
              />
              <button type="submit">Aller</button>
            </div>
            {(searchOpen || query.trim().length > 0) && (
              <div className="search-results" aria-label="Résultats de recherche">
                {searchResults.map((result) => (
                  <button
                    key={result.id}
                    type="button"
                    className="search-results__item"
                    onClick={() => {
                      setQuery('');
                      setSearchOpen(false);
                      scrollToSection(result.id);
                    }}
                  >
                    <span>{result.label}</span>
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      </header>

      <section className="hero section-card" id="home">
        <div className="hero__brand">
          <div className="hero__logo-frame">
            <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={88} height={88} priority />
          </div>
          <p className="eyebrow">Portfolio / Réseau / Cybersécurité / Automatisation</p>
          <h1>{profile.name}</h1>
          <p className="hero-copy">{profile.summary}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Voir les projets
            </a>
            <a className="button button-secondary" href={profile.cvPath} target="_blank" rel="noreferrer">
              Télécharger le CV
            </a>
            <a className="button button-secondary" href="#contacts">
              Me contacter
            </a>
          </div>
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

      <section className="section-card profile-section" id="profile">
        <div className="section-heading">
          <p className="section-kicker">Profil</p>
          <h2>Profil</h2>
          <p className="section-intro">
            Un résumé clair de mon positionnement, de mes objectifs et des moyens les plus directs pour me joindre.
          </p>
        </div>

        <div className="profile-grid">
          <article className="info-card">
            <h3>Résumé</h3>
            <p>{profile.summary}</p>
          </article>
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
                  linkedin.com/in/erwan-lemire-630675254
                </a>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section-card" id="skills">
        <div className="section-heading">
          <p className="section-kicker">Compétences</p>
          <h2>Compétences</h2>
          <p className="section-intro">Mes axes techniques principaux, organisés par domaine pour une lecture rapide.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <article className="skill-group" key={skillGroup.title}>
              <h3>{skillGroup.title}</h3>
              <ul>
                {skillGroup.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-card" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Projets</p>
          <h2>Projets</h2>
          <p className="section-intro">Une sélection de travaux qui illustrent le mieux mon profil technique et méthodologique.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <p className="project-context">{project.organization}</p>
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

      <section className="section-card" id="travails">
        <div className="section-heading">
          <p className="section-kicker">Expériences</p>
          <h2>Expériences</h2>
          <p className="section-intro">Des mandats et stages qui montrent la progression de mon profil sur le terrain.</p>
        </div>

        <div className="timeline">
          {travails.map((item) => (
            <article className="timeline-item" key={`${item.period}-${item.title}`}>
              <p className="timeline-date">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="timeline-org">{item.organization}</p>
              <p>{item.description}</p>
              <ul className="bullet-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="formations">
        <article className="section-card">
          <div className="section-heading">
            <p className="section-kicker">Formations</p>
            <h2>Formations</h2>
            <p className="section-intro">Le parcours académique qui soutient mon profil en technologies de l’information.</p>
          </div>

          <div className="timeline">
            {formations.map((item) => (
              <div className="timeline-item" key={item.title}>
                <p className="timeline-date">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.organization}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="section-card contact-section" id="contacts">
          <div className="section-heading">
            <p className="section-kicker">Contacts</p>
            <h2>Contacts</h2>
            <p className="section-intro">Les moyens les plus simples pour me joindre et récupérer mon CV.</p>
          </div>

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
                linkedin.com/in/erwan-lemire-630675254
              </a>
            </li>
            <li>
              <span>CV</span>
              <a href={profile.cvPath} target="_blank" rel="noreferrer">
                Télécharger le CV
              </a>
            </li>
          </ul>
        </article>
      </section>

      <footer className="site-footer section-card">
        <a className="brand-lockup brand-lockup--footer" href="#home">
          <span className="brand-lockup__mark">
            <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={28} height={28} />
          </span>
          <span className="brand-lockup__text">Erwan Lemire</span>
        </a>
        <p>Portfolio personnel en export statique, pensé pour une lecture rapide et une navigation directe.</p>
        <p className="site-footer__meta">© 2026 Erwan Lemire</p>
      </footer>
    </main>
  );
}