import { useState, useEffect } from "react";
import { Menu, X, Clock, TrendingUp, Brain, Mail, Phone, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import logo from "@/assets/logo_AIGTEC.png";
import heroBackground from "@/assets/hero-background.jpg";
import SolutionsCarousel from "@/components/SolutionsCarousel";
import MethodologyTimeline from "@/components/MethodologyTimeline";
import Vision360Diagram from "@/components/Vision360Diagram";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent multiple submissions
    if (isSubmitting) return;

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Por favor, insira um email válido");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xvgvwnyw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Falha ao enviar mensagem');
      }

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({ name: "", email: "", phone: "", message: "" });

    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      toast.error("Erro ao enviar mensagem. Por favor, tente novamente ou entre em contato via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}>
        <nav className="container mx-auto px-4 h-24 md:h-28 flex items-center justify-between">
          <img src={logo} alt="AIGTEC Logo" className="h-20 md:h-36 w-auto object-contain transition-all duration-300" />
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("inicio")} className="text-foreground hover:text-primary transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection("servicos")} className="text-foreground hover:text-primary transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection("metodologia")} className="text-foreground hover:text-primary transition-colors">
              Metodologia
            </button>
            <button onClick={() => scrollToSection("quem-somos")} className="text-foreground hover:text-primary transition-colors">
              Quem Somos
            </button>
            <button onClick={() => scrollToSection("contato")} className="text-foreground hover:text-primary transition-colors">
              Contato
            </button>
          </div>

          <Button onClick={() => scrollToSection("contato")} className="hidden md:inline-flex bg-primary hover:bg-primary-hover text-primary-foreground">
            Iniciar Diagnóstico Gratuito
          </Button>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection("inicio")} className="text-left py-2 hover:text-primary transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection("servicos")} className="text-left py-2 hover:text-primary transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection("metodologia")} className="text-left py-2 hover:text-primary transition-colors">
                Metodologia
              </button>
              <button onClick={() => scrollToSection("quem-somos")} className="text-left py-2 hover:text-primary transition-colors">
                Quem Somos
              </button>
              <button onClick={() => scrollToSection("contato")} className="text-left py-2 hover:text-primary transition-colors">
                Contato
              </button>
              <Button onClick={() => scrollToSection("contato")} className="w-full bg-primary hover:bg-primary-hover text-primary-foreground">
                Iniciar Diagnóstico Gratuito
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section 
        id="inicio" 
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 17, 40, 0.3), rgba(3, 64, 120, 0.2)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in"
            style={{ color: '#FEFCFB', textShadow: '0 2px 12px rgba(10, 17, 40, 0.4)' }}
          >
            AIGTEC te leva para o futuro
          </h1>
          <p 
            className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-delay"
            style={{ color: '#FEFCFB', textShadow: '0 1px 8px rgba(10, 17, 40, 0.3)' }}
          >
            Automação inteligente com IA, criada sob medida para os desafios da sua operação.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <Button onClick={() => scrollToSection("contato")} size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground px-10 py-6 text-lg">
              Iniciar Diagnóstico Gratuito
            </Button>
            <Button onClick={() => scrollToSection("metodologia")} size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-6 text-lg">
              Nossa Metodologia
            </Button>
          </div>
        </div>
      </section>

      {/* PROBLEMS SECTION */}
      <section id="gargalos" className="py-20 md:py-32 bg-background">
        <div className={`container mx-auto px-4 transition-all duration-900 ${visibleSections.has('gargalos') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-16">
            Sua operação está sendo freada por gargalos?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Clock,
                title: "Processos Manuais Lentos",
                description: "Tarefas repetitivas e processos manuais estão comprimindo sua margem de contribuição e tomando tempo da sua equipe estratégica?"
              },
              {
                icon: TrendingUp,
                title: "Concorrência à frente",
                description: "Seus concorrentes já usam IA e você sente que está ficando para trás, perdendo eficiência e participação de mercado?"
              },
              {
                icon: Brain,
                title: "Falta de Tempo para Estratégia",
                description: "Como líder, você passa mais tempo 'apagando incêndios' operacionais do que focado em expandir o negócio?"
              }
            ].map((problem, idx) => (
              <div 
                key={idx} 
                className={`bg-card border border-primary/20 rounded-xl p-8 hover:shadow-card-hover transition-all duration-900 hover:scale-105 ${
                  visibleSections.has('gargalos') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: visibleSections.has('gargalos') ? `${idx * 250}ms` : '0ms' }}
              >
                <problem.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl md:text-2xl font-semibold text-accent mb-4">{problem.title}</h3>
                <p className="text-secondary leading-relaxed">{problem.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => scrollToSection("contato")} size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground">
              Identificar Meus Gargalos
            </Button>
          </div>
        </div>
      </section>

      {/* SOLUTIONS CAROUSEL */}
      <div className={`transition-all duration-900 ${visibleSections.has('servicos') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <SolutionsCarousel onContactClick={() => scrollToSection("contato")} />
      </div>

      {/* 360 DIAGRAM SECTION - Redesigned with Zoho CRM style */}
      <Vision360Diagram />

      {/* METHODOLOGY SECTION */}
      <MethodologyTimeline />

      {/* ABOUT SECTION */}
      <section id="quem-somos" className="py-20 md:py-32 bg-background">
        <div className={`container mx-auto px-4 transition-all duration-900 ${visibleSections.has('quem-somos') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-4xl mx-auto">
            <h2 
              className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12 transition-all duration-900"
              style={{ transitionDelay: visibleSections.has('quem-somos') ? '0ms' : '0ms' }}
            >
              Quem Somos
            </h2>
            <div 
              className="space-y-6 text-lg text-secondary leading-relaxed transition-all duration-900"
              style={{ transitionDelay: visibleSections.has('quem-somos') ? '250ms' : '0ms' }}
            >
              <p>
                A AIGTEC é uma empresa de consultoria estratégica que implementa soluções de Inteligência Artificial "End-to-End" personalizadas para outras empresas. Construímos uma infraestrutura de IA sob medida, capaz de se adaptar ao seu negócio reduzindo custos e gerando impacto real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contato" className="py-20 md:py-32" style={{ background: "var(--gradient-cta)" }}>
        <div className={`container mx-auto px-4 transition-all duration-900 ${visibleSections.has('contato') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-center text-primary-foreground mb-12">
            Vamos acelerar seu crescimento?
          </h2>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nome Completo
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Digite seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-primary/30 focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-primary/30 focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Telefone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border-primary/30 focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Conte-nos sobre sua empresa e necessidades..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 border border-primary/30 rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-hover text-primary-foreground py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Enviando..." : "Iniciar Diagnóstico Gratuito"}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col justify-center space-y-8 text-primary-foreground">
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6" />
                <a href="mailto:contatoaigtec@gmail.com" className="text-lg hover:underline">
                  contatoaigtec@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6" />
                <a
                  href="https://wa.me/5521965496962"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:underline"
                >
                  (21) 96549-6962
                </a>
              </div>

              <div className="flex items-center gap-4">
                <Instagram className="w-6 h-6" />
                <a href="https://www.instagram.com/aigtec/" target="_blank" rel="noopener noreferrer" className="text-lg hover:underline">
                  @aigtec
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-accent text-accent-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* Column 1 */}
            <div>
              <img
                src={logo}
                alt="AIGTEC"
                className="h-10 mb-4 brightness-0 invert"
                loading="lazy"
                decoding="async"
              />
              <p className="text-accent-foreground/80 mt-4">Automação inteligente com IA</p>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Navegação</h3>
              <div className="space-y-3">
                <button onClick={() => scrollToSection("inicio")} className="block text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Início
                </button>
                <button onClick={() => scrollToSection("servicos")} className="block text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Serviços
                </button>
                <button onClick={() => scrollToSection("metodologia")} className="block text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Metodologia
                </button>
                <button onClick={() => scrollToSection("quem-somos")} className="block text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Quem Somos
                </button>
                <button onClick={() => scrollToSection("contato")} className="block text-accent-foreground/80 hover:text-accent-foreground transition-colors">
                  Contato
                </button>
              </div>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/aigtec/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Instagram className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-accent-foreground/20 pt-8 text-center text-accent-foreground/70">
            <p>© 2025 AIGTEC. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
