import { Button } from "./ui/button";

const CTA = () => {
  return (
    <section className="py-20" style={{ backgroundColor: '#5DE991' }}>
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 max-w-4xl mx-auto">
          Klaar om van SEO je meest winstgevende kanaal te maken?
        </h2>
        
        <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
          Plan de Linear Reality Check en kom erachter waar momenteel omzet weglekt
        </p>
        
        <Button 
          size="lg" 
          className="bg-white hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300"
          style={{ color: '#5DE991' }}
        >
          Plan de Linear Reality Check
        </Button>
      </div>
    </section>
  );
};

export default CTA;