import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Pilares com alturas variadas para criar ritmo visual dinâmico
const pillars = [
  {
    id: 1,
    number: "1",
    title: "Alinhamento Inicial",
    description: "Reunião de kickoff, entendimento do escopo, levantamento de expectativas.",
    color: "rgba(18, 130, 162, 0.85)", // #1282A2 (Ceruleo)
    height: 280, // Mais baixo - início da progressão
    mobileHeight: 200,
  },
  {
    id: 2,
    number: "2",
    title: "Diagnóstico Técnico",
    description: "Análise de dados, sistemas, processos ou infraestrutura existente.",
    color: "rgba(3, 64, 120, 0.75)", // #034078 (Corante Indigo)
    height: 320, // +40px
    mobileHeight: 220,
  },
  {
    id: 3,
    number: "3",
    title: "Visita presencial",
    description: "Acesso às instalações, colaboradores e informações necessárias.",
    color: "rgba(18, 130, 162, 0.9)", // #1282A2 (Ceruleo)
    height: 360, // +40px
    mobileHeight: 240,
  },
  {
    id: 4,
    number: "4",
    title: "Análise",
    description: "Identificação de gargalos e oportunidades de melhoria.",
    color: "rgba(0, 31, 84, 0.65)", // #001F54 (Azul Penn)
    height: 400, // +40px - meio da progressão
    mobileHeight: 260,
  },
  {
    id: 5,
    number: "5",
    title: "Diagnóstico Final",
    description: "Elaboração de relatórios e documentos com achados, recomendações e plano de ação.",
    color: "rgba(18, 130, 162, 0.95)", // #1282A2 (Ceruleo)
    height: 440, // +40px
    mobileHeight: 280,
  },
  {
    id: 6,
    number: "6",
    title: "Implementação da Infraestrutura",
    description: "Execução do plano de ação. Aplicação das melhorias e soluções definidas no diagnóstico.",
    color: "rgba(3, 64, 120, 0.8)", // #034078 (Corante Indigo)
    height: 480, // +40px
    mobileHeight: 300,
  },
  {
    id: 7,
    number: "7",
    title: "Treinamento",
    description: "Capacitação das equipes e colaboradores para a utilização das novas soluções de IA e sistemas implementados.",
    color: "rgba(10, 17, 40, 0.7)", // #0A1128 (Oxford Azul)
    height: 520, // +40px - mais alto (fim da progressão)
    mobileHeight: 320,
  },
];

interface PillarProps {
  pillar: typeof pillars[0];
  index: number;
  inView: boolean;
  isMobile?: boolean;
}

const Pillar = ({ pillar, index, inView, isMobile = false }: PillarProps) => {
  const height = isMobile ? pillar.mobileHeight : pillar.height; // Altura progressiva no mobile

  return (
    <motion.div
      className={`methodology-pillar ${isMobile ? 'mobile-horizontal' : ''}`}
      style={{
        backgroundColor: pillar.color,
        height: `${height}px`,
        transformOrigin: isMobile ? 'left center' : 'bottom',
      }}
      initial={isMobile
        ? { scaleX: 0, opacity: 0 }  // Horizontal no mobile
        : { scaleY: 0, opacity: 0 }  // Vertical no desktop
      }
      animate={inView
        ? (isMobile ? { scaleX: 1, opacity: 1 } : { scaleY: 1, opacity: 1 })
        : (isMobile ? { scaleX: 0, opacity: 0 } : { scaleY: 0, opacity: 0 })
      }
      transition={{
        delay: index * 0.18,
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94], // easeOutCubic
      }}
      whileHover={!isMobile ? {
        y: -8,
        boxShadow: '0 16px 48px rgba(18, 130, 162, 0.3)',
        transition: { duration: 0.3 }
      } : {}}
    >
      <div className="pillar-content">
        <div className="pillar-number">{pillar.number}</div>
        <h3 className="pillar-title">{pillar.title}</h3>
        <p className="pillar-description">{pillar.description}</p>
      </div>
    </motion.div>
  );
};

// Mobile Pillar com IntersectionObserver individual
const MobilePillar = ({ pillar, index }: { pillar: typeof pillars[0]; index: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div ref={ref}>
      <Pillar pillar={pillar} index={0} inView={inView} isMobile={true} />
    </div>
  );
};

