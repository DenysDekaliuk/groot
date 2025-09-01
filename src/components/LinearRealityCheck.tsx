import { Button } from "./ui/button";
import { Check } from "lucide-react";

const LinearRealityCheck = () => {
  return <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                De <span className="text-primary">Linear Reality Check</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Ontdek waar je momenteel omzet misloopt en kom erachter hoeveel potentie er in je SEO zit. Dit is wat we gaan bespreken:
              </p>
            </div>

            {/* Discussion Points */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <Check className="w-4 h-4 text-primary" suppressHydrationWarning />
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
                  <Check className="w-4 h-4 text-primary" suppressHydrationWarning />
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
                  <Check className="w-4 h-4 text-primary" suppressHydrationWarning />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">Marktpotentieel Berekening</h3>
                  <p className="text-muted-foreground">
                    Een data-gedreven prognose die laat zien hoeveel meer traffic en conversies mogelijk zijn.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 font-semibold px-8 py-4 text-lg">
                <a href="/start-direct">Plan je Linear Reality Check</a>
              </Button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/stressed-webshop-entrepreneur.jpg" 
                alt="Stressed webshop entrepreneur" 
                className="w-full h-full object-cover" 
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default LinearRealityCheck;