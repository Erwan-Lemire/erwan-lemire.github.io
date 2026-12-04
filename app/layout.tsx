import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Erwan Lemire - Réseau & Cybersécurité | Portfolio',
  description: 'Portfolio d\'Erwan Lemire - Finissant en génie des technologies de l\'information orienté réseau et cybersécurité.',
  keywords: 'réseau, cybersécurité, développement, Montréal, portfolio',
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
    title: 'Erwan Lemire - Réseau & Cybersécurité',
    description: 'Portfolio d\'Erwan Lemire - Finissant en génie des technologies de l\'information.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1E1E1E" />
      </head>
      <body>{children}</body>
    </html>
  );
}