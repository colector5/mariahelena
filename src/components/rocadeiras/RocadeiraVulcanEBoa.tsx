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
// INTERFACE E DADOS DOS 3 MODELOS VULCAN TRENT + 3 ALTERNATIVAS CONCORRENTES
// ============================================================================
interface VulcanModelReview {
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
  isAlternative?: boolean;
  specs: { label: string; value: string }[];
  paragraphs: string[];
  pros: string[];
  cons: string[];
}

const vulcanReviews: VulcanModelReview[] = [
  {
    id: "vulcan-vr430s",
    productId: "rocadeira-a-gasolina-vulcan-vr430s-2t-43cc-1-7hp",
    rank: "1. Roçadeira a Gasolina Vulcan VR430S (43 cc / 1,7 HP)",
    shortName: "Vulcan VR430S (43 cc / 1,7 HP)",
    category: "Melhor Equilíbrio para Chácaras, Quintais e Áreas Médias",
    score: "9.3",
    badge: "Equilíbrio Custo-Benefício (43 cc)",
    subtitle: "O ponto de partida certeiro da Vulcan para quem lida com manutenção periódica de chácaras e terrenos médios com menor peso e sistema antivibratório.",
    image: "/images/rocadeiras/Roçadeira A Gasolina Vulcan Vr430s 2t 43cc 1,7hp.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira A Gasolina Vulcan Vr430s 2t 43cc 1,7hp-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "43 cc / 1,7 HP — Motor 2 Tempos" },
      { label: "Capacidade do Tanque", value: "0,9 Litro (900 ml)" },
      { label: "Transmissão e Haste", value: "Eixo cardã rígido com sistema antivibratório" },
      { label: "Partida", value: "Manual retrátil com mola assistida Easy Start" },
      { label: "Acessórios de Série", value: "Lâmina 3 pontas + Carretel de nylon + Cinto + Dosador" }
    ],
    paragraphs: [
      "A Vulcan VR430S posiciona-se como o equilíbrio ideal para proprietários que lidam com a manutenção regular de lotes, chácaras e áreas verdes de porte médio.",
      "Equipada com motor 2 tempos de 43 cc e 1,7 HP, ela entrega torque suficiente para enfrentar capim alto e ervas daninhas sem travar a ponteira, garantindo um corte ágil tanto no fio de nylon quanto na faca de 3 pontas.",
      "O conjunto antivibratório integrado entre a campana e o tubo de alumínio é um diferencial importante na prática, permitindo trabalhar por mais tempo com menos formigamento nas mãos e nos ombros.",
      "Lembre-se apenas de que seu tanque compacto de 900 ml pede paradas estratégicas de reabastecimento a cada 45 a 55 minutos — o que acaba servindo como intervalo natural de descanso para o operador e para o motor."
    ],
    pros: [
      "Ótima relação peso-potência para manutenção de chácaras e sítios médios",
      "Sistema antivibratório integrado e partida leve Easy Start",
      "Kit completo de acessórios pronto para trabalhar ao sair da caixa",
      "Manutenção mecânica simples com peças Vulcan fáceis de encontrar"
    ],
    cons: [
      "Tanque de 900 ml exige reabastecimentos mais frequentes em áreas grandes",
      "Exige rigor na dosagem de óleo 2 tempos no frasco misturador"
    ]
  },
  {
    id: "vulcan-trent-vr520h",
    productId: "rocadeira-lateral-a-gasolina-vulcan-trent-vr520h-52cc-2-5hp-2t",
    rank: "2. Roçadeira a Gasolina Vulcan Trent VR520H (52 cc / 2,5 HP)",
    shortName: "Vulcan Trent VR520H (52 cc / 2,5 HP)",
    category: "Melhor Força Bruta Custo-Benefício para Mato Denso e Pasto",
    score: "9.5",
    badge: "Campeã da Linha Vulcan (52 cc / 2,5 HP)",
    subtitle: "O modelo mais vendido da marca: motor valente de 52 cc e 2,5 HP com tubo rígido de 28 mm (9 estrias) para derrubar braquiária e pasto alto.",
    image: "/images/rocadeiras/Roçadeira Lateral A Gasolina Vulcan Trent Vr520h 52cc 2,5hp 2t.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Lateral A Gasolina Vulcan Trent Vr520h 52cc 2,5hp 2t-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "52 cc / 2,5 HP — Motor 2 Tempos" },
      { label: "Tubo e Eixo Cardã", value: "Alumínio 28 mm inteiriço • Eixo rígido 9 estrias" },
      { label: "Peso Aproximado", value: "7,7 kg (excelente equilíbrio para uma 52 cc)" },
      { label: "Partida e Ignição", value: "Easy Start super leve + Ignição eletrônica CDI" },
      { label: "Acessórios de Série", value: "Faca 3 pontas + Carretel nylon + Cinto duplo almofadado" }
    ],
    paragraphs: [
      "Se você encara terrenos com vegetação densa, braquiária trançada ou pasto alto, a Vulcan Trent VR520H é a verdadeira força bruta de melhor custo-benefício da fabricante.",
      "Com seu motor de 52 cc calibrado para entregar 2,5 HP (meio cavalo a mais que a maioria das concorrentes de 52 cc de entrada), ela reduz drasticamente o tempo de roçada em serviços que fariam máquinas menores pedirem arrego.",
      "O guidão aberto tipo bicicleta aliado ao tubo robusto de 28 mm com eixo rígido de 9 estrias garante estabilidade exemplar na varredura, além de aceitar qualquer implemento agrícola padrão do mercado.",
      "Pela potência elevada e peso de 7,7 kg a seco, o uso do cinto duplo almofadado bem regulado no quadril é indispensável, entregando produtividade máxima em áreas rurais exigentes."
    ],
    pros: [
      "Alta potência de 2,5 HP em 52 cc para cortar mato denso sem perder giro",
      "Eixo cardã rígido de 28 mm e 9 estrias de altíssima durabilidade",
      "Sistema de partida retrátil Easy Start que pega sem tranco no braço",
      "Cinto de sustentação duplo almofadado muito confortável nos ombros"
    ],
    cons: [
      "Peso superior ao dos modelos leves de 33 cc e 43 cc",
      "Consumo de combustível mais elevado quando operada em rotação máxima contínua"
    ]
  },
  {
    id: "vulcan-vr620h",
    productId: "rocadeira-profissional-vulcan-vr620h-a-gasolina-2t-3hp-62cc",
    rank: "3. Roçadeira Profissional Vulcan VR620H (62 cc / 3,0 HP)",
    shortName: "Vulcan Profissional VR620H (62 cc / 3,0 HP)",
    category: "Artilharia Pesada para Grandes Fazendas e Desbaste Bruto",
    score: "9.4",
    badge: "Artilharia Pesada (62 cc / 3,0 HP)",
    subtitle: "Desenhada para domar grandes áreas rurais, capim-colonião fechado e brotos lenhosos com 3,0 HP de potência, tanque de 1,2 L e peso surpreendente.",
    image: "/images/rocadeiras/Roçadeira Profissional Vulcan Vr620h À Gasolina 2t 3hp 62cc.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Profissional Vulcan Vr620h À Gasolina 2t 3hp 62cc-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "62 cc / 3,0 HP — Motor 2 Tempos Profissional" },
      { label: "Capacidade do Tanque", value: "1,2 Litro (autonomia estendida para longas áreas)" },
      { label: "Peso Líquido Otimizado", value: "~6,95 a 7,5 kg (estrutura leve para a classe 62 cc)" },
      { label: "Transmissão", value: "Haste rígida reforçada de 28 mm por eixo cardã" },
      { label: "Acessórios de Série", value: "Lâmina 3 pontas + Carretel de nylon + Cinto duplo Pro" }
    ],
    paragraphs: [
      "Quando o objetivo é domar áreas rurais extensas, beiras de estradas e pastagens tomadas por vegetação grossa, a Vulcan VR620H entra em campo como a artilharia pesada da marca.",
      "Seu propulsor de 62 cc e 3,0 HP mantém a inércia da lâmina de aço ou do disco de serra circular com vídea mesmo ao atravessar touceiras velhas de colonião e arbustos lenhosos.",
      "O tanque de 1,2 litro é um diferencial estratégico para propriedades grandes, garantindo longos períodos de operação contínua sem caminhadas constantes até o galão de combustível.",
      "Surpreendentemente para uma máquina de 62 cilindradas, sua construção otimizada em torno de 6,95 kg (peso líquido da estrutura) evita a exaustão precoce, exigindo apenas atenção redobrada na lubrificação 2T e na graxa da ponteira."
    ],
    pros: [
      "Potência bruta de 3,0 HP (62 cc) para desbaste pesado em fazendas e sítios",
      "Autonomia estendida graças ao reservatório de 1,2 litro",
      "Peso otimizado na estrutura que facilita o manejo frente a rivais de 63 cc",
      "Transmissão robusta por eixo cardã rígido para trabalho com lâminas e discos"
    ],
    cons: [
      "Exige rigor absoluto na proporção de óleo 2T para dissipar o calor dos 62 cc",
      "Torque forte pede operador com experiência no controle de rebote (kickback)"
    ]
  }
];

