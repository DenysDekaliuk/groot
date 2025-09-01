import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
const Services = () => {
  const services = [{
    title: "Migratie",
    description: "Begeleiding bij het migreren van uw website om organische bezoekers en je vindbaarheid te behouden.",
    icon: "🔄"
  }, {
    title: "Zoekwoorden onderzoek",
    description: "Waar zoeken je potentiële klanten naar en hoe kun je jouw website het beste indelen?",
    icon: "🔍"
  }, {
    title: "Autoriteit",
    description: "Profiteer van de unieke kennis omtrent linkbuilding, altijd up to date met het huidige algoritme.",
    icon: "🏆"
  }, {
    title: "Lokale SEO",
    description: "Zoekmachine optimalisatie voor betere vindbaarheid op lokaal niveau.",
    icon: "📍"
  }, {
    title: "Technische SEO",
    description: "Net een nieuwe website of hulp nodig met de technische aspecten van je website?",
    icon: "⚙️"
  }];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Onze SEO Diensten
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Volledige SEO-begeleiding om van zoekmachine-optimalisatie jouw meest winstgevende kanaal te maken
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;