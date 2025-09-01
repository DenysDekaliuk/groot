import type { Metadata } from 'next';
import { Button } from "../../src/components/ui/button";
import { Card, CardContent } from "../../src/components/ui/card";
import { Badge } from "../../src/components/ui/badge";
import Results from "../../src/components/Results";
import CTA from "../../src/components/CTA";
import { Target, BarChart3, FileText, TrendingUp, Users, Code, Palette, Megaphone, Brain, Zap, Search } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Over Ons - Sander Volbeda & Groot Online | Specialistisch SEO Bureau',
  description: 'Leer meer over Sander Volbeda en het team van Groot Online. Meer dan 10 jaar ervaring in strategische SEO voor MKB-bedrijven met aantoonbare resultaten.',
  alternates: {
    canonical: '/over-ons/',
  },
  openGraph: {
    title: 'Over Ons - Sander Volbeda & Groot Online | Specialistisch SEO Bureau',
    description: 'Leer meer over Sander Volbeda en het team van Groot Online. Meer dan 10 jaar ervaring in strategische SEO voor MKB-bedrijven met aantoonbare resultaten.',
    url: 'https://grotonline.nl/over-ons/',
  },
};

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[70vh] bg-background relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
          style={{
            backgroundImage: `url(/assets/hero-real-office.jpg)`
          }}
          suppressHydrationWarning
        >
          <div className="absolute inset-0 bg-background/80" suppressHydrationWarning />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Over{" "}
              <span className="text-primary">Groot Online</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Een SEO-bureau uit Utrecht dat MKB-bedrijven helpt van SEO een winstgevend kanaal te maken. Geen loze beloftes, maar meetbare resultaten vanaf de eerste weken.
            </p>
            
            <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 font-semibold px-8 py-4 text-lg">
              <Link href="/start-direct">Plan de Linear Reality Check</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Introductie Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                SEO als <span className="text-primary">structurele groeimotor</span>
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  Groot Online is een SEO-bureau uit Utrecht. We werken met MKB-bedrijven vanaf 1 miljoen omzet die van SEO een winstgevend kanaal willen maken. Met ervaring uit meer dan vijftig trajecten laten we zien dat SEO geen kostenpost is, maar een structurele groeimotor voor je bedrijf.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="/assets/team-strategy.jpg" 
                  alt="Groot Online - SEO Bureau Utrecht" 
                  className="w-full h-full object-cover" 
                  suppressHydrationWarning
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onze Aanpak Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Onze <span className="text-primary">aanpak</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We geloven in een gestructureerde aanpak die resultaat oplevert. Geen quick wins, maar duurzame groei.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-none bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-primary" suppressHydrationWarning />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Analyse & Strategie</h3>
                <p className="text-muted-foreground">
                  We beginnen altijd met een grondige analyse van je huidige situatie en bepalen samen de beste route naar groei.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-8 h-8 text-primary" suppressHydrationWarning />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Technische Optimalisatie</h3>
                <p className="text-muted-foreground">
                  Van technische SEO tot content optimalisatie, we zorgen dat Google je website begrijpt en waardeert.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" suppressHydrationWarning />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Continue Groei</h3>
                <p className="text-muted-foreground">
                  SEO is geen eenmalige actie. We monitoren, optimaliseren en schalen je resultaten door.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-none">
            <CardContent className="p-12 bg-white">
              <div className="grid lg:grid-cols-3 gap-12 items-center">
                <div className="lg:col-span-1">
                  <div className="aspect-square rounded-xl overflow-hidden shadow-2xl">
                    <img src="/lovable-uploads/a04ce971-ed31-4a99-b2c9-4f1ae31b3a08.png" alt="Maurice Kooiker - Founder Groot Online" className="w-full h-full object-cover" suppressHydrationWarning />
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <h2 className="text-3xl font-bold text-black mb-4">Maurice Kooiker – SEO-strateeg & <span className="text-primary">founder</span></h2>
                  <Badge variant="outline" className="mb-6 bg-primary/10 text-primary border-primary/30">
                    Founder
                  </Badge>
                  <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                    <p>
                      Al meer dan tien jaar draait Maurice mee in search. Hij begon met eigen affiliate sites die hij schaalde en verkocht, zette uit hobby AI-projecten op die volledig geautomatiseerd content en traffic genereerden, en groeide uit tot strategisch adviseur voor bedrijven van multinational tot overheid en volwassen MKB.
                    </p>
                    <p>
                      Wat hem onderscheidt is de combinatie van ondernemerschap en strategie. Hij weet hoe het voelt om zelf te bouwen, te schalen en risico te nemen — en vertaalt die ervaring naar trajecten waar SEO geen kostenpost is, maar een winstkanaal.
                    </p>
                    <p>
                      Als founder is hij aanspreekpunt en eindverantwoordelijk voor elk project, met één focus: voorspelbare groei neerzetten.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Results />
      <CTA />
    </main>
  );
}