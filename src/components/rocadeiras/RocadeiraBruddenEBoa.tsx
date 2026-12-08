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
// INTERFACE E DADOS DOS 2 MODELOS PRINCIPAIS DE ROÇADEIRA BRUDDEN
// ============================================================================
interface BruddenModelReview {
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

const bruddenReviews: BruddenModelReview[] = [
  {
    id: "brudden-k430",
    productId: "rocadeira-a-gasolina-brudden-k430-42-7cc-1-7hp-2t",
    rank: "1. Roçadeira K-430: A Mais Popular para Chácaras e Uso Ocasional (42,7 cc)",
    shortName: "Brudden K-430 (42,7 cc / 1,7 HP)",
    category: "Melhor Geral para Chácaras, Sítios e Mato Alto",
    score: "9.4",
    badge: "Mais Vendida da Brudden (42,7 cc)",
    subtitle: "O equilíbrio certeiro entre força bruta de 1,7 HP, partida leve otimizada e respaldo nacional do Grupo Jacto para manter propriedades em ordem.",
    image: "/images/rocadeiras/Roçadeira a Gasolina Brudden K430 42,7cc 1,7hp 2T.webp",
    thumb: "/images/rocadeiras/thumbs/Roçadeira a Gasolina Brudden K430 42,7cc 1,7hp 2T-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "42,7 cc / 1,7 HP — Motor 2 Tempos" },
      { label: "Sistema de Alimentação", value: "Carburador de diafragma com válvula rotativa" },
      { label: "Partida", value: "Manual retrátil com sistema Easy Start" },
      { label: "Peso Seco Aproximado", value: "8,2 kg (com excelente balanceamento de haste)" },
      { label: "Acessórios de Série", value: "Lâmina 3 pontas + Carretel nylon + Cinto + Dosador" }
    ],
    paragraphs: [
      "A Brudden K-430 é o carro-chefe da fabricante porque equilibra versatilidade e força bruta para quem precisa manter chácaras, sítios ou áreas de condomínios em ordem sem complicação mecânica.",
      "Seu motor monocilíndrico de 42,7 cc entrega 1,7 HP com resposta imediata de acelerador, garantindo fôlego de sobra para derrubar braquiária alta e vegetação densa tanto no fio de nylon quanto na faca metálica de 3 pontas.",
      "O grande diferencial prático reside na facilidade de operação: o sistema de partida otimizado (Easy Start) reduz drasticamente o esforço no braço logo na primeira puxada a frio da manhã.",
      "Com 8,2 kg de peso seco e coxins de absorção bem dimensionados, ela pede apenas o ajuste correto do cinto ergonômico nos ombros e a mistura rigorosa de óleo 2 tempos na proporção 25:1 para rodar anos com confiabilidade."
    ],
    pros: [
      "Potência equilibrada de 42,7 cc e 1,7 HP para capim alto e uso rural periódico",
      "Sistema de partida leve Easy Start que facilita o acionamento a frio",
      "Kit completo na caixa com lâmina 3 pontas, carretel de nylon, cinto e dosador",
      "Ampla rede de assistência técnica e peças com o respaldo do Grupo Jacto"
    ],
    cons: [
      "Peso de 8,2 kg exige ajuste firme do cinto para jornadas mais longas",
      "Requer atenção rigorosa à proporção de combustível 25:1 com óleo mineral"
    ]
  },
  {
    id: "brudden-bmu-260-g2",
    productId: "multifuncional-rocadeira-motossera-26cc-bmu-260-g2-bruden",
    rank: "2. Multifuncional Brudden BMU-260 G2 (26 cc / 1,0 HP — 4 em 1)",
    shortName: "Brudden Multifuncional BMU-260 G2 (26 cc)",
    category: "Melhor Multifuncional 4 em 1 (Roçadeira + Motopoda + Cerca Viva)",
    score: "9.2",
    badge: "Canivete Suíço 4 em 1 (Bipartida)",
    subtitle: "Solução completa com tubo bipartido para quem quer roçar grama, podar galhos altos com motopoda e aparar cercas vivas usando um único motor de 26 cc.",
    image: "/images/rocadeiras/Multifuncional Roçadeira Motossera 26cc Bmu-260 G2 Bruden.webp",
    thumb: "/images/rocadeiras/thumbs/Multifuncional Roçadeira Motossera 26cc Bmu-260 G2 Bruden-thumb.webp",
    specs: [
      { label: "Cilindrada e Potência", value: "26 cc / 1,0 HP — Motor 2 Tempos Leve" },
      { label: "Funções Inclusas (4 em 1)", value: "Roçadeira (Lâmina + Nylon) + Motopoda + Podador Cerca Viva" },
      { label: "Estrutura do Tubo", value: "Haste Bipartida com luva de engate rápido sem ferramentas" },
      { label: "Peso Total do Kit Completo", value: "13,35 kg (somando todos os 4 implementos na caixa)" },
      { label: "Indicação Principal", value: "Jardinagem completa, pomares, cercas vivas e chácaras" }
    ],
    paragraphs: [
      "Para o proprietário ou jardineiro que precisa de um verdadeiro canivete suíço no galpão, a Brudden BMU-260 G2 unifica quatro ferramentas motorizadas em um único investimento.",
      "Em vez de comprar e dar manutenção em motores separados, seu sistema de tubo bipartido com engate rápido permite alternar em segundos entre o cabeçote de roçadeira (nylon ou lâmina), o sabre de motosserra para poda de galhos altos (motopoda) e a lâmina dupla de aparar cercas vivas.",
      "Além de economizar espaço na garagem, a haste divisível cabe facilmente no porta-malas de qualquer carro de passeio.",
      "Vale alinhar a expectativa técnica: o motor de 26 cc e 1,0 HP foi projetado para jardinagem, podas e capim leve a médio — não tente usá-la para desbastar pasto fechado de braquiária grossa, tarefa que pertence à irmã maior K-430."
    ],
    pros: [
      "Multifuncionalidade real 4 em 1 (roçadeira nylon, faca, motopoda e podador de cerca viva)",
      "Tubo bipartido com engate rápido que facilita o transporte no porta-malas",
      "Economia financeira e de espaço por concentrar 4 máquinas em um só motor",
      "Motor de 26 cc econômico no consumo de gasolina por hora"
    ],
    cons: [
      "Potência de 1,0 HP (26 cc) não é indicada para pasto sujo ou mato muito pesado",
      "Quando acoplada com a haste extensora da motopoda, exige bom apoio nos braços"
    ]
  }
];

