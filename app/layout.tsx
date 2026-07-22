import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Erwan Lemire | Portfolio',
  description: 'Portfolio d’Erwan Lemire, orienté réseau, cybersécurité et automatisation.',
  icons: {
    icon: '/assets/brand/logo.ico',
    shortcut: '/assets/brand/logo.ico',
    apple: '/assets/brand/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}