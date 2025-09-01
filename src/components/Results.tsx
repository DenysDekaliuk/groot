'use client'

import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselApi } from "./ui/carousel";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
const AnimatedCounter = ({
  endValue,
  duration = 800,
  suffix = "",
  isVisible = true
}) => {
  const [count, setCount] = useState(endValue); // Start with end value for SSR
  useEffect(() => {
    if (typeof window === 'undefined') return; // Skip animation during SSR
    if (!isVisible) {
      setCount(0);
      return;
    }
    let startTime;
    let animationId;
    const animate = currentTime => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;
      if (progress < 1) {
        // Fast exponential growth, then ease out
        const fastProgress = progress < 0.7 ? Math.pow(progress / 0.7, 0.5) * 0.85 : 0.85 + (progress - 0.7) / 0.3 * 0.15;
        setCount(Math.floor(endValue * fastProgress));
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };
    const timeout = setTimeout(() => {
      setCount(0); // Start animation from 0
      animationId = requestAnimationFrame(animate);
    }, 200); // Small delay to ensure visibility

    return () => {
      clearTimeout(timeout);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [endValue, duration, isVisible]);
  return <span className="text-3xl md:text-5xl font-black">
      +{count}{suffix}
    </span>;
};
const Results = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);
  const cases = [{
    company: "123kast.nl",
    metric: {
      value: 169,
      suffix: "%"
    },
    category: "Interieur & Woninginrichting",
    details: "Specialist in kasten en opbergsystemen. Door strategische SEO optimalisatie en technische verbeteringen zijn de organische rankings en conversies spectaculair gestegen.",
    duration: "12 maanden",
    location: "NL"
  }, {
    company: "VR-Expert.com",
    metric: {
      value: 7.89,
      suffix: "K"
    },
    category: "Technology",
    details: "Amerikaanse markt veroverd door gerichte keyword optimalisatie, focus op relevante zoekwoorden en technische SEO in een competitieve niche.",
    duration: "3 maanden",
    location: "USA"
  }, {
    company: "Holoconnects",
    metric: {
      value: 102,
      suffix: "%"
    },
    category: "B2B Technologie",
    details: "Internationale aanpak met focus op relevante zoekwoorden, technische verbeteringen en industrie-specifieke content marketing.",
    duration: "12 maanden",
    location: "International"
  }, {
    company: "UNLP",
    metric: {
      value: 78,
      suffix: "%"
    },
    category: "Onderwijs",
    details: "Opleider in NLP en coaching. Met een lange termijn SEO-strategie topposities veroverd en al meer dan 7 jaar vastgehouden.",
    duration: "12 maanden",
    location: "NL"
  }, {
    company: "Boer & Croon",
    metric: {
      value: 48,
      suffix: "%"
    },
    category: "Consultancy",
    details: "Consultancybureau in een hypercompetitieve markt. Door een nieuw SEO-proof webdesign en integratie van AI-content groeide de organische zichtbaarheid razendsnel.",
    duration: "12 maanden",
    location: "NL"
  }];
  const testimonials = [{
    quote: "Jullie behoren tot een kleine groep die we 100% vertrouwen. Eindelijk proactief.",
    company: "Historisch Hout",
    category: "E-commerce",
    metric: "+123% groei",
    rating: 5
  }, {
    quote: "Proactief, meedenken, duidelijke stijging in conversies.",
    company: "123kast.nl",
    category: "Interieur",
    metric: "Eerste pagina rankings",
    rating: 5
  }, {
    quote: "Specialistisch team. Hun input zorgt voor significante organische groei.",
    company: "Holoconnects",
    category: "B2B Technology",
    metric: "+102% groei",
    rating: 5
  }, {
    quote: "We kozen voor Groot Online vanwege de vakinhoudelijke expertise. Ze komen rustig en specialistisch over, weten waar ze het over hebben en werken transparant en snel.",
    company: "Boer & Croon",
    category: "Consultancy",
    metric: "+48% y.o.y groei",
    rating: 5
  }, {
    quote: "Bedankt voor je professionaliteit en vriendelijkheid. Net dat stukje extra werk leveren vinden wij belangrijk in samenwerkingen en dat heb je laten zien. Daarnaast zijn de beloftes keurig nagekomen; eerste pagina resultaten behaald binnen de beloofde tijdsduur.",
    company: "Jolart GMBH",
    category: "In-house Accessoires",
    metric: "Eerste pagina rankings",
    rating: 5
  }, {
    quote: "We beginnen op de eerste pagina te ranken voor de zoektermen uit de zoekwoord analyse en hebben onze sales verhoogd met 33% sinds afgelopen 2 maanden uit organisch verkeer.",
    company: "Virtual-Store.net",
    category: "E-commerce Platform",
    metric: "+33% sales groei",
    rating: 5
  }, {
    quote: "We wilden geen partij die heel eager binnenkwam en doen alsof ze alles wel even kwamen fixen. Dit bureau is realistischer, met meer kennis en een down to earth aanpak. Lopen extra voor je zonder direct meer geld te vragen.",
    company: "VR Owl",
    category: "B2B / SaaS",
    metric: "+36% y.o.y groei",
    rating: 5
  }, {
    quote: "Ik denk dat we kunnen stellen dat de migratie heel succesvol is verlopen, zeker met de stijgingen in organisch verkeer die we terugzien. Ik ben erg tevreden met wat je voor ons hebt gedaan, dus bedankt daarvoor!",
    company: "Claus Park",
    category: "Park Facilities",
    metric: "+45% organisch verkeer",
    rating: 5
  }];
  return (
    <section 
      className="py-12 bg-gradient-to-br from-white via-gray-50/40 to-white relative overflow-hidden"
      suppressHydrationWarning
    >
      {/* Background gradients - brand colors only */}
      <div className="absolute inset-0 bg-gray-50" suppressHydrationWarning></div>
      <div className="absolute top-0 left-1/4 w-48 h-48 bg-[#5DE991]/5 rounded-full blur-3xl" suppressHydrationWarning></div>
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-[#5DE991]/8 rounded-full blur-3xl" suppressHydrationWarning></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/30">
            Case Studies & Reviews
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            Als je met ons werkt, <span style={{
            color: '#5DE991'
          }}>groei je.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bewezen resultaten van bedrijven die kozen voor onze strategische SEO aanpak
          </p>
        </div>

        {/* Cases Carousel */}
        <div className="relative mb-12">
          <Carousel className="w-full max-w-6xl mx-auto" setApi={setApi} plugins={[Autoplay({
          delay: 5000
        })]}>
            <CarouselContent>
              {cases.map((caseItem, index) => <CarouselItem key={index} className="basis-full">
                  <div className="mx-4 group">
                    <Card className="bg-slate-800/95 backdrop-blur-lg border border-slate-700/50 shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 hover:-translate-y-2 hover:bg-slate-800 relative overflow-hidden">
                      {/* Glassmorphism overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-slate-900/20 opacity-50" suppressHydrationWarning></div>
                      
                      <CardContent className="p-6 md:p-8 text-center relative z-10">
                        {/* Company name with accent underline */}
                        <div className="mb-6">
                          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{caseItem.company}</h3>
                          <div className="w-12 h-0.5 mx-auto rounded-full" style={{
                        backgroundColor: '#5DE991'
                      }}></div>
                        </div>
                        
                         {/* Large growth percentage */}
                         <div className="mb-6">
                           <div className="text-4xl md:text-6xl font-black mb-2">
                              <span style={{
                          color: '#5DE991'
                        }}>
                               <span className="text-3xl md:text-5xl font-black">+{caseItem.metric.value}{caseItem.metric.suffix}</span>
                             </span>
                           </div>
                           <p className="text-gray-300 text-base">groei in organisch verkeer</p>
                         </div>
                         
                         {/* Category */}
                         <div className="mb-4">
                           <span className="text-lg font-semibold" style={{
                        color: '#5DE991'
                      }}>{caseItem.category}</span>
                         </div>
                        
                        {/* Description */}
                        <p className="text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed text-base">
                          {caseItem.details}
                        </p>
                        
                         {/* Badges */}
                         <div className="flex justify-center items-center gap-3 flex-wrap">
                           <span className="px-3 py-1.5 bg-[#5DE991]/20 border border-[#5DE991]/30 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm" style={{
                        color: '#5DE991'
                      }}>
                             {caseItem.duration}
                           </span>
                           <span className="px-3 py-1.5 bg-[#5DE991]/20 border border-[#5DE991]/30 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm" style={{
                        color: '#5DE991'
                      }}>
                             {caseItem.location}
                           </span>
                         </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>)}
            </CarouselContent>
            
            {/* Custom navigation buttons */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
              <CarouselPrevious className="border-none text-white shadow-xl w-10 h-10" style={{
              backgroundColor: '#5DE991'
            }}>
                <ChevronLeft size={18} suppressHydrationWarning />
              </CarouselPrevious>
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
              <CarouselNext className="border-none text-white shadow-xl w-10 h-10" style={{
              backgroundColor: '#5DE991'
            }}>
                <ChevronRight size={18} suppressHydrationWarning />
              </CarouselNext>
            </div>
          </Carousel>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center space-x-2 mb-16">
          {cases.map((_, index) => <button key={index} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${current === index ? 'shadow-lg shadow-[#5DE991]/30' : 'bg-gray-300 hover:bg-gray-400'}`} style={current === index ? {
          backgroundColor: '#5DE991'
        } : {}} onClick={() => api?.scrollTo(index)} />)}
        </div>

        {/* Testimonials Section */}
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Wat klanten <span style={{
            color: '#5DE991'
          }}>zeggen</span>
          </h3>
          <p className="text-gray-600 text-base">Echte verhalen van echte ondernemers</p>
        </div>

        {/* Testimonials Continuous Slider */}
        <div className="relative mb-10 overflow-hidden">
          <div className="flex animate-scroll" style={{
          width: `${testimonials.length * 2 * 384}px`
        }}>
            {/* First set of testimonials */}
            {testimonials.map((testimonial, index) => <div key={index} className="flex-none w-96 mx-4">
                <Card className="bg-slate-800/95 backdrop-blur-lg border border-slate-700/50 shadow-xl hover:shadow-emerald-500/15 transition-all duration-500 hover:-translate-y-1 hover:bg-slate-800 h-full group relative overflow-hidden">
                  {/* Glassmorphism overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-slate-900/20 opacity-50" suppressHydrationWarning></div>
                  
                  <CardContent className="p-6 flex flex-col h-full relative z-10">
                     <div className="flex justify-start mb-3">
                       {[...Array(testimonial.rating)].map((_, i) => <span key={i} className="text-base" style={{
                    color: '#5DE991'
                  }}>★</span>)}
                     </div>
                    
                    <blockquote className="text-gray-300 mb-5 italic text-sm leading-relaxed flex-grow">
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="mt-auto">
                      <div className="flex justify-between items-end">
                        <div>
                          <cite className="text-white font-bold text-sm block relative">
                            {testimonial.company}
                             <div className="absolute -bottom-1 left-0 w-full h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{
                          backgroundColor: '#5DE991'
                        }}></div>
                          </cite>
                          <span className="text-gray-400 text-xs">
                            {testimonial.category}
                          </span>
                        </div>
                        <span className="font-semibold text-xs px-2 py-1 rounded-full bg-[#5DE991]/20" style={{
                      color: '#5DE991'
                    }}>
                          {testimonial.metric}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>)}
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => <div key={`duplicate-${index}`} className="flex-none w-96 mx-4">
                <Card className="bg-slate-800/95 backdrop-blur-lg border border-slate-700/50 shadow-xl hover:shadow-emerald-500/15 transition-all duration-500 hover:-translate-y-1 hover:bg-slate-800 h-full group relative overflow-hidden">
                  {/* Glassmorphism overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-slate-900/20 opacity-50" suppressHydrationWarning></div>
                  
                  <CardContent className="p-6 flex flex-col h-full relative z-10">
                     <div className="flex justify-start mb-3">
                       {[...Array(testimonial.rating)].map((_, i) => <span key={i} className="text-base" style={{
                    color: '#5DE991'
                  }}>★</span>)}
                     </div>
                    
                    <blockquote className="text-gray-300 mb-5 italic text-sm leading-relaxed flex-grow">
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="mt-auto">
                      <div className="flex justify-between items-end">
                        <div>
                          <cite className="text-white font-bold text-sm block relative">
                            {testimonial.company}
                            <div className="absolute -bottom-1 left-0 w-full h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{
                          backgroundColor: '#5DE991'
                        }}></div>
                          </cite>
                          <span className="text-gray-400 text-xs">
                            {testimonial.category}
                          </span>
                        </div>
                        <span className="font-semibold text-xs px-2 py-1 rounded-full bg-[#5DE991]/20" style={{
                      color: '#5DE991'
                    }}>
                          {testimonial.metric}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>)}
          </div>
        </div>

        {/* CTA button */}
        <div className="text-center">
          <Button asChild className="border-none font-semibold px-6 py-2.5 text-base shadow-xl transition-all duration-300 hover:-translate-y-1 text-white" style={{
          backgroundColor: '#5DE991'
        }}>
            <a href="/start-direct">Plan je Linear Reality Check</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Results;