import React, { useState } from 'react';
import { AffiliateCard } from '../AffiliateCard';
import { products, type ProductId } from '../../data/productsrocadeira';
import { BunnerDoMeiorocadeira as BunnerDoMeio } from './BunnerDoMeiorocadeira';
import { ExitIntentPopuprocadeira as ExitIntentPopup } from './ExitIntentPopuprocadeira';

// Ícones SVG Inline Leves (Zero bloat de JS, acessibilidade e PageSpeed 100)
const Check = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const X = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ArrowRight = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const ChevronDown = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const Sparkles = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
    <path d="M20 3v4"></path>
    <path d="M22 5h-4"></path>
    <path d="M4 17v2"></path>
    <path d="M5 18H3"></path>
  </svg>
);

const HelpCircle = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const ShoppingBag = ({ size = 26, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);

const ShieldCheck = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="m9 12 2 2 4-4"></path>
  </svg>
);

interface ShowcaseItem {
  id: ProductId;
  anchorId: string;
  shortName: string;
  category: string;
  score: string;
  thumbSrc: string;
}

interface StihlProductData {
  id: ProductId;
  anchorId: string;
  badge: string;
  heading: string;
  imageSrc: string;
  imageAlt: string;
  paragraphs: string[];
  specs: { label: string; value: string; highlight?: boolean }[];
  pros: string[];
  cons: string[];
  criteria: { name: string; score: string; note: string }[];
}

const crossSellProducts = {
  "oleo-stihl": {
    name: "Óleo Lubrificante Stihl 2 Tempos 8017",
    link: products["oleo-lubrificante-stihl-2-tempos-8017"]?.link || "https://meli.la/2TVWK2f",
    image: "/images/rocadeiras/thumbs/Oleo Lubrificante Stihl 2 Tempos 8017-thumb.webp"
  },
  "carretel-stihl": {
    name: "Carretel AutoCut 26-2 Original",
    link: products["carretel-autocut-26-2-original"]?.link || "https://meli.la/2FeZ5D5",
    image: "/images/rocadeiras/thumbs/Carretel Para Roçadeira Autocut 26-2 Stihl Original-thumb.webp"
  },
  "kit-epi": {
    name: "Kit Completo de EPIs",
    link: products["kit-seguranca-completo-epis"]?.link || "https://meli.la/1hqH1JJ",
    image: "/images/rocadeiras/thumbs/kit-epis-cross.webp"
  }
};

const showcaseItems: ShowcaseItem[] = [
  {
    id: "rocadeira-stihl-fs-55",
    anchorId: "item-stihl-fs-55",
    shortName: "Stihl FS 55 (Melhor Custo-Benefício)",
    category: "Jardins e Pequenas Chácaras",
    score: "9.4 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Roçadeira Stihl FS 55-thumb.webp"
  },
  {
    id: "rocadeira-stihl-fs-120",
    anchorId: "item-stihl-fs-120",
    shortName: "Stihl FS 120 (Melhor Uso Rural)",
    category: "Mato Alto / Sítios e Fazendas",
    score: "9.6 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl-thumb.webp"
  },
  {
    id: "rocadeira-stihl-fs-160",
    anchorId: "item-stihl-fs-161l",
    shortName: "Stihl FS 161L (Mais Versátil)",
    category: "Intermediária Profissional (37,7 cc)",
    score: "9.6 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl-thumb.webp"
  },
  {
    id: "rocadeira-stihl-fs-221-original-na-caixa",
    anchorId: "item-stihl-fs-221-caixa",
    shortName: "Stihl FS 221 Original na Caixa",
    category: "Escolha dos Profissionais",
    score: "9.8 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Roçadeira Stihl FS 221 Gasolina Profissional Motor 2T Original na Caixa-thumb.webp"
  },
  {
    id: "stihl-fs-221-motor-2-mix",
    anchorId: "item-stihl-fs-221-2mix",
    shortName: "Stihl FS 221 Motor 2-MIX",
    category: "Mais Moderna e Econômica",
    score: "9.9 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Stihl FS 221 Motor 2-MIX-thumb.webp"
  },
  {
    id: "rocadeira-stihl-bateria-fsa-57",
    anchorId: "item-stihl-fsa-57",
    shortName: "Stihl FSA 57 (Melhor a Bateria)",
    category: "Residencial Silencioso (36V)",
    score: "9.2 / 10",
    thumbSrc: "/images/rocadeiras/thumbs/Roçadeira STIHL Bateria FSA 57-thumb.webp"
  }
];

