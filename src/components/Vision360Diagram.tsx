import logo from "@/assets/logo_AIGTEC.png";

// 10 nós distribuídos uniformemente em círculo (360° / 10 = 36° entre cada)
const nodes = [
  { id: 1, label: "CRM", angle: 0 },
  { id: 2, label: "Gestão", angle: 36 },
  { id: 3, label: "Marketing", angle: 72 },
  { id: 4, label: "Processos", angle: 108 },
  { id: 5, label: "Cultura", angle: 144 },
  { id: 6, label: "BI Preditivos", angle: 180 },
  { id: 7, label: "Consultoria", angle: 216 },
  { id: 8, label: "Automação de Força de Vendas", angle: 252 },
  { id: 9, label: "Experiência do Cliente", angle: 288 },
  { id: 10, label: "Analytics Avançadas", angle: 324 },
];

const Vision360Diagram = () => {
  return (
    <section id="diagrama" className="py-20 md:py-32 vision-360-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-16 max-w-4xl mx-auto">
          Tudo o que sua empresa precisa, com uma visão nítida de 360°
        </h2>

        <div className="diagrama-360-container">
          {/* Anel circular de conexão */}
          <div className="diagrama-anel"></div>

          {/* Logo AIGTEC no centro */}
          <div className="diagrama-centro">
            <img
              src={logo}
              alt="AIGTEC"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* 10 nós distribuídos em círculo */}
          <ul className="diagrama-orbita">
            {nodes.map((node, index) => (
              <li key={node.id} className={`diagrama-no no-${node.id}`}>
                <div>{node.label}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Vision360Diagram;

// Estilos CSS - Injetados no documento
const styles = `
/* ===================================
   SEÇÃO PRINCIPAL
   =================================== */
.vision-360-section {
  background: linear-gradient(135deg, hsl(var(--background)) 0%, #F0F4F8 100%);
  position: relative;
  overflow: hidden;
}

/* Manchas decorativas de fundo */
.vision-360-section::before,
.vision-360-section::after {
  content: '';
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.08;
  z-index: 0;
  pointer-events: none;
}

.vision-360-section::before {
  background: #1282A2;
  top: -200px;
  left: -200px;
}

.vision-360-section::after {
  background: #034078;
  bottom: -200px;
  right: -200px;
}

/* ===================================
   CONTAINER PRINCIPAL DO DIAGRAMA
   =================================== */
.diagrama-360-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 560px;
  height: 560px;
  max-width: 100%;
  margin: 3rem auto;
}

/* ===================================
   ANEL CIRCULAR DE CONEXÃO
   =================================== */
.diagrama-anel {
  position: absolute;
  width: 486px;
  height: 486px;
  border: 15px solid rgba(18, 130, 162, 0.3);
  border-radius: 50%;
  z-index: 1;
}

/* ===================================
   LOGO CENTRAL (AIGTEC)
   =================================== */
.diagrama-centro {
  position: relative;
  z-index: 10;
  width: 160px;
  height: 160px;
  background: rgba(254, 252, 251, 0.98);
  border: 4px solid #1282A2;
  border-radius: 50%;
  box-shadow: 0 8px 32px rgba(18, 130, 162, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 25px;
}

.diagrama-centro img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  max-width: 110px;
  max-height: 110px;
}

/* ===================================
   ÓRBITA DOS NÓS
   =================================== */
.diagrama-orbita {
  position: absolute;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  list-style: none;
  z-index: 5;
}

/* ===================================
   NÓS CIRCULARES (Base)
   =================================== */
.diagrama-no {
  position: absolute;
  top: 50%;
  left: 50%;
  /* Centralizar o nó no ponto de origem */
  margin: -50px 0 0 -50px; /* Metade de width/height */

  /* Tamanho dos nós circulares */
  width: 100px;
  height: 100px;

  /* Estilo visual */
  background: rgba(254, 252, 251, 0.97);
  border: 3px solid rgba(18, 130, 162, 0.5);
  border-radius: 50%; /* CÍRCULO PERFEITO */
  box-shadow: 0 4px 16px rgba(18, 130, 162, 0.25);

  /* Conteúdo centralizado */
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  /* Texto */
  color: #1282A2;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  padding: 12px;

  /* Transições suaves */
  transition: all 0.3s ease;
  cursor: pointer;
}

/* Hover dos nós - Efeito visual apenas (SEM movimento) */
.diagrama-no:hover {
  background: #1282A2;
  color: white;
  box-shadow: 0 6px 24px rgba(18, 130, 162, 0.4);
}

/* Click/Active dos nós - Efeito de destaque (SEM movimento) */
.diagrama-no:active {
  background: #034078;
  color: white;
  box-shadow: 0 8px 32px rgba(3, 64, 120, 0.5);
}

/* ===================================
   POSICIONAMENTO CIRCULAR DOS 10 NÓS

   Lógica: 360° / 10 = 36° entre cada nó
   Raio: 243px (distância do centro)

   Técnica CSS:
   - rotate(Xdeg): Gira o eixo
   - translate(243px): Move o nó ao longo do eixo girado
   - rotate(-Xdeg): Contra-gira para manter o texto reto
   =================================== */

/* Nó 1 - CRM (0°) - Topo */
.no-1 {
  transform: rotate(0deg) translate(243px) rotate(0deg);
}

/* Nó 2 - Gestão (36°) */
.no-2 {
  transform: rotate(36deg) translate(243px) rotate(-36deg);
}

/* Nó 3 - Marketing (72°) */
.no-3 {
  transform: rotate(72deg) translate(243px) rotate(-72deg);
}

/* Nó 4 - Processos (108°) */
.no-4 {
  transform: rotate(108deg) translate(243px) rotate(-108deg);
}

/* Nó 5 - Cultura (144°) */
.no-5 {
  transform: rotate(144deg) translate(243px) rotate(-144deg);
}

/* Nó 6 - BI Preditivos (180°) - Baixo */
.no-6 {
  transform: rotate(180deg) translate(243px) rotate(-180deg);
}

/* Nó 7 - Consultoria (216°) */
.no-7 {
  transform: rotate(216deg) translate(243px) rotate(-216deg);
}

/* Nó 8 - Automação de Força de Vendas (252°) */
.no-8 {
  transform: rotate(252deg) translate(243px) rotate(-252deg);
}

/* Nó 9 - Experiência do Cliente (288°) */
.no-9 {
  transform: rotate(288deg) translate(243px) rotate(-288deg);
}

/* Nó 10 - Analytics Avançadas (324°) */
.no-10 {
  transform: rotate(324deg) translate(243px) rotate(-324deg);
}

/* ===================================
   RESPONSIVIDADE - TABLET
   =================================== */
@media (max-width: 1023px) {
  .diagrama-360-container {
    width: 520px;
    height: 520px;
  }

  .diagrama-anel {
    width: 450px;
    height: 450px;
    border-width: 12px;
  }

  .diagrama-centro {
    width: 145px;
    height: 145px;
    padding: 22px;
  }

  .diagrama-centro img {
    max-width: 100px;
    max-height: 100px;
  }

  .diagrama-no {
    width: 90px;
    height: 90px;
    margin: -45px 0 0 -45px;
    font-size: 10px;
    padding: 9px;
  }

  /* Ajustar raio da órbita para tablet - Alinhado sobre o anel */
  .no-1 { transform: rotate(0deg) translate(225px) rotate(0deg); }
  .no-2 { transform: rotate(36deg) translate(225px) rotate(-36deg); }
  .no-3 { transform: rotate(72deg) translate(225px) rotate(-72deg); }
  .no-4 { transform: rotate(108deg) translate(225px) rotate(-108deg); }
  .no-5 { transform: rotate(144deg) translate(225px) rotate(-144deg); }
  .no-6 { transform: rotate(180deg) translate(225px) rotate(-180deg); }
  .no-7 { transform: rotate(216deg) translate(225px) rotate(-216deg); }
  .no-8 { transform: rotate(252deg) translate(225px) rotate(-252deg); }
  .no-9 { transform: rotate(288deg) translate(225px) rotate(-288deg); }
  .no-10 { transform: rotate(324deg) translate(225px) rotate(-324deg); }
}

/* ===================================
   RESPONSIVIDADE - MOBILE
   =================================== */
@media (max-width: 767px) {
  .diagrama-360-container {
    width: 380px;
    height: 380px;
  }

  .diagrama-anel {
    width: 324px;
    height: 324px;
    border-width: 10px;
  }

  .diagrama-centro {
    width: 110px;
    height: 110px;
    padding: 16px;
    border-width: 3px;
  }

  .diagrama-centro img {
    max-width: 75px;
    max-height: 75px;
  }

  .diagrama-no {
    width: 65px;
    height: 65px;
    margin: -32.5px 0 0 -32.5px;
    font-size: 8px;
    padding: 7px;
    border-width: 2px;
  }

  /* Ajustar raio da órbita para mobile - Alinhado sobre o anel */
  .no-1 { transform: rotate(0deg) translate(162px) rotate(0deg); }
  .no-2 { transform: rotate(36deg) translate(162px) rotate(-36deg); }
  .no-3 { transform: rotate(72deg) translate(162px) rotate(-72deg); }
  .no-4 { transform: rotate(108deg) translate(162px) rotate(-108deg); }
  .no-5 { transform: rotate(144deg) translate(162px) rotate(-144deg); }
  .no-6 { transform: rotate(180deg) translate(162px) rotate(-180deg); }
  .no-7 { transform: rotate(216deg) translate(162px) rotate(-216deg); }
  .no-8 { transform: rotate(252deg) translate(162px) rotate(-252deg); }
  .no-9 { transform: rotate(288deg) translate(162px) rotate(-288deg); }
  .no-10 { transform: rotate(324deg) translate(162px) rotate(-324deg); }
}
`;

// Injetar estilos no documento
if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.innerHTML = styles;
  if (!document.head.querySelector('style[data-vision-360-styles]')) {
    styleTag.setAttribute('data-vision-360-styles', 'true');
    document.head.appendChild(styleTag);
  }
}
