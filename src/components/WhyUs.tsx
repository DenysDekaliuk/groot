import { Card, CardContent } from "./ui/card";
import { Clock, Users, TrendingUp, Brain } from "lucide-react";

const WhyUs = () => {
  const benefits = [
    {
      title: "Meer dan een decennium aan SEO-ervaring",
      description: "Veel bureaus wachten af of volgen dezelfde algemene strategie. Wij hebben meer dan tien jaar ervaring en weten precies welke acties verschil maken. Stappen die direct aansluiten op je bedrijfsdoelen.",
      icon: Clock
    },
    {
      title: "50+ bedrijven die niet meer stilstaan", 
      description: "Te vaak betaal je maandelijks zonder dat er iets verandert. Meer dan vijftig MKB-bedrijven kozen voor ons en zagen wel beweging: groei in zichtbaarheid, verkeer en klanten.",
      icon: Users
    },
    {
      title: "SEO dat wél omzet binnenhaalt",
      description: "Rapportjes vol rankings en statistieken zeggen niets. Wij koppelen alles wat we doen direct aan leads en omzet, zodat je altijd ziet wat je investering oplevert.",
      icon: TrendingUp
    },
    {
      title: "AI als jouw geheime wapen",
      description: "Traditionele bureaus kunnen dit niet kopiëren. Met onze eigen AI-systemen heb je een unfair advantage: sneller, slimmer en schaalbaar groeien in search terwijl je concurrenten blijven hangen in oude SEO trucs.",
      icon: Brain
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            <span className="text-primary">Waarom</span> Groot Online?
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Als MKB-ondernemer weet je dat groei draait om klanten en omzet, niet om rankings of rapportjes. 
            Alles wat wij doen is gericht op het vergroten van jouw online aanwezigheid en het wegslaan van 
            concurrerende bedrijven met een heldere SEO strategie die wel resultaat oplevert.
          </p>
        </div>

        {/* Cards Grid with Central Logo */}
        <div className="max-w-5xl mx-auto relative">
          {/* Central Logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <img 
                src="/lovable-uploads/039a8897-9821-4e88-901c-27910ca00d5e.png" 
                alt="Groot Online Logo" 
                className="w-20 h-20 object-contain opacity-80"
                suppressHydrationWarning
              />
            </div>
          </div>

          {/* 2x2 Grid */}
          <div className="grid grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="group bg-white hover:shadow-xl transition-all duration-300 border-0 shadow-md rounded-xl overflow-hidden">
                  <CardContent className="p-8 text-center">
                    {/* Icon */}
                    <div className="mb-6 flex justify-center">
                      <IconComponent 
                        size={40} 
                        className="text-primary group-hover:text-primary transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]" 
                        strokeWidth={1.5}
                        suppressHydrationWarning
                      />
                    </div>
                    
                    {/* Title with green underline */}
                    <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors duration-300 relative">
                      {benefit.title}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-primary mt-2"></div>
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed text-sm mt-4">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;