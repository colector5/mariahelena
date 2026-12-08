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
// DADOS DOS 2 MODELOS BRANCO 52cc ANALISADOS
// ============================================================================
interface BrancoModelReview {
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

const brancoModels: BrancoModelReview[] = [
  {
    id: "branco-br-52a",
    productId: "branco-br-52a",
    rank: "1. Roçadeira Branco BR 52 A (51,7 cc / 2,0 cv — Haste Inteiriça)",
    shortName: "Branco BR 52 A Profissional (2,0 cv)",
    category: "Melhor Robustez e Torque com Carburador Walbro + Filtro Duplo",
    score: "9.5",
    badge: "Carburador Walbro + Haste Inteiriça 28 mm",
    subtitle: "Projetada para mato fechado e trabalho contínuo com 2,0 cv, sistema de filtragem dupla contra poeira fina e haste monobloco rígida.",
    image: "/images/rocadeiras/Roçadeira 51,7cc Br-52a Branco.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira 51,7cc Br-52a Branco-thumb.webp",
    specs: [
      { label: "Referência / Cilindrada", value: "90314652 • 51,7 cc (Motor 2 Tempos)" },
      { label: "Potência e Rotação Máxima", value: "2,0 cv • 9.300 RPM" },
      { label: "Carburação e Filtro de Ar", value: "Carburador Walbro (membrana + bulbo) • Filtro Duplo" },
      { label: "Haste e Diâmetro de Corte", value: "Inteiriça 28 mm • 440 mm no nylon • Tanque 1,0 L" },
      { label: "Peso Líquido e Garantia", value: "8,0 kg • 6 meses (800+ autorizadas no Brasil)" }
    ],
    paragraphs: [
      "A Branco BR 52 A é a versão construída para quem precisa domar braquiária fechada, pastos sujos e terrenos irregulares sem medo de torção no eixo.",
      "Seu grande diferencial técnico está debaixo da carenagem: o motor de 51,7 cc e 2,0 cv vem alimentado por um carburador Walbro de alta precisão aliado a um sistema de filtro de ar duplo que barra a poeira fina da terra seca antes que ela risque o cilindro.",
      "A haste inteiriça de 28 mm mantém o conjunto rígido e reduz vibrações sob carga pesada, permitindo varreduras firmes de 440 mm com o cabeçote de nylon ou cortes agressivos com faca de 3 pontas.",
      "Como contrapartida logística, seus 8,0 kg pedem ajuste cuidadoso do colete de sustentação em jornadas longas e o tubo monobloco exige mais espaço no veículo ou no galpão para transporte."
    ],
    pros: [
      "Potência cheia de 2,0 cv com carburador Walbro de membrana e bulbo",
      "Sistema de filtragem de ar duplo que prolonga a vida útil do cilindro",
      "Haste inteiriça rígida de 28 mm com menor vibração em mato alto",
      "Mais de 800 postos de assistência técnica autorizada Branco no país"
    ],
    cons: [
      "Tubo inteiriço dificulta o transporte no porta-malas de carros compactos",
      "Peso de 8,0 kg exige preparo físico e cinto bem calibrado nos ombros"
    ]
  },
  {
    id: "branco-br-52c",
    productId: "branco-br-52c",
    rank: "2. Roçadeira Branco BR 52 C (51,7 cc / 1,9 cv — Haste Bipartida)",
    shortName: "Branco BR 52 C Bipartida (1,9 cv)",
    category: "Melhor Mobilidade para Porta-Malas, Chácaras e Casa & Jardim",
    score: "9.2",
    badge: "Haste Bipartida + Tanque 1,1 L (7,8 kg)",
    subtitle: "Versatilidade máxima para quem precisa transportar a roçadeira no carro e guardar em espaços compactos sem abrir mão das 51,7 cilindradas.",
    image: "/images/rocadeiras/Roçadeira A Gasolina Branco Br-52c 51,7cc Bi-partida.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira A Gasolina Branco Br-52c 51,7cc Bi-partida-thumb.webp",
    specs: [
      { label: "Referência / Cilindrada", value: "90315052 • 51,7 cc (Linha Casa & Jardim)" },
      { label: "Potência e Rotação Máxima", value: "1,9 cv • 9.800 RPM" },
      { label: "Carburação e Filtro de Ar", value: "Membrana com bulbo injetor • Filtro em espuma" },
      { label: "Haste e Tanque", value: "Bipartida desmontável • Tanque 1,1 L (440 mm corte)" },
      { label: "Peso Líquido e Garantia", value: "7,8 kg • 6 meses com kit lâmina, nylon e cinto duplo" }
    ],
    paragraphs: [
      "Integrante da linha Casa & Jardim da fabricante, a Branco BR 52 C resolve o principal obstáculo de quem possui carro de passeio ou depósito pequeno: ela divide o tubo de transmissão ao meio para caber facilmente no porta-malas.",
      "Apesar do foco em conveniência, ela mantém o mesmo bloco de 51,7 cc entregando 1,9 cv com giro máximo elevado de 9.800 RPM, tanque ligeiramente maior de 1,1 litro e peso reduzido de 7,8 kg.",
      "Já sai de fábrica equipada com cinto duplo de apoio, lâmina metálica de três pontas e carretel de nylon com diâmetro de corte de 440 mm, atendendo com folga chácaras, sítios de lazer e quintais extensos.",
      "Por ter conexão central na haste bipartida e não trazer o conjunto Walbro com filtro duplo da irmã maior, pede atenção ao reaperto periódico dos parafusos da luva e pausas regulares se for usada em terrenos muito pesados."
    ],
    pros: [
      "Haste bipartida desmontável que cabe em porta-malas e armários pequenos",
      "Mais leve (7,8 kg) e com tanque maior de 1,1 L com ótimo giro (9.800 RPM)",
      "Pacote completo pronto para usar com cinto duplo, faca 3 pontas e nylon",
      "Respaldo nacional da Branco Motores (grupo Briggs & Stratton)"
    ],
    cons: [
      "A emenda da haste bipartida requer verificação periódica de aperto",
      "Linha Casa & Jardim: não indicada para empreiteiras diárias em pasto bruto"
    ]
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA BRANCO É BOA?
// ============================================================================
export const RocadeiraBrancoEBoa: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>("matoPesado52a");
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
    matoPesado52a: {
      title: "Mato Alto Denso, Pastagens, Poeira Seca e Uso Severo Contínuo",
      modelName: "Branco BR 52 A (51,7 cc / 2,0 cv — Haste Inteiriça)",
      anchor: "#branco-br-52a",
      reason:
        "Vence pela haste monobloco rígida de 28 mm sem emendas, carburador Walbro de resposta estável sob carga e filtro de ar duplo que protege o pistão em terrenos empoeirados.",
      specHighlight: "2,0 cv • Carburador Walbro • Filtro Duplo • Haste Inteiriça"
    },
    transporte52c: {
      title: "Chácaras, Sítios de Fim de Semana e Transporte no Porta-Malas",
      modelName: "Branco BR 52 C (51,7 cc / 1,9 cv — Haste Bipartida)",
      anchor: "#branco-br-52c",
      reason:
        "Divide o tubo ao meio em segundos para caber em qualquer carro compacto, é 200 g mais leve (7,8 kg), traz tanque maior de 1,1 litro e atinge 9.800 RPM para roçadas periódicas.",
      specHighlight: "1,9 cv • 9.800 RPM • Tanque 1,1 L • Tubo Bipartido (7,8 kg)"
    },
    empreitaIndustrial: {
      title: "Empreiteiras Comerciais Diárias (8h/dia Todos os Dias)",
      modelName: "Compare a BR 52 A vs. Concorrentes Profissionais",
      anchor: "#comparativo-branco-concorrentes",
      reason:
        "Enquanto a BR 52 C pertence à linha Casa & Jardim e não deve rodar em empreita pesada diária, a BR 52 A aguenta jornadas intensas — confira também alternativas 52cc e acima no guia abaixo.",
      specHighlight: "800+ Assistências Autorizadas no Brasil • Peças Originais Branco"
    }
  };

  const currentSim = simProfiles[selectedProfile];

  const faqList = [
    {
      q: "Qual é melhor: Branco BR 52 A ou Branco BR 52 C?",
      a: [
        "Depende do seu terreno e da necessidade de transporte: a BR 52 A é superior em rigidez estrutural e durabilidade para mato alto contínuo porque tem haste inteiriça, carburador Walbro e filtro de ar duplo.",
        "Já a BR 52 C vence em praticidade logística para proprietários de chácaras e residências que precisam desmontar o tubo bipartido para levar a roçadeira no porta-malas e guardar em pouco espaço."
      ]
    },
    {
      q: "Qual das duas é mais potente: BR 52 A ou BR 52 C?",
      a: [
        "A Branco BR 52 A entrega 2,0 cv de potência nominal com rotação máxima de 9.300 RPM, ficando cerca de 5% acima dos 1,9 cv da BR 52 C.",
        "Por outro lado, a BR 52 C compensa alcançando rotação máxima de 9.800 RPM, mantendo corte muito ágil em gramados e capim médio."
      ]
    },
    {
      q: "A Branco BR 52 C é uma roçadeira profissional?",
      a: [
        "Não: a própria Branco classifica a BR 52 C na linha Casa & Jardim, voltada para sítios, chácaras e residências em uso periódico.",
        "Apesar do motor de 51,7 cc, a emenda da haste bipartida sofre mais desgaste se submetida a 8 horas diárias de empreita bruta — para uso severo constante, prefira a haste inteiriça da BR 52 A."
      ]
    },
    {
      q: "Qual é mais leve e qual tem o maior tanque de combustível?",
      a: [
        "A BR 52 C é marginalmente mais leve, marcando 7,8 kg líquidos contra 8,0 kg da BR 52 A (diferença de 200 gramas), e também traz reservatório ligeiramente maior de 1,1 litro contra 1,0 litro da irmã.",
        "Na prática, essa pequena diferença não decide o cansaço no fim do dia: o ajuste correto do cinto duplo nos ombros e a limpeza do filtro de ar contam muito mais."
      ]
    },
    {
      q: "Qual a mistura correta de gasolina e óleo para a roçadeira Branco 52cc?",
      a: [
        "Ambas exigem rigorosamente a proporção de 25:1 especificada no manual da Branco Motores: misture exatamente 40 ml de óleo 2 tempos para cada 1 litro de gasolina comum fresca usando um dosador graduado."
      ]
    },
    {
      q: "Qual das duas vem equipada com carburador Walbro?",
      a: [
        "A Branco BR 52 A é equipada de fábrica com o carburador Walbro de membrana com bulbo injetor, reconhecido mundialmente pela estabilidade de mistura e resistência em trabalho pesado."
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
            src="/images/rocadeiras/rocadeira-branco-e-boa.webp"
            alt="Operador rural brasileiro equipado com EPIs completos cortando capim braquiária com roçadeira lateral a gasolina Branco 52cc"
            title="Roçadeira Branco é Boa? BR 52 A vs. BR 52 C na Prática"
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
            Raio-X Técnico • Branco Motores (Grupo Briggs & Stratton)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Branco é Boa?{' '}
            <span className="text-[#166534]">BR 52 A vs. BR 52 C na Prática</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Comparamos na oficina os dois modelos 51,7 cc da Branco Motores — haste inteiriça com carburador Walbro vs. haste bipartida para porta-malas —, reputação no Reclame Aqui e a rede de 800+ assistências.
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
            Quem procura uma máquina de 52 cilindradas com suporte técnico real no Brasil quase sempre esbarra em duas referências da mesma marca paranaense: a BR 52 A e a BR 52 C.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Descobrir se a roçadeira Branco é boa para o seu ritmo de trabalho exige olhar além do número de cilindradas na caixa e comparar a arquitetura da haste, o carburador e o sistema de filtragem de cada versão.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Embora as duas compartilhem o mesmo bloco de 51,7 cc e a tradição de quase noventa anos da Branco Motores — hoje parte do grupo global Briggs & Stratton —, cada uma foi projetada para um perfil distinto de comprador que busca a{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira custo-benefício
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, destrinchamos ficha técnica por ficha técnica as diferenças entre a BR 52 A e a BR 52 C, o histórico da empresa no Reclame Aqui, o cuidado com a mistura 25:1 e qual modelo vale mais a pena para o seu terreno.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: BR 52 A OU BR 52 C?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: Branco BR 52 A ou BR 52 C para Você?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Escolha a sua prioridade principal no terreno ou no transporte para ver o diagnóstico de bancada:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedProfile("matoPesado52a")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "matoPesado52a"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Mato Alto Fechado e Poeira (BR 52 A)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("transporte52c")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "transporte52c"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🚗 Porta-Malas e Chácara (BR 52 C Bipartida)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("empreitaIndustrial")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "empreitaIndustrial"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🚜 Empreita Diária 8h+ (Comparar Rivais)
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
              Diferenciais: {currentSim.specHighlight}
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
            4. VITRINE / TABELA RESUMO (REGRA CRÍTICA MOBILE 3 COLUNAS)
            =================================================================== */}
        <section className="mb-16 bg-white p-3 sm:p-6 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: Branco BR 52 A vs. BR 52 C (51,7 cc)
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
                {brancoModels.map((item) => {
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
            5. COMPARATIVO TÉCNICO COMPLETO BR 52 A VS BR 52 C + REPUTAÇÃO
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Roçadeira Branco BR 52 A vs. BR 52 C: Comparativo Técnico Completo
            </h2>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              A diferença entre as duas máquinas vai muito além da aparência: enquanto a BR 52 A foca em integridade estrutural para enfrentar mato alto pesado, a variante BR 52 C prioriza agilidade no transporte e economia de espaço no galpão.
            </p>
            <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
              Confira lado a lado os 13 parâmetros oficiais de engenharia das duas versões de 51,7 cc da Branco:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Parâmetro Técnico</th>
                    <th className="p-3.5 text-center text-[#4ade80]">Branco BR 52 A</th>
                    <th className="p-3.5 text-center">Branco BR 52 C</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Referência de Fábrica</td>
                    <td className="p-3 text-center text-gray-700">90314652</td>
                    <td className="p-3 text-center text-gray-700">90315052</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3 font-bold text-gray-900">Cilindrada e Ciclo</td>
                    <td className="p-3 text-center text-gray-700">51,7 cc • 2 Tempos</td>
                    <td className="p-3 text-center text-gray-700">51,7 cc • 2 Tempos</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Potência Nominal</td>
                    <td className="p-3 text-center font-bold text-[#166534]">2,0 cv</td>
                    <td className="p-3 text-center text-gray-700">1,9 cv</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3 font-bold text-gray-900">Rotação Máxima</td>
                    <td className="p-3 text-center text-gray-700">9.300 RPM</td>
                    <td className="p-3 text-center font-bold text-[#166534]">9.800 RPM</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Capacidade do Tanque</td>
                    <td className="p-3 text-center text-gray-700">1,0 Litro</td>
                    <td className="p-3 text-center font-bold text-[#166534]">1,1 Litro</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3 font-bold text-gray-900">Peso Líquido</td>
                    <td className="p-3 text-center text-gray-700">8,0 kg</td>
                    <td className="p-3 text-center font-bold text-[#166534]">7,8 kg</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Configuração da Haste</td>
                    <td className="p-3 text-center font-bold text-[#166534]">Inteiriça (28 mm)</td>
                    <td className="p-3 text-center font-bold text-[#166534]">Bipartida (Desmontável)</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3 font-bold text-gray-900">Sistema de Carburação</td>
                    <td className="p-3 text-center font-bold text-[#166534]">Walbro (membrana + bulbo)</td>
                    <td className="p-3 text-center text-gray-700">Membrana com bulbo</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Filtro de Ar</td>
                    <td className="p-3 text-center font-bold text-[#166534]">Duplo (Maior vedação)</td>
                    <td className="p-3 text-center text-gray-700">Espuma</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3 font-bold text-gray-900">Diâmetro Corte Nylon / Mistura</td>
                    <td className="p-3 text-center text-gray-700">440 mm • Proporção 25:1</td>
                    <td className="p-3 text-center text-gray-700">440 mm • Proporção 25:1</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-gray-900">Garantia de Fábrica</td>
                    <td className="p-3 text-center text-gray-700">6 meses</td>
                    <td className="p-3 text-center text-gray-700">6 meses</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Confiança na Marca Branco Motores, Reclame Aqui e 800+ Assistências */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Branco Motores e 800+ Assistências
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Fundada em 1936 no Paraná e hoje integrada à gigante norte-americana Briggs & Stratton, a Branco Motores mantém mais de 800 postos autorizados pelo Brasil, garantindo acesso rápido a peças originais para sua linha de 26 cc a 52 cc sem deixar o operador na mão.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <ShieldAlert className="text-[#15803d] shrink-0" /> Opinião no Reclame Aqui (100% Respondidas)
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                No Reclame Aqui, o volume de queixas sobre roçadeiras Branco é tão baixo que muitas vezes nem forma índice negativo recorrente, mantendo taxa de resposta próxima a 100% — um forte sinal de controle de qualidade na fábrica e suporte pós-venda ágil.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. ANÁLISE INDIVIDUAL DOS 2 MODELOS (BR 52 A E BR 52 C)
            =================================================================== */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-6">
            Análise Individual: Roçadeira Branco BR 52 A e BR 52 C
          </h2>

          <div className="space-y-12">
            {brancoModels.map((model, idx) => (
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
                          <th className="p-3.5">Especificação</th>
                          <th className="p-3.5 text-[#4ade80]">Detalhes {model.shortName}</th>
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
                        <Check size={18} className="text-[#16A34A] shrink-0" /> Principais Vantagens
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                        {model.pros.map((pro, proIdx) => (
                          <li key={proIdx}>{pro}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
                      <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <AlertTriangle size={18} className="text-red-600 shrink-0" /> Pontos de Atenção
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

                {/* Banner do Meio entre o 1º e o 2º modelo */}
                {idx === 0 && (
                  <div className="my-12 flex justify-center">
                    <BunnerDoMeiorocadeira />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* ===================================================================
            7. HASTE INTEIRIÇA VS BIPARTIDA, POTÊNCIA, PESO E MATO ALTO
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Haste Inteiriça ou Bipartida, Potência, Peso e Consumo na Prática
            </h2>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              A diferença estrutural entre o tubo único da BR 52 A e o tubo desmontável da BR 52 C muda completamente a logística de guarda e o comportamento sob vibração no capim fechado.
            </p>
          </div>

          {/* Imagem Contextual 2: Haste Inteiriça vs Bipartida na Bancada */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/haste-inteirica-vs-bipartida-branco-br52.webp"
              alt="Comparativo em bancada de oficina entre tubo de haste inteiriça de 28mm e haste bipartida com engate rápido ao lado de carburador de diafragma e filtro de ar duplo"
              title="Diferença mecânica entre haste inteiriça da Branco BR 52 A e haste bipartida da BR 52 C"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Na oficina: a haste inteiriça (BR 52 A) entrega máxima rigidez contra torções, enquanto a luva bipartida (BR 52 C) resolve o transporte em carros compactos.
            </figcaption>
          </figure>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Critério Prático</th>
                  <th className="p-3.5 text-center text-[#4ade80]">BR 52 A (Haste Inteiriça)</th>
                  <th className="p-3.5 text-center">BR 52 C (Haste Bipartida)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Transporte no Porta-Malas</td>
                  <td className="p-3.5 text-center text-gray-700">Exige carro maior ou rebatimento de banco</td>
                  <td className="p-3.5 text-center font-bold text-[#166534]">Excelente: separa ao meio rapidamente</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Desbaste em Mato Alto e Capim Grosso</td>
                  <td className="p-3.5 text-center font-bold text-[#166534]">Superior: zero folga e maior rigidez de 28 mm</td>
                  <td className="p-3.5 text-center text-gray-700">Atende uso periódico, mas exige reaperto na emenda</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Potência vs. Rotação</td>
                  <td className="p-3.5 text-center text-gray-700">Mais torque bruto (2,0 cv a 9.300 RPM)</td>
                  <td className="p-3.5 text-center text-gray-700">Giro máximo maior (1,9 cv a 9.800 RPM)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Consumo e Peso na Balança</td>
                  <td className="p-3.5 text-center text-gray-700">8,0 kg • Tanque 1,0 L</td>
                  <td className="p-3.5 text-center text-gray-700">7,8 kg • Tanque 1,1 L (consumo equivalente)</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Matriz Qual Escolher para Cada Comprador */}
          <div className="pt-4">
            <h3 className="text-xl font-bold text-[#166534] mb-4">
              Qual Escolher para Cada Perfil de Comprador?
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Cenário de Aplicação</th>
                    <th className="p-3.5 text-[#4ade80]">Recomendação Exata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr>
                    <td className="p-3.5 text-gray-800">Foco em máxima potência, poeira intensa e carburador Walbro</td>
                    <td className="p-3.5 font-bold text-[#166534]">Branco BR 52 A</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 text-gray-800">Mobilidade veicular, porta-malas pequeno e espaço reduzido de guarda</td>
                    <td className="p-3.5 font-bold text-[#166534]">Branco BR 52 C</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 text-gray-800">Manutenção periódica em sítios de lazer e jardins amplos</td>
                    <td className="p-3.5 font-bold text-[#166534]">Branco BR 52 C atende com folga</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 text-gray-800">Comparar outras opções 52cc e 43cc de custo-benefício</td>
                    <td className="p-3.5 text-gray-700">
                      Compare também se a{' '}
                      <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
                        roçadeira Toyama é boa
                      </a>
                      , se a{' '}
                      <a href="/rocadeira-tekna-e-boa" className="text-[#166534] font-semibold hover:underline">
                        roçadeira Tekna é boa
                      </a>{' '}
                      e se a{' '}
                      <a href="/rocadeira-vulcan-e-boa" className="text-[#166534] font-semibold hover:underline">
                        roçadeira Vulcan é boa
                      </a>{' '}
                      ou se a{' '}
                      <a href="/rocadeira-garthen-e-boa" className="text-[#166534] font-semibold hover:underline">
                        roçadeira Garthen é boa
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. COMO CUIDAR DA BRANCO 52cc (MISTURA 25:1, FILTRO E SEGURANÇA)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Como Cuidar da Branco 52cc e Evitar Problemas na Oficina
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Motores dois tempos de alta cilindrada dependem da qualidade dos insumos — confira antes{' '}
            <a href="/qual-a-melhor-rocadeira-2-tempos-ou-4-tempos" className="text-[#166534] font-semibold hover:underline">
              qual a melhor roçadeira 2 tempos ou 4 tempos
            </a>{' '}
            caso ainda avalie os cuidados típicos de cada ciclo.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30 space-y-2">
              <h3 className="font-bold text-[#166534] text-base">
                1. Mistura Exata 25:1
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Tanto a BR 52 A quanto a BR 52 C exigem 25:1 (40 ml de óleo 2T para cada 1 litro de gasolina comum fresca — veja como medir em{' '}
                <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como temperar gasolina para roçadeira
                </a>{' '}
                e{' '}
                <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor gasolina
                </a>
                ).
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
              <h3 className="font-bold text-[#166534] text-base">
                2. Filtro de Ar e Ponteira
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Mantenha o filtro duplo da 52 A ou a espuma da 52 C sempre limpos, confira o aperto dos parafusos e siga a ordem das arruelas explicada em{' '}
                <a href="/como-trocar-a-lamina-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como trocar a lâmina da roçadeira
                </a>{' '}
                ao alternar entre disco e nylon.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
              <h3 className="font-bold text-[#166534] text-base">
                3. EPIs Obrigatórios
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Nunca opere com bermuda ou sem proteção facial: vista capacete com viseira, óculos, abafador, perneiras e bota seguindo nosso guia de{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. BANNER DE CROSS-SELL (ACESSÓRIOS COMPATÍVEIS COM BRANCO 52cc)
            =================================================================== */}
        <section
          id="comparativo-branco-concorrentes"
          className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Insumos Compatíveis com a Linha 52cc
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit para Proteger Sua Branco BR 52 A ou 52 C
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens essenciais para acertar a mistura 25:1, render nos 440 mm de corte e proteger a transmissão:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Kit Misturador + Óleo 2T */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Proporção Exata 25:1
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/VER KIT MISTURADOR + ÓLEO 2T EM OFERTA-thumb.webp"
                    alt="Kit Misturador Graduado + Óleo 2 Tempos"
                    title="Kit Misturador + Óleo 2T para Branco BR 52"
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
                  Garante os 40 ml por litro exatos exigidos pelo motor de 51,7 cc da BR 52 A e BR 52 C sem erros no galão.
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
                  Corte Agressivo 52cc
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Fio De Nylon 2,7mm 20m Quadrado Roçadeira Cortador De Grama-thumb.webp"
                    alt="Fio de Nylon 2,7mm 20m Quadrado para Roçadeira"
                    title="Fio de Nylon Quadrado 2,7mm para Branco BR 52"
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
                  Perfil quadrado com quinas cortantes que aproveita os 9.300–9.800 RPM da Branco 52cc para fatiar gramas grossas.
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

            {/* Card 3: Graxa 80g para Transmissão */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Engraxe da Ponteira (20h)
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Graxa 80g Stihl A Melhor - Lubrificação-thumb.webp"
                    alt="Bisnaga de Graxa 80g para Caixa de Transmissão"
                    title="Graxa para Caixa de Engrenagens Branco BR 52"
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
                  Evita o superaquecimento das engrenagens cônicas na ponteira da BR 52 A e BR 52 C durante roçadas contínuas.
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
            10. PERGUNTAS FREQUENTES SOBRE A BRANCO BR 52 A E BR 52 C
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Branco BR 52 A e BR 52 C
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
              Veredito Final: Qual Branco 52cc Vale Mais a Pena?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Com quase noventa anos de engenharia, respaldo da Briggs & Stratton e mais de 800 assistências pelo Brasil, a roçadeira Branco é uma escolha segura para quem não quer ficar órfão de peças.
              </p>
              <p className="mb-4 leading-relaxed">
                Se o seu foco é domar mato fechado, pastagens e áreas extensas com a precisão de um carburador Walbro, filtro de ar duplo e haste inteiriça de 28 mm, escolha a Branco BR 52 A; já se você prioriza transportar a máquina no porta-malas e cuidar de chácaras ou jardins com leveza de 7,8 kg, a Branco BR 52 C bipartida entrega a melhor conveniência.
              </p>
              <p className="mb-0 leading-relaxed">
                Respeite rigorosamente a mistura 25:1, mantenha a limpeza do filtro de ar e aproveite um conjunto durável para o seu terreno!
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
              Segredo de Oficina do Carlos Henrique: Alinhamento do Eixo Cardã na Emenda Bipartida da BR 52 C
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Quem compra a Branco BR 52 C pela praticidade do tubo bipartido precisa ter um cuidado simples na hora de acoplar as duas metades após tirar a máquina do porta-malas.
              </p>
              <p className="mb-0">
                Antes de apertar a borboleta da luva central, dê uma leve girada no carretel da ponteira enquanto empurra a metade inferior para dentro: isso garante que o pino trava e as estrias do eixo cardã interno encaixem até o final sem forçar, evitando desgaste prematuro do acoplamento e vibração no guidão!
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

export default RocadeiraBrancoEBoa;
