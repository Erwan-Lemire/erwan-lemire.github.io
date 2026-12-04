import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useSyncExternalStore, type FormEvent } from 'react';
import type { SearchTarget } from '@/utils';
import { SectionNav } from './SectionNav';
import { useLocale } from '@/contexts/LocaleContext';

type Theme = 'light' | 'dark';

const THEME_CHANGE_EVENT = 'portfolio-theme-change';
const THEME_STORAGE_KEY = 'portfolio-theme';
const LIGHT_COLOR_SCHEME = '(prefers-color-scheme: light)';
let inMemoryTheme: Theme | undefined;

function getPreferredTheme(): Theme {
  return window.matchMedia(LIGHT_COLOR_SCHEME).matches ? 'light' : 'dark';
}

function getStoredTheme(): Theme {
  if (inMemoryTheme) {
    return inMemoryTheme;
  }

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
  } catch {
    return getPreferredTheme();
  }

  return getPreferredTheme();
}

function subscribeToTheme(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      inMemoryTheme = undefined;
      document.documentElement.dataset.theme = getStoredTheme();
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

type HeaderProps = {
  timelinePage?: boolean;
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
  timelinePage = false,
  navVisible,
  query,
  searchOpen,
  searchResults,
  onQueryChange,
  onSearchOpen,
  onSearchSubmit,
  onSearchResultClick,
}: HeaderProps) {
  const { locale, setLocale, t } = useLocale();
  const theme = useSyncExternalStore(subscribeToTheme, getStoredTheme, () => 'dark');

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      inMemoryTheme = undefined;
    } catch {
      inMemoryTheme = nextTheme;
    }

    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const handleScroll = () => onSearchOpen(false);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchOpen, onSearchOpen]);

  return (
    <header className={`site-header ${navVisible ? '' : 'site-header--hidden'}`}>
      <div className="site-nav section-card">
        <div className="site-nav__inner">
          <a className="brand-lockup" href={timelinePage ? '/#home' : '#home'} aria-label={t.header.homeLabel}>
            <span className="brand-lockup__mark">
              <Image src="/assets/brand/logo.png" alt={t.header.logoAlt} width={36} height={36} priority />
            </span>
            <span className="brand-lockup__text">Erwan Lemire</span>
          </a>

          <Link className="timeline-link" href={timelinePage ? '/' : '/timeline/'}>
            {timelinePage ? t.timeline.back : t.timeline.title}
          </Link>

          <form className="site-nav__search" onSubmit={onSearchSubmit} role="search">
            <label className="sr-only" htmlFor="portfolio-search">
              {t.header.search}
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
                placeholder={t.header.search}
                autoComplete="off"
              />
              <button type="submit">{t.header.submitSearch}</button>
            </div>
            {searchOpen && query.trim().length > 0 && searchResults.length > 0 && (
              <div className="search-results" aria-label={t.header.searchResults}>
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

          <div className="site-nav__actions" aria-label={t.header.preferences}>
            <button
              type="button"
              className="language-toggle"
              onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
              aria-label={t.header.switchToEnglish}
              lang={locale === 'fr' ? 'en' : 'fr'}
              title={t.header.switchToEnglish}
            >
              {t.header.englishShort}
            </button>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.header.enableLight : t.header.enableDark}
              aria-pressed={theme === 'dark'}
            >
              <span className="theme-toggle__icon" aria-hidden="true">
                {theme === 'dark' ? '☀' : '☾'}
              </span>
              <span className="theme-toggle__label">
                {theme === 'dark' ? t.header.light : t.header.dark}
              </span>
            </button>
          </div>
        </div>
      </div>

      <SectionNav framed={false} homePage={!timelinePage} />
    </header>
  );
}
