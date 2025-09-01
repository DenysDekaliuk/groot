import type { Metadata } from 'next';
import { Card, CardContent } from "../../src/components/ui/card";
import { Badge } from "../../src/components/ui/badge";
import { Button } from "../../src/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Case Studies - Bewezen SEO Resultaten | Groot Online',
  description: 'Bekijk onze case studies en ontdek hoe we MKB-bedrijven hebben geholpen met +32% gemiddelde omzetgroei door strategische SEO. Echte resultaten, echte verhalen.',
  alternates: {
    canonical: '/cases/',
  },
  openGraph: {
    title: 'Case Studies - Bewezen SEO Resultaten | Groot Online',
    description: 'Bekijk onze case studies en ontdek hoe we MKB-bedrijven hebben geholpen met +32% gemiddelde omzetgroei door strategische SEO.',
    url: 'https://grotonline.nl/cases/',
  },
};

export default function Cases() {
  const cases = [
    {
      title: "Personeel en Salaris",
      description: "SEO Project",
      tags: ["Migratie", "SEO"],
      slug: "personeel-en-salaris"
    },
    {
      title: "Fitshape", 
      description: "SEO Migratie & Doorlopend",
      tags: ["Migratie", "SEO"],
      slug: "fitshape"
    },
    {
      title: "Virtual-store.net",
      description: "Linkbuilding & SEO",
      tags: ["Linkbuilding", "SEO"],
      slug: "virtual-store-net"
    },
    {
      title: "Barraca",
      description: "SEO Migratie",
      tags: ["Migratie"],
      slug: "barraca"
    },
    {
      title: "Claus Park Collection",
      description: "SEO Migratie",
      tags: ["Migratie"],
      slug: "claus-park-collection"
    },
    {
      title: "UNLP",
      description: "SEO Migratie & Doorlopend",
      tags: ["Linkbuilding", "SEO"],
      slug: "unlp"
    }
  ];

  return (
    <main className="pt-20">
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 bg-primary/10 text-primary border-primary/30">
              SEO Cases
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Niet alleen maar roepen dat je{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SEO begrijpt
              </span>, maar ook laten zien!
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Hieronder vind je een selectie aan cases als voorbeeld. Mocht je vragen hebben 
              over een case of over de aanpak, laat het dan gerust weten!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cases.map((caseItem, index) => (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg group">
                <CardContent className="p-6">
                  <div className="mb-4">
                    {caseItem.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="mr-2 mb-2 bg-primary/10 text-primary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{caseItem.title}</h3>
                  <p className="text-muted-foreground mb-4">{caseItem.description}</p>
                  <Link href={`/case-studies/${caseItem.slug}`}>
                    <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}