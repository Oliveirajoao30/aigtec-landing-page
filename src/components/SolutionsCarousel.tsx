import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Code, FileSearch, Cog, BarChart3, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import systemsImg from "@/assets/solution-systems.png";
import consultingImg from "@/assets/solution-consulting.png";
import automationImg from "@/assets/solution-automation.png";
import analyticsImg from "@/assets/solution-analytics.png";
import integrationsImg from "@/assets/solution-integrations.png";

const solutions = [
  {
    icon: Code,
    title: "Criação de sistemas",
    description: "AI-first que podem integrar ou substituir as aplicações atuais. Tudo sob medida e alinhado com sua visão de negócios",
    image: systemsImg
  },
  {
    icon: FileSearch,
    title: "Consultoria Estratégica",
    description: "Mapeamento e documentação dos processos atuais para sugestão de melhorias claras de eficiência",
    image: consultingImg
  },
  {
    icon: Cog,
    title: "Automação de Processos",
    description: "Soluções de IA personalizadas que automatizam processos e geram insights valiosos para seu negócio.",
    image: automationImg
  },
  {
    icon: BarChart3,
    title: "Análise de Dados com IA",
    description: "Insights estratégicos para decisões rápidas e seguras.",
    image: analyticsImg
  },
  {
    icon: LinkIcon,
    title: "Integrações Sob Medida",
    description: "IA conectada aos sistemas que movem sua empresa.",
    image: integrationsImg
  }
];

interface SolutionsCarouselProps {
  onContactClick: () => void;
}

const SolutionsCarousel = ({ onContactClick }: SolutionsCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (!emblaApi || isPaused) return;
    
    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => clearInterval(autoplay);
  }, [emblaApi, isPaused]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="servicos" className="py-20 md:py-32" style={{ background: "var(--gradient-section)" }}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-16">
          Nossa Solução
        </h2>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div 
            className="overflow-hidden rounded-2xl" 
            ref={emblaRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex">
              {solutions.map((solution, idx) => (
                <div key={idx} className="flex-[0_0_100%] min-w-0 w-full flex-shrink-0 relative bg-background">
                  <div className="grid md:grid-cols-[60%_40%] items-center w-full px-4 md:px-8">
                    {/* Content Side */}
                    <div className="space-y-6 pr-0 md:pr-8">
                      <solution.icon className="w-16 h-16 md:w-20 md:h-20 text-primary" />
                      <h3 className="text-2xl md:text-4xl font-bold text-foreground">
                        {solution.title}
                      </h3>
                      <p className="text-lg text-secondary leading-relaxed">
                        {solution.description}
                      </p>
                      <Button
                        onClick={onContactClick}
                        className="group bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-6 text-lg"
                      >
                        Saiba Mais
                        <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </Button>
                    </div>

                    {/* Image Side */}
                    <div className="relative mt-8 md:mt-0 md:pl-8">
                      <img
                        src={solution.image}
                        alt={solution.title}
                        className="w-full h-auto rounded-2xl shadow-card"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-lg z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center shadow-lg z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-12">
            {solutions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === selectedIndex
                    ? "bg-primary w-8"
                    : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsCarousel;
