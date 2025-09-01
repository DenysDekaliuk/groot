import './globals.css';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'SEO Bureau Utrecht - Groot Online | Winstgevend SEO vanaf €1M omzet',
  description: 'Voor MKB-bedrijven vanaf €1M omzet die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.',
  keywords: 'SEO bureau Utrecht, SEO specialist, online marketing, zoekmachine optimalisatie, MKB, organische groei',
  authors: [{ name: 'Groot Online' }],
  creator: 'Groot Online',
  publisher: 'Groot Online',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://grotonline.nl'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://grotonline.nl',
    siteName: 'Groot Online',
    title: 'SEO Bureau Utrecht - Groot Online | Winstgevend SEO vanaf €1M omzet',
    description: 'Voor MKB-bedrijven vanaf €1M omzet die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.',
    images: [
      {
        url: '/hero-real-office.jpg',
        width: 1200,
        height: 630,
        alt: 'Groot Online SEO Bureau Utrecht',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Bureau Utrecht - Groot Online | Winstgevend SEO vanaf €1M omzet',
    description: 'Voor MKB-bedrijven vanaf €1M omzet die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.',
    images: ['/hero-real-office.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://grotonline.nl/#organization",
              "name": "Groot Online",
              "url": "https://grotonline.nl",
              "logo": "https://grotonline.nl/logo.png",
              "description": "Specialistisch SEO bureau in Utrecht voor MKB-bedrijven vanaf €1M omzet. Winstgevende organische groei zonder loze beloftes.",
              "foundingDate": "2013",
              "founder": {
                "@type": "Person",
                "name": "Maurice Kooiker"
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Utrecht",
                "addressCountry": "NL"
              },
              "telephone": "+31-6-12345678",
              "email": "info@grotonline.nl",
              "priceRange": "€€€",
              "openingHours": "Mo-Fr 09:00-17:00",
              "serviceArea": {
                "@type": "Country",
                "name": "Nederland"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "SEO Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Linear Reality Check",
                      "description": "Betaalde intake (€67), verrekend bij doorstart. Grondige analyse van je huidige SEO-situatie en potentie.",
                      "provider": {
                        "@id": "https://grotonline.nl/#organization"
                      }
                    },
                    "price": "67",
                    "priceCurrency": "EUR"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "SEO Optimalisatie",
                      "description": "Strategische SEO voor MKB-bedrijven om van organisch verkeer je meest winstgevende kanaal te maken.",
                      "provider": {
                        "@id": "https://grotonline.nl/#organization"
                      }
                    }
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "25",
                "bestRating": "5",
                "worstRating": "1"
              },
              "review": [
                {
                  "@type": "Review",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5"
                  },
                  "author": {
                    "@type": "Organization",
                    "name": "123kast.nl"
                  },
                  "reviewBody": "Proactief, meedenken, duidelijke stijging in conversies."
                },
                {
                  "@type": "Review",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5"
                  },
                  "author": {
                    "@type": "Organization",
                    "name": "Boer & Croon"
                  },
                  "reviewBody": "We kozen voor Groot Online vanwege de vakinhoudelijke expertise. Ze komen rustig en specialistisch over, weten waar ze het over hebben en werken transparant en snel."
                }
              ]
            })
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        }>
          {children}
        </Suspense>
      </body>
    </html>
  );
}