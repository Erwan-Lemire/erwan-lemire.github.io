import Image from 'next/image';
import { FormEvent, useEffect, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

const THEME_CHANGE_EVENT = 'portfolio-theme-change';

function getStoredTheme(): Theme {
  const savedTheme = window.localStorage.getItem('portfolio-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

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
  const theme = useSyncExternalStore(subscribeToTheme, getStoredTheme, () => 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('portfolio-theme', nextTheme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (searchOpen) {
        onSearchOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchOpen, onSearchOpen]);

  return (
    <header className={`site-header ${navVisible ? '' : 'site-header--hidden'}`}>
      {/* Menu Principal */}
      <div className={`site-nav section-card`}>
        <div className="site-nav__inner">
          <a className="brand-lockup" href="#home" aria-label="Retour à l'accueil">
            <span className="brand-lockup__mark">
              <Image src="/assets/brand/logo.png" alt="Logo Erwan Lemire" width={36} height={36} priority />
            </span>
            <span className="brand-lockup__text">Erwan Lemire</span>
          </a>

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
                onBlur={(event) => {
                  const nextTarget = event.relatedTarget;

                  if (!(nextTarget instanceof Node) || !event.currentTarget.form?.contains(nextTarget)) {
                    onSearchOpen(false);
                  }
                }}
                placeholder="Rechercher"
                autoComplete="off"
              />
              <button type="submit">Aller</button>
            </div>
            {searchOpen && query.trim().length > 0 && searchResults.length > 0 && (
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

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Activer le mode jour' : 'Activer le mode nuit'}
            aria-pressed={theme === 'dark'}
          >
            <span className="theme-toggle__icon" aria-hidden="true">
              {theme === 'dark' ? '☀' : '☾'}
            </span>
            <span className="theme-toggle__label">{theme === 'dark' ? 'Jour' : 'Nuit'}</span>
          </button>
        </div>
      </div>

      {/* Menu Contextuel des Sections */}
      <nav className="section-nav" aria-label="Navigation des sections">
        <div className="section-nav__inner">
          <a href="#home">Profil</a>
          <a href="#formations">Formations</a>
          <a href="#certifications">Certifications</a>
          <a href="#experiences">Expériences</a>
          <a href="#projects">Projets</a>
          <a href="#skills">Compétences</a>
          <a href="#contacts">Contacts</a>
        </div>
      </nav>
    </header>
  );
}
