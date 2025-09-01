import { Card, CardContent } from "./ui/card";
import { Eye, MapPin, Zap, Brain, Cog } from "lucide-react";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Analyse & Strategie",
      description: "We beginnen met een grondige analyse van je huidige SEO-situatie en bepalen samen de beste route naar groei.",
      icon: Eye
    },
    {
      number: "02", 
      title: "Technische Optimalisatie",
      description: "Je website wordt geoptimaliseerd voor zoekmachines en gebruikers, zodat Google je content beter kan vinden en indexeren.",
      icon: Cog
    },
    {
      number: "03",
      title: "Content & Linkbuilding",
      description: "We creëren waardevolle content die je doelgroep aanspreekt en bouwen autoriteit op via kwalitatieve links.",
      icon: Brain
    },
    {
      number: "04",
      title: "Monitoring & Optimalisatie",
      description: "We monitoren je prestaties continu en optimaliseren waar nodig om maximale resultaten te behalen.",
      icon: Zap
    },
    {
      number: "05",
      title: "Schaalbare Groei",
      description: "Je SEO-strategie wordt uitgebreid en geoptimaliseerd voor duurzame, schaalbare groei op lange termijn.",
      icon: MapPin
    }
  ];

  return (
    <section className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
        suppressHydrationWarning
      ></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-6 py-3 rounded-full tracking-wider uppercase">
              Strategic Framework
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight relative">
            <span className="relative z-10">Linear Search Methode</span>
            <div className="absolute inset-0 text-emerald-400/20 blur-lg scale-110 -z-10">
              Linear Search Methode
            </div>
          </h2>
          <div 
            className="w-24 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 mx-auto mb-6 rounded-full"
            suppressHydrationWarning
          ></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            5 stappen naar winstgevende SEO die écht werkt
          </p>
        </div>

        {/* Desktop layout: 3 top + 2 bottom */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          {/* Top row - 3 blocks */}
          <div className="grid grid-cols-3 gap-8 mb-8">
            {steps.slice(0, 3).map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <Card className="bg-slate-700 border-slate-600 rounded-xl overflow-hidden h-[280px]">
                    {/* Step number badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg" style={{ backgroundColor: '#5DE991' }}>
                      {step.number}
                    </div>
                    
                    <CardContent className="p-8 h-full flex flex-col items-center justify-center text-center">
                      {/* Large icon */}
                      <div className="mb-6">
                        <IconComponent size={36} className="strokeWidth={1.5}" style={{ color: '#5DE991' }} suppressHydrationWarning />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      
                      {/* Description */}
                      <p className="text-sm text-gray-300 leading-relaxed px-2">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Bottom row - 2 blocks */}
          <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
            {steps.slice(3, 5).map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index + 3} className="relative">
                  <Card className="bg-slate-700 border-slate-600 rounded-xl overflow-hidden h-[280px]">
                    {/* Step number badge */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg" style={{ backgroundColor: '#5DE991' }}>
                      {step.number}
                    </div>
                    
                    <CardContent className="p-8 h-full flex flex-col items-center justify-center text-center">
                      {/* Large icon */}
                      <div className="mb-6">
                        <IconComponent size={36} className="strokeWidth={1.5}" style={{ color: '#5DE991' }} suppressHydrationWarning />
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      
                      {/* Description */}
                      <p className="text-sm text-gray-300 leading-relaxed px-2">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile/tablet vertical layout */}
        <div className="lg:hidden space-y-8 max-w-md mx-auto">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative">
                <Card className="bg-slate-700 border-slate-600 rounded-xl overflow-hidden">
                  {/* Step number badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg" style={{ backgroundColor: '#5DE991' }}>
                    {step.number}
                  </div>
                  
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    {/* Large icon */}
                    <div className="mb-6">
                      <IconComponent size={28} strokeWidth={1.5} style={{ color: '#5DE991' }} suppressHydrationWarning />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    
                    {/* Description */}
                    <p className="text-sm text-gray-300 leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;