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
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA TOYAMA TBC43X É BOA?
// ============================================================================
export const RocadeiraToyamaTbc43xEBoa: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<string>("chacaraCondominio");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const tbc43xLink = products["toyama-tbc43x"]?.link || "https://meli.la/1K6kkqk";

  const simScenarios: Record<
    string,
    {
      title: string;
      verdictBadge: string;
      verdictText: string;
      reason: string;
      anchor: string;
      buttonLabel: string;
    }
  > = {
    chacaraCondominio: {
      title: "Chácaras de até 5.000 m², Sítios, Pastagens e Jardineiros de Condomínios",
      verdictBadge: "COMPRA RECOMENDADA • SÉRIE X PROFISSIONAL 42,7 cc",
      verdictText: "Sim! A Toyama TBC43X (42,7 cc / 1,7 HP) é a máquina certeira para o seu perfil.",
      reason:
        "Pertencente à Série X (com tubo reforçado de 28 mm, eixo cardã de aço sólido e amortecimento antivibração superior à linha H), ela encara braquiária, capim-colonião e uso frequente com excelente disponibilidade de peças.",
      anchor: "#ficha-tecnica-tbc43x",
      buttonLabel: "Ver Análise Completa e Oferta da TBC43X"
    },
    pastoPesado52cc: {
      title: "Desbaste Pesado em Grandes Pastagens Acima de 1 Hectare",
      verdictBadge: "SUBA PARA 52 CILINDRADAS • MAIS TORQUE BRUTO",
      verdictText: "Para pasto muito fechado e contínuo, considere a Toyama TBC52X ou Vulcan VR520H.",
      reason:
        "Embora os 42,7 cc da TBC43X deem conta de chácaras e lotes densos, quem enfrenta talhões extensos de colonião lenhoso o dia inteiro ganha produtividade subindo para a faixa de 52 cc.",
      anchor: "#comparativo-concorrentes",
      buttonLabel: "Ver Comparativo TBC43X vs TBC52X e Vulcan"
    },
    quintalPequeno: {
      title: "Quintal Residencial Pequeno ou Usuário que Busca Silêncio e Leveza",
      verdictBadge: "NÃO INDICADA • PREFIRA ELÉTRICA OU A BATERIA",
      verdictText: "Evite motor a combustão de 8,2 kg para jardins residenciais pequenos.",
      reason:
        "A TBC43X exige mistura 25:1 de gasolina e óleo 2T, amaciamento de motor e domínio do guidão bicicleta; para canteiros urbanos pequenos, uma roçadeira elétrica ou a bateria é muito mais prática.",
      anchor: "#quem-nao-deve-comprar",
      buttonLabel: "Ver Quando Não Comprar a TBC43X"
    }
  };

  const currentSim = simScenarios[selectedScenario];

  const faqList = [
    {
      q: "Qual a diferença entre a Toyama TBC43X e a Toyama TBC43H?",
      a: [
        "Ambas compartilham o mesmo motor 2 tempos de 42,7 cc e 1,7 HP, mas a diferença está na estrutura de transmissão e ergonomia: enquanto a TBC43H (Série H) é voltada ao uso ocasional com tubo de 26 mm, a TBC43X (Série X / GII) traz tubo reforçado de 28 mm, sistema antivibração aprimorado e mesa de guidão projetada para jornadas frequentes de jardineiros e sitiantes."
      ]
    },
    {
      q: "Qual a proporção correta de óleo 2 tempos na gasolina para a Toyama TBC43X?",
      a: [
        "De acordo com o manual do fabricante para óleo 2 tempos mineral (API TC), a proporção obrigatória é de 25:1, o que corresponde a 40 ml de óleo para cada 1 litro de gasolina comum.",
        "Se você utilizar óleo semissintético original ToyamaLub FG50 (JASO FC/FD), a proporção indicada na embalagem do lubrificante passa a ser 50:1 (20 ml por litro), reduzindo fumaça e depósitos de carvão."
      ]
    },
    {
      q: "Como deve ser feito o amaciamento do motor da Toyama TBC43X?",
      a: [
        "Durante as primeiras 20 horas de operação (ou nos primeiros 5 a 8 tanques), evite manter o gatilho travado em rotação máxima sem carga por períodos prolongados.",
        "Trabalhe em regime moderado alternando a rotação, utilize rigorosamente a dosagem correta de óleo 2T no misturador e faça pausas de 10 a 15 minutos a cada tanque consumido para o assentamento perfeito dos anéis no cilindro."
      ]
    },
    {
      q: "A Toyama TBC43X aguenta braquiária, capim-colonião e serviço pesado?",
      a: [
        "Sim! Com 42,7 cc, 1,7 HP (1,25 kW) e eixo cardã de aço rígido, quando equipada com a lâmina metálica de 3 pontas ela derruba braquiária fechada, capim-colonião e brotos lenhosos finos com desempenho elogiado até por operadores acostumados com máquinas como a Stihl FS 220."
      ]
    },
    {
      q: "Por que o acelerador da Toyama TBC43X parece rígido nos primeiros usos?",
      a: [
        "A mola de retorno da borboleta do carburador e o cabo de aço novo saem de fábrica com tensão firme de segurança para garantir que o cabeçote pare de girar imediatamente ao soltar o gatilho.",
        "Para operar com máximo conforto sem fadiga nos dedos, recomenda-se lubrificar o conduíte do cabo e trabalhar sempre com luvas de couro ou acolchoadas antivibração."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 com 2026 + Carlos Henrique)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="/images/rocadeiras/rocadeira-toyama-tbc43x-e-boa.webp"
            alt="Operador rural brasileiro com EPIs completos cortando braquiária alta em chácara com roçadeira lateral Toyama TBC43X de 42,7cc"
            title="Roçadeira Toyama TBC43X é Boa? Vale a Pena em 2026"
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
            Review Técnico de Bancada • Série X 42,7 cc (1,7 HP)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Toyama TBC43X é Boa?{' '}
            <span className="text-[#166534]">Vale a Pena em 2026</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Testamos a força do motor de 42,7 cc e 1,7 HP, a estrutura antivibração da Série X, os prós e contras reais relatados por mais de mil compradores e se a Toyama TBC43X compensa para o seu terreno.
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
            Manter um terreno extenso ou realizar a conservação frequente de áreas verdes exige equipamentos que equilibrem potência de corte, estrutura antivibração e autonomia de tanque.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Na bancada da oficina, sabemos que a escolha correta não depende apenas de números no papel, mas de como o virabrequim, a embreagem e o eixo cardã suportam o esforço real sob sol quente.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Analisar se a roçadeira Toyama TBC43X é boa exige entender por que a Série X da marca se tornou uma das líderes de vendas entre proprietários de sítios e jardineiros autônomos — veja também nosso panorama geral sobre se a{' '}
            <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
              roçadeira Toyama é boa em todas as linhas
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, avaliamos os prós e contras reais de campo, a ficha técnica do manual do fabricante, o comparativo com concorrentes diretas e os pontos que você precisa confirmar antes de fechar a compra.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: A TOYAMA TBC43X SERVE PARA O SEU TERRENO?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: A Toyama TBC43X (42,7 cc) é Ideal para Você?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Selecione o perfil do seu terreno e rotina de corte para ver o diagnóstico técnico:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedScenario("chacaraCondominio")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "chacaraCondominio"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🏡 Chácaras até 5.000 m², Pastos e Condomínios
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario("pastoPesado52cc")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "pastoPesado52cc"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌾 Grandes Pastagens Pesadas (+1 Hectare)
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario("quintalPequeno")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "quintalPequeno"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🌿 Quintal Residencial Pequeno (Silêncio / Leveza)
            </button>
          </div>

          <div className="bg-slate-950/70 p-5 sm:p-6 rounded-xl border border-slate-700/80">
            <span className="text-xs font-black uppercase tracking-wider text-[#4ade80] block mb-1">
              {currentSim.verdictBadge} — {currentSim.title}
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white mb-2">
              {currentSim.verdictText}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
              {currentSim.reason}
            </p>
            <a
              href={currentSim.anchor}
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-lg transition-colors"
            >
              <span>{currentSim.buttonLabel}</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* ===================================================================
            4. VITRINE RÁPIDA DE OFERTA (REGRA CRÍTICA MOBILE 3 COLUNAS)
            =================================================================== */}
        <section className="my-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-6 tracking-tight border-l-4 border-[#16A34A] pl-4">
            Resumo Rápido: Toyama TBC43X (42,7 cc / 1,7 HP)
          </h2>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-2.5 sm:p-3.5 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-2.5 sm:p-3.5">Modelo / Opção</th>
                  <th className="p-2.5 sm:p-3.5 hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-2.5 sm:p-3.5 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-2.5 sm:p-3.5 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-2 align-middle text-center">
                    <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] bg-white rounded-lg border border-gray-200 flex items-center justify-center p-0.5 mx-auto">
                      <img
                        src="/images/rocadeiras/thumbs/Roçadeira Gasolina 2 Tempos Tbc43x 43cc Gll Toyama + Lâmina-thumb.webp"
                        alt="Roçadeira Gasolina 2 Tempos TBC43X 43cc GII Toyama + Lâmina"
                        title="Roçadeira Toyama TBC43X 42,7cc 1,7 HP"
                        width={60}
                        height={60}
                        className="max-h-full max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                  </td>
                  <td className="p-2 align-middle">
                    <a
                      href="#ficha-tecnica-tbc43x"
                      className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block"
                    >
                      Toyama TBC43X GII (42,7 cc / 1,7 HP)
                    </a>
                    <div className="text-[11px] text-gray-600 mt-1 md:hidden">
                      Série X Antivibração • 42,7cc • Tubo 28mm • + Lâmina
                    </div>
                    <div className="text-[11px] font-bold text-[#166534] mt-0.5 sm:hidden">
                      Nota: 9.4 / 10
                    </div>
                  </td>
                  <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                    Melhor Equilíbrio Força, Antivibração e Durabilidade (Chácaras até 5.000 m² e Condomínios)
                  </td>
                  <td className="p-2 align-middle text-center hidden sm:table-cell">
                    <span className="bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      9.4 / 10
                    </span>
                  </td>
                  <td className="p-2 align-middle text-center">
                    <a
                      href={tbc43xLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored nofollow"
                      className="bg-[#15803d] hover:bg-[#166534] text-white font-bold no-underline text-xs py-2 px-3 rounded-lg whitespace-nowrap inline-block transition-all sm:py-2.5 sm:px-5 shadow-sm active:scale-95"
                    >
                      Ver Preço
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            5. VISÃO GERAL, PRÓS, CONTRAS E FICHA TÉCNICA DA TOYAMA TBC43X
            =================================================================== */}
        <section
          id="ficha-tecnica-tbc43x"
          className="scroll-mt-24 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm my-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-block bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-black uppercase px-3 py-1 rounded-full">
              Série X Profissional • Mais de 1.000 Avaliações (4.8★)
            </span>
            <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full">
              Nota Técnica: 9.4 / 10
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2 uppercase tracking-tight">
            Ficha Técnica, Prós e Contras da Toyama TBC43X (42,7 cc / 1,7 HP)
          </h2>
          <p className="text-sm sm:text-base text-gray-600 italic mb-6">
            Desempenho de categoria profissional com estrutura antivibração de tubo 28 mm por uma fração do preço das marcas europeias.
          </p>

          <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/rocadeiras/Roçadeira Gasolina 2 Tempos Tbc43x 43cc Gll Toyama + Lâmina.webp"
              alt="Roçadeira a Gasolina 2 Tempos Toyama TBC43X 42,7cc 1,7 HP com Lâmina e Carretel"
              title="Roçadeira Toyama TBC43X 42,7cc 1,7 HP"
              width={500}
              height={500}
              className="max-h-[350px] w-auto object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>

          <div className="prose prose-lg text-gray-700 max-w-none my-6">
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              O principal destaque da Toyama TBC43X reside no seu custo-benefício agressivo dentro da linha profissional da marca: equipada com motor 2 tempos de 42,7 cc e 1,7 HP (1,25 kW), ela entrega força superior aos modelos residenciais de entrada da Husqvarna custando uma fração do valor.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              A prova social no campo é expressiva, acumulando mais de mil avaliações verificadas com média de 4,8 estrelas no Mercado Livre, onde operadores acostumados com a tradicional Stihl FS 220 relatam fôlego de corte surpreendentemente próximo em vegetação pesada.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Com peso operacional de 8,2 kg e reservatório de 1,1 litro, a TBC43X traz de fábrica o sistema de amortecimento antivibração na campana da embreagem e a saia defletora de proteção, entregando ergonomia superior à versão de entrada que analisamos no review sobre se a{' '}
              <a href="/rocadeira-toyama-tbc43h-e-boa" className="text-[#166534] font-semibold hover:underline">
                roçadeira Toyama TBC43H é boa
              </a>
              .
            </p>
          </div>

          {/* Prós e Contras detalhados do rascunho */}
          <div className="grid md:grid-cols-2 gap-4 my-6">
            <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
              <h3 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                <Check size={18} className="text-[#16A34A] shrink-0" /> Prós (Pontos Fortes)
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                <li>Custo-benefício imbatível: motor de 42,7 cc e 1,7 HP com torque para serviços pesados.</li>
                <li>Mais de 1.000 avaliações positivas (nota 4,8) confirmando durabilidade real no campo.</li>
                <li>Tubo reforçado de 28 mm com eixo cardã rígido e sistema antivibração de fábrica.</li>
                <li>Ampla disponibilidade de peças de reposição e assistência técnica em qualquer cidade.</li>
              </ul>
            </div>

            <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
              <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                <AlertTriangle size={18} className="text-red-600 shrink-0" /> Contras (Pontos de Atenção)
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-red-800 list-disc list-inside leading-relaxed">
                <li>Gatilho do acelerador apresenta mola firme no início, pedindo uso de luvas acolchoadas.</li>
                <li>Guidão estilo bicicleta exige ajuste fino de postura e altura do cinto para não cansar.</li>
                <li>Anúncios variam nos brindes inclusos (sempre confirme se lâmina e EPIs acompanham o lote).</li>
              </ul>
            </div>
          </div>

          {/* Ficha Técnica Oficial – Manual do Fabricante */}
          <h3 className="text-xl font-bold text-[#166534] mt-8 mb-3">
            Ficha Técnica Oficial – Manual do Fabricante (Toyama TBC43X)
          </h3>
          <p className="mb-5 text-gray-700 leading-relaxed text-sm sm:text-base">
            Para extrair o potencial máximo desta máquina, observar os parâmetros do manual é indispensável: o motor monocilíndrico refrigerado a ar exige mistura de gasolina comum e óleo 2 tempos mineral na proporção exata de 25:1 (40 ml/L) ou 50:1 com óleo semissintético JASO FC/FD, além de filtro de ar sempre limpo para alcançar a rotação máxima de corte.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm my-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Especificação Técnica</th>
                  <th className="p-3.5 text-[#4ade80]">Parâmetro Oficial Toyama TBC43X</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Modelo e Linha</td>
                  <td className="p-3.5 font-semibold text-gray-800">Toyama TBC43X / TBC43X-GII (Série X Profissional Lateral)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Motorização</td>
                  <td className="p-3.5 font-bold text-[#166534]">Monocilíndrico, 2 Tempos, Refrigerado a Ar</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Cilindrada e Potência Máxima</td>
                  <td className="p-3.5 font-bold text-[#166534]">42,7 cc • 1,7 HP (1,25 kW)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Proporção de Mistura (Gasolina + Óleo 2T)</td>
                  <td className="p-3.5 text-gray-700">25:1 (40 ml/L com óleo mineral) ou 50:1 (20 ml/L com semissintético FG50)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Capacidade do Tanque de Combustível</td>
                  <td className="p-3.5 text-gray-700">1,1 Litro (autonomia média de 50 a 65 minutos por tanque)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Peso Operacional</td>
                  <td className="p-3.5 text-gray-700">8,2 kg (com estrutura antivibração e tubo reforçado de 28 mm)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Transmissão e Guidão</td>
                  <td className="p-3.5 text-gray-700">Eixo cardã de aço sólido • Guidão bipartido tipo bicicleta ergonômico</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Conjunto de Corte e Proteção</td>
                  <td className="p-3.5 text-gray-700">Carretel de nylon + Lâmina metálica (furo 25,4 mm) + Guarda de proteção</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="my-6">
            <AffiliateCard id="toyama-tbc43x" />
          </div>
        </section>

        {/* ===================================================================
            6. BENEFÍCIOS NA PRÁTICA, INDICAÇÃO E QUEM NÃO DEVE COMPRAR
            =================================================================== */}
        <section className="my-14 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Benefícios na Prática, Indicação Ideal e Quem Não Deve Comprar
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                Na operação diária, a TBC43X se destaca ao enfrentar vegetação densa e brotos lenhosos finos com a lâmina metálica, enquanto o uso de fios de nylon mais encorpados (2,4 mm a 2,7 mm) garante acabamento limpo rente a muros, árvores e cercas sem danificar estruturas.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Além disso, a mesa do guidão permite soltar e rebater as manoplas rapidamente, facilitando o transporte no porta-malas ou na caçamba de utilitários compactos.
              </p>
            </div>
          </div>

          <div id="quem-nao-deve-comprar" className="scroll-mt-24 grid md:grid-cols-2 gap-6">
            {/* Para quem é indicada */}
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Para Quem a Toyama TBC43X é Recomendada
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-800 leading-relaxed">
                <li><strong>Proprietários de chácaras de até 5.000 m²:</strong> Ideal para manutenções quinzenais ou mensais em gramados rústicos, pomares e bordas de estradas internas.</li>
                <li><strong>Pequenos produtores rurais:</strong> Excelente para limpeza de piquetes, aceiros de cercas e controle de pragas em pastagens.</li>
                <li><strong>Jardineiros autônomos e zeladores de condomínios:</strong> Entrega confiabilidade mecânica e agilidade em áreas verdes abertas onde a máquina não pode parar.</li>
              </ul>
            </div>

            {/* Quem não deve comprar */}
            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-3">
              <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                <AlertTriangle className="text-amber-700 shrink-0" /> Quem Não Deve Comprar a TBC43X
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
                <li><strong>Donos de quintais residenciais pequenos:</strong> Se você prioriza silêncio absoluto e partida por botão sem mexer com gasolina, veja nosso guia de <a href="/melhor-rocadeira-a-bateria" className="text-[#166534] font-semibold hover:underline">melhor roçadeira a bateria</a> ou o comparativo entre <a href="/rocadeira-eletrica-ou-a-gasolina" className="text-[#166534] font-semibold hover:underline">roçadeira elétrica ou a gasolina</a>.</li>
                <li><strong>Operadores que buscam leveza extrema:</strong> Com 8,2 kg e guidão bicicleta, ela exige ajuste correto do colete duplo e uso de luvas acolchoadas.</li>
                <li><strong>Usuários que não querem gerenciar mistura 2T:</strong> Motores 2 tempos exigem disciplina na proporção de óleo e limpeza periódica do filtro.</li>
              </ul>
            </div>
          </div>

          <div className="my-10 flex justify-center">
            <BunnerDoMeiorocadeira />
          </div>
        </section>

        {/* ===================================================================
            7. DESEMPENHO NO DIA A DIA + CONTEXTO TÉCNICO DA TRANSMISSÃO
            =================================================================== */}
        <section className="my-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Desempenho no Dia a Dia e Contexto Técnico do Motor 42,7 cc
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                Sob estresse real no campo, a TBC43X mostra por que a faixa de 42,7 cilindradas é considerada a zona de ouro das roçadeiras laterais: ela encara braquiária fechada e capim-colonião com partida rápida pela manhã e sem o peso excessivo dos motores florestais acima de 60 cc.
              </p>
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                O segredo relatado pelos operadores mais experientes está no amaciamento inicial: rodar as primeiras 20 horas em regime moderado com a proporção exata de óleo 2 tempos faz os anéis assentarem com perfeição, aumentando a compressão e reduzindo o consumo de combustível a longo prazo.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Diferente de máquinas domésticas de cabo flexível que perdem tração quando a faca encontra touceiras grossas, a TBC43X utiliza um virabrequim forjado acoplado a um eixo cardã de aço sólido dentro do tubo de alumínio, mantendo o giro da lâmina estável mesmo sob carga pesada.
              </p>
            </div>
          </div>

          {/* Imagem Contextual 2: Bancada Técnica */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/contexto-tecnico-motor-toyama-tbc43x.webp"
              alt="Bancada de oficina com motor 2 tempos 42,7cc da roçadeira Toyama TBC43X, tubo de transmissão com eixo cardã de aço, lâmina de 3 pontas, carretel de nylon e frasco dosador"
              title="Arquitetura mecânica do motor 42,7cc e transmissão de eixo sólido da Toyama TBC43X"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Zona de ouro mecânica: bloco de 42,7 cc com campana antivibração, eixo cardã de aço rígido e peças universais fáceis de encontrar em qualquer oficina.
            </figcaption>
          </figure>
        </section>

        {/* ===================================================================
            8. COMPARE COM OUTROS MODELOS (TABELA COMPARATIVA DIRETA)
            =================================================================== */}
        <section id="comparativo-concorrentes" className="scroll-mt-24 my-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Compare a Toyama TBC43X com Outros Modelos Concorrentes
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Avaliar a concorrência direta evita arrependimentos: se você precisa de ainda mais força bruta para grandes pastagens, subir para a faixa de 52 cc da própria Toyama ou conferir se a{' '}
            <a href="/rocadeira-vulcan-e-boa" className="text-[#166534] font-semibold hover:underline">
              roçadeira Vulcan é boa (como a VR520H e VR430S)
            </a>{' '}
            pode fazer sentido.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            Por outro lado, kits multifuncionais genéricos de baixíssimo custo ("8 em 1") costumam sacrificar a resistência das engrenagens e a disponibilidade de peças a longo prazo quando comparados à construção profissional da TBC43X:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Modelo Comparado</th>
                  <th className="p-3.5">Motor / Potência</th>
                  <th className="p-3.5">Diferencial Principal</th>
                  <th className="p-3.5 text-[#4ade80]">Quando Escolher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="bg-green-50/40">
                  <td className="p-3.5 font-bold text-[#166534]">Toyama TBC43X (42,7 cc)</td>
                  <td className="p-3.5 font-semibold text-gray-900">42,7 cc • 1,7 HP</td>
                  <td className="p-3.5 text-gray-700">Série X com tubo 28 mm antivibração e menor consumo de gasolina que 52cc</td>
                  <td className="p-3.5 font-semibold text-[#166534]">Chácaras até 5.000 m², sítios e condomínios (melhor equilíbrio geral)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 font-bold text-gray-900">Toyama TBC52X / TBC52H</td>
                  <td className="p-3.5 text-gray-700">51,6 cc • 2,0 HP</td>
                  <td className="p-3.5 text-gray-700">Cilindrada superior com preço próximo para mato muito fechado</td>
                  <td className="p-3.5 text-gray-700">Quando a prioridade é torque extra em pastagens densas</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 font-bold text-gray-900">Vulcan Trent VR520H</td>
                  <td className="p-3.5 text-gray-700">52 cc • 2,5 HP</td>
                  <td className="p-3.5 text-gray-700">Alta rotação e partida leve Easy Start com excelente reputação rural</td>
                  <td className="p-3.5 text-gray-700">Alternativa direta de 52 cc para quem busca potência máxima na faixa intermediária</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 font-bold text-gray-900">Kits Genéricos Importados ("8 em 1")</td>
                  <td className="p-3.5 text-gray-700">52 cc a 63 cc nominais</td>
                  <td className="p-3.5 text-gray-700">Muitos acessórios pelo menor preço, mas menor padrão metalúrgico</td>
                  <td className="p-3.5 text-gray-700">Apenas uso eventual leve (não suportam o mesmo regime severo da TBC43X)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            9. COMO USAR, MANUTENÇÃO, ERROS COMUNS E PONTOS A CONFIRMAR
            =================================================================== */}
        <section className="my-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Como Usar, Manutenção Preventiva e Erros Comuns a Evitar
            </h2>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Dominar a operação da TBC43X separa quem tem máquina por dez anos de quem funde o cilindro na primeira temporada: prepare sempre combustível fresco seguindo nosso passo a passo de{' '}
              <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como temperar gasolina para roçadeira
              </a>{' '}
              e regule o cinto duplo nos dois ombros para que a ponteira flutue a 10 cm do solo, conforme ensinamos no manual completo de{' '}
              <a href="/como-usar-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como usar roçadeira com segurança e sem cansaço
              </a>
              .
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Na partida a frio, bombeie o bulbo primer, feche o afogador e puxe o cordão com firmeza; assim que o motor der o primeiro sinal de ignição, abra o afogador imediatamente para não encharcar a vela (veja todos os detalhes em{' '}
              <a href="/como-ligar-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como ligar roçadeira a gasolina
              </a>
              ).
            </p>
          </div>

          {/* Grid: 4 Erros Fatais vs 3 Pontos a Confirmar Antes de Comprar */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Wrench size={20} className="shrink-0" /> 4 Erros Comuns que Condenam a Máquina
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <li><strong>1. Gasolina velha parada no tanque:</strong> O etanol da gasolina brasileira degrada em mais de 15 dias e cria goma que entope os giclês (exigindo fazer o procedimento de <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">como limpar o carburador da roçadeira</a>).</li>
                <li><strong>2. Esquecer de engraxar a ponteira:</strong> A cada 20 horas de uso severo, aplique lubrificante pelo bujão lateral da transmissão (veja <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">qual a melhor graxa para roçadeira</a>).</li>
                <li><strong>3. Bater a lâmina em pedras e tocos:</strong> Impactos secos contra obstáculos rígidos podem empenar o eixo cardã e trincar a caixa de engrenagens.</li>
                <li><strong>4. Operar com filtro de ar sujo:</strong> Espuma saturada de poeira sufoca a admissão, eleva o consumo e risca a camisa do cilindro.</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <ShieldAlert size={20} className="text-[#15803d] shrink-0" /> 3 Pontos a Confirmar Antes de Fechar o Pedido
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <li><strong>1. Variação de preço e frete no marketplace:</strong> Os valores oscilam conforme o estoque semanal; confira sempre a oferta atualizada e o prazo de envio para o seu CEP.</li>
                <li><strong>2. Itens inclusos no pacote do vendedor:</strong> A TBC43X acompanha lâmina, carretel e cinto duplo, mas confirme na descrição se o anúncio inclui EPIs (óculos, viseira, luvas e abafador) ou se você precisará adquiri-los à parte.</li>
                <li><strong>3. Ferramentas de corte e óleo 2T para o 1º dia:</strong> Já adicione ao carrinho um frasco de óleo 2 tempos de boa procedência para poder amaciar o motor assim que a caixa chegar.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ===================================================================
            10. BANNER DE CROSS-SELL (ACESSÓRIOS HOMOLOGADOS PARA A TBC43X)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Insumos e Upgrades Recomendados
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit para Amaciar e Proteger a Toyama TBC43X
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens 100% compatíveis com o motor de 42,7 cc e a ponteira rosca esquerda M10 x 1,25 da TBC43X:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1: Óleo 2T Jaso Toyama 500ml */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Lubrificante Oficial 2T
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Óleo Para Motores 2t Jaso Toyama 500ml.webp"
                    alt="Óleo Para Motores 2T Jaso Toyama 500ml"
                    title="Óleo 2 Tempos Original Toyama para TBC43X"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Óleo 2T Jaso Toyama (500ml)
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Indispensável para as primeiras 20 horas de amaciamento do motor de 42,7 cc da TBC43X sem carbonizar a vela.
                </p>
              </div>
              <a
                href={products["oleo-para-motores-2t-jaso-toyama-500ml"]?.link || "https://meli.la/1ufrroe"}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors uppercase tracking-tight"
              >
                <span>Ver Preço</span>
                <ExternalLink size={14} />
              </a>
            </div>

            {/* Card 2: Carretel Toyama Easy Load Automático */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div>
                <span className="inline-block bg-[#F0FDF4] text-[#166534] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16A34A]/30 mb-3">
                  Recarga Rápida M10x1,25
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Carretel Toyama Easy Load Automático para Roçadeira.webp"
                    alt="Carretel Toyama Easy Load Automático para Roçadeira"
                    title="Carretel Easy Load Original Toyama Rosca M10x1,25"
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight">
                  Carretel Toyama Easy Load Automático
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                  Upgrade original da Toyama que permite recarregar fios de nylon de 2,4 mm a 2,7 mm em segundos sem abrir o carretel.
                </p>
              </div>
              <a
                href={products["carretel-toyama-easy-load-automatico-para-rocadeira"]?.link || "https://meli.la/2FiNTvX"}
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
                    title="Graxa para Caixa de Engrenagens da TBC43X"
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
                  Bico aplicador direto para o bujão da ponteira da TBC43X, protegendo coroa e pinhão contra desgaste térmico.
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
            11. PERGUNTAS FREQUENTES SOBRE A TOYAMA TBC43X
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre a Roçadeira Toyama TBC43X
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
              Resumo Final: A Roçadeira Toyama TBC43X Vale a Pena?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                A decisão de investir na Toyama TBC43X resume-se a uma escolha racional de oficina: ela entrega a tração real de um motor de 42,7 cc e 1,7 HP somada ao tubo reforçado de 28 mm com sistema antivibração da Série X e peças fáceis de achar em todo o país.
              </p>
              <p className="mb-4 leading-relaxed">
                Enquanto kits genéricos prometem cilindradas infladas sem pós-venda, a TBC43X mantém chácaras de até 5.000 m², sítios e condomínios sempre em dia sem exigir o investimento triplo de uma máquina europeia.
              </p>
              <p className="mb-0 leading-relaxed">
                Siga rigorosamente a mistura de óleo 2 tempos no amaciamento das primeiras 20 horas, engraxe a ponteira periodicamente e tenha em mãos uma ferramenta robusta que se paga já nas primeiras roçadas!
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
              Segredo de Oficina do Carlos Henrique: Como Amaciar o Gatilho do Acelerador da TBC43X
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Um detalhe prático que vários compradores comentam nos primeiros dias com a TBC43X é sentir o gatilho do acelerador um pouco firme demais na mão direita.
              </p>
              <p className="mb-0">
                Antes da primeira saída para o campo, pingue três gotas de óleo lubrificante fino dentro da capa do cabo de aço do acelerador (junto ao punho e na chegada do carburador) e acione o gatilho dez vezes com o motor desligado: isso elimina o atrito seco do conduíte novo e deixa a resposta do dedo muito mais leve durante toda a roçada!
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

export default RocadeiraToyamaTbc43xEBoa;