const alternativeReviews: VulcanModelReview[] = [
  {
    id: "alternativa-tekna-eletrica-1200w",
    productId: "rocadeira-tekna-bc-1250ss",
    rank: "1. Roçadeira Elétrica 1200W – Tekna BC1250SS",
    shortName: "Tekna Elétrica BC1250SS (1200W)",
    category: "Melhor Alternativa Elétrica para Jardins Residenciais (Zero Gasolina)",
    score: "9.0",
    badge: "Alternativa Elétrica Silenciosa",
    subtitle: "Supera qualquer modelo a gasolina em praticidade urbana para quem tem jardim residencial com tomada por perto e não quer misturar óleo 2T.",
    image: "/images/rocadeiras/Roçadeira Elétrica Tekna Bc1250ss.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Elétrica Tekna Bc1250ss-thumb.webp",
    isAlternative: true,
    specs: [
      { label: "Motor e Potência", value: "Elétrico com Fio • 1200W / 1250W" },
      { label: "Largura de Corte", value: "Até 35 cm (nylon) / Lâmina metálica inclusa" },
      { label: "Estrutura da Haste", value: "Tubo Bipartido para guardar em pouco espaço" },
      { label: "Manutenção", value: "Zero gasolina, zero óleo 2T e zero limpeza de carburador" },
      { label: "Indicação Principal", value: "Gramados residenciais, quintais urbanos e jardins médios" }
    ],
    paragraphs: [
      "Para quem mantém jardins residenciais ou quintais urbanos e quer dar adeus à compra de gasolina e à mistura de óleo 2 tempos, a Tekna BC1250SS (classe 1200W) é a alternativa mais prática e silenciosa.",
      "Seu motor elétrico traseiro entrega potência suficiente para aparar gramados com faixa de corte de 35 cm no nylon e ainda aceita lâmina metálica para ervas mais resistentes.",
      "O tubo bipartido permite desmontar a máquina ao meio e guardá-la em qualquer armário de garagem, enquanto o guidão ajustável torna o manuseio muito leve.",
      "O único limite técnico é a dependência de extensão elétrica: ela brilha perto de casa, mas não substitui uma Vulcan a gasolina em sítios grandes ou locais sem tomada."
    ],
    pros: [
      "Operação silenciosa, limpa e sem fumaça ou cheiro de gasolina",
      "Haste bipartida compacta para armazenamento e transporte",
      "Dispensa manutenção de motor a combustão (vela, filtro e carburador)",
      "Basta ligar na tomada para trabalhar imediatamente"
    ],
    cons: [
      "Dependência total de rede elétrica e cabo de extensão",
      "Não indicada para pasto sujo ou grandes áreas rurais distantes"
    ]
  },
  {
    id: "alternativa-toyama-43cc-tbc43h",
    productId: "rocadeira-jardinagem-lateral-a-gasolina-toyama-tbc43h",
    rank: "2. Roçadeira a Gasolina 43 cc – Toyama TBC43H",
    shortName: "Toyama TBC43H (42,7 cc / 1,7 HP)",
    category: "Rival Direta da VR430S com Maior Tanque (1,1 Litro)",
    score: "9.2",
    badge: "Rival Direta em 43 cc",
    subtitle: "Concorrente frontal da Vulcan VR430S para quem prioriza tanque maior de 1,1 litro e a ampla rede de peças da linha Toyama 43cc.",
    image: "/images/rocadeiras/Roçadeira Jardinagem Lateral A Gasolina Toyama TBC43H.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Jardinagem Lateral A Gasolina Toyama TBC43H-thumb.webp",
    isAlternative: true,
    specs: [
      { label: "Cilindrada e Potência", value: "42,7 cc / 1,7 HP — Motor 2 Tempos" },
      { label: "Capacidade do Tanque", value: "1,1 Litro (+200 ml frente à Vulcan VR430S)" },
      { label: "Rotação Máxima", value: "Até 12.000 RPM" },
      { label: "Peso Aproximado", value: "~8,8 a 9,0 kg" },
      { label: "Acessórios de Série", value: "Colete duplo + Lâmina 3 pontas + Carretel de nylon" }
    ],
    paragraphs: [
      "A Toyama TBC43H é a rival direta da Vulcan VR430S no segmento de 43 cilindradas, apostando na tradição e na solidez estrutural do catálogo Toyama.",
      "Com motor de 42,7 cc e 1,7 HP, ela entrega desempenho de corte equivalente ao modelo de entrada da Vulcan, mas ganha pontos na autonomia graças ao tanque de 1,1 litro (contra 900 ml da VR430S), reduzindo as paradas de abastecimento.",
      "A máquina também já vem com kit completo (colete, lâmina e cabeçote de nylon) e atinge alto giro de até 12.000 RPM para acabamento limpo.",
      "Na balança da oficina, seus cerca de 9 kg pedem ajuste cuidadoso do cinto nos ombros, sendo a escolha ideal para quem prefere o ecossistema de peças Toyama."
    ],
    pros: [
      "Transmissão rígida de alta resistência e mecânica 42,7 cc consagrada",
      "Tanque de 1,1 litro que garante maior autonomia por abastecimento",
      "Kit completo de fábrica com colete, faca e carretel",
      "Ampla rede de assistências técnicas Toyama em todo o Brasil"
    ],
    cons: [
      "Peso em torno de 9 kg é ligeiramente superior ao da Vulcan VR430S",
      "Série H é voltada ao uso periódico (não dimensionada para 8h diárias)"
    ]
  },
  {
    id: "alternativa-husqvarna-143rs",
    productId: "rocadeira-husqvarna-143rs-alt",
    rank: "3. Roçadeira a Gasolina Profissional – Husqvarna 143RS",
    shortName: "Husqvarna 143RS Profissional (41,5 cc / 2,1 HP)",
    category: "Padrão Ouro Sueco para Uso Profissional Intensivo Diário",
    score: "9.9",
    badge: "Padrão Ouro Profissional",
    subtitle: "O salto definitivo de engenharia sueca para empreiteiros e produtores que rodam 8 horas por dia e não podem tolerar máquina parada.",
    image: "/images/rocadeiras/Roçadeira Husqvarna 143rs.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira Husqvarna 143rs-thumb.webp",
    isAlternative: true,
    specs: [
      { label: "Cilindrada e Potência", value: "41,5 cc / 2,1 HP (1,5 kW) — Alto Torque Zenoah" },
      { label: "Rotação de Potência", value: "7.500 RPM (torque máximo em giro médio)" },
      { label: "Peso Seco (sem corte)", value: "7,2 kg (extremamente leve e balanceada)" },
      { label: "Filtragem e Embreagem", value: "Filtro de ar duplo profissional + Embreagem heavy-duty" },
      { label: "Acessórios de Série", value: "Lâmina Multi 275-2 + Cabeçote T45X + Cinto duplo" }
    ],
    paragraphs: [
      "Se o seu orçamento permite dar um salto para o topo da pirâmide mundial de durabilidade, a Husqvarna 143RS representa a referência absoluta para trabalho profissional diário.",
      "Mesmo tendo cilindrada nominal compacta (entre a faixa de 33 cc e 41,5 cc, entregando 2,1 HP reais no lendário bloco Komatsu Zenoah), ela despeja mais força útil na ponta da lâmina que muitas importadas de 52 cc.",
      "O segredo está na engenharia sueca: seu sistema antivibração preserva as articulações após 8 horas de corte e o cabeçote com rolamento T45X dura anos no impacto contra a terra.",
      "Embora custe mais que o dobro de uma Vulcan, o investimento se paga em milhares de horas de vida útil para quem tira o sustento diário da roçada pesada."
    ],
    pros: [
      "Engenharia sueca/japonesa de durabilidade extrema para uso diário de 8h+",
      "Sistema antivibração e balanceamento de 7,2 kg entre os melhores do mundo",
      "Acompanha cabeçote profissional T45X e lâmina Multi de aço sueco",
      "Baixíssimo consumo de combustível com alto torque em média rotação"
    ],
    cons: [
      "Investimento inicial muito mais elevado que o da linha Vulcan e Toyama",
      "Peças originais Husqvarna possuem valor superior às multimarcas"
    ]
  }
];