const MethodologyTimeline = () => {
  const { ref: desktopRef, inView: desktopInView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  return (
    <section id="metodologia" className="py-20 md:py-32 overflow-hidden" style={{ background: "var(--gradient-section)" }}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-6">
          Nossa Metodologia
        </h2>
        <p className="text-lg md:text-xl text-secondary text-center max-w-4xl mx-auto mb-16 leading-relaxed">
          Não entregamos soluções prontas. Construímos soluções capazes de aprender com o contexto da sua empresa, executar tarefas e integrar-se aos sistemas que você já usa.
        </p>

        {/* Desktop & Tablet Layout - Pilares Horizontais */}
        <div ref={desktopRef} className="hidden md:block">
          <div className="pillars-container-desktop">
            {pillars.map((pillar, index) => (
              <Pillar key={pillar.id} pillar={pillar} index={index} inView={desktopInView} />
            ))}
          </div>
        </div>

        {/* Mobile Layout - Pilares Verticais com Scroll Trigger Individual */}
        <div className="md:hidden">
          <div className="pillars-container-mobile">
            {pillars.map((pillar, index) => (
              <MobilePillar key={pillar.id} pillar={pillar} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologyTimeline;

// Estilos CSS inline para os pilares
const styles = `
/* Base do Pilar */
.methodology-pillar {
  width: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  padding: 1.75rem 1.25rem;
  border-radius: 80px 80px 0 0; /* Topo arredondado (arco) */
  box-shadow: 0 8px 32px rgba(18, 130, 162, 0.15);
  cursor: pointer;
  position: relative;
  transform-origin: bottom;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.pillar-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  width: 100%;
}

.pillar-number {
  font-size: 56px;
  font-weight: 700;
  color: #FEFCFB;
  margin-bottom: 0.5rem;
  line-height: 1;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.pillar-title {
  font-size: 17px;
  font-weight: 600;
  color: #FEFCFB;
  margin-bottom: 0.75rem;
  line-height: 1.3;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  flex-grow: 0;
}

.pillar-description {
  font-size: 13px;
  font-weight: 400;
  color: #E8F4F8;
  line-height: 1.5;
  margin-top: auto;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Desktop Layout - Pilares Horizontais com Alturas Variadas */
.pillars-container-desktop {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 20px;
  padding: 2rem 1rem;
  min-height: 600px;
}

/* Tablet Adjustments */
@media (min-width: 768px) and (max-width: 1023px) {
  .methodology-pillar {
    width: 120px;
    padding: 1.5rem 1rem;
  }

  .pillar-number {
    font-size: 44px;
  }

  .pillar-title {
    font-size: 15px;
  }

  .pillar-description {
    font-size: 11.5px;
  }

  .pillars-container-desktop {
    gap: 14px;
    min-height: 500px;
  }
}

/* Mobile Layout - Barras Horizontais Crescendo da Esquerda */
.pillars-container-mobile {
  display: flex;
  flex-direction: column;
  align-items: flex-start; /* Alinhado à esquerda */
  gap: 24px;
  padding: 1rem;
  padding-left: 1.5rem;
}

/* Barra Horizontal Mobile */
.pillars-container-mobile .methodology-pillar.mobile-horizontal {
  width: 85%; /* Deixa espaço à direita */
  max-width: none;
  height: 100px;
  border-radius: 40px 80px 80px 40px; /* Arco na lateral direita */
  padding: 1rem 1.5rem;
  transform-origin: left center; /* Cresce da esquerda */

  /* Layout horizontal do conteúdo */
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  text-align: left;
}

.pillars-container-mobile .mobile-horizontal .pillar-content {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
}

.pillars-container-mobile .mobile-horizontal .pillar-number {
  font-size: 32px;
  font-weight: 700;
  color: #FEFCFB;
  flex-shrink: 0;
  width: auto;
  text-align: left;
  margin-bottom: 0;
  line-height: 1;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.pillars-container-mobile .mobile-horizontal .pillar-title {
  font-size: 13px;
  font-weight: 600;
  color: #FEFCFB;
  text-align: left;
  margin-bottom: 0;
  line-height: 1.3;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
}

.pillars-container-mobile .mobile-horizontal .pillar-description {
  font-size: 11px;
  font-weight: 400;
  color: #E8F4F8;
  line-height: 1.4;
  text-align: left;
  margin: 0;
  padding: 0;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
`;

// Injetar estilos no documento
if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.innerHTML = styles;
  if (!document.head.querySelector('style[data-methodology-styles]')) {
    styleTag.setAttribute('data-methodology-styles', 'true');
    document.head.appendChild(styleTag);
  } else {
    // Atualizar estilos existentes
    const existingTag = document.head.querySelector('style[data-methodology-styles]');
    if (existingTag) {
      existingTag.innerHTML = styles;
    }
  }
}