const stihlProducts: StihlProductData[] = [
  {
    id: "rocadeira-stihl-fs-55",
    anchorId: "item-stihl-fs-55",
    badge: "1º Lugar — Melhor Custo-Benefício",
    heading: "Roçadeira Stihl FS 55",
    imageSrc: "/images/rocadeiras/Roçadeira Stihl FS 55.webp",
    imageAlt: "Roçadeira Stihl FS 55 a gasolina leve para jardins residenciais e pequenas chácaras",
    paragraphs: [
      "Na bancada de manutenção, a Stihl FS 55 se destaca como o modelo de entrada preferido por quem precisa de confiabilidade mecânica sem carregar máquinas pesadas nas costas.",
      "Com peso reduzido na faixa de 4,9 kg em ordem de marcha (ou 4,1 kg sem conjunto de corte e proteção), ela reduz a fadiga nos braços durante acabamentos ao redor de muros e canteiros.",
      "Seu motor de 27,2 cc entrega 1,0 CV de potência bem dosada para gramados domésticos e capim baixo, mantendo partida manual simplificada e guidão ajustável ao biotipo do operador.",
      "O único limite prático fica por conta do reservatório de 330 mL, que pede paradas estratégicas de reabastecimento em terrenos maiores e indica que a máquina não foi feita para desbaste pesado diário."
    ],
    specs: [
      { label: "Cilindrada / Potência", value: "27,2 cm³ / 1,0 CV" },
      { label: "Peso Aproximado", value: "4,9 kg em uso (4,1 kg peso seco base)" },
      { label: "Capacidade do Tanque", value: "0,33 Litro (330 mL)" },
      { label: "Garantia de Fábrica", value: "90 dias (extensível a 1 ano com Entrega Técnica)" },
      { label: "Perfil Indicado", value: "Doméstico / jardins e pequenas propriedades", highlight: true }
    ],
    pros: [
      "Leveza excepcional para trabalhos contínuos sem cansar os ombros.",
      "Partida manual simplificada e ótima ergonomia no guidão regulável.",
      "Durabilidade mecânica padrão Stihl com peças fáceis em qualquer região.",
      "Excelente custo de entrada para quem quer sair das máquinas descartáveis."
    ],
    cons: [
      "Tanque pequeno de 330 mL limita a autonomia em áreas extensas.",
      "Não é recomendada para capoeiras altas nem uso profissional intenso."
    ],
    criteria: [
      { name: "Agilidade e Peso em Jardim", score: "9.8 / 10", note: "Manejo extremamente leve para contornar árvores, cercas e calçadas." },
      { name: "Força em Gramado Urbano", score: "9.1 / 10", note: "Motor de 27,2 cc mantém giro estável com fio de nylon." },
      { name: "Custo-Benefício", score: "9.5 / 10", note: "Porta de entrada mais segura e durável dentro da linha alemã." }
    ]
  },
  {
    id: "rocadeira-stihl-fs-120",
    anchorId: "item-stihl-fs-120",
    badge: "2º Lugar — Melhor Para Mato Alto e Uso Rural",
    heading: "Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl",
    imageSrc: "/images/rocadeiras/Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl.webp",
    imageAlt: "Roçadeira STIHL FS 120 a gasolina 1.8cv com lâmina de 2 pontas para mato alto e uso rural",
    paragraphs: [
      "Quando o serviço sai do gramado aparado e entra em capoeiras fechadas ou terrenos irregulares, a FS 120 é o degrau mecânico que evita forçar motores pequenos.",
      "Equipada com motor de 30,8 cm³ e 1,8 CV (1,3 kW), ela sustenta a rotação em mato alto e emaranhado sem perder torque na troca entre nylon e lâmina metálica.",
      "Um recurso muito valorizado nas oficinas é o compensador do carburador, que mantém a mistura ar-combustível equilibrada mesmo quando o filtro começa a acumular poeira no trecho.",
      "Somado ao sistema antivibração eficiente, cabo multifuncional ergonômico e tanque de 640 mL, o conjunto de 6,3 kg oferece autonomia sólida para sítios e chácaras exigentes."
    ],
    specs: [
      { label: "Cilindrada / Potência", value: "30,8 cm³ / 1,3 kW (1,8 CV)", highlight: true },
      { label: "Peso Aproximado", value: "6,3 kg" },
      { label: "Capacidade do Tanque", value: "0,64 Litro (640 mL)" },
      { label: "Conjunto de Corte / Furo", value: "Lâmina metálica (encaixe padrão 25,4 mm)" },
      { label: "Perfil Indicado", value: "Rural / semiprofissional / sítios e chácaras" }
    ],
    pros: [
      "Potência de 1,8 CV sobra em vegetação densa de sítios e chácaras.",
      "Carburador com compensador mantém o desempenho com filtro sujo.",
      "Sistema antivibração e cabo multifuncional protegem os punhos.",
      "Tanque de 640 mL reduz paradas para reabastecimento."
    ],
    cons: [
      "Peso de 6,3 kg pode cansar em acabamentos curtos se o cinto estiver frouxo.",
      "Exige limpeza regular do filtro de ar em ambientes com muita poeira."
    ],
    criteria: [
      { name: "Desempenho em Mato Alto", score: "9.6 / 10", note: "Corta capim fechado com firmeza graças aos 1,8 CV reais." },
      { name: "Conforto e Estabilidade", score: "9.5 / 10", note: "Amortecimento eficiente e compensador reduzem falhas no campo." },
      { name: "Versatilidade Rural", score: "9.7 / 10", note: "Equilíbrio ideal entre peso de 6,3 kg e fôlego para áreas médias." }
    ]
  },
  {
    id: "rocadeira-stihl-fs-160",
    anchorId: "item-stihl-fs-161l",
    badge: "3º Lugar — A Mais Versátil da Linha",
    heading: "Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl",
    imageSrc: "/images/rocadeiras/Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl.webp",
    imageAlt: "Roçadeira a gasolina Stihl FS 161L com faca de 3 pontas e guidão aberto",
    paragraphs: [
      "Para operadores que alternam no mesmo dia entre limpeza pesada de capim grosso e roçada contínua em áreas extensas, a FS 161L entrega o ponto de equilíbrio mais versátil da linha.",
      "Seu motor 2 tempos de 37,7 cc com 1,48 HP trabalha acoplado a um eixo cardã rígido reto que transfere a tração do motor direto para a ponteira sem perdas mecânicas.",
      "O conjunto já acompanha faca de 3 pontas (diâmetro de corte de 30 cm), arreio de sustentação, chave de ajuste, recipiente medidor e óculos de proteção.",
      "Na prática, vale lembrar apenas que o carretel de nylon é vendido separadamente e o tanque de 480 mL entrega autonomia intermediária para serviços médios a intensos."
    ],
    specs: [
      { label: "Cilindrada / Potência", value: "37,7 cm³ / 1,48 HP (Motor 2 Tempos)", highlight: true },
      { label: "Tanque Combustível / Óleo", value: "480 mL combustível / 220 mL óleo" },
      { label: "Transmissão e Guidão", value: "Eixo rígido reto / Guidão aberto com antivibração" },
      { label: "Acessórios Inclusos", value: "Faca 3 pontas (30 cm), arreio, chave, recipiente e óculos" },
      { label: "Observação Importante", value: "Não acompanha carretel de nylon (vendido à parte)" }
    ],
    pros: [
      "Cilindrada versátil de 37,7 cc para encarar capim denso e brotos finos.",
      "Eixo rígido de alta tração com sistema antivibração e guarda de segurança.",
      "Já sai equipada com faca de 3 pontas de 30 cm e arreio de sustentação.",
      "Excelente resposta de retomada em variações de carga na lâmina."
    ],
    cons: [
      "Carretel de fio de nylon precisa ser adquirido separadamente.",
      "Peso robusto exige bom ajuste do arreio em jornadas prolongadas."
    ],
    criteria: [
      { name: "Versatilidade de Corte", score: "9.7 / 10", note: "Aceita facas metálicas de alto impacto e cabeçotes de nylon pesados." },
      { name: "Robustez Mecânica", score: "9.6 / 10", note: "Eixo rígido e conjunto antivibração suportam rotina intensa." },
      { name: "Custo de Manutenção", score: "9.5 / 10", note: "Peças padronizadas na rede autorizada em todo o Brasil." }
    ]
  },
  {
    id: "rocadeira-stihl-fs-221-original-na-caixa",
    anchorId: "item-stihl-fs-221-caixa",
    badge: "4º Lugar — A Escolha dos Profissionais",
    heading: "Roçadeira Stihl FS 221 Gasolina Profissional Motor 2T Original na Caixa",
    imageSrc: "/images/rocadeiras/Roçadeira Stihl FS 221 Gasolina Profissional Motor 2T Original na Caixa.webp",
    imageAlt: "Roçadeira Stihl FS 221 a gasolina profissional motor 2 tempos original na caixa",
    paragraphs: [
      "Quando o serviço envolve terrenos extensos, empreiteiras ou cronogramas apertados de limpeza pesada, a Stihl FS 221 assume o papel de ferramenta principal do profissional.",
      "Com 2,31 HP de potência e tanque generoso de 750 mL, ela garante tempo de trabalho muito superior entre paradas de reabastecimento em pastos e acostamentos.",
      "Seu conjunto de 7,7 kg utiliza sustentação ergonômica estilo cinto duplo que distribui a carga entre os ombros e o quadril, mantendo precisão cirúrgica no guidão aberto.",
      "Assim como outros modelos profissionais da marca, sai de fábrica focada em lâmina metálica, exigindo a compra separada do carretel de nylon caso você faça acabamentos com fio."
    ],
    specs: [
      { label: "Potência Máxima", value: "2,31 HP (Motor 2 Tempos Profissional)", highlight: true },
      { label: "Peso Sem Conjunto", value: "7,7 kg" },
      { label: "Capacidade do Tanque", value: "0,75 Litro (750 mL)" },
      { label: "Empunhadura e Cinto", value: "Guidão aberto com sustentação dupla distribuída" },
      { label: "Perfil Indicado", value: "Prestadores de serviço, fazendas e desbaste pesado" }
    ],
    pros: [
      "Potência elevada de 2,31 HP para cortar vegetação lenhosa sem engasgar.",
      "Tanque de 750 mL entrega excelente autonomia em jornadas longas.",
      "Ergonomia equilibrada com cinto duplo e guidão aberto de precisão.",
      "Kit completo de acessórios originais na caixa."
    ],
    cons: [
      "Peso de 7,7 kg exige bom preparo físico e ajuste fino do cinto.",
      "Carretel de nylon vendido separadamente."
    ],
    criteria: [
      { name: "Força em Serviço Pesado", score: "9.9 / 10", note: "Mantém rotação firme mesmo em braquiária alta e macega fechada." },
      { name: "Autonomia por Tanque", score: "9.7 / 10", note: "Reservatório de 750 mL reduz interrupções em áreas grandes." },
      { name: "Durabilidade Diária", score: "9.8 / 10", note: "Projetada para aguentar rotina contínua de limpeza rural e urbana." }
    ]
  },
  {
    id: "stihl-fs-221-motor-2-mix",
    anchorId: "item-stihl-fs-221-2mix",
    badge: "5º Lugar — Motor 2-MIX Mais Moderno",
    heading: "Stihl FS 221 Motor 2-MIX",
    imageSrc: "/images/rocadeiras/Stihl FS 221 Motor 2-MIX.webp",
    imageAlt: "Roçadeira Stihl FS 221 com tecnologia de motor 2-MIX econômica para uso profissional",
    paragraphs: [
      "A versão equipada com o motor Stihl 2-MIX representa o salto tecnológico mais relevante da linha a combustão para quem roda horas seguidas todo dia.",
      "Por meio da estratificação de gases, o motor consome até 20% menos combustível e reduz drasticamente a emissão de poluentes, preservando os 2,31 HP (1,7 kW) de força bruta.",
      "Outro diferencial prático na bancada é a válvula de descompressão automática, que alivia a pressão interna do cilindro no momento do puxão e poupa o ombro na partida a frio.",
      "Vale alinhar a expectativa quanto ao manuseio: embora o peso bruto embalado com kit chegue a 12,25 kg no anúncio de transporte, na operação real o ajuste rigoroso da cinta garante o controle do conjunto."
    ],
    specs: [
      { label: "Cilindrada / Potência", value: "37,7 cm³ / 1,7 kW (2,31 HP)", highlight: true },
      { label: "Tecnologia do Motor", value: "2-MIX com estratificação de carga (até -20% consumo)" },
      { label: "Partida Facilitada", value: "Válvula de descompressão integrada" },
      { label: "Capacidade do Tanque", value: "0,75 Litro (750 mL)" },
      { label: "Garantia", value: "12 meses (seguindo protocolos da marca)" }
    ],
    pros: [
      "Economia real de até 20% de gasolina graças ao motor 2-MIX.",
      "Válvula de descompressão suaviza drasticamente o puxão de partida.",
      "Entrega 2,31 HP com menor carbonização interna e emissões reduzidas.",
      "Kit completo de proteção e acessórios para início imediato com lâmina."
    ],
    cons: [
      "Investimento inicial superior aos modelos básicos da marca.",
      "Peso robusto exige postura correta e cinturão bem regulado."
    ],
    criteria: [
      { name: "Eficiência de Combustível", score: "10 / 10", note: "Estratificação 2-MIX reduz desperdício de mistura na exaustão." },
      { name: "Torque e Rendimento", score: "9.9 / 10", note: "1,7 kW constantes para jornadas profissionais contínuas." },
      { name: "Conforto na Partida", score: "9.8 / 10", note: "Descompressor poupa o conjunto de arranque e os braços." }
    ]
  },
  {
    id: "rocadeira-stihl-bateria-fsa-57",
    anchorId: "item-stihl-fsa-57",
    badge: "6º Lugar — Melhor Opção a Bateria",
    heading: "Roçadeira STIHL Bateria FSA 57",
    imageSrc: "/images/rocadeiras/Roçadeira STIHL Bateria FSA 57.webp",
    imageAlt: "Roçadeira a bateria Stihl FSA 57 silenciosa de 36V para jardins residenciais",
    paragraphs: [
      "Para manutenção de jardins residenciais, condomínios e áreas próximas a vizinhos ou clínicas, a FSA 57 elimina cheiro de combustível, mistura de óleo 2T e esforço na cordinha de partida.",
      "Alimentada pelo sistema a bateria de 36V da plataforma intercambiável AK, ela opera de forma extremamente silenciosa sem exigir proteção auditiva pesada em usos domésticos rápidos.",
      "O ajuste telescópico do tubo e da alça frontal é feito sem ferramentas em segundos, adaptando o comprimento da máquina exatamente à altura do operador.",
      "Além disso, o cabeçote AutoCut simplifica a reposição do fio de nylon para acabamentos precisos em torno de canteiros, árvores e calçadas, embora não seja indicada para mato alto denso."
    ],
    specs: [
      { label: "Alimentação / Plataforma", value: "Bateria 36V Íons de Lítio (Sistema AK Stihl)", highlight: true },
      { label: "Cabeçote de Série", value: "AutoCut com reposição simplificada do fio de nylon" },
      { label: "Ajuste Ergonômico", value: "Comprimento da haste e alça reguláveis sem ferramentas" },
      { label: "Nível de Ruído e Gases", value: "Operação silenciosa com zero emissão de poluentes" },
      { label: "Perfil Indicado", value: "Jardins residenciais, bordas e acabamentos urbanos" }
    ],
    pros: [
      "Operação extremamente silenciosa e sem fumaça ou cheiro de gasolina.",
      "Ajuste rápido de altura da haste e empunhadura sem usar chaves.",
      "Bateria intercambiável compatível com toda a linha residencial AK Stihl.",
      "Cabeçote AutoCut prático para aparar rente a muros e canteiros."
    ],
    cons: [
      "Autonomia dependente do ciclo de carga da bateria escolhida.",
      "Potência limitada para capim alto fibroso ou vegetação lenhosa."
    ],
    criteria: [
      { name: "Praticidade e Silêncio", score: "9.8 / 10", note: "Basta encaixar a bateria e apertar o gatilho com ruído mínimo." },
      { name: "Ergonomia Residencial", score: "9.4 / 10", note: "Regulagem sem ferramentas adapta a máquina a qualquer operador." },
      { name: "Acabamento de Gramado", score: "9.0 / 10", note: "Ideal para bordas, contornos e gramados mantidos semanalmente." }
    ]
  }
];

