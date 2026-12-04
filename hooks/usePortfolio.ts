import { useLocale } from '@/contexts/LocaleContext';
import { getPortfolio } from '@/data/portfolio';

/** Retourne les données du portfolio dans la langue active. */
export function usePortfolio() {
  const { locale } = useLocale();
  return getPortfolio(locale);
}
