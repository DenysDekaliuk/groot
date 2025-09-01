'use client'

import { Button } from "../../src/components/ui/button";
import { Card, CardContent } from "../../src/components/ui/card";
import { Badge } from "../../src/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../src/components/ui/accordion";
import { CheckCircle, Target, Calendar, Play } from "lucide-react";
import { useEffect } from "react";

export default function StartDirect() {
  useEffect(() => {
    // Load Calendly script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <main className="pt-20">
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  Start Direct met je{" "}
                  <span className="text-primary">Linear Reality Check</span>
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8">
                  Boek een gesprek en we laten je de roadmap zien om meer omzet te genereren. Dit is wat we gaan bespreken:
                </p>
              </div>

              {/* Discussion Points */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Huidige Performance Analyse</h3>
                    <p className="text-muted-foreground">
                      Een volledige review van je huidige SEO prestaties, vergeleken met je directe concurrenten.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Groeikansen Identificatie</h3>
                    <p className="text-muted-foreground">
                      "Low hanging fruit" die je direct kunt aanpakken voor snelle resultaten.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Verbeterpunten in Kaart</h3>
                    <p className="text-muted-foreground">
                      Een realistische scope van hoe lang het duurt om jouw doelen te bereiken.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Marktpotentieel Berekening</h3>
                    <p className="text-muted-foreground">
                      Een data-gedreven prognose die laat zien hoeveel meer traffic en conversies mogelijk zijn.
                    </p>
                  </div>
                </div>
              </div>

              {/* Free & Non-binding Section */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">Gratis & Niet-bindend</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Dit gesprek is volledig gratis en verplicht je tot niets. We delen gewoon onze expertise en laten je zien wat er mogelijk is.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Calendar */}
            <div className="lg:sticky lg:top-8">
              <Card className="border-primary/20">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-foreground mb-2">Plan je Linear Reality Check</h2>
                    <p className="text-muted-foreground">Kies een tijdstip dat jou uitkomt</p>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted-foreground">30 minuten gesprek</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Play className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted-foreground">Online via Google Meet</span>
                    </div>
                  </div>

                  {/* Calendly Widget */}
                  <div 
                    className="calendly-inline-widget" 
                    data-url="https://calendly.com/groot-online/linear-reality-check"
                    style={{ minWidth: '320px', height: '700px' }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Veelgestelde <span className="text-primary">Vragen</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Alles wat je moet weten over de Linear Reality Check
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  Wat is een Linear Reality Check precies?
                </AccordionTrigger>
                <AccordionContent>
                  Een Linear Reality Check is een gestructureerde analyse van je huidige SEO situatie. We kijken naar je technische basis, content strategie, en marktpotentieel om een realistische roadmap te maken voor groei.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  Hoe lang duurt het gesprek?
                </AccordionTrigger>
                <AccordionContent>
                  Het gesprek duurt ongeveer 30 minuten. We gebruiken deze tijd efficiënt om je huidige situatie te begrijpen en je een duidelijk beeld te geven van je kansen.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">
                  Wat krijg ik na het gesprek?
                </AccordionTrigger>
                <AccordionContent>
                  Na het gesprek ontvang je een samenvatting van onze bevindingen en een concrete roadmap met de volgende stappen. Dit geeft je een duidelijk beeld van wat er mogelijk is en hoe je dit kunt aanpakken.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">
                  Is dit gesprek echt gratis?
                </AccordionTrigger>
                <AccordionContent>
                  Ja, het gesprek is volledig gratis en verplicht je tot niets. We delen gewoon onze expertise en laten je zien wat er mogelijk is. Het is onze manier om je te helpen een weloverwogen beslissing te maken.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
    </main>
  );
}