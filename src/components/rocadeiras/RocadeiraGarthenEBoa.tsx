import React, { useState } from 'react';
import { AffiliateCard } from '../AffiliateCard';
import { BunnerDoMeiorocadeira } from './BunnerDoMeiorocadeira';
import { ExitIntentPopuprocadeira } from './ExitIntentPopuprocadeira';
import { products } from '../../data/productsrocadeira';

// ============================================================================
// ÍCONES SVG INLINE (ZERO PESO DE PACOTE EXTERNO -> TBT = 0ms / PAGESPEED 100)
// ============================================================================
const Check = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const Sparkles = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
  </svg>
);

const Wrench = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
  </svg>
);

const ShieldAlert = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const Lightbulb = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
  </svg>
);

const ExternalLink = ({ size = 14, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

const ChevronDown = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

// ============================================================================
// DADOS DOS 4 MODELOS GARTHEN ANALISADOS
// ============================================================================
interface GarthenModelReview {
  id: string;
  productId: string;
  rank: string;
  shortName: string;
  category: string;
  score: string;
  badge: string;
  subtitle: string;
  image: string;
  thumb: string;
  specs: { label: string; value: string }[];
  paragraphs: string[];
  pros: string[];
  cons: string[];
}

const garthenModels: GarthenModelReview[] = [
  {
    id: "garthen-cg-450",
    productId: "garthen-cg-450",
    rank: "1. Roçadeira Lateral Garthen CG-450 (42,7 cc / 1,7 HP)",
    shortName: "Garthen CG-450 Lateral (42,7 cc)",
    category: "Melhor Equilíbrio para Roçadas Moderadas em Chácaras e Quintais",
    score: "9.2",
    badge: "Equilíbrio Peso-Potência (42,7 cc)",
    subtitle: "Agilidade operacional e menor gasto de combustível para manutenção frequente de gramados rústicos, pomares e vegetação média.",
    image: "/images/rocadeiras/Roçadeira Lateral A Gasolina Garthen Cg-450, 1,7 Hp, 42.7 Cc.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Lateral A Gasolina Garthen Cg-450, 1,7 Hp, 42.7 Cc-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "42,7 cc / 1,7 HP — Motor 2 Tempos Gasolina" },
      { label: "Indicação Principal", value: "Gramados amplos, chácaras e mato de densidade média" },
      { label: "Transmissão e Guidão", value: "Eixo cardã lateral com guidão bicicleta ajustável" },
      { label: "Mistura de Combustível", value: "25:1 (40 ml de óleo 2T por litro de gasolina comum)" },
      { label: "Ferramentas de Corte", value: "Carretel de fio de nylon + Lâmina metálica" }
    ],
    paragraphs: [
      "A Garthen CG-450 posiciona-se como a escolha mais equilibrada da fabricante catarinense para quem precisa manter chácaras, sítios de lazer e terrenos médios em dia sem carregar peso excessivo nos ombros.",
      "Seu motor de 42,7 cc e 1,7 HP entrega corte limpo e constante em gramíneas e capim rasteiro sem consumir o volume de combustível de máquinas maiores.",
      "Na operação prática, ela se destaca pela agilidade no controle do guidão bicicleta em manobras ao redor de árvores, cercas e canteiros, reduzindo a fadiga ao final do expediente.",
      "Só evite sobrecarregá-la como se fosse um equipamento florestal: para desmatar capoeiras fechadas e talos grossos o dia inteiro, suba direto para a irmã maior CG-550."
    ],
    pros: [
      "Ótimo equilíbrio entre 42,7 cc (1,7 HP) e menor peso para manobras",
      "Consumo de combustível mais econômico em roçadas periódicas",
      "Manutenção simples com catálogos organizados pelo Grupo GMEG",
      "Aceita fio de nylon e lâmina de aço conforme a vegetação"
    ],
    cons: [
      "Não indicada para desbaste contínuo de mato muito grosso e lenhoso",
      "Exige mistura rigorosa 25:1 para não carbonizar o cilindro"
    ]
  },
  {
    id: "garthen-cg-550",
    productId: "garthen-cg-550",
    rank: "2. Roçadeira Lateral Garthen CG-550 (51,7 cc / 1,9 HP)",
    shortName: "Garthen CG-550 Alta Cilindrada (51,7 cc)",
    category: "Melhor Força Bruta para Mato Alto, Capim Denso e Grandes Áreas",
    score: "9.4",
    badge: "Motor 51,7 cc para Serviço Exigente",
    subtitle: "Torque elevado para vencer braquiária, capim alto e talos rígidos em propriedades extensas sem arriar a rotação.",
    image: "/images/rocadeiras/Roçadeira 51,7cc 1.9hp CG-550 Garthen.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira 51,7cc 1.9hp CG-550 Garthen-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "51,7 cc / 1,9 HP — Motor 2 Tempos Alta Carga" },
      { label: "Indicação Principal", value: "Terrenos extensos, capim alto, braquiária e talos firmes" },
      { label: "Diferencial Técnico", value: "Torque sustentado em carga pesada sem engasgar" },
      { label: "Mistura de Combustível", value: "25:1 (40 ml de óleo 2T por litro de gasolina comum)" },
      { label: "Acessórios de Corte", value: "Lâmina metálica para desbaste + Carretel de nylon" }
    ],
    paragraphs: [
      "A Garthen CG-550 representa o degrau de força bruta da marca: seus 51,7 cc e 1,9 HP foram pensados para o operador que enfrenta terrenos extensos tomados por capim alto e vegetação densa.",
      "Quando o mato ganha volume e talos fibrosos, máquinas menores tendem a perder giro a cada passada, enquanto a CG-550 mantém a lâmina girando firme e reduz pela metade o tempo de serviço no lote.",
      "Por trabalhar com folga energética na maior parte das tarefas rurais, o conjunto mecânico sofre menos estresse térmico do que uma 43 cc esgoelada no limite.",
      "Como contrapartida natural da categoria de 52 cc, exige uso rigoroso de cinto duplo bem calibrado para equilibrar o peso nos ombros e consome um pouco mais de gasolina por hora quando acionada em carga máxima."
    ],
    pros: [
      "Cilindrada robusta de 51,7 cc (1,9 HP) com ótimo torque em mato alto",
      "Trabalha com folga em braquiária e terrenos amplos sem perder giro",
      "Excelente custo-benefício frente a máquinas 50cc de marcas europeias",
      "Catálogo oficial estruturado pelo Grupo GMEG (Navegantes/SC)"
    ],
    cons: [
      "Peso e nível de vibração superiores aos da irmã menor CG-450",
      "Consumo de combustível maior sob aceleração contínua"
    ]
  },
  {
    id: "garthen-gre-2000",
    productId: "garthen-gre-2000",
    rank: "3. Roçadeira Elétrica Garthen GRE-2000 (2.000 W)",
    shortName: "Garthen Elétrica GRE-2000 (2.000 W)",
    category: "Opção Elétrica Urbana para Quintais com Tomada Próxima",
    score: "8.8",
    badge: "Linha Elétrica Urbana (Sem Gasolina)",
    subtitle: "Alternativa elétrica de alta potência nominal para jardins residenciais próximos à rede elétrica sem preparo de mistura 2T.",
    image: "/images/rocadeiras/Roçadeira Garthen Gre-2000.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Garthen Gre-2000-thumb.webp",
    specs: [
      { label: "Motorização e Potência", value: "Elétrica com fio • 2.000 W declarados" },
      { label: "Abastecimento", value: "Zero combustível (ligação direta na tomada)" },
      { label: "Indicação Principal", value: "Jardins urbanos, pátios e quintais planos" },
      { label: "Ruído e Manutenção", value: "Mais silenciosa e sem troca de vela/carburador" },
      { label: "Limitação Operacional", value: "Raio de alcance preso ao cabo de extensão elétrica" }
    ],
    paragraphs: [
      "Apesar de muitas buscas citarem a Garthen GRE-2000 lado a lado com as versões a gasolina, é fundamental separar as categorias: trata-se de uma roçadeira elétrica voltada estritamente a jardins urbanos e quintais residenciais com tomada por perto.",
      "Sua principal vantagem é eliminar completamente a mistura de óleo 2 tempos, cheiro de fumaça e manutenção de carburador — basta conectar na rede elétrica na tensão correta e apertar o gatilho.",
      "Contudo, motores elétricos com extensão nunca substituem a mobilidade e a resistência térmica de uma máquina a combustão como a CG-450 ou CG-550 em terrenos rústicos.",
      "Para evitar aquecimento do induzido na GRE-2000, utilize sempre cabo de extensão grosso (mínimo 2,5 mm²), respeite intervalos de descanso de 15 minutos e verifique a tensão exata (127V ou 220V) antes da compra."
    ],
    pros: [
      "Zero preparo de gasolina/óleo 2T e partida imediata no botão",
      "Menor emissão de ruído para uso em bairros e condomínios",
      "Manutenção simplificada sem carburador nem vela de ignição"
    ],
    cons: [
      "Limitada ao alcance do fio e à proximidade de tomada elétrica",
      "Não suporta o ritmo contínuo pesado das versões a combustão CG-450 e CG-550"
    ]
  },
  {
    id: "garthen-rc4500",
    productId: "garthen-rc4500",
    rank: "4. Roçadeira Costal Garthen RC-4500 (42,7 cc / 1,7 HP)",
    shortName: "Garthen Costal RC-4500 (42,7 cc)",
    category: "Melhor para Barrancos Íngremes, Taludes e Terrenos Acidentados",
    score: "9.1",
    badge: "Modelo Costal Ergonômico para Morros",
    subtitle: "Transfere o peso do motor de 42,7 cc para as costas em mochila acolchoada, liberando os braços para manobrar em encostas.",
    image: "/images/rocadeiras/Roçadeira Costal À Gasolina 2t 1.7hp 42,7cc Rc-4500 Garthen.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Costal À Gasolina 2t 1.7hp 42,7cc Rc-4500 Garthen-thumb.webp",
    specs: [
      { label: "Arquitetura e Cilindrada", value: "Costal (Mochila + Eixo Flexível) • 42,7 cc / 1,7 HP" },
      { label: "Indicação Principal", value: "Barrancos íngremes, cafezais, valetas e taludes" },
      { label: "Distribuição de Peso", value: "Costado ergonômico nos dois ombros e lombar" },
      { label: "Mistura de Combustível", value: "25:1 (40 ml de óleo 2T por litro de gasolina comum)" },
      { label: "Destaque de Uso", value: "Mobilidade livre do tubo em terrenos acidentados" }
    ],
    paragraphs: [
      "Para propriedades cheias de barrancos, curvas de nível ou cafezais onde uma roçadeira lateral rígida bate nas pernas ou desequilibra o operador, a Garthen RC-4500 resolve o problema transferindo o motor de 42,7 cc para uma mochila acolchoada nas costas.",
      "O eixo flexível permite movimentar a haste de corte em ângulos inclinados com muito mais liberdade nos braços e menos fadiga nas manobras em subidas e descidas.",
      "Com 1,7 HP de força e mistura padrão 25:1, ela mantém rendimento consistente em capim médio nas encostas sem exigir que você erga todo o peso do conjunto no punho.",
      "Vale apenas observar o cuidado clássico de toda máquina costal: engraxar periodicamente o cabo flexível interno e não usá-la para pancadas secas em tocos grossos que pertencem às laterais de eixo cardã rígido."
    ],
    pros: [
      "Mochila costal alivia o peso dos braços em morros e terrenos inclinados",
      "Motor de 42,7 cc e 1,7 HP com ótimo torque para encostas e valetas",
      "Maior liberdade de manobra entre plantas, pomares e lavouras"
    ],
    cons: [
      "Eixo flexível exige engraxamento periódico e cuidado com impactos secos",
      "Em terreno totalmente plano e aberto, a lateral CG-450/CG-550 rende mais rápido"
    ]
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA GARTHEN É BOA?
// ============================================================================
export const RocadeiraGarthenEBoa: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>("matoDenso550");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const simProfiles: Record<
    string,
    {
      title: string;
      modelName: string;
      anchor: string;
      reason: string;
      specHighlight: string;
    }
  > = {
    matoDenso550: {
      title: "Terrenos Grandes, Mato Alto Denso e Capim Grosso",
      modelName: "Garthen CG-550 Lateral (51,7 cc / 1,9 HP)",
      anchor: "#garthen-cg-550",
      reason:
        "Entrega o maior torque da linha Garthen a gasolina para derrubar braquiária fechada, touceiras firmes e áreas extensas com menos passadas e folga no motor.",
      specHighlight: "51,7 cc • 1,9 HP • Eixo Rígido • Lâmina + Nylon"
    },
    rocadaModerada450: {
      title: "Chácaras, Lotes Médios e Gramados Rústicos (Uso Equilibrado)",
      modelName: "Garthen CG-450 Lateral (42,7 cc / 1,7 HP)",
      anchor: "#garthen-cg-450",
      reason:
        "Equilibra menor peso para manobrar ao redor de árvores e consumo mais contido de gasolina, sendo perfeita para manutenções quinzenais sem fadiga excessiva.",
      specHighlight: "42,7 cc • 1,7 HP • Mais Leve • Economia de Combustível"
    },
    barrancoOuUrbano: {
      title: "Barrancos Íngremes (Costal) ou Quintal Urbano com Tomada (Elétrica)",
      modelName: "Garthen Costal RC-4500 ou Elétrica GRE-2000",
      anchor: "#garthen-rc4500",
      reason:
        "Se o terreno tem morros e valetas, a costal RC-4500 alivia os braços; já para jardins pequenos perto da tomada sem mexer com óleo 2T, vá de elétrica GRE-2000.",
      specHighlight: "RC-4500 (Costal 42,7 cc) ou GRE-2000 (Elétrica 2.000 W)"
    }
  };

  const currentSim = simProfiles[selectedProfile];

  const faqList = [
    {
      q: "Quem fabrica as roçadeiras Garthen no Brasil?",
      a: [
        "As roçadeiras Garthen são fabricadas e distribuídas pelo Grupo GMEG, grupo industrial brasileiro sediado em Navegantes (Santa Catarina), que também controla as marcas Motomil e Eletroplas.",
        "Essa estrutura nacional garante catálogos técnicos organizados com vistas explodidas e rede oficial de assistências autorizadas no país."
      ]
    },
    {
      q: "Qual é melhor: Garthen CG-450 ou Garthen CG-550?",
      a: [
        "Depende diretamente do seu mato: a CG-450 (42,7 cc / 1,7 HP) é melhor para gramados rústicos, chácaras e roçadas moderadas porque cansa menos e economiza gasolina.",
        "Já a CG-550 (51,7 cc / 1,9 HP) é superior para terrenos grandes, braquiária alta e capim denso porque entrega torque extra sem engasgar na lâmina."
      ]
    },
    {
      q: "A roçadeira Garthen dá muito problema no motor ou na parte elétrica?",
      a: [
        "Na oficina, a maioria das reclamações iniciais nas versões a gasolina (CG-450 e CG-550) não vem de defeito de fábrica, mas de erro na mistura 25:1, uso de óleo 2T ruim ou gasolina velha parada no carburador.",
        "Quanto à elétrica GRE-2000, o principal cuidado é ligá-la na voltagem correta usando extensão de bitola adequada (mínimo 2,5 mm²) para não aquecer o motor."
      ]
    },
    {
      q: "Qual a mistura correta de gasolina e óleo 2 tempos na Garthen?",
      a: [
        "Para os modelos 2 tempos a gasolina da Garthen (CG-450, CG-550 e RC-4500), a proporção padrão especificada é de 25:1.",
        "Isso corresponde a exatos 40 ml de óleo 2 tempos específico para cada 1 litro de gasolina comum fresca, sempre medidos em dosador graduado."
      ]
    },
    {
      q: "As peças de reposição da Garthen são fáceis de achar?",
      a: [
        "Consumíveis de desgaste como carretéis de nylon, lâminas de 3 pontas (furo 25,4 mm), velas, filtros e cabos são fáceis de encontrar em revendas agrícolas.",
        "Já componentes específicos de carcaça ou motor devem ser verificados consultando antes a presença de uma oficina autorizada GMEG/Garthen próxima ao seu CEP."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + H1 Original + Carlos Henrique)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="/images/rocadeiras/rocadeira-garthen-e-boa.webp"
            alt="Operador rural brasileiro com kit completo de EPIs cortando capim braquiária com roçadeira lateral a gasolina Garthen"
            title="Roçadeira Garthen é Boa? Análise da CG-450, CG-550, GRE-2000 e Costal"
            width={800}
            height={533}
            className="w-full h-full object-cover blur-[2px]"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff]/90 via-[#faf8f5]/92 to-[#faf8f5]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block bg-[#eef2ef] text-[#364D3E] border border-[#d7e0d9] text-xs sm:text-sm font-black uppercase px-4 py-1.5 rounded-full mb-4 shadow-xs tracking-wider">
            Raio-X Técnico • Grupo GMEG (Navegantes/SC)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Garthen é Boa?{' '}
            <span className="text-[#166534]">Análise da CG-450, CG-550, GRE-2000 e Costal</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Comparamos na oficina a diferença entre a CG-450 (42,7 cc) e a CG-550 (51,7 cc), avaliamos a elétrica GRE-2000 e a costal RC-4500, analisamos defeitos comuns e a reputação do Grupo GMEG.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-[#5a5550] border-t border-[#e7e1d8] pt-6">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/carlos-henrique/"
                className="flex items-center gap-2 text-[#333533] hover:text-[#166534] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/Carlos Henrique Menezes-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#364D3E] group-hover:scale-105 transition-transform object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Carlos+Henrique&background=16A34A&color=fff";
                  }}
                />
                <span>Carlos Henrique Menezes</span>
              </a>
            </div>
            <span className="hidden sm:inline text-[#6f6a64]">•</span>
            <span className="text-[#5a5550]">Técnico em Mecânica de Equipamentos</span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          CONTEÚDO CENTRALIZADO
          ===================================================================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* ===================================================================
            2. INTRODUÇÃO DIRETA DE OFICINA (1 frase por <p>, mb-5, zero negrito)
            =================================================================== */}
        <div className="prose prose-lg text-gray-700 max-w-none mb-12">
          <p className="lead text-xl text-gray-800 border-l-4 border-[#16A34A] pl-5 py-1 mb-5">
            Quem procura uma máquina nacionalizada de entrada ou uso semiprofissional para limpar terrenos quase sempre se depara com a dupla CG-450 e CG-550 exposta nas lojas agropecuárias e marketplaces.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Descobrir se a roçadeira Garthen é boa de verdade exige separar a expectativa doméstica do regime industrial contínuo e compreender quem garante o pós-venda e o catálogo técnico da marca.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Integrante do grupo catarinense GMEG (ao lado de Motomil e Eletroplas), a Garthen oferece opções que vão da elétrica urbana até máquinas de 51,7 cc — disputando o mesmo segmento de custo-benefício que avaliamos no guia da{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira custo-benefício
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, comparamos na bancada as diferenças reais entre a CG-450, a CG-550, a elétrica GRE-2000 e a costal RC-4500, além de explicar a origem das reclamações no Reclame Aqui e os cuidados para evitar falhas prematuras.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: QUAL MODELO GARTHEN SERVE PARA O SEU TERRENO?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: Qual Roçadeira Garthen Escolher?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Clique no perfil do seu terreno para descobrir qual versão da marca entrega o melhor rendimento:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedProfile("matoDenso550")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "matoDenso550"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Mato Alto Denso e Sítios Grandes (CG-550)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("rocadaModerada450")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "rocadaModerada450"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🏡 Chácaras e Gramados Médios (CG-450)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("barrancoOuUrbano")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "barrancoOuUrbano"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              ⛰️ Barrancos (RC-4500) ou Quintal (GRE-2000)
            </button>
          </div>

          <div className="bg-slate-950/70 p-5 sm:p-6 rounded-xl border border-slate-700/80">
            <span className="text-xs font-black uppercase tracking-wider text-[#4ade80] block mb-1">
              Diagnóstico Técnico — {currentSim.title}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mb-2">
              Indicação: {currentSim.modelName}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3">
              {currentSim.reason}
            </p>
            <div className="text-xs font-bold text-[#4ade80] mb-4">
              Especificação-Chave: {currentSim.specHighlight}
            </div>
            <a
              href={currentSim.anchor}
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-lg transition-colors"
            >
              <span>Ver Análise Completa e Oferta</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            4. VITRINE / TABELA RESUMO DOS 4 MODELOS (3 COLUNAS NO MOBILE)
            =================================================================== */}
        <section className="mb-16 bg-white p-3 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: As 4 Melhores Roçadeiras Garthen
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Opção</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {garthenModels.map((item) => {
                  const prod = products[item.productId];
                  const displayName = prod?.name || item.shortName;
                  const affiliateUrl = prod?.link || "#";
                  return (
                    <tr
                      key={item.id}
                      className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors"
                    >
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumb}
                            alt={displayName}
                            title={displayName}
                            width={60}
                            height={60}
                            className="max-w-full max-h-full block object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        <a
                          href={`#${item.id}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block"
                        >
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">
                          {item.category}
                        </div>
                        <div className="text-[11px] font-bold text-[#166534] mt-0.5 sm:hidden">
                          Nota: {item.score} / 10
                        </div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score} / 10
                        </span>
                      </td>
                      <td className="p-2 align-middle text-center">
                        <a
                          href={affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer sponsored nofollow"
                          className="bg-[#15803d] hover:bg-[#166534] text-white font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95"
                        >
                          Ver Preço
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            5. A GARTHEN É CONFIÁVEL? GRUPO GMEG E PEÇAS DE REPOSIÇÃO
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            A Marca Garthen é Confiável? Grupo GMEG, Peças e Pós-Venda
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Sim, a roçadeira Garthen entrega um custo-benefício honesto para proprietários residenciais, chácaras e uso semiprofissional desde que o comprador respeite a faixa de carga do modelo escolhido.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            A empresa faz parte do Grupo GMEG, sediado em Navegantes (Santa Catarina), que também reúne marcas conhecidas do setor metalmecânico nacional como Motomil e Eletroplas — o que garante manuais traduzidos, vistas explodidas catalogadas e distribuição estruturada no Brasil.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Pontos Fortes da Estrutura GMEG
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Ao contrário de importadoras genéricas sem catálogo de peças, a Garthen disponibiliza códigos exatos para cada componente mecânico no portal oficial do Grupo GMEG, facilitando a encomenda de reparos em revendas agrícolas e oficinas credenciadas.
              </p>
            </div>

            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-3">
              <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                <AlertTriangle className="text-amber-700 shrink-0" /> O Que Verificar Antes de Comprar
              </h3>
              <p className="text-xs sm:text-sm text-amber-950 leading-relaxed m-0">
                Consumíveis universais (carretel, lâmina 25,4 mm, filtro e vela) são fáceis de achar em qualquer cidade; porém, peças específicas de carcaça ou motor para CG-450 e CG-550 podem depender de pedido, por isso confirme no buscador oficial se existe uma autorizada acessível no seu CEP.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. ANÁLISE INDIVIDUAL DOS 4 MODELOS GARTHEN
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-6">
            Comparativo Completo: CG-450, CG-550, GRE-2000 e Costal RC-4500
          </h2>

          <div className="space-y-12">
            {garthenModels.map((model, idx) => (
              <React.Fragment key={model.id}>
                <article
                  id={model.id}
                  className="scroll-mt-24 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-block bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-black uppercase px-3 py-1 rounded-full">
                      {model.badge}
                    </span>
                    <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full">
                      Nota Técnica: {model.score} / 10
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2 tracking-tight">
                    {model.rank}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 italic mb-6">
                    {model.subtitle}
                  </p>

                  <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <img
                      src={model.image}
                      alt={model.shortName}
                      title={model.shortName}
                      width={500}
                      height={500}
                      className="max-h-[340px] w-auto object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>

                  <div className="prose prose-lg text-gray-700 max-w-none my-6">
                    {model.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className={`${
                          pIdx < model.paragraphs.length - 1 ? "mb-5" : "mb-0"
                        } text-gray-700 leading-relaxed text-base sm:text-lg`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm my-6">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                        <tr>
                          <th className="p-3.5">Parâmetro</th>
                          <th className="p-3.5 text-[#4ade80]">Especificação {model.shortName}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {model.specs.map((spec, sIdx) => (
                          <tr key={sIdx} className={sIdx % 2 === 1 ? "bg-green-50/30" : ""}>
                            <td className="p-3.5 font-bold text-gray-900">{spec.label}</td>
                            <td className="p-3.5 font-semibold text-gray-800">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
                      <h4 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <Check size={18} className="text-[#16A34A] shrink-0" /> Vantagens
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                        {model.pros.map((pro, proIdx) => (
                          <li key={proIdx}>{pro}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
                      <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <AlertTriangle size={18} className="text-red-600 shrink-0" /> Desvantagens
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-red-800 list-disc list-inside leading-relaxed">
                        {model.cons.map((con, conIdx) => (
                          <li key={conIdx}>{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="my-6">
                    <AffiliateCard id={model.productId} />
                  </div>
                </article>

                {/* Banner do Meio após o 2º modelo */}
                {idx === 1 && (
                  <div className="my-12 flex justify-center">
                    <BunnerDoMeiorocadeira />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* ===================================================================
            7. COMPARATIVO CG-450 VS CG-550, OUTRAS VERSÕES E CONSUMO
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Qual Garthen Escolher? Desempenho, Consumo e Outras Versões do Catálogo
            </h2>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Colocar uma máquina de 51,7 cc para aparar grama baixa desperdiça gasolina, enquanto forçar uma 42,7 cc em capim grosso o dia inteiro acelera o desgaste da embreagem — confira também nosso guia completo sobre{' '}
              <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                qual a melhor cilindrada para roçadeira
              </a>
              .
            </p>
          </div>

          {/* Imagem Contextual 2: Bancada Comparativa CG-450 vs CG-550 */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/comparativo-motores-garthen-cg450-cg550.webp"
              alt="Bancada de oficina comparando motores 2 tempos de 42,7cc e 51,7cc ao lado de lâmina 3 pontas, carretel de nylon e frasco dosador"
              title="Comparativo mecânico entre motor de 42,7cc (CG-450) e 51,7cc (CG-550) na bancada"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Na bancada: enquanto a 42,7 cc prioriza agilidade e menor consumo de gasolina em chácaras, a 51,7 cc entrega o torque necessário para mato alto fechado.
            </figcaption>
          </figure>

          {/* Tabela Matriz de Cenários */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Cenário de Operação</th>
                  <th className="p-3.5 text-[#4ade80]">Versão Garthen Indicada</th>
                  <th className="p-3.5">Justificativa Técnica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Manutenção rotineira e gramado médio</td>
                  <td className="p-3.5 font-bold text-[#166534]">Garthen CG-450 (ou CG-430N)</td>
                  <td className="p-3.5 text-gray-700">Menor peso, boa economia e ergonomia equilibrada em 42,7 cc</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Terrenos grandes, mato alto e braquiária</td>
                  <td className="p-3.5 font-bold text-[#166534]">Garthen CG-550 (ou CG-520N)</td>
                  <td className="p-3.5 text-gray-700">Maior cilindrada (51,7 cc) garante torque sem perder giro na lâmina</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Quintal urbano pequeno com tomada</td>
                  <td className="p-3.5 font-bold text-[#166534]">Garthen GRE-2000 (Elétrica)</td>
                  <td className="p-3.5 text-gray-700">
                    Dispensa gasolina e óleo 2T — compare em{' '}
                    <a href="/rocadeira-eletrica-ou-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                      roçadeira elétrica ou a gasolina
                    </a>
                  </td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Encostas, taludes e terrenos acidentados</td>
                  <td className="p-3.5 font-bold text-[#166534]">Garthen Costal RC-4500</td>
                  <td className="p-3.5 text-gray-700">
                    Mochila equilibra o peso nos ombros — veja o ranking de{' '}
                    <a href="/melhor-rocadeira-costal" className="text-[#166534] font-semibold hover:underline">
                      melhor roçadeira costal
                    </a>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Comparar concorrentes diretas do mesmo porte</td>
                  <td className="p-3.5 text-gray-700">Toyama, Tekna, Vulcan e Branco</td>
                  <td className="p-3.5 text-gray-700">
                    Compare se a{' '}
                    <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
                      roçadeira Toyama é boa
                    </a>
                    ,{' '}
                    <a href="/rocadeira-tekna-e-boa" className="text-[#166534] font-semibold hover:underline">
                      Tekna é boa
                    </a>
                    ,{' '}
                    <a href="/rocadeira-vulcan-e-boa" className="text-[#166534] font-semibold hover:underline">
                      Vulcan é boa
                    </a>{' '}
                    ou{' '}
                    <a href="/rocadeira-branco-e-boa" className="text-[#166534] font-semibold hover:underline">
                      Branco é boa
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            8. RECLAMAÇÕES, DIAGNÓSTICO DE DEFEITOS E MANUTENÇÃO PREVENTIVA
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Roçadeira Garthen Dá Muito Problema? Diagnóstico e Manutenção
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Boa parte dos relatos de motor que falha nos primeiros tanques ou depois de aquecer está ligada a erros de preparo do combustível ou filtro sujo: prepare sempre gasolina comum fresca seguindo{' '}
            <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
              qual a melhor gasolina para roçadeira
            </a>{' '}
            e dose exatos 40 ml de óleo 2T por litro (25:1) conforme explicamos em{' '}
            <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
              como temperar gasolina para roçadeira
            </a>
            .
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Indicador de Falha</th>
                  <th className="p-3.5">Origens Prováveis na Bancada</th>
                  <th className="p-3.5 text-[#4ade80]">O Que Fazer na Hora</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Perda de rendimento ou morre ao acelerar</td>
                  <td className="p-3.5 text-gray-700">Filtro de ar entupido ou verniz de gasolina parada no carburador</td>
                  <td className="p-3.5 text-gray-700">
                    Lavar espuma do filtro e ver{' '}
                    <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                      como limpar o carburador
                    </a>
                  </td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Dificuldade na partida a frio</td>
                  <td className="p-3.5 text-gray-700">Mistura envelhecida (&gt;15 dias), vela carbonizada ou afogador mal usado</td>
                  <td className="p-3.5 text-gray-700">Trocar por gasolina nova e limpar/trocar vela de ignição</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Vibração anormal na haste</td>
                  <td className="p-3.5 text-gray-700">Lâmina descentralizada ou porca esquerda frouxa na ponteira</td>
                  <td className="p-3.5 font-semibold text-red-700">
                    Parar imediatamente e conferir{' '}
                    <a href="/como-trocar-a-lamina-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                      assentamento da lâmina
                    </a>
                  </td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Instabilidade após o motor aquecer</td>
                  <td className="p-3.5 text-gray-700">Entrada falsa de ar, bobina cansada ou combustível adulterado</td>
                  <td className="p-3.5 text-gray-700">Encaminhar para revisão em assistência técnica autorizada</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            9. BANNER DE CROSS-SELL (ACESSÓRIOS COMPATÍVEIS COM A GARTHEN)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Manutenção Preventiva e Corte
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit para Proteger Sua Roçadeira Garthen
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens indispensáveis para acertar a mistura 25:1 na CG-450/CG-550/RC-4500 e evitar desgaste prematuro:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Kit Misturador + Óleo 2T */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Mistura Exata 25:1
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/VER KIT MISTURADOR + ÓLEO 2T EM OFERTA-thumb.webp"
                    alt="Kit Misturador Graduado + Óleo 2 Tempos"
                    title="Kit Misturador + Óleo 2T para Roçadeiras Garthen"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Kit Misturador + Óleo 2T
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Elimina os erros de dosagem no tanque que causam falhas nos primeiros usos da CG-450, CG-550 e RC-4500.
                </p>
              </div>
              <a
                href={products["kit-misturador-oleo-2t"]?.link || "https://meli.la/1GP142t"}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors uppercase tracking-tight"
              >
                <span>Ver Preço</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Card 2: Fio de Nylon Quadrado 2,7mm */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Acabamento e Grama Alta
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Fio De Nylon 2,7mm 20m Quadrado Roçadeira Cortador De Grama-thumb.webp"
                    alt="Fio de Nylon 2,7mm 20m Quadrado para Roçadeira"
                    title="Fio de Nylon Quadrado 2,7mm para Carretel Garthen"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Fio de Nylon Quadrado 2,7 mm (20m)
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Bitola resistente com quinas cortantes para render muito mais nos motores de 42,7 cc e 51,7 cc da Garthen.
                </p>
              </div>
              <a
                href={products["fio-de-nylon-27mm-20m-quadrado-rocadeira-cortador-de-grama"]?.link || "https://meli.la/2jpbbxe"}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors uppercase tracking-tight"
              >
                <span>Ver Preço</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Card 3: Kit Completo de EPIs */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Proteção Obrigatória
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/KIT SEGURANÇA COMPLETO (EPIs)-thumb.webp"
                    alt="Kit Completo de Segurança EPIs para Roçadeira"
                    title="Kit de EPIs para Operar Roçadeiras Garthen"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Kit Completo de EPIs para Roçada
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Viseira facial, proteção auditiva, avental e perneiras para trabalhar protegido com lâmina ou nylon.
                </p>
              </div>
              <a
                href={products["kit-seguranca-completo-epis"]?.link || "https://meli.la/1hqH1JJ"}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors uppercase tracking-tight"
              >
                <span>Ver Preço</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* ===================================================================
            10. PERGUNTAS FREQUENTES SOBRE ROÇADEIRAS GARTHEN
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Roçadeiras Garthen
          </h2>

          <div className="space-y-4">
            {faqList.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg">{faq.q}</span>
                    <span className="text-[#166534] shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100 bg-gray-50/50 space-y-3">
                      {faq.a.map((p, pIdx) => (
                        <p key={pIdx} className="m-0">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            11. CONCLUSÃO (BOX ESCURO NOBRE) + SEGREDO DE OFICINA + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: A Roçadeira Garthen Vale a Pena?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Sim, a roçadeira Garthen vale a pena para quem busca uma ferramenta de ótimo custo-benefício com o respaldo organizacional do Grupo GMEG para cuidar de quintais amplos, chácaras e terrenos rústicos.
              </p>
              <p className="mb-4 leading-relaxed">
                O acerto está em escolher conforme o mato: a CG-450 entrega agilidade em gramados e roçadas moderadas, a CG-550 oferece força de 51,7 cc para capim alto, a costal RC-4500 domina encostas inclinadas e a elétrica GRE-2000 resolve jardins urbanos perto da tomada.
              </p>
              <p className="mb-0 leading-relaxed">
                Verifique antes uma autorizada na sua cidade, capriche na proporção 25:1 com gasolina comum fresca e tenha uma máquina firme para muitas temporadas!
              </p>
            </div>
          </div>
        </section>

        {/* Avatar Circular do Autor + Box Segredo de Oficina do Carlos Henrique */}
        <div className="w-full flex justify-center mt-12 mb-4">
          <a href="/author/carlos-henrique/" aria-label="Ver perfil técnico de Carlos Henrique Menezes">
            <img
              src="/images/autores/Carlos Henrique Menezes-thumb.webp"
              alt="Carlos Henrique Menezes"
              width={112}
              height={112}
              className="w-24 h-24 rounded-full object-cover border-4 border-[#16A34A] hover:scale-105 transition-transform duration-200 shadow-md"
              loading="lazy"
            />
          </a>
        </div>

        <div className="mt-6 bg-green-50 border-l-4 border-[#16A34A] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-green-100 p-3 rounded-full text-[#166534] shrink-0 hidden sm:block">
            <Lightbulb size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#166534] mb-2">
              Segredo de Oficina do Carlos Henrique: Os 3 Primeiros Tanques de Amaciamento na CG-450 e CG-550
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Grande parte dos defeitos precoces relatados em roçadeiras de custo-benefício acontece nos três primeiros tanques porque o operador já entra acelerando no talo contra capim colonião com lâmina pesada antes dos anéis assentarem.
              </p>
              <p className="mb-0">
                Nos três primeiros abastecimentos da sua Garthen nova, trabalhe preferencialmente com o carretel de nylon em grama leve a média, faça pausas de 15 minutos a cada tanque para o bloco esfriar e confira o reaperto da ponteira e do guidão no fim do dia: esse amaciamento simples garante compressão alta e partida leve por anos!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Intent Popup de Roçadeiras */}
      <ExitIntentPopuprocadeira />
    </div>
  );
};

export default RocadeiraGarthenEBoa;
