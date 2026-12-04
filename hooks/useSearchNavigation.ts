/**
 * Hook pour la recherche dans la navigation
 */
import { useMemo, type FormEvent } from 'react';
import { useState } from 'react';
import { SEARCH_TARGETS, SEARCH_RESULTS_LIMIT, type SearchTarget } from '@/constants';

type UseSearchNavigationReturn = {
  query: string;
  searchOpen: boolean;
  searchResults: SearchTarget[];
  setQuery: (value: string) => void;
  setSearchOpen: (open: boolean) => void;
  handleSearchSubmit: (event: FormEvent<HTMLFormElement>, onNavigate: (id: string) => void) => void;
  handleSearchResultClick: (id: string, onNavigate: (id: string) => void) => void;
};

export function useSearchNavigation(): UseSearchNavigationReturn {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return SEARCH_TARGETS.filter((target) => target.id !== 'home').slice(0, SEARCH_RESULTS_LIMIT);
    }

    return SEARCH_TARGETS.filter((target) => {
      if (target.label.toLowerCase().includes(normalizedQuery)) {
        return true;
      }
      return target.keywords.some((keyword) => keyword.includes(normalizedQuery) || normalizedQuery.includes(keyword));
    }).slice(0, SEARCH_RESULTS_LIMIT);
  }, [query]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>, onNavigate: (id: string) => void) => {
    event.preventDefault();
    const target = searchResults[0] ?? SEARCH_TARGETS[0];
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

