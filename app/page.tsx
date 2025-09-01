import type { Metadata } from 'next';
import Header from "../src/components/Header";
import Hero from "../src/components/Hero";
import About from "../src/components/About";
import Recognition from "../src/components/Recognition";
import WhyUs from "../src/components/WhyUs";
import Services from "../src/components/Services";
import Process from "../src/components/Process";
import Results from "../src/components/Results";
import Testimonials from "../src/components/Testimonials";
import MarketingBureaus from "../src/components/MarketingBureaus";
import LinearRealityCheck from "../src/components/LinearRealityCheck";
import FAQ from "../src/components/FAQ";
import CTA from "../src/components/CTA";
import Footer from "../src/components/Footer";

export const metadata: Metadata = {
  title: 'SEO Bureau Utrecht - Groot Online | Wij zorgen dat SEO jouw meest winstgevende kanaal wordt',
  description: 'Voor MKB-bedrijven vanaf €1M omzet per jaar die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.',
  keywords: 'SEO bureau Utrecht, SEO optimalisatie, zoekmachine optimalisatie, AI SEO, MKB SEO, organisch verkeer',
  authors: [{ name: 'Groot Online' }],
  alternates: {
    canonical: 'https://grotonline.nl/',
  },
  openGraph: {
    title: 'SEO Bureau Utrecht - Groot Online | Wij zorgen dat SEO jouw meest winstgevende kanaal wordt',
    description: 'Voor MKB-bedrijven vanaf €1M omzet per jaar die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.',
    url: 'https://grotonline.nl/',
    siteName: 'Groot Online',
    locale: 'nl_NL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Bureau Utrecht - Groot Online',
    description: 'Voor MKB-bedrijven vanaf €1M omzet per jaar die genoeg hebben van loze beloftes.',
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

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Groot Online',
    description: 'AI-first SEO bureau voor MKB-bedrijven vanaf €1M omzet',
    url: 'https://grotonline.nl/',
    logo: 'https://grotonline.nl/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+31-20-1234567',
      contactType: 'customer service',
      areaServed: 'NL',
      availableLanguage: 'Dutch'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Maliebaan 45',
      addressLocality: 'Utrecht',
      postalCode: '3581 CA',
      addressCountry: 'NL'
    },
    sameAs: [
      'https://www.linkedin.com/company/groot-online',
      'https://twitter.com/grootonline'
    ],
    foundingDate: '2020',
    numberOfEmployees: '10-50',
    serviceArea: {
      '@type': 'Country',
      name: 'Netherlands'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SEO Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO Optimalisatie',
            description: 'Volledige SEO begeleiding voor MKB-bedrijven'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Technische SEO',
            description: 'Technische optimalisatie van websites'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Linkbuilding',
            description: 'Autoriteit opbouwen door kwalitatieve links'
          }
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen" suppressHydrationWarning>
        <Header />
        <Hero />
        <About />
        <Recognition />
        <WhyUs />
        <Services />
        <Process />
        <Results />
        <Testimonials />
        <LinearRealityCheck />
        <MarketingBureaus />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </>
  );
}