const faqData: { question: string; answer: React.ReactNode[] }[] = [
  {
    question: "Qual é a melhor roçadeira Stihl para uso doméstico em quintais e jardins?",
    answer: [
      "Para quintais residenciais e pequenas chácaras onde o foco é leveza e baixa fadiga, a Stihl FS 55 é a melhor escolha a gasolina por pesar na faixa de 4,9 kg com motor de 27,2 cc.",
      "Se a prioridade for silêncio total em condomínios e zero manutenção de motor a combustão, a opção a bateria Stihl FSA 57 resolve os acabamentos com máxima praticidade."
    ]
  },
  {
    question: "Qual modelo Stihl escolher para trabalho pesado e uso profissional?",
    answer: [
      "Para jornadas intensas em fazendas, pastos e serviços diários de prefeitura ou empreiteiras, a Stihl FS 221 com motor 2-MIX (37,7 cm³ e 2,31 HP) é a referência da linha.",
      "Ela entrega tanque de 750 mL, válvula de descompressão na partida e economia de até 20% de combustível frente aos motores convencionais."
    ]
  },
  {
    question: "Qual a proporção correta de óleo 2 tempos na gasolina das roçadeiras Stihl?",
    answer: [
      "A proporção padrão exigida para os motores Stihl operados com óleo original da marca é de 50:1, ou seja, 20 ml de óleo 2 tempos para cada 1 litro de gasolina.",
      <>
        Nunca improvise medidas caseiras: confira nossa tabela detalhada sobre{' '}
        <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
          qual o melhor óleo 2 tempos para roçadeira
        </a>{' '}
        para evitar carbonização e perda da garantia.
      </>
    ]
  },
  {
    question: "Como funciona a garantia de 1 ano e a Entrega Técnica da Stihl?",
    answer: [
      "Por lei, o equipamento conta com 90 dias de garantia contra defeitos de fabricação, mas a fabricante estende essa cobertura para 1 ano quando o comprador realiza a Entrega Técnica em uma revenda autorizada.",
      "Nessa etapa, o técnico confere a montagem correta do conjunto de corte, faz o primeiro funcionamento do motor e orienta sobre mistura de combustível e segurança."
    ]
  },
  {
    question: "As roçadeiras Stihl já vêm com carretel de nylon e lâmina na caixa?",
    answer: [
      "Varia conforme o modelo: máquinas leves como a FS 55 e a FSA 57 focam no cabeçote de nylon, enquanto modelos intermediários e pesados como a FS 161L e a FS 221 saem de fábrica equipados com lâmina metálica.",
      "Nesses modelos maiores, caso você também queira trabalhar com fio de nylon em acabamentos, é necessário comprar o carretel compatível separadamente."
    ]
  },
  {
    question: "Qual a diferença prática entre a Stihl FS 120 e a FS 161L?",
    answer: [
      "A FS 120 traz motor de 30,8 cm³ (1,8 CV) pesando 6,3 kg com foco em excelente mobilidade rural e encaixe de lâmina padrão de 25,4 mm.",
      <>
        Já a{' '}
        <a href="/rocadeira-stihl-fs-161-e-boa" className="text-[#166534] font-semibold hover:underline">
          FS 161L
        </a>{' '}
        sobe para o patamar profissional com eixo rígido reforçado e foco em versatilidade pesada (lembrando sempre de conferir{' '}
        <a href="/qual-o-furo-da-lamina-da-rocadeira-stihl-220" className="text-[#166534] font-semibold hover:underline">
          o padrão de furo da lâmina na linha Stihl
        </a>{' '}
        antes de comprar discos avulsos).
      </>
    ]
  }
];

