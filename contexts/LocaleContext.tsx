/**
 * Gère la locale et les traductions du site.
 */

'use client';

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { translations, type Locale, type TranslationDictionary } from '@/i18n/translations';

const LOCALE_STORAGE_KEY = 'portfolio-locale';
const LOCALE_CHANGE_EVENT = 'portfolio-locale-change';
const DEFAULT_LOCALE: Locale = 'fr';
let inMemoryLocale: Locale | undefined;

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === 'fr' || value === 'en';
}

function getInitialLocale(): Locale {
  if (inMemoryLocale) {
    return inMemoryLocale;
  }

  const documentLocale = document.documentElement.lang;
  if (isLocale(documentLocale)) {
    return documentLocale;
  }

  try {
    const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(storedLocale)) {
      return storedLocale;
    }
  } catch {
    // Use the browser language fallback when storage is unavailable.
  }

  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

function updateDocumentMetadata(locale: Locale) {
  document.documentElement.lang = locale;
  document.documentElement.dataset.locale = locale;
  document.title = translations[locale].metadata.title;

  const description = translations[locale].metadata.description;
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', description);
  document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description);
  document.querySelector<HTMLMetaElement>('meta[property="og:locale"]')?.setAttribute('content', locale === 'fr' ? 'fr_CA' : 'en_CA');
}

function subscribeToLocale(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY || event.key === null) {
      inMemoryLocale = undefined;
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    getInitialLocale,
    () => DEFAULT_LOCALE,
  );

  useLayoutEffect(() => {
    if (document.documentElement.dataset.locale !== locale) {
      return;
    }

    document.documentElement.dataset.localeReady = 'true';
    updateDocumentMetadata(locale);
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    updateDocumentMetadata(nextLocale);

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      inMemoryLocale = undefined;
    } catch {
      inMemoryLocale = nextLocale;
    }

    inMemoryLocale = inMemoryLocale ?? nextLocale;
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: translations[locale],
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }

  return context;
}
