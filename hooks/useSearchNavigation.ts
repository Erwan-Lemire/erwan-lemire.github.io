/** Hook pour gérer la recherche et la navigation dans le portfolio */

import { useMemo, useState, type FormEvent } from 'react';
import { generateSearchTargets, type SearchTarget } from '@/utils';
import { useLocale } from '@/contexts/LocaleContext';

const SEARCH_RESULTS_LIMIT = 6;
function matchesQuery(target: SearchTarget, query: string): boolean {
  return (
    target.label.toLowerCase().includes(query) ||
    target.keywords.some((keyword) => keyword.includes(query))
  );
}

type UseSearchNavigationReturn = {
  query: string;
  searchOpen: boolean;
  searchResults: SearchTarget[];
  setQuery: (value: string) => void;
  setSearchOpen: (open: boolean) => void;
  handleSearchSubmit: (event: FormEvent<HTMLFormElement>, onNavigate: (id: string) => void) => void;
  handleSearchResultClick: (id: string, onNavigate: (id: string) => void) => void;
};

/** Gère la recherche localisée et la navigation vers les résultats. */
export function useSearchNavigation(): UseSearchNavigationReturn {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchTargets = useMemo(() => generateSearchTargets(locale), [locale]);

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return searchTargets
      .filter((target) => matchesQuery(target, normalizedQuery))
      .slice(0, SEARCH_RESULTS_LIMIT);
  }, [query, searchTargets]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>, onNavigate: (id: string) => void) => {
    event.preventDefault();
    // Sans résultat, la première cible ramène à la section profil.
    const target = searchResults[0] ?? searchTargets[0];
    setSearchOpen(false);
    onNavigate(target.id);
  };

  const handleSearchResultClick = (id: string, onNavigate: (id: string) => void) => {
    setQuery('');
    setSearchOpen(false);
    onNavigate(id);
  };

  return {
    query,
    searchOpen,
    searchResults,
    setQuery,
    setSearchOpen,
    handleSearchSubmit,
    handleSearchResultClick,
  };
}

