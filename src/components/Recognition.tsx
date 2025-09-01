import { Card, CardContent } from "./ui/card";
import { AlertTriangle, TrendingDown, Clock, Target } from "lucide-react";

const Recognition = () => {
  const painPoints = [
    {
      icon: TrendingDown,
      text: "Je ziet niet wat SEO oplevert."
    },
    {
      icon: Clock,
      text: "Je betaalt maandelijks, maar er verandert weinig."
    },
    {
      icon: AlertTriangle,
      text: "Bureaus zijn reactief, niet proactief."
    },
    {
      icon: Target,
      text: "Er is geen roadmap, geen strategie, geen aansluiting bij je bedrijfsdoelen."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Organische zoekresultaten zijn <span className="text-primary">versnipperd</span>
              </h2>
              
              <div className="bg-orange-50 border-l-4 border-orange-400 p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Herken je jezelf hierin?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Als het gaat om voorspelbare groei, wordt zoekmachine optimalisatie vaak verkocht als dé oplossing. Maar eerlijk is eerlijk: waarschijnlijk heb je al eens in SEO optimalisatie geïnvesteerd en voelde je je bedrogen.
                </p>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Rapportages vol rankings en statistieken die niets zeggen. Bureaus die "optimaliseren" zonder ooit omzet te koppelen. Loze beloftes over plek één in de zoekresultaten van Google binnen 12 maanden. Blogs geschreven voor Google, niet voor je potentiële klanten.
              </p>

              <p className="text-gray-900 font-medium mb-6">
                Je bent hier omdat je vastloopt op één (of meer) van de volgende punten:
              </p>

              {/* Pain Points */}
              <div className="space-y-4 mb-8">
                {painPoints.map((point, index) => {
                  const IconComponent = point.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-1">
                        <IconComponent size={14} className="text-red-600" suppressHydrationWarning />
                      </div>
                      <p className="text-gray-700 font-medium">{point.text}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <p className="text-gray-700 leading-relaxed">
                  <strong>De waarheid:</strong> kijk naar de zoekresultaten in jouw branche: advertenties, kaarten, AI-overviews, People Also Ask-blokken, organische resultaten, bedrijvengidsen, content. Het is geen lijstje meer, het is een slagveld.
                </p>
              </div>

              <div className="bg-primary/5 border border-primary/20 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Om te winnen heb je geen eindeloze lijst zoekwoorden of oppervlakkige blogs nodig. Je hebt een strategie nodig die direct aansluit op klantintentie, omzet en online zichtbaarheid in alle lagen van Search.
                </p>
                
                <p className="text-gray-900 font-semibold">
                  Wij noemen dat de <span className="text-primary">Linear Search Strategy</span>, een aanpak die SEO verandert van kostenpost naar je meest winstgevende kanaal.
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:pl-8">
              <Card className="overflow-hidden shadow-xl">
                <CardContent className="p-0">
                  <img 
                    src="/lovable-uploads/432e6952-32df-4d90-8b59-f173f81b3fd8.png" 
                    alt="Google zoekresultaten met verschillende secties: AI Overview, Local Pack, People also ask, Traditional Organic"
                    className="w-full h-auto object-cover"
                    suppressHydrationWarning
                  />
                </CardContent>
              </Card>
              
              <p className="text-sm text-gray-500 mt-4 text-center italic">
                Zo zien zoekresultaten er vandaag uit: geen simpele lijst meer, maar een complex landschap
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;