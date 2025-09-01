import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Start Direct - Linear Reality Check | Groot Online SEO Bureau',
  description: 'Plan je Linear Reality Check voor €67. Ontdek waar je momenteel omzet misloopt en kom erachter hoeveel potentie er in je SEO zit. Investering wordt verrekend bij doorstart.',
  alternates: {
    canonical: '/start-direct/',
  },
  openGraph: {
    title: 'Start Direct - Linear Reality Check | Groot Online SEO Bureau',
    description: 'Plan je Linear Reality Check voor €67. Ontdek waar je momenteel omzet misloopt en kom erachter hoeveel potentie er in je SEO zit.',
    url: 'https://grotonline.nl/start-direct/',
  },
};

export default function StartDirectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