// ============================================================================
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA BRUDDEN É BOA?
// ============================================================================
export const RocadeiraBruddenEBoa: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string>("matoAltoK430");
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
    matoAltoK430: {
      title: "Roçada de Chácaras, Sítios, Lotes e Mato Alto (Mais Forte)",
      modelName: "Roçadeira Brudden K-430 (42,7 cc / 1,7 HP)",
      anchor: "#brudden-k430",
      reason:
        "Entrega o torque da categoria 43 cilindradas com partida leve Easy Start, eixo inteiriço robusto e kit completo (lâmina 3 pontas + carretel de nylon) para limpar capim denso sem sofrer.",
      specHighlight: "42,7 cc • 1,7 HP • Partida Easy Start • Kit Completo"
    },
    multifuncionalBmu: {
      title: "Jardinagem Completa: Grama + Poda de Árvores + Cerca Viva (4 em 1)",
      modelName: "Multifuncional Brudden BMU-260 G2 (26 cc / 1,0 HP)",
      anchor: "#brudden-bmu-260-g2",
      reason:
        "Substitui quatro máquinas de uma vez com tubo bipartido de engate rápido: roça o gramado, poda galhos altos no pomar com a motopoda e apara cercas vivas.",
      specHighlight: "26 cc • 1,0 HP • Kit 4 em 1 (Roçadeira + Motopoda + Podador)"
    },
    usoProfissionalExtremo: {
      title: "Empreiteiras Profissionais ou Jornadas Diárias Ininterruptas de 8h+",
      modelName: "Atenção ao Perfil: Compare Brudden vs. Concorrentes Abaixo",
      anchor: "#comparativo-brudden-concorrentes",
      reason:
        "A linha Brudden (K-430 e BMU-260 G2) brilha no uso ocasional e semi-intensivo de propriedades; se a sua equipe bate 8 horas diárias todo dia em pasto bruto, veja nosso comparativo com máquinas industriais abaixo.",
      specHighlight: "Análise de Ciclo de Uso • Brudden vs. Toyama, Vulcan e Husqvarna"
    }
  };

  const currentSim = simProfiles[selectedProfile];

  const faqList = [
    {
      q: "1. Qual a proporção correta de óleo e gasolina para o motor da roçadeira Brudden?",
      a: [
        "Para os motores 2 tempos da Brudden (como a K-430 e a BMU-260 G2), utilizando óleo 2 tempos mineral de qualidade (API TC), a proporção exigida no manual é de 25:1.",
        "Na prática, isso significa misturar exatamente 40 ml de óleo 2 tempos para cada 1 litro de gasolina comum fresca usando o frasco dosador graduado que acompanha a máquina."
      ]
    },
    {
      q: "2. As roçadeiras Brudden vêm com quais acessórios na caixa?",
      a: [
        "Um dos maiores atrativos da Brudden é enviar o pacote completo: na K-430 você recebe cinto de sustentação ergonômico, lâmina metálica de 3 pontas, carretel de fio de nylon, frasco dosador de combustível e kit de chaves.",
        "Já na multifuncional BMU-260 G2, além da lâmina de 3 pontas e do carretel de nylon, a caixa traz o implemento motopoda (sabre e corrente) e o aparador articulado de cerca viva."
      ]
    },
    {
      q: "3. Quem fabrica a roçadeira Brudden e como funciona a garantia?",
      a: [
        "A Brudden Equipamentos foi fundada em 1980 em Pompeia (SP) por Takashi Nishimura e faz parte do Grupo Jacto, um dos maiores grupos de engenharia agrícola do Brasil.",
        "Todos os modelos contam com garantia de fábrica (padrão de 6 meses a 1 ano conforme condições do manual com nota fiscal) atendida pela ampla rede de assistências técnicas autorizadas no país."
      ]
    },
    {
      q: "4. Qual a diferença prática entre a Brudden K-430 e a Multifuncional BMU-260 G2?",
      a: [
        "A diferença está na força bruta e na vocação: a K-430 tem motor maior de 42,7 cc (1,7 HP) e tubo inteiriço rígido dedicado a cortar mato alto, braquiária e limpar terrenos médios.",
        "Já a BMU-260 G2 usa um motor leve de 26 cc (1,0 HP) com haste bipartida pensada para versatilidade 4 em 1 em jardins, pomares e cercas vivas."
      ]
    },
    {
      q: "5. Posso usar qualquer tipo de lâmina na minha roçadeira Brudden?",
      a: [
        "Não: respeite sempre a recomendação de segurança do manual da Brudden e utilize a lâmina original de 3 pontas (furo padrão de 25,4 mm) ou cabeçote de fio de nylon homologado para a cilindrada da máquina.",
        "Jamais instale correntes soltas ou discos pesados em motores de 26 cc para evitar sobrecarga no eixo bipartido e risco de acidentes por contragolpe."
      ]
    },
    {
      q: "6. A roçadeira Brudden é indicada para uso profissional diário?",
      a: [
        "Os modelos K-430 e BMU-260 G2 são dimensionados para uso doméstico rural, manutenção periódica de sítios/chácaras e jardinagem profissional leve a semi-intensiva.",
        "Para empreiteiros que operam 8 horas ininterruptas todos os dias em limpeza rodoviária ou florestal pesada, recomenda-se subir para linhas industriais de uso contínuo."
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
            src="/images/rocadeiras/rocadeira-brudden-e-boa.webp"
            alt="Operador equipado com EPIs completos cortando mato crescido em chácara com roçadeira lateral a gasolina Brudden"
            title="Roçadeira Brudden é Boa? Análise Completa da K-430 e BMU-260 G2"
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
            Raio-X de Oficina • Engenharia Nacional (Grupo Jacto)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Brudden é Boa?{' '}
            <span className="text-[#166534]">Análise Completa e Melhores Modelos</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Avaliamos na bancada as roçadeiras Brudden K-430 (42,7 cc) e Multifuncional BMU-260 G2 (4 em 1), a qualidade do motor com partida Easy Start e o suporte de peças do Grupo Jacto no Brasil.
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
            Escolher uma máquina a gasolina para cuidar da chácara ou do jardim sem cair em marcas importadas sem peças de reposição é uma das maiores preocupações de quem chega na oficina.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Saber se a roçadeira Brudden é boa vai muito além de olhar a potência impressa na caixa: envolve conhecer a tradição de uma fabricante fundada no interior paulista que carrega o respaldo industrial do Grupo Jacto.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Quando você escolhe o modelo compatível com a densidade real do seu mato — veja também nosso ranking geral da{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira para comprar
            </a>
            —, ganha um equipamento com partida macia, kit completo de acessórios e assistência técnica espalhada por todo o país.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, analisamos em detalhes os 2 principais modelos da Brudden disponíveis hoje (a lateral K-430 de 42,7 cc e a Multifuncional 4 em 1 BMU-260 G2), seus pontos fortes, limitações e comparativo direto contra as concorrentes.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: QUAL ROÇADEIRA BRUDDEN SERVE PARA VOCÊ?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: Qual Roçadeira Brudden Escolher?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Selecione o tipo de serviço da sua propriedade para ver a recomendação técnica imediata:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedProfile("matoAltoK430")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "matoAltoK430"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Mato Alto, Chácaras e Sítios (Força 42,7 cc)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("multifuncionalBmu")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "multifuncionalBmu"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🪚 Jardinagem 4 em 1 (Roçada + Motopoda + Cerca Viva)
            </button>

            <button
              type="button"
              onClick={() => setSelectedProfile("usoProfissionalExtremo")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedProfile === "usoProfissionalExtremo"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              ⚖️ Comparar Brudden vs. Toyama, Vulcan e Husqvarna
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
              <span>Ver Análise Completa Abaixo</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            4. VITRINE COMPARATIVA RÁPIDA (OS 2 MODELOS BRUDDEN)
            =================================================================== */}
        <section className="my-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-6 tracking-tight border-l-4 border-[#16A34A] pl-4">
            Comparativo Rápido: Os 2 Principais Modelos de Roçadeira Brudden
          </h2>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-2.5 sm:p-3.5 text-center w-[72px]">Foto</th>
                  <th className="p-2.5 sm:p-3.5">Modelo Brudden</th>
                  <th className="p-2.5 sm:p-3.5 hidden md:table-cell">Indicação Principal</th>
                  <th className="p-2.5 sm:p-3.5 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-2.5 sm:p-3.5 text-center">Oferta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {bruddenReviews.map((item) => {
                  const affiliateUrl = products[item.productId]?.link || "#";
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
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
            5. ANÁLISE DOS PRINCIPAIS MODELOS DE ROÇADEIRA BRUDDEN
            =================================================================== */}
        <div className="mt-14 mb-8">
          <span className="text-[#166534] font-black text-xs uppercase tracking-widest block mb-1">
            Avaliação Individual de Bancada
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
            Análise dos Principais Modelos de Roçadeira Brudden
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">
            A Brudden divide sua linha por vocação operacional: confira o desempenho prático da K-430 para roçada de mato alto e da BMU-260 G2 para manutenção multifuncional 4 em 1:
          </p>
        </div>

        <div className="space-y-16">
          {bruddenReviews.map((review, idx) => (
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

              {/* Banner do Meio entre o 1º e o 2º produto */}
              {idx === 0 && (
                <div className="my-12 flex justify-center">
                  <BunnerDoMeiorocadeira />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ===================================================================
            6. CONHECENDO A BRUDDEN: QUEM FABRICA E QUAL A SUA HISTÓRIA?
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Conhecendo a Brudden: Quem Fabrica e Qual a Sua História?
          </h2>

          <div className="prose prose-lg text-gray-700 max-w-none">
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Conhecer a origem industrial da sua ferramenta é o melhor filtro contra marcas aventureiras que somem do mercado após um ano.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              A Brudden foi fundada em 1980 na cidade de Pompeia, interior de São Paulo, por Takashi Nishimura — seu nome une as palavras Bruder (irmão, em alemão) e Garden (jardim, em inglês), traduzindo a missão de ser parceira no cuidado com o campo.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Integrante do renomado Grupo Jacto, referência mundial em mecanização agrícola, a Brudden desenvolve e homologa seus equipamentos pensando no calor, na poeira e na vegetação fibrosa do Brasil, garantindo padrão de controle de qualidade muito acima das importadoras genéricas.
            </p>
          </div>
        </section>

        {/* ===================================================================
            7. CARACTERÍSTICAS TÉCNICAS QUE DIFERENCIAM AS ROÇADEIRAS BRUDDEN
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Características Técnicas que Diferenciam as Roçadeiras Brudden
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Na bancada da oficina, quatro pilares mecânicos explicam por que a linha Brudden agrada tanto a proprietários de chácaras e sítios:
            </p>
          </div>

          <div className="my-6 flex flex-col items-center">
            <img
              src="/images/rocadeiras/engenharia-motor-rocadeira-brudden.webp"
              alt="Bancada de oficina mostrando motor 2 tempos de roçadeira Brudden com partida Easy Start, carburador de válvula rotativa, conexão bipartida, lâmina 3 pontas, carretel de nylon e sabre de motopoda"
              title="Detalhes construtivos da linha Brudden: motor 2T, Easy Start e acessórios"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <span className="text-xs text-gray-500 italic mt-2 text-center">
              Engenharia prática na bancada: partida retrátil Easy Start, carburador de válvula rotativa e kit completo de corte e poda.
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Wrench size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                1. Motor e Potência Bem Dimensionados
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Os motores 2 tempos monocilíndricos refrigerados a ar da Brudden priorizam torque constante em média rotação: os 42,7 cc (1,7 HP) da K-430 enfrentam mato pesado sem engasgar, enquanto os 26 cc (1,0 HP) da BMU-260 G2 privilegiam leveza nas podas — compare as faixas de motor no nosso guia sobre{' '}
                <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor cilindrada para roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Sparkles size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                2. Partida Easy Start e Válvula Rotativa
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                O sistema Easy Start reduz o esforço físico ao puxar o cordão de arranque, trabalhando em conjunto com o carburador de válvula rotativa que entrega aceleração progressiva e econômica em qualquer inclinação do terreno.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <ShieldAlert size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                3. Ergonomia e Amortecimento de Vibração
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                A integração de coxins de borracha de alta absorção isola a vibração do motor em relação ao tubo e ao guidão, evitando aquela dormência incômoda nas mãos após uma hora de serviço.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl w-fit">
                <Check size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                4. Acessórios Inclusos na Caixa
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Você não precisa gastar dinheiro extra no primeiro dia: a máquina já vem com cinto de sustentação, lâmina de 3 pontas, carretel de nylon, frasco misturador graduado e chaves de manutenção.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. PONTOS FORTES E LIMITAÇÕES + PERFIL DE USUÁRIO
            =================================================================== */}
        <section className="mt-16 pt-12 border-t border-gray-200 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-6">
              Pontos Fortes e Limitações das Roçadeiras Brudden
            </h2>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30">
                <h3 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm sm:text-base uppercase tracking-wide">
                  <Check size={20} className="text-[#16A34A] shrink-0" /> Pontos Fortes da Marca
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#166534] list-disc list-inside leading-relaxed">
                  <li>Respaldo industrial do Grupo Jacto com mais de 40 anos de tradição no Brasil.</li>
                  <li>Partida leve Easy Start e resposta rápida do carburador de válvula rotativa.</li>
                  <li>Pacote completo de fábrica (ou kit 4 em 1 na BMU-260 G2) sem gastos extras.</li>
                  <li>Curva de aprendizado simples e peças fáceis de achar em revendas agrícolas.</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200">
                <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2 text-sm sm:text-base uppercase tracking-wide">
                  <AlertTriangle size={20} className="text-amber-700 shrink-0" /> Limitações Operacionais
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-amber-950 list-disc list-inside leading-relaxed">
                  <li>Não são dimensionadas para empreiteiras que batem 8h diárias em desmatamento pesado.</li>
                  <li>Exigem mistura rigorosa 25:1 (40 ml/L com óleo mineral) para não riscar o cilindro.</li>
                  <li>Manual restringe o uso de facas de 2 pontas (operar apenas com a lâmina 3 pontas ou nylon).</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Perfil de usuário: Quem deve comprar vs Para quem não é indicada */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-6">
              Perfil de Usuário: A Roçadeira Brudden é para Você?
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-[#166534] mb-3">
                  👍 Quem Deve Comprar uma Brudden?
                </h3>
                <p className="mb-0 text-sm text-gray-700 leading-relaxed">
                  Proprietários de chácaras, sítios, ranchos e residências com terrenos amplos que buscam autonomia para limpar o mato, podar árvores frutíferas e cuidar de cercas vivas com uma máquina confiável, de partida leve e garantia nacional real.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-red-800 mb-3">
                  ✋ Para Quem Não é Indicada?
                </h3>
                <p className="mb-0 text-sm text-gray-700 leading-relaxed">
                  Empreiteiros de limpeza pública ou prestadores que operam 8 a 10 horas ininterruptas todos os dias da semana sob sol forte em pastagens brutas — para esse regime industrial extremo, linhas florestais pesadas (como Husqvarna 143RS ou Stihl FS 220) são mais indicadas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. COMPARATIVO: BRUDDEN VS. CONCORRENTES + REPUTAÇÃO + ASSISTÊNCIA
            =================================================================== */}
        <section id="comparativo-brudden-concorrentes" className="scroll-mt-24 mt-16 pt-12 border-t border-gray-200 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Comparativo Direto: Brudden vs. Toyama, Vulcan e Husqvarna
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none mb-6">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                Para entender onde a Brudden se destaca frente às rivais que também testamos na oficina — veja nossas análises sobre se a{' '}
                <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Toyama é boa
                </a>{' '}
                (incluindo o review específico da{' '}
                <a href="/rocadeira-toyama-tbc43h-e-boa" className="text-[#166534] font-semibold hover:underline">
                  Toyama TBC43H de 42,7cc
                </a>
                ) e se a{' '}
                <a href="/rocadeira-vulcan-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Vulcan é boa
                </a>{' '}
                ou se a{' '}
                <a href="/rocadeira-tekna-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Tekna é boa
                </a>{' '}
                e se a{' '}
                <a href="/rocadeira-branco-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Branco é boa
                </a>
                —, compare o posicionamento técnico de cada marca na tabela abaixo:
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Marca / Modelo 43cc</th>
                    <th className="p-3.5 text-[#4ade80]">Principal Diferencial Técnico</th>
                    <th className="p-3.5">Perfil de Uso Ideal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="bg-green-50/40">
                    <td className="p-3.5 font-bold text-gray-900">Brudden K-430 / BMU-260 G2</td>
                    <td className="p-3.5 font-semibold text-[#166534]">Respaldo Grupo Jacto + Easy Start + Válvula rotativa (e opção 4 em 1)</td>
                    <td className="p-3.5 text-gray-700">Chácaras, sítios, condomínios e jardinagem multifuncional</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-gray-900">Toyama TBC43H / TBC43X</td>
                    <td className="p-3.5 text-gray-700">Catálogo amplo dividido em séries (H ocasional e X frequente)</td>
                    <td className="p-3.5 text-gray-700">Manutenção rural periódica a semi-intensiva</td>
                  </tr>
                  <tr className="bg-gray-50/60">
                    <td className="p-3.5 font-bold text-gray-900">Vulcan Trent VR430S / VR520H</td>
                    <td className="p-3.5 text-gray-700">Preço de entrada agressivo e alta potência declarada na 52cc (2,5 HP)</td>
                    <td className="p-3.5 text-gray-700">Quem busca máximo custo-benefício inicial no campo</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-gray-900">Husqvarna 143RS / 131R</td>
                    <td className="p-3.5 text-gray-700">Engenharia sueca/japonesa Zenoah para durabilidade extrema</td>
                    <td className="p-3.5 text-gray-700">Uso profissional intensivo diário (8h+)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Reputação e Assistência Técnica */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="font-bold text-gray-900 text-lg">
                A Reputação da Marca: O Que Dizem os Donos?
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Donos de chácaras e sítios elogiam muito a partida leve e a força da K-430, enquanto as poucas queixas no Reclame Aqui concentram-se em dificuldade de partida após meses parada com gasolina velha — problema que você evita facilmente sabendo{' '}
                <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como limpar o carburador da roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="font-bold text-gray-900 text-lg">
                Assistência Técnica e Reposição de Peças
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Por fazer parte do Grupo Jacto, a Brudden conta com centenas de postos autorizados no Brasil, além de ampla oferta online de filtros, carretéis, cabos, kits de cilindro e engates para a linha K-430 e BMU-260 G2.
              </p>
            </div>
          </div>

          {/* Dicas de segurança e manutenção */}
          <div className="bg-[#F0FDF4] p-6 sm:p-8 rounded-2xl border border-[#16A34A]/30">
            <h3 className="text-xl font-bold text-[#166534] mb-3">
              Dicas de Segurança e Manutenção para Sua Roçadeira Brudden
            </h3>
            <p className="mb-4 text-sm sm:text-base text-gray-800 leading-relaxed">
              Nunca opere sem o kit completo de EPIs (viseira, óculos, abafador, luvas, perneiras e bota) seguindo o protocolo de{' '}
              <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como evitar acidentes com roçadeira
              </a>{' '}
              e prepare sempre a mistura 25:1 no dosador conforme nosso guia de{' '}
              <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como temperar a gasolina da roçadeira
              </a>
              .
            </p>
            <p className="mb-0 text-sm sm:text-base text-gray-800 leading-relaxed">
              A cada 20 a 25 horas de trabalho, limpe a espuma do filtro de ar e reponha de 5g a 10g da{' '}
              <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                melhor graxa para roçadeira
              </a>{' '}
              na caixa de transmissão angular (e lubrifique a corrente da motopoda na BMU-260 G2 antes de cada poda).
            </p>
          </div>
        </section>

        {/* ===================================================================
            10. BANNER DE CROSS-SELL (INSUMOS ESSENCIAIS PARA A BRUDDEN)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Insumos de Manutenção Preventiva
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit Brudden para Rodar Sem Paradas
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens indispensáveis para proteger o motor 2 tempos, a transmissão e manter o corte em alta performance:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Kit Misturador + Óleo 2T */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Mistura 25:1 / 50:1 Precisa
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/kit-oleo-2t-cross.webp"
                    alt="Kit Misturador Graduado e Óleo 2 Tempos"
                    title="Kit Misturador de Combustível + Óleo 2T para Brudden"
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
                  Garante a lubrificação exata dos motores Brudden K-430 e BMU-260 G2 sem risco de carbonização ou travamento.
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

            {/* Card 2: Graxa de Lítio Husqvarna 80g */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Ponteira e Engate Bipartido
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Graxa Litio Husqvarna 80gr-thumb.webp"
                    alt="Bisnaga de Graxa de Lítio 80g com Bico Dosador"
                    title="Graxa de Lítio para Ponteira e Engrenagens Brudden"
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
                  Suporta até 150 °C e lubrifica tanto a ponteira da K-430 quanto as engrenagens dos implementos da BMU-260 G2.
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

            {/* Card 3: Fio de Nylon Quadrado 2,7mm 20m */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Corte Limpo 2,7 mm
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Fio de Nylon Quadrado 2,70mm 15 M VULCAN-thumb.webp"
                    alt="Fio de Nylon Quadrado 2,70mm para Roçadeira"
                    title="Fio de Nylon Quadrado 2,70mm para Carretel Brudden"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Fio de Nylon Quadrado 2,70mm
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Bitola ideal para recarregar o carretel da Brudden K-430 e fatiar grama grossa rente a muros e calçadas.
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
          </div>
        </section>

        {/* ===================================================================
            11. PERGUNTAS FREQUENTES SOBRE A ROÇADEIRA BRUDDEN
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre a Roçadeira Brudden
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
            12. CONCLUSÃO (BOX ESCURO NOBRE) + DICA DE OFICINA + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Afinal, a Roçadeira Brudden é uma Boa Escolha?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Sim, a roçadeira Brudden é uma excelente escolha para quem prioriza confiabilidade mecânica nacional, partida leve Easy Start e a segurança pós-venda de uma empresa do Grupo Jacto.
              </p>
              <p className="mb-4 leading-relaxed">
                Se o seu foco é cortar mato alto e limpar chácaras ou sítios com fôlego de sobra, a Brudden K-430 (42,7 cc e 1,7 HP) entrega o melhor custo-benefício; já se você quer resolver gramado, poda de árvores altas e cercas vivas com uma única máquina fácil de transportar no carro, a Multifuncional BMU-260 G2 (4 em 1) é imbatível.
              </p>
              <p className="mb-0 leading-relaxed">
                Respeite a mistura 25:1 no dosador, mantenha a transmissão lubrificada e aproveite toda a durabilidade da sua Brudden no campo!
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
              Segredo de Oficina do Carlos Henrique: Cuidado com o Reservatório da Motopoda na BMU-260 G2
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Quem compra a Multifuncional Brudden BMU-260 G2 muitas vezes lembra de colocar óleo 2 tempos na gasolina do motor, mas esquece que a ponteira da motopoda (mini motosserra) possui um segundo reservatório pequenininho exclusivo para lubrificar a corrente e o sabre.
              </p>
              <p className="mb-0">
                Antes de podar qualquer galho, encha esse reservatório da ponteira com óleo específico para corrente de motosserra (nunca óleo queimado!) e mantenha as estrias da luva bipartida central sempre limpas e levemente engraxadas — assim os 4 implementos da sua Brudden duram anos sem desgaste!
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

export default RocadeiraBruddenEBoa;
