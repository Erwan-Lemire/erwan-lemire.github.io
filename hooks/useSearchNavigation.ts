/**
 * Hook pour la recherche dans la navigation
 * Cherche les éléments spécifiques du portfolio
 */
import { useMemo, type FormEvent } from 'react';
import { useState } from 'react';
import { generateSearchTargets, type SearchTarget } from '@/utils';

const SEARCH_RESULTS_LIMIT = 6;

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

  // Générer les cibles de recherche basées sur le contenu
  const searchTargets = useMemo(() => generateSearchTargets(), []);

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    // Si pas de requête, retourner une liste vide (pas de propositions par défaut)
    if (!normalizedQuery) {
      return [];
    }

    // Chercher les éléments qui correspondent
    return searchTargets
      .filter((target) => {
        // Cherche dans le label
        if (target.label.toLowerCase().includes(normalizedQuery)) {
          return true;
        }
        // Cherche dans les keywords
        return target.keywords.some((keyword) => keyword.includes(normalizedQuery));
      })
      .slice(0, SEARCH_RESULTS_LIMIT);
  }, [query, searchTargets]);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>, onNavigate: (id: string) => void) => {
    event.preventDefault();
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

