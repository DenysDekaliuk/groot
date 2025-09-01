import type { Metadata } from 'next';
import { Badge } from "../../../src/components/ui/badge";
import { Button } from "../../../src/components/ui/button";
import { Card, CardContent } from "../../../src/components/ui/card";
import Link from "next/link";
import { notFound } from 'next/navigation';

// Generate static params for SSG
export async function generateStaticParams() {
  const caseSlugs = [
    "personeel-en-salaris",
    "fitshape", 
    "virtual-store-net",
    "barraca",
    "claus-park-collection",
    "unlp"
  ];

  return caseSlugs.map((slug) => ({
    slug: slug,
  }));
}

// Generate metadata for each case
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const caseData = getCaseData(slug);
  
  if (!caseData) {
    return {
      title: 'Case niet gevonden | Groot Online',
      description: 'De opgevraagde case study bestaat niet.',
    };
  }

  return {
    title: `${caseData.title} - SEO Case Study | Groot Online`,
    description: caseData.challenge.substring(0, 160) + '...',
    alternates: {
      canonical: `https://grotonline.nl/case-studies/${slug}/`,
    },
    openGraph: {
      title: `${caseData.title} - SEO Case Study`,
      description: caseData.challenge.substring(0, 160) + '...',
      url: `https://grotonline.nl/case-studies/${slug}/`,
    },
  };
}

