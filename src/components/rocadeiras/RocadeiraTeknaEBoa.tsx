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
// DADOS DOS 5 MODELOS TEKNA ANALISADOS
// ============================================================================
interface TeknaModelReview {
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

const teknaModels: TeknaModelReview[] = [
  {
    id: "tekna-rl430xs",
    productId: "tekna-rl430xs",
    rank: "1. Roçadeira Tekna RL430 / RL430XS (42,7 cc / 1,7 HP)",
    shortName: "Tekna RL430XS Profissional (42,7 cc)",
    category: "Melhor Equilíbrio 43cc para Chácaras, Gramados e Mato Médio",
    score: "9.3",
    badge: "Meio-Termo Mais Equilibrado (42,7 cc)",
    subtitle: "Tubo reforçado de 28 mm, ignição eletrônica C.D.I. e kit completo para quem precisa limpar terrenos médios sem o peso nem o consumo de um motor de 52 cc.",
    image: "/images/rocadeiras/Roçadeira Gasolina Profissional 42,7cc Rl430xs Tekna + Kit.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Gasolina Profissional 42,7cc Rl430xs Tekna + Kit-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "42,7 cc / 1,7 HP — Motor 2 Tempos Gasolina" },
      { label: "Tubo de Transmissão", value: "Alumínio inteiriço de 28 mm com eixo rígido" },
      { label: "Sistema de Ignição", value: "Eletrônica C.D.I. de partida rápida" },
      { label: "Peso Aproximado", value: "8,2 kg (com guidão bicicleta ergonômico)" },
      { label: "Acessórios de Série", value: "Lâmina metálica + Carretel de nylon + Cinto + Kit chaves" }
    ],
    paragraphs: [
      "Com 42,7 cc e 1,7 HP de potência, a Tekna RL430XS ocupa o ponto de equilíbrio ideal para quem precisa enfrentar gramados extensos, bordas de sítios e terrenos com vegetação média sem esforço excessivo.",
      "O grande trunfo estrutural desta versão XS é o tubo de alumínio de 28 mm de diâmetro, que oferece rigidez superior contra torções durante horas de varredura com lâmina metálica.",
      "A partida conta com sistema de ignição C.D.I. que facilita o acionamento a frio pela manhã, entregando rotação estável tanto no carretel de nylon quanto na faca de corte.",
      "Por pesar cerca de 8,2 kg, pede apenas a regulagem correta do cinto de sustentação nos ombros e pausas breves de descanso entre os tanques em jornadas mais longas."
    ],
    pros: [
      "Motor equilibrado de 42,7 cc e 1,7 HP com ótimo rendimento por litro",
      "Tubo robusto de 28 mm que reduz vibração e torção sob carga",
      "Partida facilitada com ignição eletrônica C.D.I.",
      "Kit completo de fábrica com lâmina, carretel de nylon e cinto"
    ],
    cons: [
      "Peso de 8,2 kg exige ajuste preciso do cinto para uso contínuo",
      "Garantia padrão de fábrica de 6 meses"
    ]
  },
  {
    id: "tekna-bc1250ss",
    productId: "tekna-bc1250ss",
    rank: "2. Roçadeira Elétrica Tekna BC1250SS (1.200 W Bipartida)",
    shortName: "Tekna Elétrica BC1250SS (1.200 W)",
    category: "Melhor Elétrica Leve e Silenciosa para Jardins Residenciais",
    score: "9.2",
    badge: "Campeã Residencial Sem Gasolina (1.200 W)",
    subtitle: "Praticidade imediata ao apertar de um botão com 1.200 W de potência, apenas 4,8 kg de peso e tubo bipartido que cabe em qualquer armário.",
    image: "/images/rocadeiras/Roçadeira Elétrica Tekna Bc1250ss.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Elétrica Tekna Bc1250ss-thumb.webp",
    specs: [
      { label: "Motorização e Potência", value: "Elétrica com fio • 1.200 W de alta rotação" },
      { label: "Estrutura da Haste", value: "Tubo Bipartido (divisível para transporte e guarda)" },
      { label: "Peso do Equipamento", value: "4,8 kg (ultraleve e ergonômica)" },
      { label: "Ferramentas de Corte", value: "Aceita Lâmina Metálica 3 Pontas e Carretel de Nylon" },
      { label: "Indicação Principal", value: "Gramados residenciais, quintais e áreas com tomada próxima" }
    ],
    paragraphs: [
      "Se você busca uma solução prática para manter o jardim residencial ou o quintal da chácara impecável sem lidar com mistura de gasolina e óleo 2T, a Tekna BC1250SS é a compra mais inteligente do catálogo.",
      "Equipada com motor elétrico traseiro de 1.200 W — potência muito acima dos aparadores plásticos comuns de 500 W —, ela suporta tanto o carretel de nylon quanto a lâmina de aço de 3 pontas para cortar grama densa e ervas daninhas.",
      "O tubo bipartido permite desmontar a máquina ao meio em segundos para guardar em espaços reduzidos ou levar no porta-malas, enquanto o peso enxuto de 4,8 kg poupa totalmente a coluna do operador.",
      "Vale apenas observar a limitação natural da categoria: ela depende de uma tomada elétrica próxima e de um cabo de extensão de bitola adequada (2,5 mm²), não sendo indicada para pastos distantes da rede elétrica."
    ],
    pros: [
      "Operação limpa, silenciosa e zero necessidade de misturar combustível",
      "Leveza extrema (4,8 kg) que elimina o cansaço nos braços",
      "Motor forte de 1.200 W que gira tanto nylon quanto lâmina de 3 pontas",
      "Tubo bipartido compacto para guardar em qualquer espaço"
    ],
    cons: [
      "Dependência de tomada elétrica e extensão compatível",
      "Raio de ação limitado ao comprimento do cabo de energia"
    ]
  },
  {
    id: "tekna-rl520ac-g2",
    productId: "tekna-rl520ac-g2",
    rank: "3. Roçadeira Tekna RL520AC-G2 (51,6 cc / 2,0 HP)",
    shortName: "Tekna RL520AC-G2 (51,6 cc / 2,0 HP)",
    category: "Melhor Custo-Benefício de 52cc para Mato Denso e Sítios",
    score: "9.2",
    badge: "Força Bruta 52cc Acessível",
    subtitle: "Motor de 51,6 cc e 2,0 HP da Geração 2 para quem enfrenta capim alto e vegetação persistente que faria máquinas menores engasgarem.",
    image: "/images/rocadeiras/Roçadeira Tekna RL520AC-G2.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Tekna RL520AC-G2-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "51,6 cc / ~2,0 HP — Motor 2 Tempos Geração 2" },
      { label: "Transmissão", value: "Eixo cardã rígido com guidão duplo ajustável" },
      { label: "Autonomia e Uso", value: "Liberdade total sem cabos para sítios e chácaras" },
      { label: "Mistura de Combustível", value: "25:1 (40 ml de óleo 2T mineral por litro de gasolina)" },
      { label: "Acessórios Inclusos", value: "Lâmina de corte + Carretel de nylon + Cinto de apoio" }
    ],
    paragraphs: [
      "Para o proprietário rural que precisa enfrentar terrenos com braquiária alta e vegetação persistente pagando menos, a Tekna RL520AC-G2 (junto à variante RL520ANC-TK) entrega a força bruta das 52 cilindradas com preço altamente competitivo.",
      "Seu propulsor de 51,6 cc e cerca de 2,0 HP mantém o torque cheio mesmo quando a lâmina entra em touceiras fechadas, garantindo independência total para trabalhar em áreas afastadas.",
      "O eixo rígido transfere a rotação diretamente para a caixa de engrenagens, enquanto o guidão tipo bicicleta ajustável facilita o controle lateral em terrenos rústicos.",
      "Como todo motor de alta cilindrada, ela apresenta nível de ruído e vibração mais elevado que a versão de 43 cc, exigindo protetor auricular, luvas antivibração e rigor absoluto na proporção de óleo 2 tempos."
    ],
    pros: [
      "Alta potência de 51,6 cc e 2,0 HP para derrubar vegetação densa",
      "Excelente preço de aquisição dentro da categoria de 52 cilindradas",
      "Guidão duplo ajustável para melhor alavanca de varredura",
      "Kit completo de acessórios pronto para entrar no terreno"
    ],
    cons: [
      "Nível de ruído e vibração superior ao dos motores de 43 cc",
      "Exige atenção rigorosa à dosagem da mistura 25:1 e pausas de resfriamento"
    ]
  },
  {
    id: "tekna-rl520xs",
    productId: "tekna-rl520xs",
    rank: "4. Roçadeira Tekna RL520XS / RL520XS-I (51,6 cc + Kit Óculos e Óleo)",
    shortName: "Tekna RL520XS Profissional (51,6 cc + Kit)",
    category: "Melhor 52cc Reforçada para Limpeza Pesada Contínua",
    score: "9.4",
    badge: "Linha XS Reforçada + Kit Completo",
    subtitle: "A versão mais robusta de 51,6 cc da Tekna com estrutura XS para quem encara mato fechado como rotina e já quer receber óculos e óleo 2T no pacote.",
    image: "/images/rocadeiras/Roçadeira Tekna Rl520xs 2t Gasolina 51cc +óculos, Óleo200ml.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Tekna Rl520xs 2t Gasolina 51cc +óculos, Óleo200ml-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "51,6 cc / 1,9 a 2,0 HP — Série XS Intensiva" },
      { label: "Diferencial da Série XS", value: "Construção reforçada para regime pesado e menor torção" },
      { label: "Empunhadura", value: "Guidão ergonômico tipo bicicleta com ajuste rápido" },
      { label: "Peso Brutal / Operacional", value: "~8,5 a 11 kg (dependendo dos acessórios acoplados)" },
      { label: "Pacote Especial do Anúncio", value: "Lâmina + Carretel Nylon + Cinto + Óculos + Óleo 2T 200ml" }
    ],
    paragraphs: [
      "Qual a diferença da Tekna RL520XS (e RL520XS-I) para a RL520AC-G2 tradicional? A sigla XS identifica a linha de construção mais reforçada da Tekna, projetada para operadores que encaram mato fechado com maior frequência e não podem perder tempo.",
      "Com motor de 51,6 cc (1,9 a 2,0 HP), ela entrega fôlego constante para girar facas de 3 pontas e discos de vídea em capim grosso, arbustos e limpeza pesada de lotes.",
      "O guidão ergonômico distribui o peso do conjunto de maneira equilibrada quando suspenso no colete duplo, dando firmeza total nas varreduras largas.",
      "Destaque extra para este pacote específico, que já inclui óculos de proteção e frasco de 200 ml de óleo 2 tempos na caixa para você preparar o primeiro tanque imediatamente."
    ],
    pros: [
      "Estrutura da Série XS mais resistente para vegetação pesada e rotina intensa",
      "Pacote completo que já inclui óculos de proteção e 200 ml de óleo 2T",
      "Alto torque em 51,6 cc compatível com lâminas de aço e discos de vídea",
      "Guidão bicicleta ergonômico com excelente controle direcional"
    ],
    cons: [
      "Conjunto robusto exige bom condicionamento físico e ajuste fino do cinto",
      "Consumo de combustível superior ao da irmã menor RL430XS"
    ]
  },
  {
    id: "tekna-mf260ac-g2",
    productId: "tekna-mf260ac-g2",
    rank: "5. Roçadeira Multifuncional Tekna MF260AC-G2 (25,4 cc — 4 em 1)",
    shortName: "Tekna Multifuncional MF260AC-G2 (4 em 1)",
    category: "Melhor Multifuncional 4 em 1 (Roçadeira + Motopoda + Cerca Viva)",
    score: "9.0",
    badge: "Canivete Suíço 4 em 1 (25,4 cc)",
    subtitle: "Quatro ferramentas em um único motor a gasolina de 25,4 cc: carretel de nylon, lâmina de 3 pontas, motopoda para galhos altos e aparador de cerca viva.",
    image: "/images/rocadeiras/Roçadeira Tekna MF260AC-G2.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Tekna MF260AC-G2-thumb.webp",
    specs: [
      { label: "Cilindrada e Motor", value: "25,4 cc — Motor 2 Tempos Leve a Gasolina" },
      { label: "Funções Acopláveis (4 em 1)", value: "Nylon + Lâmina 3 Pontas + Motopoda + Podador Cerca Viva" },
      { label: "Sistema de Haste", value: "Tubo Bipartido com acoplamento rápido de implementos" },
      { label: "Peso Total do Kit", value: "~11 kg (somando motor e todos os acessórios na caixa)" },
      { label: "Indicação Principal", value: "Jardinagem completa, pomares, cercas vivas e chácaras" }
    ],
    paragraphs: [
      "Se você não quer lotar o galpão com quatro máquinas diferentes para cuidar do sítio ou da casa de campo, a Tekna MF260AC-G2 (evolução direta da linha MF260P) funciona como um verdadeiro canivete suíço motorizado.",
      "Seu motor 2 tempos de 25,4 cc trabalha acoplado a uma haste bipartida de engate rápido: em poucos minutos você alterna entre o cabeçote de fio de nylon, a lâmina de 3 pontas, a motosserra de poda em altura (motopoda) e a lâmina articulada para esculpir cercas vivas.",
      "É uma solução que economiza espaço no porta-malas e reduz o custo de manutenção a um único motor e um único carburador.",
      "Apenas respeite a vocação mecânica dos 25,4 cc: ela foi dimensionada para jardinagem, podas de pomar e grama leve a média — não sendo indicada para desbastar pasto bruto de braquiária, tarefa que pertence às linhas RL430 e RL520."
    ],
    pros: [
      "Versatilidade real 4 em 1 (roçadeira nylon, faca 3 pontas, motopoda e cerca viva)",
      "Troca rápida de implementos no tubo bipartido sem complicação",
      "Economia de espaço e dinheiro ao unificar 4 ferramentas em uma só",
      "Motor de 25,4 cc muito econômico no consumo de gasolina"
    ],
    cons: [
      "Motor de 25,4 cc é voltado a uso leve/jardinagem (não serve para pasto pesado)",
      "Com a extensão da motopoda instalada, exige firmeza nos ombros e braços"
    ]
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA TEKNA É BOA?
// ============================================================================
export const RocadeiraTeknaEBoa: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>("equilibrio43cc");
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
    equilibrio43cc: {
      title: "Chácaras, Lotes e Mato Médio com Melhor Equilíbrio Peso-Potência",
      modelName: "Tekna RL430XS Profissional (42,7 cc / 1,7 HP)",
      anchor: "#tekna-rl430xs",
      reason:
        "Traz o motor curinga de 42,7 cc com tubo reforçado de 28 mm da Série XS: corta braquiária e grama alta com lâmina ou nylon gastando menos combustível e cansando menos que uma 52 cc.",
      specHighlight: "42,7 cc • 1,7 HP • Tubo 28 mm Série XS • Kit Completo"
    },
    matoPesado52cc: {
      title: "Mato Alto Fechado, Sítios Extensos e Desbaste Pesado (52 cc)",
      modelName: "Tekna RL520XS ou RL520AC-G2 (51,6 cc / 2,0 HP)",
      anchor: "#tekna-rl520ac-g2",
      reason:
        "Para quem precisa de torque bruto em capim denso: escolha a RL520AC-G2 pelo menor preço ou suba para a RL520XS pela estrutura reforçada com óculos e óleo 2T inclusos.",
      specHighlight: "51,6 cc • ~2,0 HP • Alta Força de Corte • Série AC-G2 e XS"
    },
    jardimEletricoOuMulti: {
      title: "Jardim Residencial com Tomada (Sem Gasolina) ou Poda 4 em 1",
      modelName: "Tekna Elétrica BC1250SS (1200W) ou Multifuncional MF260AC-G2",
      anchor: "#tekna-bc1250ss",
      reason:
        "Para quintais com tomada próxima, a elétrica BC1250SS (4,8 kg) corta até com lâmina de 3 pontas sem fumaça; já se você quer podar árvores e cercas vivas sem fios, vá de MF260AC-G2.",
      specHighlight: "Elétrica 1.200W Bipartida (4,8 kg) ou Gasolina 4 em 1 (25,4 cc)"
    }
  };

  const currentSim = simProfiles[selectedProfile];

  const faqList = [
    {
      q: "Quem fabrica as roçadeiras Tekna no Brasil?",
      a: [
        "A marca Tekna pertence ao grupo Nordtech Máquinas e Motores, uma das maiores importadoras e distribuidoras de equipamentos de floresta e jardim do Brasil, sediada na região metropolitana de Curitiba (PR).",
        "Esse respaldo corporativo garante rede de assistências técnicas credenciadas, catálogo oficial de vistas explodidas e excelente índice de atendimento ao consumidor no Reclame Aqui."
      ]
    },
    {
      q: "Qual a diferença entre as linhas Tekna AC-G2 e Tekna XS (como RL520AC-G2 vs. RL520XS)?",
      a: [
        "A sigla AC-G2 (Geração 2) identifica a linha de melhor custo-benefício voltada a proprietários de chácaras e uso periódico, entregando motor forte com preço mais acessível.",
        "Já a sigla XS identifica a linha de construção reforçada (Heavy Duty), equipada com tubo de 28 mm e componentes dimensionados para suportar jornadas mais longas e frequentes com menor vibração."
      ]
    },
    {
      q: "Qual a proporção correta de óleo 2 tempos na gasolina para as roçadeiras Tekna?",
      a: [
        "Nos motores 2 tempos a gasolina da Tekna (RL430, RL520 e MF260), utilizando óleo 2 tempos mineral (classificação API TC), a proporção oficial do manual é de 25:1, ou seja, 40 ml de óleo para cada 1 litro de gasolina comum fresca.",
        "Jamais prepare a mistura 'no olho' ou direto no tanque da máquina; use sempre o frasco misturador graduado."
      ]
    },
    {
      q: "A roçadeira elétrica Tekna BC1250SS aceita lâmina de aço ou só fio de nylon?",
      a: [
        "Diferente dos aparadores de grama comuns que têm motor fraco na ponta inferior, a Tekna BC1250SS possui motor traseiro de 1.200 W com eixo de transmissão bipartido e caixa de engrenagens metálica, aceitando tanto o carretel de nylon quanto a lâmina de aço de 3 pontas que já acompanha o produto."
      ]
    },
    {
      q: "As peças das roçadeiras Tekna são fáceis de encontrar?",
      a: [
        "Sim para os itens de manutenção rotineira: as linhas RL430 e RL520 utilizam arquitetura mecânica padronizada (carburadores de diafragma, velas, filtros, retráteis, embreagens e ponteiras de 26 mm ou 28 mm com furo de lâmina universal de 25,4 mm), amplamente disponíveis em oficinas e na internet."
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
            src="/images/rocadeiras/rocadeira-tekna-e-boa.webp"
            alt="Operador rural brasileiro com EPIs completos cortando braquiária alta em chácara com roçadeira lateral a gasolina Tekna"
            title="Roçadeira Tekna é Boa? Análise de 5 Modelos e Custo-Benefício"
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
            Raio-X de Oficina • Linha Completa Tekna (Grupo Nordtech)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Tekna é Boa?{' '}
            <span className="text-[#166534]">Análise de 5 Modelos e Custo-Benefício</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Desmontamos a diferença entre as linhas RL430XS, RL520AC-G2, RL520XS, a elétrica BC1250SS e a multifuncional MF260AC-G2, avaliando pós-venda no Reclame Aqui, peças e durabilidade real.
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
            Escolher uma roçadeira de preço acessível sem correr o risco de ficar com a máquina encostada por falta de peças é a principal preocupação de quem precisa limpar sítios, chácaras ou jardins residenciais.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Descobrir se a roçadeira Tekna é boa na prática exige olhar além da cilindrada impressa na carenagem e compreender como a marca — integrante do grupo brasileiro Nordtech — divide suas linhas entre uso doméstico e serviço pesado.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Quando o comprador acerta no dimensionamento entre a série elétrica BC, as laterais a gasolina RL (43 cc e 52 cc) ou a multifuncional MF, leva para casa uma ferramenta honesta que figura com destaque em nosso guia da{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira custo-benefício do mercado
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, testamos na bancada os 5 principais modelos da Tekna disponíveis hoje, comparamos as siglas AC-G2 e XS, checamos a reputação da marca no Reclame Aqui e listamos os cuidados que dobram a vida útil do motor.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: QUAL ROÇADEIRA TEKNA ESCOLHER?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: Qual dos 5 Modelos Tekna Serve para o Seu Terreno?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Selecione o tipo de vegetação e espaço da sua propriedade para ver a indicação exata:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedProfile("equilibrio43cc")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "equilibrio43cc"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🏡 Chácaras e Mato Médio (Equilíbrio 42,7 cc — RL430XS)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("matoPesado52cc")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "matoPesado52cc"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Capim Alto e Serviço Pesado (51,6 cc — RL520AC / XS)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("jardimEletricoOuMulti")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "jardimEletricoOuMulti"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🔌 Quintal com Tomada (BC1250SS) ou Poda 4 em 1 (MF260)
            </button>
          </div>

          <div className="bg-slate-950/70 p-5 sm:p-6 rounded-xl border border-slate-700/80">
            <span className="text-xs font-black uppercase tracking-wider text-[#4ade80] block mb-1">
              Diagnóstico de Bancada — {currentSim.title}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mb-2">
              Recomendação: {currentSim.modelName}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3">
              {currentSim.reason}
            </p>
            <div className="text-xs font-bold text-[#4ade80] mb-4">
              Destaque Técnico: {currentSim.specHighlight}
            </div>
            <a
              href={currentSim.anchor}
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-lg transition-colors"
            >
              <span>Ver Análise Completa e Preço deste Modelo</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            4. VITRINE / TABELA RESUMO DOS 5 MODELOS (3 COLUNAS NO MOBILE)
            =================================================================== */}
        <section className="mb-16 bg-white p-3 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: As 5 Melhores Roçadeiras Tekna Analisadas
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
                {teknaModels.map((item) => {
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
            5. A ROÇADEIRA TEKNA É BOA E VALE A PENA? (PANORAMA GERAL)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            A Roçadeira Tekna é Boa e Vale a Pena?
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A resposta direta de oficina é sim: a roçadeira Tekna vale muito a pena para quem busca uma ferramenta funcional e potente com investimento inicial até três vezes menor que o cobrado pelas marcas europeias.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            O segredo para ter sucesso com a marca não está apenas na potência máxima do motor, mas em alinhar a série escolhida com a sua demanda real: enquanto a elétrica BC1250SS e a multifuncional MF260AC-G2 resolvem o trato residencial e podas leves, as linhas RL430 e RL520 entregam o torque de eixo rígido exigido por chácaras e vegetação densa.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Desde que você respeite a manutenção preventiva dos motores 2 tempos e verifique a oferta de peças de desgaste na sua região, a Tekna entrega excelente retorno financeiro por temporada.
          </p>
        </section>

        {/* ===================================================================
            6. ANÁLISE INDIVIDUAL DOS 5 MODELOS TEKNA + TABELA COMPARATIVA
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Qual é a Melhor Roçadeira Tekna? Comparativo dos 5 Modelos
          </h2>
          <p className="mb-8 text-gray-700 leading-relaxed text-base sm:text-lg">
            Para evitar tanto o subdimensionamento (comprar uma máquina leve demais que sofre no mato grosso) quanto o desperdício de combustível, analisamos abaixo a engenharia, a ficha técnica e os prós e contras de cada uma das 5 principais roçadeiras Tekna:
          </p>

          <div className="space-y-12">
            {teknaModels.map((model, idx) => (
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

                  {/* Mini Ficha Técnica do Modelo */}
                  <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm my-6">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                        <tr>
                          <th className="p-3.5">Parâmetro Técnico</th>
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

                  {/* Prós e Contras */}
                  <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
                      <h4 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <Check size={18} className="text-[#16A34A] shrink-0" /> Prós
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                        {model.pros.map((pro, proIdx) => (
                          <li key={proIdx}>{pro}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
                      <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <AlertTriangle size={18} className="text-red-600 shrink-0" /> Contras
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

                {/* Banner do Meio após o 3º modelo */}
                {idx === 2 && (
                  <div className="my-12 flex justify-center">
                    <BunnerDoMeiorocadeira />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Tabela Comparativa Direta das 5 Máquinas Tekna */}
          <div className="mt-12">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#16A34A] pl-4">
              Tabela Comparativa Geral: Linha Completa de Roçadeiras Tekna
            </h3>
            <p className="mb-5 text-gray-700 leading-relaxed text-sm sm:text-base">
              Compare lado a lado os dados técnicos e a aplicação recomendada de cada família da fabricante — e se você ainda tem dúvida entre cabo elétrico e motor a explosão, veja também nosso guia sobre{' '}
              <a href="/rocadeira-eletrica-ou-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                roçadeira elétrica ou a gasolina
              </a>
              :
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Equipamento Tekna</th>
                    <th className="p-3.5">Dados Técnicos</th>
                    <th className="p-3.5">Tecnologia de Motor</th>
                    <th className="p-3.5 text-[#4ade80]">Aplicação Recomendada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-[#166534]">RL430XS / Família RL430</td>
                    <td className="p-3.5 text-gray-700">42,7 cc • 1,7 HP • Tubo 28 mm</td>
                    <td className="p-3.5 text-gray-700">Combustão, 2 tempos</td>
                    <td className="p-3.5 text-gray-700">Chácaras, sítios e terrenos médios com grama e capim</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 font-bold text-gray-900">BC1250SS</td>
                    <td className="p-3.5 text-gray-700">1.200 W • 4,8 kg • Tubo Bipartido</td>
                    <td className="p-3.5 text-gray-700">Elétrica com fio</td>
                    <td className="p-3.5 text-gray-700">Jardins residenciais e quintais próximos a tomadas</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-gray-900">RL520AC-G2 / RL520ANC-TK</td>
                    <td className="p-3.5 text-gray-700">51,6 cc • ~2,0 HP • Eixo Rígido</td>
                    <td className="p-3.5 text-gray-700">Combustão, 2 tempos</td>
                    <td className="p-3.5 text-gray-700">Alta cilindrada acessível para mato denso em áreas rurais</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 font-bold text-[#166534]">RL520XS / RL520XS-I</td>
                    <td className="p-3.5 text-gray-700">51,6 cc • 1,9–2,0 HP • Estrutura XS + Kit</td>
                    <td className="p-3.5 text-gray-700">Combustão, 2 tempos</td>
                    <td className="p-3.5 text-gray-700">Serviço pesado frequente em capim grosso com kit completo</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-gray-900">MF260AC-G2 (Linha MF260)</td>
                    <td className="p-3.5 text-gray-700">25,4 cc • Config. Multifuncional 4 em 1</td>
                    <td className="p-3.5 text-gray-700">Combustão, 2 tempos</td>
                    <td className="p-3.5 text-gray-700">Grama + Motopoda de galhos + Podador de cerca viva</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. A MARCA TEKNA É CONFIÁVEL? (NORDTECH E RECLAME AQUI)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            A Marca Tekna é Confiável? Reputação no Reclame Aqui e Pós-Venda
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A confiabilidade da Tekna no mercado nacional é sustentada pela estrutura corporativa do grupo Nordtech, um player consolidado em máquinas para floresta, jardim e construção civil que oferece suporte técnico muito superior ao de importadoras genéricas sem endereço fixo.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Desempenho no Reclame Aqui
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                No portal Reclame Aqui, a Nordtech (responsável oficial pelo atendimento da Tekna) mantém alto índice de resposta e resolução das demandas abertas pelos consumidores. Essa postura ativa mostra compromisso real de pós-venda para resolver trocas em garantia e orientar o envio de peças.
              </p>
            </div>

            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-3">
              <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                <AlertTriangle className="text-amber-700 shrink-0" /> Onde Concentram-se as Reclamações?
              </h3>
              <p className="text-xs sm:text-sm text-amber-950 leading-relaxed m-0">
                Dado o enorme volume de roçadeiras Tekna vendidas no Brasil, a maioria dos relatos pontuais envolve o prazo logístico para conseguir peças específicas de acabamento plástico ou acoplamentos de modelos multifuncionais em cidades muito afastadas das capitais — por isso vale checar as autorizadas próximas ao seu CEP.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. ROÇADEIRA TEKNA DURA BASTANTE? OS 5 PILARES DE MANUTENÇÃO
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Roçadeira Tekna Dura Bastante? 5 Cuidados de Manutenção e Peças
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              A longevidade de uma roçadeira Tekna depende diretamente do zelo técnico que você aplica antes e depois de cada corte; siga estes cinco pilares de oficina para manter o motor íntegro por anos:
            </p>
          </div>

          {/* Imagem Contextual 2: Bancada Técnica Tekna */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/manutencao-motor-rocadeira-tekna.webp"
              alt="Bancada de oficina com motor 2 tempos de roçadeira Tekna, acoplamento de haste, lâmina de 3 pontas, disco de vídea, carretel de nylon, frasco misturador e chave de vela"
              title="Inspeção preventiva de bancada, conjunto de corte e mistura 2T para roçadeiras Tekna"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Na bancada: combustível fresco dosado no frasco graduado, limpeza do filtro de ar e engraxe da transmissão evitam 90% das paradas na oficina.
            </figcaption>
          </figure>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                1. Combustível Fresco e Mistura 2T Rigorosa
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Abasteça sempre com gasolina comum fresca (entenda o motivo em nosso guia sobre{' '}
                <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor gasolina para roçadeira
                </a>
                ) e utilize um frasco dosador graduado seguindo a tabela exata de{' '}
                <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como temperar gasolina para roçadeira
                </a>{' '}
                na medida 25:1 (40 ml/L com óleo mineral). Nunca deixe gasolina estagnada no tanque por mais de 15 a 30 dias.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                2. Limpeza do Filtro de Ar e Inspeção da Vela
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Jamais opere sua Tekna sem a espuma do filtro de ar: a poeira fina aspirada pelo carburador age como lixa na camisa do cilindro e faz o motor perder compressão rapidamente. Lave o elemento filtrante periodicamente e monitore a cor e a folga do eletrodo da vela de ignição.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                3. Lâmina Centralizada, Carretel e Engraxe da Transmissão
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Ao alternar entre o fio de nylon e o disco de aço, siga a sequência correta das flanges explicada em{' '}
                <a href="/como-trocar-a-lamina-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como trocar a lâmina da roçadeira
                </a>{' '}
                para não deixar o disco descentrado. A cada 20 horas de serviço, abra o parafuso lateral da ponteira e reponha lubrificante de alta temperatura (veja{' '}
                <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor graxa para roçadeira
                </a>
                ).
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                4. Atenção Imediata a Qualquer Vibração Excessiva
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Sentir tremores anormais nas manoplas indica faca desbalanceada após bater em pedra, porca esquerda frouxa ou desgaste nas buchas internas do tubo de alumínio. Pare o motor na hora e corrija a causa antes que a vibração danifique os rolamentos da embreagem.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                5. Peças de Reposição e Rede de Assistência
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Guarde sempre a nota fiscal e o código exato do modelo na etiqueta do motor (ex.: RL430XS ou RL520AC-G2). Enquanto carretéis M10x1,25, lâminas de furo 25,4 mm, velas e carburadores de 43cc/52cc são universais e fáceis de achar em qualquer oficina, peças específicas da haste multifuncional devem ser encomendadas via rede autorizada Nordtech.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. QUAL ROÇADEIRA TEKNA COMPRAR + TEKNA VS TOYAMA, STIHL E HUSQVARNA
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Qual Roçadeira Tekna Comprar e Como Ela se Compara à Concorrência?
            </h2>
            <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
              Use a matriz de decisão abaixo para casar o modelo exato da Tekna com o cenário do seu terreno:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Cenário de Aplicação</th>
                    <th className="p-3.5 text-[#4ade80]">Sugestão de Modelo Tekna</th>
                    <th className="p-3.5">Ponto Técnico de Atenção</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-gray-900">Limpeza versátil de chácaras e terrenos médios</td>
                    <td className="p-3.5 font-bold text-[#166534]">Tekna RL430XS (42,7 cc)</td>
                    <td className="p-3.5 text-gray-700">Melhor equilíbrio entre tubo rígido de 28 mm, peso e consumo</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 font-bold text-gray-900">Cuidados domésticos em quintais com tomada próxima</td>
                    <td className="p-3.5 font-bold text-[#166534]">Tekna BC1250SS (1.200 W)</td>
                    <td className="p-3.5 text-gray-700">Conferir tensão (127V ou 220V) e usar extensão de bitola adequada</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-gray-900">Alta cilindrada de 52 cc com menor investimento inicial</td>
                    <td className="p-3.5 font-bold text-[#166534]">Tekna RL520AC-G2</td>
                    <td className="p-3.5 text-gray-700">Excelente força em mato alto para uso periódico em sítios</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 font-bold text-gray-900">Desbaste pesado frequente em capim denso com kit EPI</td>
                    <td className="p-3.5 font-bold text-[#166534]">Tekna RL520XS (51,6 cc)</td>
                    <td className="p-3.5 text-gray-700">Construção XS reforçada; exige ajuste firme do cinto duplo</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 font-bold text-gray-900">Grama + Poda de galhos altos + Cerca viva em 1 só motor</td>
                    <td className="p-3.5 font-bold text-[#166534]">Tekna MF260AC-G2 (4 em 1)</td>
                    <td className="p-3.5 text-gray-700">Motor de 25,4 cc é focado em jardinagem e podas leves</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] border-l-4 border-[#16A34A] pl-4">
              Tekna ou Toyama, Vulcan, Brudden, Stihl e Husqvarna: Qual Escolher?
            </h3>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base m-0">
              Comparar a Tekna com gigantes europeias como Stihl e Husqvarna (veja como exemplo nossa análise se a{' '}
              <a href="/rocadeira-husqvarna-131r-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Husqvarna 131R é boa
              </a>
              ) coloca propostas financeiras distintas frente a frente: enquanto as marcas premium custam duas a três vezes mais para entregar durabilidade industrial de 8 horas diárias, a Tekna disputa diretamente o segmento de melhor custo-benefício ao lado das rivais que avaliamos nos guias sobre se a{' '}
              <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Toyama é boa
              </a>
              , se a{' '}
              <a href="/rocadeira-vulcan-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Vulcan é boa
              </a>{' '}
              e se a{' '}
              <a href="/rocadeira-brudden-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Brudden é boa
              </a>{' '}
              ou se a{' '}
              <a href="/rocadeira-branco-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Branco é boa
              </a>
              . Para proprietários rurais e manutenção periódica, a Tekna entrega força de sobra preservando o seu caixa.
            </p>
          </div>
        </section>

        {/* ===================================================================
            10. BANNER DE CROSS-SELL (ACESSÓRIOS COMPATÍVEIS COM A LINHA TEKNA)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Insumos e Acessórios Compatíveis
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit para Proteger Sua Roçadeira Tekna
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens indispensáveis para amaciar o motor 2 tempos, render mais no corte e proteger a ponteira da sua Tekna:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Kit Misturador + Óleo 2T */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Mistura Exata 25:1 / 50:1
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/VER KIT MISTURADOR + ÓLEO 2T EM OFERTA-thumb.webp"
                    alt="Kit Misturador Graduado + Óleo 2 Tempos para Roçadeira"
                    title="Kit Misturador + Óleo 2T para Roçadeiras Tekna"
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
                  Elimina o erro de dosagem nos motores Tekna RL430, RL520 e MF260, protegendo cilindro e pistão desde o primeiro tanque.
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

            {/* Card 2: Fio de Nylon Quadrado 2,7mm 20m */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Alto Poder de Corte
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Fio De Nylon 2,7mm 20m Quadrado Roçadeira Cortador De Grama-thumb.webp"
                    alt="Fio de Nylon 2,7mm 20m Quadrado para Roçadeira"
                    title="Fio de Nylon Quadrado 2,7mm Compatível com Carretel Tekna"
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
                  Bitola ideal com quinas vivas para recarregar o carretel automático das roçadeiras Tekna RL430 e RL520.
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

            {/* Card 3: Graxa 80g Stihl / Ponteira */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Proteção da Transmissão (20h)
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Graxa 80g Stihl A Melhor - Lubrificação-thumb.webp"
                    alt="Bisnaga de Graxa 80g para Caixa de Transmissão de Roçadeira"
                    title="Graxa para Caixa de Engrenagens de Roçadeiras Tekna"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Graxa Especial p/ Transmissão (80g)
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Bisnaga com bico injetor para lubrificar a caixa de engrenagens de todas as roçadeiras Tekna (elétricas e a gasolina).
                </p>
              </div>
              <a
                href={products["graxa-80g-stihl-a-melhor-lubrificacao"]?.link || "https://meli.la/1fD54Tn"}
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
            11. PERGUNTAS FREQUENTES SOBRE ROÇADEIRAS TEKNA
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Roçadeiras Tekna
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
                      {faq.a.map((p, pIndex) => (
                        <p key={pIndex} className="m-0">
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
            12. CONCLUSÃO (BOX ESCURO NOBRE) + SEGREDO DE OFICINA + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Afinal, a Roçadeira Tekna Vale a Pena?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                A Tekna consolida-se como uma compra inteligente para quem prioriza viabilidade financeira sem abrir mão de desempenho real no corte e do respaldo nacional do grupo Nordtech.
              </p>
              <p className="mb-4 leading-relaxed">
                O segredo está em escolher o modelo ajustado ao seu terreno: a elétrica BC1250SS domina quintais residenciais com tomada, a multifuncional MF260AC-G2 resolve podas 4 em 1, a RL430XS entrega o melhor equilíbrio geral em 42,7 cc e a dupla RL520AC-G2 / RL520XS sobra em torque bruto para mato fechado.
              </p>
              <p className="mb-0 leading-relaxed">
                Prepare sempre o combustível com precisão no dosador, mantenha o filtro de ar e a ponteira lubrificados e transforme a sua Tekna em uma parceira duradoura para manter a propriedade impecável!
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
              Segredo de Oficina do Carlos Henrique: Reaperto Inicial dos Parafusos Allen na Tekna Nova
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Um cuidado simples que evita 90% dos relatos de vibração precoce nas linhas Tekna RL430, RL520 e MF260 acontece logo após queimar o primeiro tanque de amaciamento.
              </p>
              <p className="mb-0">
                Assim que o motor esfriar após a primeira hora de uso, pegue a chave Allen que vem no kit e confira o reaperto dos 4 parafusos da campana da embreagem, da braçadeira da haste bipartida (na BC1250SS e MF260AC-G2) e da caixa de transmissão na ponta do tubo: o assentamento térmico inicial sempre cria uma pequena folga que, quando reapertada no primeiro dia, mantém o eixo firme por anos!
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

export default RocadeiraTeknaEBoa;
