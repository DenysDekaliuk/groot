import { Badge } from "./ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Hoe snel zie ik resultaat?",
      answer: "De eerste signalen van verbetering zie je meestal binnen 4-6 weken. Significante groei in organisch verkeer ervaren de meeste klanten binnen 3-6 maanden. Dit hangt af van je huidige positie, concurrentie en de technische staat van je website."
    },
    {
      question: "Wat gebeurt er na de Linear Reality Check?",
      answer: "Na de check kijken we samen hoe de problemen opgelost kunnen worden. Dat kan met ons, maar je kunt het ook meenemen naar je huidige SEO- of online marketingbureau. We zijn eerlijk: zien we geen kansen, dan zeggen we dat direct. Zien we ze wel, dan weet je precies waar het verschil gemaakt kan worden."
    },
    {
      question: "Hoe werkt jullie AI-aanpak?",
      answer: "Onze AI is ingebouwd in hoe we werken. Analyses die normaal dagen kosten, zijn nu 3x zo snel klaar en scherper dan ooit. Content wordt niet alleen sneller geproduceerd, maar ook beter afgestemd op klantintentie en merk. \n\nVoor e-commerce hebben we zelfs tools die delen van je site op automatische piloot kunnen draaien, terwijl wij de regie houden. En waar anderen nog zoeken naar hoe chatbots en nieuwe AI-lagen in Google hun rankings beïnvloeden, hebben wij die kennis al in huis."
    },
    {
      question: "Zijn jullie alleen actief in Utrecht?",
      answer: "We zijn gevestigd in Utrecht, maar werken met klanten door heel Nederland. Online samenwerken is voor ons standaard en waar nodig zitten we bij je aan tafel."
    },
    {
      question: "Moet ik zelf content maken?",
      answer: "Dat bepaal je zelf. We kunnen de volledige creatie van relevante content en sterke content uit handen nemen, maar sommige ondernemers kiezen ervoor om bepaalde teksten zelf te schrijven. In beide gevallen zorgen wij dat de kwaliteit klopt én dat het converteert."
    }
  ];

  return (
    <section className="py-20 bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Veelgestelde{" "}
            <span style={{ color: '#5DE991' }}>
              vragen
            </span>
          </h2>
          <p className="text-gray-300 text-lg">
            Alles wat je wilt weten over onze aanpak
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-slate-700/80 border-0 rounded-xl px-6 py-2 data-[state=open]:bg-slate-700"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6" suppressHydrationWarning>
                  <span className="text-lg font-medium text-white">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 leading-relaxed pb-6 whitespace-pre-line">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;