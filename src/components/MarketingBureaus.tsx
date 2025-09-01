import { Button } from "./ui/button";
import { Check } from "lucide-react";

const MarketingBureaus = () => {
  const features = [
    "Gespecialiseerd in MKB-bedrijven 1M+",
    "Conversiegerichte website", 
    "Focus op omzet, niet op vanity metrics"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header section */}
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-gray-500 mb-8">
              A MESSAGE FROM OUR FOUNDER
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left column - Text content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                <span style={{color: '#5DE991'}}>De meeste</span> marketingbureaus zitten vol met 💩
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ze beloven gouden bergen met "meer traffic" en een dikke uitgebreide rapportage vol cijfers waar je niks aan hebt. Maar klanten? Omzet? Vergeet het maar.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nu hoor je overal: "AI search gaat Google vervangen". Ja, AI search is belangrijk en je wilt daar zichtbaar zijn. Maar laten we eerlijk zijn: op dit moment loopt nog steeds 80% van alle zoekopdrachten via Google. Wie dat onderschat, verliest klanten en sales.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                De meeste bureaus zijn druk met oppervlakkige blogs en linkjes van lage kwaliteit om de uren te schrijven, maar goede SEO is niet wat blogs online knallen en hopen dat Google je vindt. Het is strategisch kiezen waar je duurzaam omzet kunt pakken, gebaseerd op concurrentie en je huidige potentie.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dat vraagt om de juiste technische aanpassingen, content die ook converteert, en slimme inzet van AI-search naast Google. Alles draait om één ding: groei die je voelt in klanten en omzet, niet in vanity metrics.
              </p>
              
              <div className="bg-primary/5 border border-primary/20 p-6 rounded-lg mb-8">
                <p className="text-gray-700 leading-relaxed font-medium">
                  Wij zorgen ervoor dat jouw bedrijf zichtbaar wordt waar het er toe doet: in Google, Maps pack en in AI search. Zo leg je het fundament voor duurzame online groei in plaats van korte hype-resultaten.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1" style={{backgroundColor: '#5DE991'}}>
                      <Check size={14} className="text-white" suppressHydrationWarning />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Als je zoekt naar het juiste SEO bureau, dat verder kijkt dan bullsh*t en inspeelt op de toekomst, dan zit je hier goed.
              </p>

              <Button size="lg" className="text-white font-semibold hover:opacity-90" style={{backgroundColor: '#5DE991'}}>
                Plan de Linear Reality Check
              </Button>
            </div>

            {/* Right column - Image */}
            <div className="lg:pl-8">
              <div className="relative inline-block">
                <img 
                  src="/lovable-uploads/f6b6a547-1cc7-456b-8e4b-7610bd40c1bd.png" 
                  alt="Founder" 
                  className="w-full max-w-md h-auto rounded-lg shadow-lg"
                  suppressHydrationWarning
                />
                <div className="absolute bottom-4 left-4 text-white px-6 py-2 rounded-full font-medium" style={{backgroundColor: '#5DE991'}}>
                  Maurice, Founder
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingBureaus;