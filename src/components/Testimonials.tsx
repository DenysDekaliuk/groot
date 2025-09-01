import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
const Testimonials = () => {
  const testimonials = [{
    quote: "Ik denk dat we kunnen stellen dat de migratie heel succesvol is verlopen, zeker met de stijgingen in organisch verkeer die we terugzien. Ik ben erg tevreden met wat je voor ons hebt gedaan, dus bedankt daarvoor!",
    author: "Claus Park",
    company: "Park Facilities",
    result: "+45% organisch verkeer"
  }, {
    quote: "Bedankt voor je professionaliteit en vriendelijkheid. Net dat stukje extra werk leveren vinden wij belangrijk in samenwerkingen en dat heb je laten zien. Daarnaast zijn de beloftes keurig nagekomen; eerste pagina resultaten behaald binnen de beloofde tijdsduur.",
    author: "Jolart GMBH",
    company: "In-house Accessoires",
    result: "Eerste pagina rankings"
  }, {
    quote: "We beginnen op de eerste pagina te ranken voor de zoektermen uit de zoekwoord analyse en hebben onze sales verhoogd met 33% sinds afgelopen 2 maanden uit organisch verkeer.",
    author: "Virtual-Store.net",
    company: "E-commerce Platform",
    result: "+33% sales groei"
  }];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Wat Onze Klanten Zeggen
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Echte resultaten van echte klanten die hun SEO hebben uitbesteed aan Groot Online
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Badge variant="secondary" className="mb-3">{testimonial.result}</Badge>
                  <p className="text-muted-foreground italic mb-4">"{testimonial.quote}"</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;