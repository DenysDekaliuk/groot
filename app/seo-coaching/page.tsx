import type { Metadata } from 'next';
import { Card, CardContent } from "../../src/components/ui/card";
import { Badge } from "../../src/components/ui/badge";
import { Button } from "../../src/components/ui/button";
import CTA from "../../src/components/CTA";

export const metadata: Metadata = {
  title: 'SEO Coaching - Leer SEO van de Experts | Groot Online',
  description: 'Persoonlijke SEO coaching voor ondernemers die zelf SEO willen leren. Van strategie tot uitvoering, leer van 10+ jaar praktijkervaring.',
  alternates: {
    canonical: '/seo-coaching/',
  },
  openGraph: {
    title: 'SEO Coaching - Leer SEO van de Experts | Groot Online',
    description: 'Persoonlijke SEO coaching voor ondernemers die zelf SEO willen leren. Van strategie tot uitvoering, leer van 10+ jaar praktijkervaring.',
    url: 'https://grotonline.nl/seo-coaching/',
  },
};

export default function SEOCoaching() {
  return (
    <main className="pt-20">
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-6 bg-primary/10 text-primary border-primary/30">
              Professionele SEO Coaching
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Hands on coaching en{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ervaring delen
              </span>{" "}
              zodat je direct zelf aan de slag kunt
            </h1>
            <div className="mt-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                KLIK HIER
              </Button>
            </div>
          </div>

          {/* Client Logos */}
          <div className="mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
              <div className="text-lg font-bold text-muted-foreground">Boer & Croon</div>
              <div className="text-lg font-bold text-muted-foreground">Coop</div>
              <div className="text-lg font-bold text-muted-foreground">Strukton</div>
              <div className="text-lg font-bold text-muted-foreground">Overheid</div>
              <div className="text-lg font-bold text-muted-foreground">Ultimaker</div>
              <div className="text-lg font-bold text-muted-foreground">UNLP</div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Waarom SEO Coaching?</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    SEO coaching is ideaal voor bedrijven die zelf de controle willen houden over hun SEO strategie 
                    en uitvoering, maar wel de expertise en begeleiding nodig hebben van een ervaren specialist.
                  </p>
                  <p>
                    In plaats van SEO werk uit te besteden, leer je door hands-on coaching hoe je zelf effectieve 
                    SEO toepast. Dit geeft je meer controle, flexibiliteit en uiteindelijk ook kostenbesparing.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Wat krijg je?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Persoonlijke begeleiding van een ervaren SEO specialist</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Praktische werkwijzen en tools</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Direct toepasbare strategieën</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Doorlopende ondersteuning</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">Voor wie?</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Online marketing teams</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Ondernemers die zelf SEO willen leren</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Bedrijven met beperkt budget</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span>Teams die meer autonomie willen</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Onze Coaching Aanpak</h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-primary">1</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">Assessment</h3>
                      <p className="text-muted-foreground text-sm">
                        We analyseren je huidige SEO situatie en bepalen samen je leerdoelen
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-primary">2</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">Praktische Sessies</h3>
                      <p className="text-muted-foreground text-sm">
                        Hands-on coaching met echte projecten en directe feedback
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-primary">3</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">Implementatie</h3>
                      <p className="text-muted-foreground text-sm">
                        Je past de geleerde strategieën toe onder begeleiding
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <CTA />
    </main>
  );
}