import type { Metadata } from 'next';
import './globals.css';
import { LocaleProvider } from '@/contexts/LocaleContext';

const appearanceInitializationScript = `
  try {
    const storedTheme = localStorage.getItem('portfolio-theme');
    document.documentElement.dataset.theme =
      storedTheme === 'light' || storedTheme === 'dark'
        ? storedTheme
        : matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
  } catch {
    document.documentElement.dataset.theme = 'dark';
  }

  try {
    const storedLocale = localStorage.getItem('portfolio-locale');
    const locale = storedLocale === 'en' || storedLocale === 'fr'
      ? storedLocale
      : navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  } catch {
    const locale = navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  }
`;

export const metadata: Metadata = {
  title: 'Erwan Lemire | Portfolio',
  description: "Portfolio d\'Erwan Lemire - Diplômé en génie des technologies de l'information spécialisé en réseau et cybersécurité.",
  keywords: 'réseau, cybersécurité, ingénierie, portfolio, TI',
  authors: [{ name: 'Erwan Lemire' }],
  icons: {
    icon: '/assets/brand/logo.ico',
    shortcut: '/assets/brand/logo.ico',
    apple: '/assets/brand/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_CA',
    url: 'https://erwan-lemire.github.io',
    title: 'Erwan Lemire | Portfolio',
    description: "Portfolio d'Erwan Lemire - Diplômé en génie des technologies de l'information.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1E1E1E" />
        <script dangerouslySetInnerHTML={{ __html: appearanceInitializationScript }} />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}