export const QualAMelhorRocadeiraDaStihl: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'jardim' | 'rural' | 'profissional' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 Único + Autor)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/rocadeiras/qual-a-melhor-rocadeira-da-stihl.webp"
            alt="Operador utilizando roçadeira a gasolina profissional em terreno rural com equipamentos de proteção"
            title="Qual a Melhor Roçadeira da Stihl"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-10 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff]/90 via-[#faf8f5]/92 to-[#faf8f5]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-[#1a1a1a]">
            Qual a Melhor Roçadeira da Stihl em 2026? <br />
            <span className="text-[#166534]">Análise de Bancada e Comparativo Técnico</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-[#333533] text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/carlos-henrique/"
                className="flex items-center gap-2 hover:text-[#166534] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/carlos-henrique-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#364D3E] group-hover:scale-110 transition-transform object-cover"
                />
                Carlos Henrique Menezes
              </a>
              <span className="text-[#6f6a64]">•</span>
              <span className="text-[#5a5550] text-xs sm:text-sm">Técnico em Mecânica</span>
            </div>
          </div>
        </div>
      </div>

      {/* Container Central de Leitura */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* ===================================================================
            2. INTRODUÇÃO DIRETA DE OFICINA
            =================================================================== */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p className="leading-relaxed text-base sm:text-lg">
            Quem chega na oficina em dúvida sobre qual a melhor roçadeira da Stihl costuma olhar apenas para a cilindrada ou o preço na etiqueta, esquecendo que peso em uso, autonomia do tanque e tipo de transmissão definem o rendimento real no campo.
          </p>
          <p className="leading-relaxed text-base sm:text-lg">
            Uma máquina leve de 27,2 cc cansa muito menos em bordas de jardim, mas sofre se for forçada todos os dias em capim colonião fechado.
          </p>
          <p className="leading-relaxed text-base sm:text-lg">
            Do outro lado, colocar um equipamento pesado de quase 8 kg apenas para aparar grama residencial gera esforço físico desnecessário e gasto maior com combustível.
          </p>
          <p className="leading-relaxed text-base sm:text-lg">
            Neste comparativo técnico, colocamos lado a lado os principais modelos a gasolina e a bateria da marca para mostrar exatamente qual máquina entrega melhor desempenho em cada tamanho de terreno.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE ESCOLHA
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl font-bold">Simulador Rápido: Qual Stihl combina com o seu terreno?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Selecione abaixo a sua rotina principal para ir direto à recomendação mecânica mais assertiva:
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('jardim')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'jardim'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Quintal e Jardim (Leveza)</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('rural')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'rural'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Sítio, Chácara e Mato Alto</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('profissional')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'profissional'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Uso Diário e Serviço Pesado</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizProfile === 'jardim' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Recomendação de Bancada: Para máxima leveza a gasolina, vá de{' '}
                  <a href="#item-stihl-fs-55" className="text-[#4ade80] underline font-bold">
                    Stihl FS 55
                  </a>
                  . Se quiser silêncio absoluto sem mistura de óleo, a{' '}
                  <a href="#item-stihl-fsa-57" className="text-[#4ade80] underline font-bold">
                    Stihl FSA 57 (Bateria 36V)
                  </a>{' '}
                  é a escolha mais prática.
                </p>
              )}
              {quizProfile === 'rural' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Recomendação de Bancada: A{' '}
                  <a href="#item-stihl-fs-120" className="text-[#4ade80] underline font-bold">
                    Stihl FS 120 (1,8 CV)
                  </a>{' '}
                  encara capoeiras médias com agilidade de 6,3 kg, enquanto a{' '}
                  <a href="#item-stihl-fs-161l" className="text-[#4ade80] underline font-bold">
                    Stihl FS 161L (37,7 cc)
                  </a>{' '}
                  oferece maior versatilidade com eixo rígido reforçado.
                </p>
              )}
              {quizProfile === 'profissional' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Recomendação de Bancada: Para rodar o dia inteiro em pastagens e terrenos densos economizando até 20% de gasolina, escolha a{' '}
                  <a href="#item-stihl-fs-221-2mix" className="text-[#4ade80] underline font-bold">
                    Stihl FS 221 Motor 2-MIX (2,31 HP)
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===================================================================
            4. VITRINE / TABELA RESUMO (Mobile Sem Scroll Lateral)
            =================================================================== */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: Melhores Roçadeiras Stihl Analisadas
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Opção</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                {showcaseItems.map((item) => {
                  const prod = products[item.id];
                  const displayName = prod?.name || item.shortName;
                  const affiliateUrl = prod?.link || '#';

                  return (
                    <tr key={item.id} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                      <td className="p-2 align-middle text-center">
                        <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                          <img
                            src={item.thumbSrc}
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
                        <a href={`#${item.anchorId}`} className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block">
                          {item.shortName}
                        </a>
                        <div className="text-[11px] text-gray-600 mt-1 md:hidden">{item.category}</div>
                        <div className="text-[11px] font-bold text-[#166534] mt-0.5 sm:hidden">Nota: {item.score}</div>
                      </td>
                      <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                        {item.category}
                      </td>
                      <td className="p-2 align-middle text-center hidden sm:table-cell">
                        <span className="bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {item.score}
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
        </div>

        {/* ===================================================================
            5. ANÁLISE DETALHADA DOS MODELOS
            =================================================================== */}
        <div className="space-y-16">
          <h2 className="text-3xl font-extrabold text-[#1a1a1a] border-b-4 border-[#16A34A] pb-3">
            Análise Detalhada das Melhores Roçadeiras Stihl
          </h2>

          {stihlProducts.map((product, idx) => (
            <React.Fragment key={product.anchorId}>
              <section id={product.anchorId} className="scroll-mt-24 pt-6 border-t border-gray-200 first:border-t-0 first:pt-0">
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  {product.badge}
                </span>

                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-6 border-l-4 border-[#16A34A] pl-4">
                  {product.heading}
                </h3>

                <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <img
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    title={product.heading}
                    width={800}
                    height={533}
                    className="max-h-80 w-auto object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>

                <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
                  {product.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className="leading-relaxed text-base sm:text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Ficha Técnica */}
                <div className="overflow-x-auto mt-6">
                  <table className="min-w-full border-collapse bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Ficha Técnica</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Especificação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {product.specs.map((spec, sIdx) => (
                        <tr key={sIdx} className={spec.highlight ? 'bg-[#F0FDF4]/60' : ''}>
                          <th className="px-4 py-3 bg-gray-50/70 text-left text-sm font-semibold text-gray-800 w-1/3">
                            {spec.label}
                          </th>
                          <td className={`px-4 py-3 text-sm ${spec.highlight ? 'font-semibold text-[#166534]' : 'text-gray-700'}`}>
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <AffiliateCard id={product.id} />

                {/* Prós e Contras */}
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                    <h4 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                      <Check size={20} className="text-[#166534]" /> Prós
                    </h4>
                    <ul className="space-y-2 text-green-900 text-sm list-disc list-inside">
                      {product.pros.map((pro, prIdx) => (
                        <li key={prIdx}>{pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                    <h4 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                      <X size={20} className="text-red-700" /> Contras
                    </h4>
                    <ul className="space-y-2 text-red-900 text-sm list-disc list-inside">
                      {product.cons.map((con, cIdx) => (
                        <li key={cIdx}>{con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tabela de Critérios Avaliados */}
                <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Critério Avaliado</th>
                        <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider w-[110px]">Nota</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Avaliação de Bancada</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                      {product.criteria.map((crit, crIdx) => (
                        <tr key={crIdx}>
                          <td className="px-4 py-3 font-semibold text-gray-900">{crit.name}</td>
                          <td className="px-4 py-3 text-center font-bold text-[#166534] whitespace-nowrap">{crit.score}</td>
                          <td className="px-4 py-3 text-gray-600">{crit.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Banner do Meio após o 3º item */}
              {idx === 2 && <BunnerDoMeio />}
            </React.Fragment>
          ))}
        </div>

        {/* ===================================================================
            6. BANNER DE CROSS-SELL (ACESSÓRIOS E MANUTENÇÃO STIHL)
            =================================================================== */}
        <div className="my-16 p-6 sm:p-8 bg-gray-100/70 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#166534] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Acessórios Essenciais para Completar Sua Roçadeira Stihl
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-base leading-relaxed">
            Lembre que modelos profissionais como FS 161L e FS 221 saem de fábrica sem carretel de nylon e exigem óleo 2 tempos original na medida exata para manter a garantia:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Cross-Sell 1: Óleo 2T Stihl */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Mistura 50:1
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["oleo-stihl"].image}
                    alt={crossSellProducts["oleo-stihl"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["oleo-stihl"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Lubrificante desenvolvido para suportar altas rotações na proporção 50:1 sem gerar carbonização excessiva no pistão.
                </p>
              </div>
              <a
                href={crossSellProducts["oleo-stihl"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            {/* Cross-Sell 2: Carretel AutoCut */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Acabamento
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["carretel-stihl"].image}
                    alt={crossSellProducts["carretel-stihl"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["carretel-stihl"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Cabeçote semiautomático original para modelos médios Stihl com liberação rápida do fio ao tocar o solo.
                </p>
              </div>
              <a
                href={crossSellProducts["carretel-stihl"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            {/* Cross-Sell 3: Kit EPIs */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Segurança
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt={crossSellProducts["kit-epi"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["kit-epi"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Protege rosto, audição e pernas contra pedras, galhos e estilhaços arremessados pela lâmina em alta rotação.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-epi"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            7. GUIA DE COMPRA, MOTOR 2-MIX, FONTES DE ENERGIA E MANUTENÇÃO
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
              Como Escolher a Melhor Roçadeira Stihl para o Seu Perfil
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="leading-relaxed text-base sm:text-lg">
                O erro mais caro ao comprar uma máquina agrícola é superdimensionar a potência sem necessidade ou subestimar o mato fechado forçando um motor leve ao limite.
              </p>
              <p className="leading-relaxed text-base sm:text-lg">
                Para jardins residenciais e pequenos lotes, ergonomia e peso abaixo de 5 kg trazem muito mais produtividade do que cilindrada alta.
              </p>
              <p className="leading-relaxed text-base sm:text-lg">
                Em propriedades rurais e serviços diários, priorize o conjunto antivibração, a capacidade do reservatório e o eixo cardã rígido que suporta trabalho contínuo sem desgaste prematuro.
              </p>
            </div>
          </div>

          {/* Diferença 2-MIX vs 2T Convencional */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-4">
              Qual a Diferença entre Motor Stihl 2-MIX e Motor 2 Tempos Convencional?
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-6">
              <p className="leading-relaxed text-base sm:text-lg">
                A tecnologia 2-MIX separa os gases queimados da mistura nova introduzindo uma camada de ar puro entre os ciclos de combustão.
              </p>
              <p className="leading-relaxed text-base sm:text-lg">
                Essa estratificação impede que combustível não queimado escape pelo escapamento, gerando ganho real de torque e redução de até 20% no consumo.
              </p>
              <p className="leading-relaxed text-base sm:text-lg">
                Como a queima ocorre de forma mais limpa, o acúmulo de carvão no cilindro cai bastante e aumenta os intervalos entre revisões na oficina.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="min-w-full border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                  <tr>
                    <th className="p-3.5 text-left">Critério Técnico</th>
                    <th className="p-3.5 text-left">Motor 2T Convencional</th>
                    <th className="p-3.5 text-left text-[#4ade80]">Motor Stihl 2-MIX</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="p-3.5 font-semibold text-gray-900">Consumo de Combustível</td>
                    <td className="p-3.5 text-gray-700">Padrão tradicional de mistura 50:1</td>
                    <td className="p-3.5 font-semibold text-[#166534]">Até 20% mais econômico</td>
                  </tr>
                  <tr className="bg-gray-50/70">
                    <td className="p-3.5 font-semibold text-gray-900">Carbonização Interna</td>
                    <td className="p-3.5 text-gray-700">Maior acúmulo na vela e janela de escape</td>
                    <td className="p-3.5 font-semibold text-[#166534]">Queima mais limpa e menor depósito</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-gray-900">Emissões e Fumaça</td>
                    <td className="p-3.5 text-gray-700">Maior perda de mistura fresca</td>
                    <td className="p-3.5 font-semibold text-[#166534]">Menor emissão de gases durante jornadas longas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Imagem Editorial de Bancada */}
          <div className="w-full flex justify-center">
            <img
              src="/images/rocadeiras/manutencao-bancada-rocadeira-stihl.webp"
              alt="Bancada de oficina com lâmina de 3 pontas, carretel de nylon, medidor de óleo 2 tempos e óculos de proteção"
              title="Acessórios de corte e manutenção preventiva de roçadeiras"
              width={800}
              height={533}
              className="rounded-2xl shadow-sm border border-gray-200 max-w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Gasolina, elétrica ou bateria + Qual lâmina usar */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-[#1a1a1a]">
                Gasolina, Elétrica ou Bateria?
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                Modelos a gasolina dominam propriedades extensas e capim alto pela autonomia ilimitada de abastecimento rápido.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Versões a bateria oferecem mobilidade sem fio e operação silenciosa para jardins urbanos e condomínios com restrição de ruído.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Já aparadores elétricos com fio ficam restritos a pequenos canteiros próximos de tomadas onde não há risco de cortar o cabo.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-[#1a1a1a]">
                Qual Lâmina Usar em Cada Mato?
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                Fio de nylon é imbatível em gramados baixos e bordas próximas a muros, pedras e troncos de árvores.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Em capim alto e vegetação fibrosa, uma{' '}
                <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  lâmina de duas ou três pontas para roçadeira
                </a>{' '}
                mantém o giro constante sem desperdiçar combustível.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Para brotos lenhosos e pequenas moitas, utilize disco de serra circular compatível apenas com o protetor metálico próprio instalado.
              </p>
            </div>
          </div>

          {/* Usada + Falsificada */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-[#1a1a1a]">
                Roçadeira Stihl Usada: Vale a Pena?
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                Comprar máquina usada sem histórico confiável costuma esconder desgaste em retentores, embreagem e amortecedores internos.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Além disso, máquinas seminovas perdem a cobertura de garantia de fábrica e o benefício da Entrega Técnica em concessionária autorizada.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Para trabalho contínuo, investir em um equipamento novo garante confiabilidade mecânica desde o primeiro tanque.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                <ShieldCheck className="text-[#166534] shrink-0" /> Como Evitar uma STIHL Falsificada
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                Desconfie imediatamente de ofertas muito abaixo da tabela de mercado em sites sem procedência verificada.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Exija sempre nota fiscal original e confira{' '}
                <a href="/como-saber-se-a-rocadeira-stihl-e-original" className="text-[#166534] font-semibold hover:underline">
                  como saber se a roçadeira STIHL é original pelo número de série
                </a>{' '}
                gravado na carcaça do motor em relação ao código impresso na caixa e no manual.
              </p>
              <p className="text-gray-700 leading-relaxed text-base">
                Acabamento plástico com rebarbas, adesivos desalinhados e ausência de Entrega Técnica são sinais claros de réplica.
              </p>
            </div>
          </div>

          {/* Melhores Linhas da Marca Stihl (Autoridade Tópica) */}
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-6">
              Melhores Linhas e Categorias da Marca Stihl
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">
                  Linha Doméstica e Bateria (FS 55 / FSA 57)
                </h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  Projetada para conforto residencial com peso reduzido, baixo nível de ruído e partida descomplicada no fim de semana.
                </p>
                <p className="text-gray-700 text-base leading-relaxed">
                  Atende com sobra quintais urbanos, áreas de piscina, sítios pequenos e acabamentos delicados com nylon.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">
                  Linha Rural Intermediária (FS 120 / FS 161L)
                </h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  Combina motores entre 30,8 cc e 37,7 cc com eixos rígidos duráveis para encarar capim alto e uso frequente em chácaras.
                </p>
                <p className="text-gray-700 text-base leading-relaxed">
                  Entrega equilíbrio sólido entre mobilidade e resistência para quem alterna nylon e lâminas metálicas — confira também se a{' '}
                  <a href="/rocadeira-stihl-fs-120-e-boa" className="text-[#166534] font-semibold hover:underline">
                    roçadeira STIHL FS 120 é boa
                  </a>{' '}
                  no review detalhado do modelo.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">
                  Linha Profissional Florestal (FS 221 2-MIX)
                </h3>
                <p className="text-gray-700 text-base leading-relaxed">
                  Desenvolvida para equipes de manutenção, fazendas e prestadores que dependem de alto torque durante oito horas por dia.
                </p>
                <p className="text-gray-700 text-base leading-relaxed">
                  Une reservatório de 750 mL, descompressor de partida e motor 2-MIX econômico para reduzir o custo por hectare roçado.
                </p>
              </div>
            </div>
          </div>

          {/* Box de Destaque: Dica do Especialista + Avatar E-E-A-T */}
          <div className="p-6 bg-[#F0FDF4] border-l-4 border-[#16A34A] rounded-r-xl shadow-sm text-gray-800 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-[#166534] shrink-0" />
              <h3 className="text-lg font-bold text-[#166534]">
                O Que Fazer Antes da Primeira Partida e na Manutenção Preventiva
              </h3>
            </div>
            <p className="text-base leading-relaxed text-gray-800">
              Nunca guarde gasolina parada no tanque por semanas porque a degradação do combustível cria goma e entope os dutos internos — se notar falhas ao acelerar, veja{' '}
              <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como limpar o carburador da roçadeira
              </a>{' '}
              passo a passo.
            </p>
            <p className="text-base leading-relaxed text-gray-800">
              Inspecione o filtro de ar ao final de cada jornada, mantenha as lâminas sempre afiadas e jamais opere sem seguir as normas básicas de{' '}
              <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como evitar acidentes com roçadeira usando EPIs completos
              </a>
              .
            </p>
          </div>

          <div className="w-full flex justify-center my-6 not-prose">
            <a href="/author/carlos-henrique/" aria-label="Perfil de Carlos Henrique Menezes">
              <img
                src="/images/autores/carlos-henrique.webp"
                alt="Carlos Henrique Menezes"
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover border-4 border-[#16A34A] hover:scale-105 transition-transform duration-200 shadow-md"
                loading="lazy"
              />
            </a>
          </div>
        </section>

        {/* Ponto Estratégico 2 do Banner do Meio */}
        <BunnerDoMeio />

        {/* ===================================================================
            8. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO)
            =================================================================== */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Perguntas Frequentes sobre Roçadeiras Stihl
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Clique sobre as perguntas abaixo para conferir respostas diretas de oficina sobre garantia, combustível e escolha de modelo.
          </p>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#15803d] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {index + 1}
                    </span>
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {faq.answer.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed text-sm sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            9. CONCLUSÃO DE ALTO CONTRASTE
            =================================================================== */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#16A34A] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#16A34A] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#4ade80] tracking-tight">
              Conclusão: Qual é a Melhor Roçadeira da Stihl para Você?
            </h2>
            <p className="text-gray-200 text-lg leading-relaxed">
              Acertar na escolha dentro do catálogo Stihl depende exclusivamente de casar o porte do motor com a frequência de uso e o tipo de vegetação do seu terreno.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed">
              Para jardins residenciais e pequenas chácaras, a Stihl FS 55 entrega leveza imbatível a gasolina, enquanto a FSA 57 garante silêncio absoluto em condomínios.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed">
              Em sítios com mato alto, a FS 120 e a FS 161L oferecem versatilidade segura, deixando a liderança profissional nas mãos da Stihl FS 221 com motor 2-MIX econômico.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default QualAMelhorRocadeiraDaStihl;
