import { Card, CardContent } from "./ui/card";

const About = () => {
  const problems = [{
    title: "Elke maand hogere advertentiekosten, lagere marge",
    description: "Facebook en Google Ads worden duurder terwijl je conversies dalen. Je marge wordt steeds dunner."
  }, {
    title: "Afhankelijk van één kanaal",
    description: "Ads of marketplaces knijpen en alles valt stil. Je hebt geen controle over je eigen succes."
  }, {
    title: "SEO-bureau praat over rankings, niet over omzet",
    description: "Positie 3 voor \"zoekwoord X\" klinkt mooi, maar wat levert het op? Rankings zonder conversies zijn waardeloos."
  }, {
    title: "Geen voorspelbare groei",
    description: "Stress over de volgende order. Ad spend loopt op, winst blijft achter. Waar gaat dit heen?"
  }];
  const benefits = [{
    title: "Altijd omzet, ook als ads duurder worden",
    description: "Organische traffic is gratis traffic. Eenmaal goed gepositioneerd, blijf je zichtbaar zonder elke klik te betalen."
  }, {
    title: "Toekomstproof, zichtbaar in Google én Chatbots",
    description: "Waar jouw klanten ook zoeken - Google, ChatGPT, of andere AI-tools - jouw content wordt gevonden en aanbevolen."
  }, {
    title: "Niet langer gegijzeld door marketplaces",
    description: "Eigen klanten via je eigen kanaal. Geen commissies, geen plotselinge regelwijzigingen. Jij bepaalt je eigen succes."
  }];
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Waarom <span className="text-primary">Groot Online</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Voor MKB-bedrijven die genoeg hebben van loze beloftes en willen groeien via organisch verkeer.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Problems */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-8">De problemen die je herkent</h3>
              <div className="space-y-6">
                {problems.map((problem, index) => (
                  <Card key={index} className="border-l-4 border-l-destructive">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-foreground mb-2">{problem.title}</h4>
                      <p className="text-muted-foreground">{problem.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-8">De oplossing die wij bieden</h3>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-foreground mb-2">{benefit.title}</h4>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;