const allVitrineModels: VulcanModelReview[] = [...vulcanReviews, ...alternativeReviews];

// ============================================================================
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA VULCAN É BOA?
// ============================================================================
export const RocadeiraVulcanEBoa: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>("matoDenso520");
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
    matoDenso520: {
      title: "Melhor Custo-Benefício para Sítios, Pasto Alto e Mato Denso",
      modelName: "Vulcan Trent VR520H (52 cc / 2,5 HP)",
      anchor: "#vulcan-trent-vr520h",
      reason:
        "É o carro-chefe da Vulcan: entrega 2,5 HP reais em 52 cc com partida leve Easy Start, tubo rígido de 28 mm (9 estrias) e peso equilibrado de 7,7 kg por um preço imbatível.",
      specHighlight: "52 cc • 2,5 HP • Tubo 28 mm (9 Estrias) • Easy Start"
    },
    chacara430: {
      title: "Manutenção de Chácaras Médias e Economia de Peso (43 cc)",
      modelName: "Vulcan VR430S (43 cc / 1,7 HP)",
      anchor: "#vulcan-vr430s",
      reason:
        "Ideal para quem limpa lotes e chácaras periodicamente e quer um motor 43 cc mais macio e econômico que as 52 cc, com sistema antivibratório e kit completo.",
      specHighlight: "43 cc • 1,7 HP • Antivibração • Menor Preço a Gasolina"
    },
    fazenda620: {
      title: "Artilharia Pesada para Grandes Fazendas e Colonião Grosso (62 cc)",
      modelName: "Vulcan Profissional VR620H (62 cc / 3,0 HP)",
      anchor: "#vulcan-vr620h",
      reason:
        "Combina o motor mais forte da Vulcan (3,0 HP e 62 cc) com tanque de 1,2 litro e peso estrutural surpreendentemente baixo (~6,95 kg) para desbaste rural pesado.",
      specHighlight: "62 cc • 3,0 HP • Tanque 1,2 Litro • Estrutura Otimizada"
    },
    alternativasVencem: {
      title: "Quando as Alternativas Vencem (Jardim Elétrico ou Uso Profissional 8h+)",
      modelName: "Husqvarna 143RS (Profissional), Toyama TBC43H ou Tekna 1200W (Elétrica)",
      anchor: "#alternativa-husqvarna-143rs",
      reason:
        "Se você trabalha 8h por dia em empreita pesada e busca durabilidade extrema, a Husqvarna 143RS é imbatível; se quer uma 43cc com tanque maior (1,1L), vá de Toyama TBC43H; e para jardim residencial com tomada, a elétrica Tekna 1200W elimina a gasolina.",
      specHighlight: "Husqvarna 143RS (Padrão Ouro) • Tekna 1200W (Elétrica)"
    }
  };

  const currentSim = simProfiles[selectedProfile];

  const faqList = [
    {
      q: "A marca de roçadeiras Vulcan Trent é nacional e confiável?",
      a: [
        "Sim! A Vulcan Trent é uma marca brasileira fundada no Paraná em 2008, especializada em equipamentos agrícolas e de jardinagem com ampla rede de assistência técnica e distribuição de peças de reposição em todo o Brasil.",
        "No Reclame Aqui, a empresa mantém baixíssimo volume de reclamações frente ao grande número de máquinas vendidas, indicando ótimo suporte pós-venda."
      ]
    },
    {
      q: "O que define a eficácia da roçadeira Vulcan em relação a um cortador de grama comum?",
      a: [
        "Enquanto o cortador de grama de carrinho fica restrito a terrenos planos e gramados baixos sem pedras, a roçadeira lateral Vulcan combina motor 2 tempos de alta rotação e eixo cardã rígido.",
        "Isso permite operar em ladeiras, valetas, beiras de cerca e cortar desde grama fina com fio de nylon até pasto alto e arbustos lenhosos com lâmina de aço."
      ]
    },
    {
      q: "Como escolher a potência ideal entre a Vulcan VR430S (43cc), VR520H (52cc) e VR620H (62cc)?",
      a: [
        "O tamanho do terreno e a grossura do mato ditam a escolha: para chácaras pequenas/médias e capim de manutenção regular, a VR430S (43 cc / 1,7 HP) é leve e econômica.",
        "Para braquiária fechada e lotes grandes, a VR520H (52 cc / 2,5 HP) é o melhor custo-benefício; já para fazendas extensas e desbaste pesado contínuo, suba para a VR620H (62 cc / 3,0 HP)."
      ]
    },
    {
      q: "Qual a faixa de preço das roçadeiras Vulcan e o que vem na caixa?",
      a: [
        "O investimento nas roçadeiras a gasolina da Vulcan costuma variar entre R$ 650 e R$ 1.250 conforme a cilindrada (43cc, 52cc ou 62cc).",
        "Um dos maiores atrativos da marca é que todas já saem da caixa com kit completo: lâmina metálica de 3 pontas, carretel de fio de nylon, cinto duplo de sustentação, frasco misturador de combustível e jogo de chaves."
      ]
    },
    {
      q: "As peças da roçadeira Vulcan são fáceis de achar nas oficinas?",
      a: [
        "Sim, além do catálogo oficial da própria Vulcan Trent, os motores de 43 cc, 52 cc e 62 cc e a transmissão de 26 mm/28 mm (9 estrias, furo de lâmina de 25,4 mm e rosca M10 x 1,25) seguem o padrão universal de mercado, tornando carburadores, bobinas, partidas Easy Start e ponteiras muito baratos em qualquer cidade."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 + Assinatura Carlos Henrique)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="/images/rocadeiras/rocadeira-vulcan-e-boa.webp"
            alt="Operador rural utilizando roçadeira lateral a gasolina Vulcan Trent com EPIs completos cortando braquiária alta em chácara"
            title="Roçadeira Vulcan é Boa? Análise Técnica da VR430S, VR520H e VR620H"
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
            Avaliação Mecânica de Oficina • Linha Vulcan Trent
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Vulcan é Boa?{' '}
            <span className="text-[#166534]">Vale a Pena? Veja os Melhores Modelos</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Testamos na bancada as roçadeiras Vulcan VR430S (43cc), VR520H (52cc) e VR620H (62cc), avaliamos a reputação da marca no pós-venda e comparamos com 3 alternativas (Tekna, Toyama e Husqvarna).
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
            Manter um sítio, chácara ou lote extenso limpo exige uma máquina que entregue torque real na lâmina e partida fácil, mas a diferença brutal de preços entre equipamentos importados e marcas europeias costuma travar a decisão de compra.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            É natural questionar se uma ferramenta de custo acessível terá resistência mecânica no eixo cardã e oferta de peças de reposição quando o mato engrossar.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Entender se a roçadeira Vulcan é boa na prática passa por analisar como essa fabricante paranaense dimensiona seus motores de 43 cc, 52 cc e 62 cc para entregar força honesta sem cobrar caro — compare também com os líderes gerais no nosso guia da{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira do mercado brasileiro
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, passamos a limpo os 3 principais modelos a gasolina da Vulcan Trent (VR430S, VR520H e VR620H), sua reputação no Reclame Aqui e 3 alternativas diretas para diferentes perfis de terreno.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO (INCLUINDO OPÇÃO ONDE AS ALTERNATIVAS VENCEM)
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: Qual Roçadeira Vulcan (ou Alternativa) Escolher?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Selecione o porte do seu terreno e a sua exigência de trabalho para ver a recomendação direta:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedProfile("matoDenso520")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "matoDenso520"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Mato Denso e Pasto Alto (Campeã 52 cc / 2,5 HP)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("chacara430")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "chacara430"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🏡 Chácaras e Áreas Médias (Equilíbrio 43 cc / 1,7 HP)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("fazenda620")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "fazenda620"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🚜 Fazendas e Desbaste Pesado (Artilharia 62 cc / 3,0 HP)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("alternativasVencem")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "alternativasVencem"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              ⚡ Quando as Alternativas Vencem (Husqvarna Pro ou Elétrica)
            </button>
          </div>

          <div className="bg-slate-950/70 p-5 sm:p-6 rounded-xl border border-slate-700/80">
            <span className="text-xs font-black uppercase tracking-wider text-[#4ade80] block mb-1">
              {currentSim.title}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mb-2">
              Recomendação: {currentSim.modelName}
            </h3>
            <span className="inline-block bg-slate-800 text-gray-200 text-xs font-semibold px-3 py-1 rounded-md border border-slate-700 mb-3">
              {currentSim.specHighlight}
            </span>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
              {currentSim.reason}
            </p>
            <a
              href={currentSim.anchor}
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-lg transition-colors"
            >
              <span>Ver Análise Técnica Completa</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            4. VITRINE COMPARATIVA RÁPIDA (3 VULCAN + 3 ALTERNATIVAS)
            =================================================================== */}
        <section className="my-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-6 tracking-tight border-l-4 border-[#16A34A] pl-4">
            Vitrine Comparativa: 3 Modelos Vulcan + 3 Alternativas Diretas
          </h2>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-2.5 sm:p-3.5 text-center w-[72px]">Foto</th>
                  <th className="p-2.5 sm:p-3.5">Modelo</th>
                  <th className="p-2.5 sm:p-3.5 hidden md:table-cell">Indicação Principal</th>
                  <th className="p-2.5 sm:p-3.5 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-2.5 sm:p-3.5 text-center">Oferta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {allVitrineModels.map((item) => {
                  const affiliateUrl = products[item.productId]?.link || "#";
                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-gray-50 transition-colors ${
                        item.isAlternative ? "bg-amber-50/30" : ""
                      }`}
                    >
                      <td className="p-2 align-middle text-center">
                        <div className="w-[60px] h-[60px] bg-white rounded-lg border border-gray-100 flex items-center justify-center p-1 mx-auto">
                          <img
                            src={item.thumb}
                            alt={item.shortName}
                            width={60}
                            height={60}
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="p-2 align-middle">
                        {item.isAlternative && (
                          <span className="inline-block bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2 py-0.5 rounded mb-1">
                            Alternativa Concorrente
                          </span>
                        )}
                        <a
                          href={`#${item.id}`}
                          className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block"
                        >
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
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
            5. SOBRE A ROÇADEIRA VULCAN + ANÁLISE DOS 3 MODELOS PRINCIPAIS
            =================================================================== */}
        <section className="my-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Sobre a Roçadeira Vulcan Trent: Posicionamento e Modelos
          </h2>

          <div className="prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Fundada em 2008 no Paraná, a Vulcan Trent consolidou-se no mercado nacional ao ocupar a faixa intermediária entre as importadas genéricas sem suporte e as máquinas florestais de alto custo.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              O diferencial prático da marca está na padronização mecânica (tubos de 26 mm e 28 mm com 9 estrias, arrancador leve Easy Start e cinto duplo almofadado), atendendo desde chácaras de final de semana até o desbaste pesado em fazendas — incluindo também opções de mochila que avaliamos no ranking da{' '}
              <a href="/melhor-rocadeira-costal" className="text-[#166534] font-semibold hover:underline">
                melhor roçadeira costal (como a Vulcan VRC430)
              </a>
              .
            </p>
          </div>
        </section>

        <div className="space-y-16">
          {vulcanReviews.map((review, idx) => (
            <React.Fragment key={review.id}>
              <section
                id={review.id}
                className="scroll-mt-24 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-block bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-black uppercase px-3 py-1 rounded-full">
                    {review.badge}
                  </span>
                  <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full">
                    Nota Técnica: {review.score} / 10
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2">
                  {review.rank}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 italic mb-6">
                  {review.subtitle}
                </p>

                <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <img
                    src={review.image}
                    alt={review.shortName}
                    title={review.rank}
                    width={500}
                    height={500}
                    className="max-h-[340px] w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>

                {/* Texto Analítico (1 frase por <p>, mb-5, zero negrito) */}
                <div className="prose prose-lg text-gray-700 max-w-none my-6">
                  {review.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Ficha Técnica Rápida */}
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 my-6">
                  <h4 className="text-sm font-black uppercase tracking-wider text-[#1a1a1a] mb-3">
                    Ficha Técnica Principal
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {review.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-white p-3 rounded-xl border border-gray-100">
                        <dt className="text-gray-500 font-semibold text-xs">{spec.label}</dt>
                        <dd className="text-gray-900 font-bold mt-0.5">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Prós e Contras */}
                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
                    <h4 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <Check size={18} className="text-[#16A34A] shrink-0" /> Prós
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                      {review.pros.map((pro, proIdx) => (
                        <li key={proIdx}>{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
                    <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <AlertTriangle size={18} className="text-red-600 shrink-0" /> Contras
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-red-800 list-disc list-inside leading-relaxed">
                      {review.cons.map((con, conIdx) => (
                        <li key={conIdx}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Principal de Afiliado */}
                <div className="my-6">
                  <AffiliateCard id={review.productId as any} />
                </div>
              </section>

              {/* Banner do Meio após o 2º modelo Vulcan */}
              {idx === 1 && (
                <div className="my-12 flex justify-center">
                  <BunnerDoMeiorocadeira />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ===================================================================
            6. REPUTAÇÃO DA EMPRESA NO RECLAME AQUI
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Reputação da Vulcan Trent no Reclame Aqui e Pós-Venda
          </h2>

          <div className="prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Ao consultar o histórico da Vulcan Trent em plataformas de defesa do consumidor como o Reclame Aqui, chama atenção um indicador muito positivo: a fabricante registra um volume extremamente baixo de queixas abertas em comparação com a quantidade de equipamentos comercializados no país.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Diferente de marcas que acumulam milhares de reclamações sem resposta por falta de peças, esse baixo índice de insatisfação pública mostra que o comprador encontra exatamente a robustez prometida pela faixa de preço e resolve eventuais trocas de garantia com rapidez na rede credenciada nacional.
            </p>
          </div>
        </section>

        {/* ===================================================================
            7. COMO SABER SE A ROÇADEIRA VULCAN É BOA? (OS 4 PILARES TÉCNICOS)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Como Saber se a Roçadeira Vulcan é Boa para o Seu Terreno?
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Avaliar a qualidade construtiva na bancada exige inspecionar os quatro sistemas que sustentam a operação diária sob carga:
            </p>
          </div>

          <div className="my-6 flex flex-col items-center">
            <img
              src="/images/rocadeiras/motor-transmissao-rocadeira-vulcan.webp"
              alt="Bancada de oficina mostrando motor 2 tempos de roçadeira Vulcan com partida retrátil Easy Start, tanque translúcido, tubo de 28mm com eixo de 9 estrias, lâmina 3 pontas e carretel de nylon"
              title="Inspeção mecânica de bancada: motor 2T Vulcan, eixo 9 estrias e acessórios de corte"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <span className="text-xs text-gray-500 italic mt-2 text-center">
              Anatomia mecânica: carburador de membrana, arranque assistido por mola e eixo rígido de 9 estrias facilitam a manutenção em qualquer oficina.
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Wrench size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                1. Alimentação e Carburador de Membrana
              </h3>
              <p className="mb-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                A linha a gasolina da Vulcan utiliza carburadores de diafragma com bulbo primer de escorva rápida, mantendo a alimentação firme mesmo em terrenos inclinados.
              </p>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Para nunca sofrer com perda de potência ou camisa riscada, prepare sempre combustível fresco seguindo a tabela exata do nosso tutorial sobre{' '}
                <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como temperar a gasolina da roçadeira
                </a>{' '}
                com um lubrificante aprovado no ranking de{' '}
                <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  melhor óleo 2 tempos para roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Sparkles size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                2. Potência Real (HP vs. Cilindrada)
              </h3>
              <p className="mb-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Mais importante que olhar apenas as cilindradas é avaliar a entrega de cavalos (HP): enquanto 1,7 HP (VR430S) atende muito bem chácaras e capim médio, o salto para 2,5 HP (VR520H) e 3,0 HP (VR620H) impede que a lâmina perca rotação no pasto fechado.
              </p>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Veja como dimensionar a força ideal para a sua área no nosso guia sobre{' '}
                <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor cilindrada para roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Check size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                3. Tipos de Lâmina e Versatilidade de Corte
              </h3>
              <p className="mb-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Com furo central universal de 25,4 mm (1 polegada) e rosca M10 x 1,25, a ponteira da Vulcan permite alternar em minutos entre o carretel de nylon para bordas e a faca de 3 pontas para mato alto.
              </p>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Para derrubar arbustos lenhosos, você também pode instalar discos de serra circular com vídea — confira as opções no guia de{' '}
                <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  melhor lâmina para roçadeira
                </a>{' '}
                e lembre-se de engraxar a ponteira a cada 20 horas com a{' '}
                <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  melhor graxa para roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <ShieldAlert size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                4. Ergonomia, Guidão e Cinto Duplo
              </h3>
              <p className="mb-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                O guidão assimétrico tipo bicicleta da Vulcan mantém a coluna ereta durante a varredura, enquanto o cinto de dois ombros com almofada costal distribui o peso pelo tronco.
              </p>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Regule sempre o gancho lateral na altura do quadril e opere com todos os EPIs seguindo nosso protocolo de{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. ALTERNATIVAS ÀS ROÇADEIRAS VULCAN (TEKNA, TOYAMA E HUSQVARNA)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200">
          <div className="mb-8">
            <span className="text-amber-800 font-black text-xs uppercase tracking-widest block mb-1">
              Comparativo com a Concorrência
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Alternativas às Roçadeiras Vulcan: 3 Opções para Comparar
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none mt-3">
              <p className="mb-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                As roçadeiras Vulcan são investimentos certeiros para quem busca torque bruto e peças baratas, mas comparar sua proposta com concorrentes de outros segmentos (como analisamos também nos guias se a{' '}
                <a href="/rocadeira-brudden-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Brudden é boa
                </a>{' '}
                e se a{' '}
                <a href="/rocadeira-tekna-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Tekna é boa
                </a>
                ) ajuda a tomar uma decisão 100% segura.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Se você tem dúvida entre motor elétrico ou combustão (veja o guia{' '}
                <a href="/rocadeira-eletrica-ou-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                  roçadeira elétrica ou a gasolina
                </a>
                ), quer comparar com a rival direta de 43cc da Toyama (confira se a{' '}
                <a href="/rocadeira-toyama-tbc43h-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Toyama TBC43H é boa
                </a>{' '}
                e o guia geral se a{' '}
                <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Toyama é boa
                </a>
                ) ou busca uma máquina sueca para uso industrial intensivo, avalie estas 3 alternativas:
              </p>
            </div>
          </div>

          <div className="space-y-14">
            {alternativeReviews.map((alt) => (
              <div
                key={alt.id}
                id={alt.id}
                className="scroll-mt-24 bg-amber-50/20 rounded-3xl border border-amber-200/80 p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black uppercase px-3 py-1 rounded-full">
                    {alt.badge}
                  </span>
                  <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full">
                    Nota Técnica: {alt.score} / 10
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2">
                  {alt.rank}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 italic mb-6">
                  {alt.subtitle}
                </p>

                <div className="my-6 flex justify-center bg-white rounded-2xl p-6 border border-gray-100">
                  <img
                    src={alt.image}
                    alt={alt.shortName}
                    title={alt.rank}
                    width={500}
                    height={500}
                    className="max-h-[340px] w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>

                <div className="prose prose-lg text-gray-700 max-w-none my-6">
                  {alt.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-200 my-6">
                  <h4 className="text-sm font-black uppercase tracking-wider text-[#1a1a1a] mb-3">
                    Ficha Técnica Principal
                  </h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {alt.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <dt className="text-gray-500 font-semibold text-xs">{spec.label}</dt>
                        <dd className="text-gray-900 font-bold mt-0.5">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="grid md:grid-cols-2 gap-4 my-6">
                  <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
                    <h4 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <Check size={18} className="text-[#16A34A] shrink-0" /> Prós
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                      {alt.pros.map((pro, proIdx) => (
                        <li key={proIdx}>{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
                    <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <AlertTriangle size={18} className="text-red-600 shrink-0" /> Contras
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-red-800 list-disc list-inside leading-relaxed">
                      {alt.cons.map((con, conIdx) => (
                        <li key={conIdx}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="my-6">
                  <AffiliateCard id={alt.productId as any} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            9. BANNER DE CROSS-SELL (INSUMOS ORIGINAIS VULCAN E LUBRIFICAÇÃO)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Insumos Essenciais de Operação
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit Vulcan para Trabalhar Sem Paradas
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens indispensáveis para manter o corte afiado e proteger o motor 2 tempos e a caixa de transmissão:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Fio de Nylon Quadrado 2,70mm 15m Vulcan */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Acessório Original Vulcan
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Fio de Nylon Quadrado 2,70mm 15 M VULCAN-thumb.webp"
                    alt="Blister Fio de Nylon Quadrado 2,70mm 15m Vulcan"
                    title="Fio de Nylon Quadrado 2,70mm Original Vulcan"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Fio de Nylon Quadrado 2,7mm Vulcan
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Bitola universal de 2,70 mm com perfil quadrado que corta capim resistente sem forçar a VR430S ou a VR520H.
                </p>
              </div>
              <a
                href={products["fio-de-nylon-quadrado-2-70mm-15-m-vulcan"]?.link || "https://meli.la/1uYmmFV"}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors uppercase tracking-tight"
              >
                <span>Ver Preço</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Card 2: Kit Misturador + Óleo 2T */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Mistura 2T Sem Erro
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/kit-oleo-2t-cross.webp"
                    alt="Kit Misturador Graduado e Óleo 2 Tempos"
                    title="Kit Misturador de Combustível + Óleo 2T"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Kit Misturador Graduado + Óleo 2T
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Garante a lubrificação exata dos cilindros de 43cc, 52cc e 62cc para evitar superaquecimento e fumaça excessiva.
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

            {/* Card 3: Graxa de Lítio Husqvarna 80g */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Proteção da Ponteira 28mm
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Graxa Litio Husqvarna 80gr-thumb.webp"
                    alt="Bisnaga de Graxa de Lítio 80g com Bico Aplicador"
                    title="Graxa de Lítio para Ponteira e Eixo 9 Estrias Vulcan"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Graxa de Lítio p/ Transmissão (80g)
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Suporta até 150 °C e encaixa direto no bujão da ponteira Vulcan e nas 9 estrias do eixo cardã.
                </p>
              </div>
              <a
                href={products["graxa-litio-husqvarna-80gr"]?.link || "https://meli.la/2ZRkq4i"}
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
            10. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre a Roçadeira Vulcan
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
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors"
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
            11. CONCLUSÃO (BOX ESCURO NOBRE) + DICA DE OFICINA + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: A Roçadeira Vulcan é Boa ou Não?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Sim, a roçadeira Vulcan é muito boa e consolidou-se como uma das escolhas mais racionais do Brasil para quem quer potência real de 43 cc, 52 cc ou 62 cc sem pagar o preço proibitivo das marcas importadas de luxo.
              </p>
              <p className="mb-4 leading-relaxed">
                Para a maioria dos sítios e chácaras com mato pesado, a Vulcan Trent VR520H (2,5 HP) entrega o melhor equilíbrio de força e custo, enquanto a VR430S resolve áreas médias com economia e a VR620H (3,0 HP) domina grandes fazendas — ficando a Husqvarna 143RS como upgrade profissional intensivo e a Tekna 1200W para pequenos jardins elétricos.
              </p>
              <p className="mb-0 leading-relaxed">
                Dimensione o modelo para o tamanho do seu terreno, mantenha a manutenção preventiva em dia e colha anos de produtividade no campo!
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
              Segredo de Oficina do Carlos Henrique: Como Preservar a Mola Easy Start da Vulcan por Anos
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                As roçadeiras Vulcan vêm equipadas com o sistema Easy Start (uma mola espiral dupla dentro da tampa de partida que acumula energia e gira o virabrequim sem exigir força bruta no braço).
              </p>
              <p className="mb-0">
                Justamente por ser muito macia, muitos operadores cometem o erro de puxar o cordão com toda a força até bater no fim de curso: puxe apenas até a metade da corda com movimento contínuo e suave, e nunca solte o manípulo de vez para ele chicotear de volta — assim a mola Easy Start da sua Vulcan nunca destempera nem quebra!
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

export default RocadeiraVulcanEBoa;
