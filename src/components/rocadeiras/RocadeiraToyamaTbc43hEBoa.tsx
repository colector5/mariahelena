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
// COMPONENTE PRINCIPAL DO ARTIGO: ROÇADEIRA TOYAMA TBC43H É BOA?
// ============================================================================
export const RocadeiraToyamaTbc43hEBoa: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<string>("chacaraSitio");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const tbc43hLink = products["toyama-tbc43h"]?.link || "https://meli.la/2svLF82";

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
    chacaraSitio: {
      title: "Chácaras, Sítios e Terrenos Médios (Manutenção Periódica)",
      verdictBadge: "COMPRA RECOMENDADA • CAMPEÃ DE CUSTO-BENEFÍCIO 43cc",
      verdictText: "Sim! A Toyama TBC43H (42,7 cc / 1,7 HP) é a máquina ideal para o seu perfil.",
      reason:
        "Ela entrega a cilindrada curinga de 42,7 cc com carburador de diafragma, tanque generoso de 1,1 a 1,2 L e kit completo (lâmina 3 pontas + carretel de nylon + colete) sem pesar no bolso nem nas costas.",
      anchor: "#visao-geral-tbc43h",
      buttonLabel: "Ver Análise Completa e Oferta da TBC43H"
    },
    inclinadoIrregular: {
      title: "Lotes Irregulares, Pomares e Terrenos com Inclinação Moderada",
      verdictBadge: "ALIMENTAÇÃO ESTÁVEL • CARBURADOR DE DIAFRAGMA",
      verdictText: "Muito indicada! O motor 2T com diafragma não falha em aclives e declives.",
      reason:
        "Graças ao peso seco equilibrado (~7,5 a 8,5 kg) e ao carburador de membrana que bombeia combustível em qualquer ângulo, você limpa ao redor de árvores e ladeiras médias com ótimo controle no guidão bicicleta.",
      anchor: "#terrenos-tbc43h",
      buttonLabel: "Ver Comportamento da TBC43H no Terreno"
    },
    empreita8h: {
      title: "Empreiteiras Profissionais ou Jornadas Diárias Ininterruptas de 8 Horas",
      verdictBadge: "ATENÇÃO À CATEGORIA (LINHA H = USO OCASIONAL/SEMI-PRO)",
      verdictText: "Cuidado: para bater 8 horas seguidas todo dia, prefira a TBC43X-GII ou TBC63.",
      reason:
        "Na nomenclatura da Toyama, a letra H indica uso ocasional e semiprofissional (pedindo pausas de resfriamento entre tanques); se você roça profissionalmente todos os dias, confira nossas dicas de dimensionamento abaixo.",
      anchor: "#como-escolher-43cc",
      buttonLabel: "Ver Critérios de Escolha por Jornada"
    }
  };

  const currentSim = simScenarios[selectedScenario];

  const faqList = [
    {
      q: "O que significa a letra 'H' no modelo Toyama TBC43H?",
      a: [
        "Na codificação técnica da Toyama, a letra 'H' identifica a linha voltada para proprietários rurais, chácaras e uso ocasional ou semiprofissional.",
        "Ela utiliza o mesmo bloco valente de 42,7 cc e 1,7 HP da linha profissional, porém com estrutura mais simples e preço de aquisição reduzido para quem não precisa operar 8 horas seguidas todos os dias."
      ]
    },
    {
      q: "Qual a proporção correta de óleo 2 tempos na gasolina para a Toyama TBC43H?",
      a: [
        "Se você utilizar óleo 2 tempos mineral (API TC), a medida oficial do manual é 25:1 (40 ml de óleo para cada 1 litro de gasolina comum).",
        "Caso utilize óleo semissintético de alta performance (como o ToyamaLub FG50 JASO FC/FD), a proporção recomendada é de 50:1 (20 ml de óleo por litro de gasolina), garantindo menos fumaça e menor carbonização."
      ]
    },
    {
      q: "Quais acessórios já vêm incluídos na caixa da Toyama TBC43H?",
      a: [
        "A TBC43H já sai de fábrica pronta para o trabalho com lâmina metálica de 3 pontas (furo universal de 25,4 mm), cabeçote carretel de fio de nylon (rosca esquerda M10 x 1,25), colete duplo de sustentação, frasco misturador graduado e kit básico de chaves para montagem."
      ]
    },
    {
      q: "A Toyama TBC43H aguenta cortar mato alto e braquiária?",
      a: [
        "Sim! Com 42,7 cilindradas, 1,7 HP (1,25 kW) e rotação de potência máxima em 7.500 RPM, quando equipada com a lâmina de aço de 3 pontas bem afiada, ela derruba capim alto, braquiária e ervas daninhas grossas com facilidade."
      ]
    },
    {
      q: "Como é a garantia e a reposição de peças da Toyama TBC43H no Brasil?",
      a: [
        "A máquina conta com 6 meses de garantia para pessoa física (3 meses legal + 3 meses contratual) e possui uma das maiores disponibilidades de peças do país: qualquer oficina de motores 2 tempos tem carburador, bobina, cordão retrátil, jogo de juntas e ponteira de 26 mm a pronta entrega."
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
            src="/images/rocadeiras/rocadeira-toyama-tbc43h-e-boa.webp"
            alt="Operador rural equipado com EPIs completos cortando mato crescido em chácara com roçadeira lateral Toyama TBC43H de 42,7cc"
            title="Roçadeira Toyama TBC43H é Boa? Análise Técnica de 42,7cc e 1,7 HP"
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
            Review de Bancada • Série H 42,7 cc (1,7 HP)
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Roçadeira Toyama TBC43H é Boa?{' '}
            <span className="text-[#166534]">Análise 2026</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Avaliamos o motor 2 tempos de 42,7 cc e 1,7 HP, o carburador de diafragma em terrenos inclinados, a opinião real dos compradores e se a Toyama TBC43H vale o investimento para sua chácara ou sítio.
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
            Encontrar o equipamento certo para a manutenção de chácaras e terrenos médios costuma ser um dilema para quem precisa de mais força que um aparador doméstico, mas não quer pagar uma fortuna em máquinas florestais.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A dúvida central na hora da compra é saber se uma roçadeira intermediária de 43 cilindradas terá torque suficiente para girar a lâmina de 3 pontas no capim alto sem dar dor de cabeça na oficina.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Entender se a roçadeira Toyama TBC43H é boa passa por analisar onde ela se encaixa no portfólio da fabricante — confira também nosso panorama completo sobre se a{' '}
            <a href="/rocadeira-toyama-e-boa" className="text-[#166534] font-semibold hover:underline">
              roçadeira Toyama é boa em todas as séries (H, X e RT)
            </a>
            .
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, destrinchamos a ficha técnica oficial da TBC43H, sua relação peso-potência, o comportamento em terrenos inclinados e o veredito prático de bancada.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO: A TOYAMA TBC43H SERVE PARA O SEU TERRENO?
            =================================================================== */}
        <div className="my-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-xl border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white m-0">
              Simulador Rápido: A Toyama TBC43H (42,7 cc) é Ideal para Você?
            </h2>
          </div>

          <p className="text-gray-300 text-sm sm:text-base mb-6">
            Selecione o cenário da sua propriedade para ver o diagnóstico imediato:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setSelectedScenario("chacaraSitio")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "chacaraSitio"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🏡 Chácaras, Sítios e Terrenos Médios (Fim de Semana)
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario("inclinadoIrregular")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "inclinadoIrregular"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              ⛰️ Terrenos Irregulares, Pomares e Ladeiras Médias
            </button>

            <button
              type="button"
              onClick={() => setSelectedScenario("empreita8h")}
              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-bold transition-all border ${
                selectedScenario === "empreita8h"
                  ? "bg-[#15803d] text-white border-[#4ade80] shadow-md"
                  : "bg-slate-800/80 text-gray-200 border-slate-600 hover:bg-slate-700"
              }`}
            >
              🚜 Empreita Diária Contínua (8 Horas por Dia)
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
            4. VITRINE RÁPIDA DE OFERTA (TOYAMA TBC43H)
            =================================================================== */}
        <section className="my-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-6 tracking-tight border-l-4 border-[#16A34A] pl-4">
            Resumo Rápido: Roçadeira Toyama TBC43H (42,7 cc / 1,7 HP)
          </h2>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-2.5 sm:p-3.5 text-center w-[72px]">Foto</th>
                  <th className="p-2.5 sm:p-3.5">Equipamento</th>
                  <th className="p-2.5 sm:p-3.5 hidden md:table-cell">Indicação Principal</th>
                  <th className="p-2.5 sm:p-3.5 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-2.5 sm:p-3.5 text-center">Oferta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                <tr className="hover:bg-gray-50 transition-colors">
                  <td className="p-2 align-middle text-center">
                    <div className="w-[60px] h-[60px] bg-white rounded-lg border border-gray-100 flex items-center justify-center p-1 mx-auto">
                      <img
                        src="/images/rocadeiras/thumbs/Roçadeira Jardinagem Lateral A Gasolina Toyama TBC43H-thumb.webp"
                        alt="Roçadeira Jardinagem Lateral a Gasolina Toyama TBC43H"
                        width={60}
                        height={60}
                        className="max-h-full max-w-full object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                  </td>
                  <td className="p-2 align-middle">
                    <a
                      href="#visao-geral-tbc43h"
                      className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block"
                    >
                      Toyama TBC43H Lateral (42,7 cc / 1,7 HP)
                    </a>
                    <div className="text-[11px] text-gray-600 mt-1 md:hidden">
                      Motor 42,7cc • 1,7 HP • Tanque 1,2L • Kit Completo
                    </div>
                    <div className="text-[11px] font-bold text-[#166534] mt-0.5 sm:hidden">
                      Nota: 9.2 / 10
                    </div>
                  </td>
                  <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                    Melhor Custo-Benefício 43cc para Chácaras, Sítios e Uso Periódico
                  </td>
                  <td className="p-2 align-middle text-center hidden sm:table-cell">
                    <span className="bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      9.2 / 10
                    </span>
                  </td>
                  <td className="p-2 align-middle text-center">
                    <a
                      href={tbc43hLink}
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
            5. VISÃO GERAL RÁPIDA — ROÇADEIRA TOYAMA TBC43H + TABELA TÉCNICA
            =================================================================== */}
        <section
          id="visao-geral-tbc43h"
          className="scroll-mt-24 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm my-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-block bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-black uppercase px-3 py-1 rounded-full">
              Campeã de Vendas 42,7 cc (Linha H)
            </span>
            <span className="text-xs font-bold text-[#166534] bg-green-50 px-3 py-1 rounded-full">
              Nota Técnica: 9.2 / 10
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-2 uppercase tracking-tight">
            Visão Geral Rápida — Roçadeira Toyama TBC43H (42,7 cc / 1,7 HP)
          </h2>
          <p className="text-sm sm:text-base text-gray-600 italic mb-6">
            Equilíbrio certeiro entre a força do motor de 42,7 cc e um preço acessível para quem quer limpar o sítio ou a chácara sem gastar uma fortuna.
          </p>

          <div className="my-6 flex justify-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <img
              src="/images/rocadeiras/Roçadeira Jardinagem Lateral A Gasolina Toyama TBC43H.webp"
              alt="Roçadeira Jardinagem Lateral a Gasolina Toyama TBC43H 42,7cc 1,7 HP"
              title="Roçadeira Toyama TBC43H 42,7cc 1,7 HP"
              width={500}
              height={500}
              className="max-h-[350px] w-auto object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>

          <div className="prose prose-lg text-gray-700 max-w-none my-6">
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Para quem busca eficiência imediata na limpeza do terreno preservando o orçamento, a Toyama TBC43H entrega um dos conjuntos mais equilibrados da categoria de média cilindrada.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Equipada com um motor 2 tempos de 42,7 cc e 1,7 HP (1,25 kW), ela oferece a robustez necessária para roçadas em sítios, chácaras e lotes urbanos onde a vegetação já ficou densa demais para aparadores pequenos.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              O grande diferencial do projeto está na relação peso-potência: com cerca de 7,5 kg na estrutura seca e suporte com amortecimento antivibração, o operador consegue manter o ritmo de varredura com menos desgaste nos braços.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Além disso, o pacote já sai de fábrica pronto para o uso, incluindo lâmina de aço de 3 pontas, carretel de fio de nylon, colete ergonômico e jogo básico de ferramentas.
            </p>
          </div>

          {/* Tabela Técnica Oficial */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm my-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Especificação Técnica</th>
                  <th className="p-3.5 text-[#4ade80]">Detalhes do Equipamento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Identificação do Modelo</td>
                  <td className="p-3.5 font-semibold text-gray-800">Toyama TBC43H (Série H Lateral)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Ciclo do Motor e Alimentação</td>
                  <td className="p-3.5 font-bold text-[#166534]">2 Tempos Monocilíndrico (Gasolina + Óleo 2T) • Carburador Diafragma</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Cilindrada e Força do Motor</td>
                  <td className="p-3.5 font-bold text-[#166534]">42,7 cc • 1,25 kW / 1,7 HP</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Giro de Potência / Rotação Livre</td>
                  <td className="p-3.5 text-gray-700">7.500 RPM (potência máxima) / até 11.000–12.000 RPM em vazio</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Massa do Equipamento</td>
                  <td className="p-3.5 text-gray-700">7,5 kg (peso seco estrutura) / ~8,5 a 8,8 kg (operacional completa)</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Capacidade do Reservatório</td>
                  <td className="p-3.5 text-gray-700">1,1 a 1,2 Litro (autonomia superior a 1 hora por tanque)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Padrão da Ponteira de Corte</td>
                  <td className="p-3.5 text-gray-700">Furo de lâmina universal 25,4 mm (1") • Rosca esquerda M10 x 1,25</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Acessórios de Série</td>
                  <td className="p-3.5 text-gray-700">Lâmina de 3 pontas, carretel de nylon, colete duplo e kit ferramentas</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">Aplicação e Garantia</td>
                  <td className="p-3.5 text-gray-700">Manutenção residencial, chácaras e terrenos médios • 6 meses</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Prós e Contras */}
          <div className="grid md:grid-cols-2 gap-4 my-6">
            <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
              <h4 className="font-bold text-[#166534] mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                <Check size={18} className="text-[#16A34A] shrink-0" /> Pontos Fortes (Prós)
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-800 list-disc list-inside leading-relaxed">
                <li>Cilindrada curinga de 42,7 cc com excelente equilíbrio entre torque e peso.</li>
                <li>Carburador de diafragma que mantém funcionamento estável em terrenos inclinados.</li>
                <li>Tanque amplo de 1,2 L e kit completo pronto para usar (faca 3 pontas + nylon).</li>
                <li>Peças de reposição extremamente baratas e disponíveis em todo o Brasil.</li>
              </ul>
            </div>

            <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
              <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                <AlertTriangle size={18} className="text-red-600 shrink-0" /> Pontos de Atenção (Contras)
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-red-800 list-disc list-inside leading-relaxed">
                <li>Pertence à Série H (pede pausas de resfriamento; não é para uso industrial de 8h+).</li>
                <li>Absorção de vibração é mais simples que a da irmã mais cara <a href="/rocadeira-toyama-tbc43x-e-boa" className="text-red-900 font-semibold underline hover:text-red-950">Toyama TBC43X-GII</a>.</li>
                <li>Exige precisão no preparo da mistura de óleo 2 tempos no dosador.</li>
              </ul>
            </div>
          </div>

          <div className="my-6">
            <AffiliateCard id="toyama-tbc43h" />
          </div>
        </section>

        {/* ===================================================================
            6. POTÊNCIA DE 42CC NO BOLSO + O QUE QUEM COMPROU ESTÁ DIZENDO
            =================================================================== */}
        <section className="my-14 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Toyama TBC43H: Potência de 42,7cc no Bolso de Quem Trabalha no Campo
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                A Toyama TBC43H conquistou lugar fixo nos galpões de sítios brasileiros porque preenche a lacuna exata entre os aparadores fracos de jardim e as máquinas profissionais de mais de dois mil reais.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Seus 1,7 HP entregam torque suficiente para manter a lâmina metálica cortando firme em capim-braquiária e touceiras médias sem consumir o volume alto de gasolina de um motor de 52 cc ou 63 cc — compare caso você precise de uma máquina maior nos nossos reviews se a{' '}
                <a href="/rocadeira-toyama-rt52l-e-boa" className="text-[#166534] font-semibold hover:underline">
                  Toyama RT52L (52cc) é boa
                </a>{' '}
                e se a{' '}
                <a href="/rocadeira-toyama-tbc63-e-boa" className="text-[#166534] font-semibold hover:underline">
                  Toyama TBC63 (63,3cc) é boa
                </a>
                .
              </p>
            </div>
          </div>

          {/* O que quem comprou está dizendo */}
          <div className="bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] mb-4 border-l-4 border-[#16A34A] pl-4">
              O Que Quem Comprou Está Dizendo sobre a Toyama TBC43H?
            </h3>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-4 text-gray-700 leading-relaxed text-base sm:text-lg">
                Ao analisar as avaliações de proprietários reais que colocaram a TBC43H no batente, três elogios se repetem constantemente: a valentia do motor de 42,7 cc em terrenos sujos, a facilidade de montagem inicial e a rapidez com que ela sobe de giro para atingir a rotação ideal de corte.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Os compradores também confirmam que, respeitando o amaciamento dos primeiros tanques e caprichando na mistura com um bom lubrificante — veja nosso guia de{' '}
                <a href="/qual-o-melhor-oleo-para-rocadeira-toyama" className="text-[#166534] font-semibold hover:underline">
                  qual o melhor óleo para roçadeira Toyama
                </a>
                —, o conjunto mecânico roda temporadas inteiras sem exigir visitas à oficina.
              </p>
            </div>
          </div>

          <div className="my-10 flex justify-center">
            <BunnerDoMeiorocadeira />
          </div>
        </section>

        {/* ===================================================================
            7. O QUE SABER PARA ESCOLHER + POSSO USAR EM QUALQUER TERRENO?
            =================================================================== */}
        <section id="como-escolher-43cc" className="scroll-mt-24 my-14 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              O Que Você Precisa Saber para Escolher a Melhor Roçadeira a Gasolina
            </h2>
            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                Para não comprar uma máquina subdimensionada nem carregar peso extra sem necessidade, avalie sempre a relação entre cilindrada e área: motores entre 40 cc e 45 cc (como os 42,7 cc da TBC43H e da rival nacional que avaliamos no teste se a{' '}
                <a href="/rocadeira-brudden-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Brudden é boa
                </a>
                ) são o padrão de ouro para chácaras de até 10.000 m² — veja a tabela completa em{' '}
                <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor cilindrada para roçadeira
                </a>
                .
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Considere também o regime de operação: máquinas semiprofissionais da Série H foram projetadas para uso regular com intervalos de 10 a 15 minutos de descanso a cada tanque consumido, garantindo que a bobina, os retentores e o cilindro trabalhem sempre dentro da temperatura segura.
              </p>
            </div>
          </div>

          <div className="my-6 flex flex-col items-center">
            <img
              src="/images/rocadeiras/kit-motor-rocadeira-toyama-tbc43h.webp"
              alt="Bancada de oficina com motor 42,7cc da roçadeira Toyama TBC43H, carburador de diafragma, tanque translúcido de 1,2L, haste de alumínio, lâmina 3 pontas, carretel de nylon e colete duplo"
              title="Conjunto mecânico e acessórios de série da Toyama TBC43H na bancada"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <span className="text-xs text-gray-500 italic mt-2 text-center">
              Pronta para o campo: bloco 42,7 cc com carburador de diafragma, tanque de 1,2 L, faca 3 pontas, carretel de nylon e colete duplo.
            </span>
          </div>

          {/* Posso usar em qualquer terreno? */}
          <div id="terrenos-tbc43h" className="scroll-mt-24 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3">
              Posso Usar a Roçadeira Toyama TBC43H em Qualquer Terreno?
            </h2>

            <div className="prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
                Graças ao seu carburador de membrana (diafragma), a TBC43H bombeia a mistura de combustível em qualquer inclinação, não falhando em ladeiras onde motores antigos de boia afogariam.
              </p>
              <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
                Porém, para trabalhar com máxima segurança e proteger a transmissão em cada tipo de solo, siga estas três diretrizes técnicas de campo:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                  <Wrench size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">
                  1. Ladeiras e Terrenos Irregulares
                </h3>
                <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Trabalhe sempre com o colete duplo bem firme nos ombros e corte em faixas horizontais acompanhando o nível do morro (se o terreno for 100% formado por barrancos íngremes, compare antes em{' '}
                  <a href="/qual-a-melhor-rocadeira-costal-ou-lateral" className="text-[#166534] font-semibold hover:underline">
                    qual a melhor roçadeira costal ou lateral
                  </a>
                  ).
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                  <Sparkles size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">
                  2. Mato Aberto vs. Áreas com Pedras
                </h3>
                <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Use a lâmina metálica de 3 pontas para fatiar capim alto e braquiária em terreno limpo; já ao redor de pedras, muros e cercas, troque para o carretel de nylon (veja{' '}
                  <a href="/como-trocar-a-lamina-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                    como trocar a lâmina da roçadeira
                  </a>
                  ) para evitar o ricochete do aço.
                </p>
              </div>

              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                  <ShieldAlert size={20} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">
                  3. EPI Completo Obrigatório (NR 6)
                </h3>
                <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Nunca ligue a TBC43H sem viseira facial, óculos de proteção, abafador auricular, perneiras e botina fechada — siga o checklist completo do nosso guia de{' '}
                  <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                    como evitar acidentes com roçadeira
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. BANNER DE CROSS-SELL (ACESSÓRIOS HOMOLOGADOS PARA A TBC43H)
            =================================================================== */}
        <section className="mt-16 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[#166534] font-black text-xs uppercase tracking-wider block mb-1">
              Manutenção e Upgrades Compatíveis
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Complete Seu Kit para a Toyama TBC43H Durar o Dobro
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Três itens 100% compatíveis com o motor de 42,7 cc e a ponteira rosca M10 x 1,25 da TBC43H:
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
                    title="Óleo 2 Tempos Original Toyama para TBC43H"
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
                  Formulação original JASO FC para manter o pistão de 42,7 cc da TBC43H lubrificado e sem crostas de carvão.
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
                  Recarga Sem Desmontar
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
                  Substitui o carretel básico da TBC43H com encaixe direto M10 x 1,25 e sistema de enrolar o fio sem abrir a tampa.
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
                  Engraxe da Ponteira (25h)
                </span>
                <div className="w-[120px] h-[120px] mx-auto mb-3 flex items-center justify-center">
                  <img
                    src="/images/rocadeiras/thumbs/Graxa 80g Stihl A Melhor - Lubrificação-thumb.webp"
                    alt="Bisnaga de Graxa 80g para Caixa de Transmissão de Roçadeira"
                    title="Graxa para Caixa de Engrenagens da TBC43H"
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
                  Garante que a coroa e o pinhão da ponteira da TBC43H trabalhem frios e silenciosos a 7.500+ RPM.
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
            9. PERGUNTAS FREQUENTES SOBRE A TOYAMA TBC43H
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre a Roçadeira Toyama TBC43H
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
            10. CONCLUSÃO (BOX ESCURO NOBRE) + DICA DE OFICINA + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: A Roçadeira Toyama TBC43H Vale a Pena?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                O veredito de oficina é direto: sim, a Toyama TBC43H vale muito a pena para proprietários de sítios, chácaras e terrenos médios que querem a valentia de um motor de 42,7 cc e 1,7 HP sem pagar os preços altos das linhas profissionais intensivas.
              </p>
              <p className="mb-4 leading-relaxed">
                Ancorada por um carburador de diafragma que não falha em terrenos inclinados, tanque de 1,2 litro, peso enxuto e um kit completo pronto para cortar no nylon ou na lâmina de 3 pontas, ela entrega produtividade real com manutenção barata.
              </p>
              <p className="mb-0 leading-relaxed">
                Respeite a dosagem correta do combustível 2 tempos, mantenha o filtro de ar limpo e tenha uma parceira forte para cuidar da sua propriedade por muitas temporadas!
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
              Segredo de Oficina do Carlos Henrique: Como Evitar que a TBC43H Dê Tranco para Ligar Depois das Férias
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Como a TBC43H é a campeã das chácaras de final de semana, o maior inimigo dela não é o mato grosso, mas ficar guardada 20 ou 30 dias com restos de gasolina parada dentro do carburador de diafragma.
              </p>
              <p className="mb-0">
                Ao terminar a roçada de domingo, devolva a sobra do tanque para o galão, aperte o bulbo primer duas vezes e dê a partida deixando o motor funcionar em marcha lenta até consumir a última gota da cuba e apagar sozinho: com a membrana seca, da próxima vez que você chegar na chácara ela vai pegar na segunda puxada!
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

export default RocadeiraToyamaTbc43hEBoa;
