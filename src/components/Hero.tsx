import { Button } from "./ui/button";
import { Check } from "lucide-react";

const Hero = () => {
  return <section className="min-h-screen bg-background relative overflow-hidden">
      {/* Background image with overlay - exact JustRank style */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url('/hero-real-office.jpg')`
        }}
        suppressHydrationWarning
      >
        <div className="absolute inset-0 bg-background/80" suppressHydrationWarning />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* SEO Bureau Utrecht label */}
          <h1 className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-6">
            SEO Bureau Utrecht
          </h1>
          
          {/* Main headline - exact JustRank style with green accent */}
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Wij zorgen dat SEO jouw{" "}
            <span className="text-primary">meest winstgevende kanaal wordt</span>
          </h2>

          {/* Subheading */}
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Voor MKB-bedrijven vanaf €1M omzet per jaar die genoeg hebben van loze beloftes. Je SEO uitbesteden zonder maanden te wachten, maar al in de eerste weken zichtbaar resultaat zien.
          </p>

          {/* CTA Button - exact JustRank green style */}
          <div className="mb-12">
            <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 font-semibold px-8 py-4 text-lg">
              <a href="/start-direct">Ontdek hoeveel omzet je nu misloopt</a>
            </Button>
          </div>

          {/* Trust indicators - centered vertically */}
          <div className="flex flex-col items-center gap-4 max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary mr-2" suppressHydrationWarning />
              Gemiddeld +32% omzetgroei in 6 maanden
            </div>
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary mr-2" suppressHydrationWarning />
              Maandelijks opzegbaar, geen langdurige contracten
            </div>
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-primary mr-2" suppressHydrationWarning />
              10+ jaar ervaring, 50+ bedrijven organisch laten groeien
            </div>
          </div>

          {/* Client logos section */}
          <div className="text-center">
            
             <div className="relative overflow-hidden max-w-xl mx-auto">
               <div className="flex animate-logo-scroll">
                 {/* First set of logos - only show 4 at a time */}
                 <div className="flex items-center justify-center flex-none gap-16 text-muted-foreground/60">
                   <div className="text-sm font-medium whitespace-nowrap">vr-expert.nl</div>
                   <div className="text-sm font-medium whitespace-nowrap">UNLP</div>
                   <div className="text-sm font-medium whitespace-nowrap">123kast.nl</div>
                   <div className="text-sm font-medium whitespace-nowrap">Boer & Croon</div>
                   <div className="text-sm font-medium whitespace-nowrap">Fitshape</div>
                   <div className="text-sm font-medium whitespace-nowrap">VR Owl</div>
                   <div className="text-sm font-medium whitespace-nowrap">Leapforce</div>
                   <div className="text-sm font-medium whitespace-nowrap">Ultimaker</div>
                 </div>
                 {/* Duplicate set for seamless loop */}
                 <div className="flex items-center justify-center flex-none gap-16 text-muted-foreground/60 ml-16">
                   <div className="text-sm font-medium whitespace-nowrap">vr-expert.nl</div>
                   <div className="text-sm font-medium whitespace-nowrap">UNLP</div>
                   <div className="text-sm font-medium whitespace-nowrap">123kast.nl</div>
                   <div className="text-sm font-medium whitespace-nowrap">Boer & Croon</div>
                   <div className="text-sm font-medium whitespace-nowrap">Fitshape</div>
                   <div className="text-sm font-medium whitespace-nowrap">VR Owl</div>
                   <div className="text-sm font-medium whitespace-nowrap">Leapforce</div>
                   <div className="text-sm font-medium whitespace-nowrap">Ultimaker</div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;