import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Erwan Lemire - Portfolio',
  description:
    'Portfolio de Erwan Lemire',
  icons: {
    icon: '/logo.ico',
    shortcut: '/logo.ico',
    apple: '/logo.png',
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