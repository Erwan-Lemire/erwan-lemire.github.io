import Image from 'next/image';
import { FormEvent } from 'react';

type SearchTarget = {
  id: string;
  label: string;
  keywords: string[];
};

type HeaderProps = {
  navVisible: boolean;
  query: string;
  searchOpen: boolean;
  searchResults: SearchTarget[];
  onQueryChange: (value: string) => void;
  onSearchOpen: (open: boolean) => void;
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onSearchResultClick: (id: string) => void;
};

export function Header({
  navVisible,
  query,
  searchOpen,
  searchResults,
  onQueryChange,
  onSearchOpen,
  onSearchSubmit,
  onSearchResultClick,
}: HeaderProps) {
  return (
    <header className={`site-nav section-card ${navVisible ? '' : 'site-nav--hidden'}`}>
      <div className="site-nav__inner">
        <a className="brand-lockup" href="#home" aria-label="Retour à l'accueil">
          <span className="brand-lockup__mark">
            <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={36} height={36} priority />
          </span>
          <span className="brand-lockup__text">Erwan Lemire</span>
        </a>

        <nav className="site-nav__links" aria-label="Navigation principale">
          <a href="#home">Accueil</a>
          <a href="#profile">Profil</a>
          <a href="#formations">Formations</a>
          <a href="#experiences">Expériences</a>
          <a href="#projects">Projets</a>
          <a href="#skills">Compétences</a>
          <a href="#languages">Langues</a>
          <a href="#contacts">Contacts</a>
        </nav>

        <form className="site-nav__search" onSubmit={onSearchSubmit} role="search">
          <label className="sr-only" htmlFor="portfolio-search">
            Rechercher
          </label>
          <div className="search-shell">
            <input
              id="portfolio-search"
              name="portfolio-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onFocus={() => onSearchOpen(true)}
              onBlur={() => {
                window.setTimeout(() => {
                  if (!query.trim()) {
                    onSearchOpen(false);
                  }
                }, 120);
              }}
              placeholder="Rechercher"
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
                  onClick={() => onSearchResultClick(result.id)}
                >
                  <span>{result.label}</span>
                </button>
              ))}
            </div>
          )}
        </form>
      </div>
    </header>
  );
}
