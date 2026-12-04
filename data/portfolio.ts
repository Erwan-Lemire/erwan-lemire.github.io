import type { Locale } from '@/i18n/translations';
import { frenchPortfolio } from './portfolio.fr';
import { englishPortfolio } from './portfolio.en';

const portfolioByLocale = {
  fr: frenchPortfolio,
  en: englishPortfolio,
} satisfies Record<Locale, typeof frenchPortfolio>;

export function getPortfolio(locale: Locale) {
  return portfolioByLocale[locale];
}