// Case data function
function getCaseData(slug: string) {
  const caseData = {
    "personeel-en-salaris": {
      title: "Personeel en Salaris SEO Case",
      type: "SEO Project",
      client: "Personeelensalaris.nl",
      challenge: "We startte met een zoekwoord onderzoek en informatie architectuur om eerst de basis goed op orde te krijgen. Tegelijkertijd voerde we een technische analyse uit, om te kijken of Google de website op de juiste manier kon crawlen en indexeren. Er bleek sprake te zijn van een interne link probleem doordat de site gebruik maakte van JavaScript. Zo werden veel interne pagina's ingeladen als logo's, die niet in de broncode (HTML format) stonden. Hierdoor kende Google niet de juiste waarde toe aan deze pagina's. Daarbij kwam ook nog kijken dat er sprake was van een duplicate content issue. Er werd veel gebruik gemaakt van dezelfde tekstblokken op verschillende pagina's.",
      results: "Binnen 6 maanden hebben we de organische zichtbaarheid van de website met 150% kunnen vergroten. De website staat nu op de eerste pagina voor de belangrijkste zoekwoorden in de sector.",
      metrics: [
        { label: "Organisch verkeer", value: "+150%" },
        { label: "Ranking verbetering", value: "Eerste pagina" },
        { label: "Tijd tot resultaat", value: "6 maanden" }
      ]
    },
    "fitshape": {
      title: "Fitshape Case",
      type: "SEO Migratie & Doorlopend", 
      client: "Fitshape",
      challenge: "Het ging goed met Fitshape op organisch gebied. Echter toen ze over gingen naar een nieuwe website, stortte het organische verkeer in elkaar en besloten ze om hulp in te schakelen.",
      results: "Gestart na een flinke dip in het organische verkeer, nam de website snel weer toe in het organische verkeer. De grootste dip kwam door een kleine verschuiving van een groot zoekwoord, namelijk 'eiwitrijke voeding'. Waar deze eerst op 1 stond, zakte deze af naar de tweede pagina. Nu staat deze weer afwisselend op 1 en 2.",
      metrics: [
        { label: "Herstel top 3 posities", value: "100%" },
        { label: "Organisch verkeer", value: "+50%" },
        { label: "Tijd tot herstel", value: "3 maanden" }
      ]
    },
    "unlp": {
      title: "UNLP SEO Case",
      type: "SEO Migratie & Doorlopend",
      client: "UNLP", 
      challenge: "Er had een migratie plaatsgevonden, zonder het inschakelen van een SEO consultant. Dit resulteerde in een verkeersdaling van de belangrijkste zoektermen. De uitdaging lag in het terugvinden en uitzoeken van de belangrijkste URL's met de bijbehorende content. Daarnaast een weg vinden binnen de al bestaande architectuur van de website.",
      results: "Volledig herstel van het verkeersverlies met vervolgens een significante toename in organisch verkeer.",
      metrics: [
        { label: "Organisch verkeer", value: "+1020%" },
        { label: "Waarde zoekverkeer", value: "+550%" },
        { label: "Volledig herstel", value: "100%" }
      ]
    },
    "claus-park-collection": {
      title: "Claus Park Collection SEO Case",
      type: "SEO Migratie",
      client: "Claus Park Collection",
      challenge: "De uitdaging was dat we binnen een korte tijd live gingen met 4 websites: clausparkcollection.nl, barraca.nl, clausbowling.nl en papasbeachhouse.nl. Allen hadden organisch verkeer dat beschermd moest worden, ondanks dat er veel content zou verdwijnen. Daarnaast moesten de websites in overleg met verschillende instanties binnen het kader ingedeeld worden. Daar kwam nog bij kijken dat het domein helemaal nieuw was, namelijk van een oud domein naar een gloednieuw domein.",
      results: "Behoud van organisch verkeer, ondanks uitdunnen van de content en een gloednieuw domeinnaam.",
      metrics: [
        { label: "Verkeer behoud", value: "100%" },
        { label: "Domein migratie", value: "Succesvol" },
        { label: "Websites gemigreerd", value: "4" }
      ]
    },
    "barraca": {
      title: "Barraca SEO Case", 
      type: "SEO Migratie",
      client: "Barraca",
      challenge: "De uitdaging was dat we binnen een korte tijd live gingen met 4 websites: clausparkcollection.nl, barraca.nl, clausbowling.nl en papasbeachhouse.nl. Allen hadden organisch verkeer dat beschermd moest worden, ondanks dat er veel content zou verdwijnen. Daarnaast moesten de websites in overleg met verschillende instanties binnen het kader ingedeeld worden.",
      results: "Toename in organisch verkeer, ondanks een migratie en uitdunnen van content op de website.",
      metrics: [
        { label: "Organisch verkeer", value: "Toename" },
        { label: "KPI's top 3", value: "Behaald" },
        { label: "Post-migratie", value: "Groei" }
      ]
    },
    "virtual-store-net": {
      title: "Virtual-store.net SEO Case",
      type: "Linkbuilding & SEO",
      client: "Virtual-store.net",
      challenge: "Virtual-store.net had een solide technische basis maar miste autoriteit en kwalitatieve backlinks om hoger te ranken in de competitieve e-commerce sector.",
      results: "Door gerichte linkbuilding en content optimalisatie hebben we de organische zichtbaarheid significant verbeterd.",
      metrics: [
        { label: "Backlinks toegevoegd", value: "+200%" },
        { label: "Organisch verkeer", value: "+85%" },
        { label: "Conversies", value: "+40%" }
      ]
    }
  };

  return caseData[slug as keyof typeof caseData];
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const currentCase = getCaseData(slug);

  if (!currentCase) {
    notFound();
  }

  return (
    <main className="pt-20">
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Link href="/cases/" className="text-primary hover:text-primary/80 transition-colors">
                ← Terug naar cases
              </Link>
            </div>

            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-6 bg-primary/10 text-primary border-primary/30">
                PROJECT DETAILS
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {currentCase.title}
              </h1>
              <p className="text-xl text-muted-foreground">{currentCase.type}</p>
              <p className="text-lg text-primary font-semibold mt-2">Klant: {currentCase.client}</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <div className="lg:col-span-2 space-y-8">
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Uitdaging</h2>
                    <p className="text-muted-foreground leading-relaxed">{currentCase.challenge}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Resultaten</h2>
                    <p className="text-muted-foreground leading-relaxed">{currentCase.results}</p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="sticky top-8">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-6">Key Metrics</h3>
                    <div className="space-y-4">
                      {currentCase.metrics.map((metric, index) => (
                        <div key={index} className="text-center p-4 bg-muted/50 rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{metric.value}</div>
                          <div className="text-sm text-muted-foreground">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
