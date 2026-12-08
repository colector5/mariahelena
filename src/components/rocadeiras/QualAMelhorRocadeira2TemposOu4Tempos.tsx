import React, { useState } from 'react';
import { BunnerDoMeiorocadeira } from './BunnerDoMeiorocadeira';
import { ExitIntentPopuprocadeira } from './ExitIntentPopuprocadeira';

// ============================================================================
// ÍCONES SVG INLINE (ZERO PESO DE PACOTE EXTERNO -> TBT = 0ms / PAGESPEED 100)
// ============================================================================
const Check = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const AlertTriangle = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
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

const linkClass = "text-[#166534] font-semibold hover:underline";
const pClass = "mb-5 text-gray-700 leading-relaxed text-base sm:text-lg";
const h2Class = "text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4";

// ============================================================================
// COMPONENTE PRINCIPAL: QUAL A MELHOR ROÇADEIRA 2 TEMPOS OU 4 TEMPOS
// ============================================================================
export const QualAMelhorRocadeira2TemposOu4Tempos: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      q: "Qual a melhor roçadeira para quem é iniciante: 2 tempos ou 4 tempos?",
      a: [
        "Para quem usa a máquina poucas vezes por mês e não quer correr o risco de fundir o pistão por erro de dosagem, a 4 tempos é mais prática porque recebe gasolina comum pura no tanque.",
        "Já quem precisa limpar barrancos inclinados ou busca manutenção mais barata costuma se dar melhor com a 2 tempos, desde que use sempre um frasco dosador graduado para a mistura."
      ]
    },
    {
      q: "Roçadeira 4 tempos pode trabalhar inclinada em barrancos?",
      a: [
        "Motores 4 tempos tradicionais com cárter de óleo têm limite de inclinação especificado no manual; incliná-los demais em barrancos íngremes pode interromper a pesca de óleo e travar o cabeçote.",
        "Apenas motores 4 tempos multiposição (como a linha Honda GX35) ou sistemas híbridos lubrificados por mistura (como a tecnologia Stihl 4-MIX) trabalham em 360 graus sem perder lubrificação."
      ]
    },
    {
      q: "Qual motor dura mais tempo sem precisar de retífica: 2T ou 4T?",
      a: [
        "A durabilidade depende menos do ciclo e mais da disciplina do operador: uma 2 tempos com mistura correta de óleo JASO FC/FD e filtro limpo dura anos, assim como uma 4 tempos com trocas pontuais do óleo do cárter.",
        "Na prática da oficina, motores 2 tempos morrem cedo por falta de óleo na gasolina, enquanto motores 4 tempos quebram por esquecimento da troca do óleo de cárter ou folga excessiva nas válvulas."
      ]
    },
    {
      q: "O que acontece se eu colocar mistura 2T em uma roçadeira 4 tempos ou gasolina pura em uma 2 tempos?",
      a: [
        "Colocar gasolina pura sem óleo em um motor 2 tempos provoca atrito seco imediato e funde o pistão no cilindro em poucos minutos de operação.",
        "Já abastecer gasolina com óleo 2T em uma roçadeira 4 tempos gera fumaça excessiva, carboniza rapidamente as válvulas e encharca a vela de ignição."
      ]
    },
    {
      q: "Qual a diferença entre o motor 4 tempos comum e a tecnologia Stihl 4-MIX?",
      a: [
        "O motor 4 tempos convencional (como Honda GX ou Tekna 4T) usa gasolina pura no tanque e possui cárter separado para o óleo lubrificante.",
        "Já o sistema Stihl 4-MIX opera em ciclo de 4 tempos com válvulas, mas é lubrificado por mistura de gasolina com óleo 2 tempos na proporção 50:1, unindo economia e trabalho em qualquer ângulo sem cárter."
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
            src="/images/rocadeiras/qual-a-melhor-rocadeira-2-tempos-ou-4-tempos.webp"
            alt="Comparativo técnico na bancada entre motor 2 tempos com frasco misturador e motor 4 tempos com reservatório de óleo de cárter"
            title="Qual a Melhor Roçadeira: 2 Tempos ou 4 Tempos?"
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
            Engenharia de Motores • Guia Comparativo 2T vs 4T
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Qual a Melhor Roçadeira:{' '}
            <span className="text-[#166534]">2 Tempos ou 4 Tempos?</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Entenda como funciona cada ciclo mecânico, o custo real de abastecimento e manutenção, os limites em barrancos inclinados e qual motor rende mais para o seu tipo de terreno.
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
          2. CONTEÚDO CENTRALIZADO (max-w-4xl)
          ===================================================================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta de Oficina (Regra: 1 frase por <p>, mb-5, zero negrito em prosa corrida) */}
        <div className="prose prose-lg text-gray-700 max-w-none mb-12">
          <p className="lead text-xl text-gray-800 border-l-4 border-[#16A34A] pl-5 py-1 mb-5">
            Decidir entre um motor de dois estágios e um motor de quatro estágios é a dúvida que mais trava quem vai comprar a primeira máquina a gasolina para cuidar do sítio ou da chácara.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            O rendimento no corte, o peso nos ombros e a conta mensal da oficina mudam completamente conforme a forma como cada bloco queima combustível e lubrifica o pistão sob carga pesada.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Saber qual a melhor roçadeira 2 tempos ou 4 tempos para o seu terreno exige comparar a simplicidade mecânica da mistura óleo-gasolina contra a economia energética e o silêncio dos blocos com cárter separado.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, desmontamos as diferenças reais de torque, consumo, inclinação em morros, peças de desgaste e matriz de escolha por terreno entre modelos avaliados no nosso guia da{' '}
            <a href="/melhor-rocadeira" className={linkClass}>
              melhor roçadeira do mercado brasileiro
            </a>
            .
          </p>
        </div>

        {/* Imagem Principal Visível no Topo do Artigo */}
        <figure className="mb-12 flex flex-col items-center">
          <img
            src="/images/rocadeiras/qual-a-melhor-rocadeira-2-tempos-ou-4-tempos.webp"
            alt="Comparativo técnico na bancada entre motor 2 tempos com frasco misturador e motor 4 tempos com reservatório de óleo de cárter"
            title="Comparativo mecânico entre motor de roçadeira 2 tempos e 4 tempos"
            width={800}
            height={533}
            className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
            loading="eager"
          />
          <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
            À esquerda, a simplicidade compacta do bloco 2T lubrificado na mistura; à direita, o conjunto 4T com cárter independente para óleo lubrificante.
          </figcaption>
        </figure>

        {/* ===================================================================
            SEÇÃO 1: COMO FUNCIONA CADA MOTOR (2T VS 4T)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Como Funciona Cada Motor: Ciclo 2 Tempos vs. Ciclo 4 Tempos
          </h2>

          <p className={pClass}>
            Entender o que acontece dentro do cilindro evita que você compre uma máquina inadequada para o relevo e para a frequência do seu trabalho.
          </p>
          <p className={pClass}>
            Enquanto a arquitetura 2 tempos privilegia explosões rápidas com menos peças móveis, a engenharia 4 tempos prioriza queima limpa, menor vibração acústica e redução no gasto de gasolina.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-6">
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Wrench size={20} className="text-[#16A34A] shrink-0" /> Como Trabalha o Motor 2 Tempos (2T)
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed mb-3">
                No ciclo de 2 tempos, o pistão completa admissão, compressão, explosão e escape em apenas uma volta do virabrequim, entregando aceleração imediata e excelente relação peso-potência.
              </p>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Como não possui válvulas nem comando interno, o bloco é mais compacto e barato de retificar em qualquer oficina rural, mas depende 100% da mistura exata de óleo 2T na gasolina para não travar o pistão.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check size={20} className="text-[#16A34A] shrink-0" /> Como Trabalha o Motor 4 Tempos (4T)
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-3">
                O motor 4 tempos realiza as quatro fases em duas voltas completas do virabrequim usando válvulas de admissão e escape, o que garante queima limpa e economia de combustível de até 30%.
              </p>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Ele conta com um cárter separado para o óleo lubrificante e aceita gasolina pura no tanque, trabalhando com menos fumaça e ruído mais grave, porém exigindo troca pontual de óleo e ajuste periódico das válvulas.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 2: ABASTECIMENTO, PROPORÇÕES E ERROS COMUNS
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Abastecimento: Mistura 2T ou Gasolina Pura?
          </h2>

          <p className={pClass}>
            A rotina antes de puxar o cordão de partida é a diferença prática mais visível entre as duas tecnologias no dia a dia do campo.
          </p>
          <p className={pClass}>
            Em qualquer motorização, use sempre combustível de boa procedência conforme detalhamos em{' '}
            <a href="/qual-a-melhor-gasolina-para-rocadeira" className={linkClass}>
              qual a melhor gasolina para roçadeira
            </a>{' '}
            e jamais deixe sobras no tanque por semanas para evitar gomas no carburador.
          </p>

          <h3 className="text-xl font-bold text-[#166534] pt-2 mb-3">
            O Rigor da Mistura 2 Tempos e os Erros que Fundem o Motor
          </h3>
          <p className={pClass}>
            Diferentes fabricantes (como Stihl, Husqvarna, Toyama e os modelos avaliados no guia se a{' '}
            <a href="/rocadeira-tekna-e-boa" className={linkClass}>
              roçadeira Tekna é boa
            </a>
            ) calibram seus blocos para proporções específicas de 25:1 (40 ml/L), 40:1 (25 ml/L) ou 50:1 (20 ml/L) dependendo do tipo de lubrificante.
          </p>
          <p className={pClass}>
            Use sempre um frasco dosador graduado seguindo a tabela exata de{' '}
            <a href="/como-temperar-gasolina-para-rocadeira" className={linkClass}>
              como temperar gasolina para roçadeira
            </a>{' '}
            e um lubrificante homologado escolhido no comparativo de{' '}
            <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className={linkClass}>
              qual o melhor óleo 2 tempos para roçadeira
            </a>
            , evitando as quatro falhas fatais resumidas abaixo:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Falha na Preparação do Combustível</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Impacto Real no Desempenho e Durabilidade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Falta de óleo 2T (mistura pobre ou gasolina pura)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Atrito seco imediato, superaquecimento extremo e engripamento do pistão em minutos</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Excesso de óleo 2T (mistura rica medida no olho)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Fumaça densa, carbonização dos anéis e vela encharcada com perda de força</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Mistura estagnada por mais de 15 a 30 dias</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Oxidação do etanol e formação de verniz que entope os giclês do carburador</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Uso de óleo 4T automotivo na mistura 2T</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Lubrificante não queima nem se dilui corretamente, travando rolamentos e escapamento</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            BANNER DO MEIO (ROÇADEIRAS)
            =================================================================== */}
        <div className="my-12 flex justify-center">
          <BunnerDoMeiorocadeira />
        </div>

        {/* ===================================================================
            SEÇÃO 3: TABELA COMPARATIVA COMPLETA 2T VS 4T
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Roçadeira 2 Tempos ou 4 Tempos: Tabela Comparativa Lado a Lado
          </h2>

          <p className={pClass}>
            Colocar as duas arquiteturas frente a frente revela onde cada sistema entrega vantagem real de campo — lembrando que sistemas híbridos como a tecnologia 4-MIX combinam válvulas de 4 tempos com lubrificação por mistura 2T.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Parâmetro Técnico</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Roçadeira 2 Tempos (2T)</th>
                  <th className="p-3.5 sm:p-4">Roçadeira 4 Tempos Convencional (4T)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Ciclo de Combustão</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">1 volta do virabrequim por explosão</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">2 voltas do virabrequim por explosão</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Abastecimento no Tanque</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Obrigatório misturar gasolina + óleo 2T</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Gasolina comum pura no tanque</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Sistema de Lubrificação</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Via combustível (sem cárter de óleo)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Reservatório exclusivo no cárter (com vareta)</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Operação em Declives (360°)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Livre em qualquer ângulo ou barranco</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Exige respeitar o limite de inclinação do manual</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Consumo e Emissões</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Maior gasto de gasolina e cheiro de óleo queimado</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Até 30% mais econômica e queima muito mais limpa</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Nível Sonoro e Resposta</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Som agudo mais alto e giro muito rápido no gatilho</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Som mais grave, suave e torque linear constante</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Complexidade de Reparo</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Mecânica simples, peças baratas e retífica rápida</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Possui válvulas, correia/comando e trocas de óleo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 4: PESO, CONSUMO, MANUTENÇÃO E INCLINAÇÃO
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Peso, Consumo e Manutenção: Qual Exige Mais Atenção na Oficina?
          </h2>

          <p className={pClass}>
            Embora o motor 4 tempos possua cabeçote valvulado e cárter, modelos modernos como a Tekna RL400XS-4T e a Honda UMK435T ficam praticamente empatados na balança com máquinas 2T de porte equivalente como a RL430XS.
          </p>
          <p className={pClass}>
            Na jornada longa, o que realmente alivia a fadiga não são 400 gramas de diferença no bloco, mas o ajuste correto do cinto duplo de ombros ensinado no nosso passo a passo de{' '}
            <a href="/como-usar-rocadeira" className={linkClass}>
              como usar roçadeira com postura ergonômica
            </a>
            .
          </p>
          <p className={pClass}>
            No bolso ao longo dos meses, a roçadeira 4T consome menos combustível por hectare porque não queima óleo junto da explosão, enquanto a 2T cobra menos na hora de substituir anéis, juntas ou pistão caso falhe no futuro.
          </p>

          {/* Imagem Contextual 2: Checagem de Óleo 4T na Bancada */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/manutencao-motor-4-tempos-vs-2-tempos-rocadeira.webp"
              alt="Mãos de mecânico com luvas conferindo o nível de óleo na vareta do cárter de uma roçadeira 4 tempos ao lado de vela de ignição e filtro de ar"
              title="Inspeção do nível de óleo de cárter em roçadeira 4 tempos na bancada"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Na roçadeira 4 tempos, a vareta do cárter substitui o dosador de gasolina: conferir o nível antes de ligar evita o desgaste prematuro de válvulas e comando.
            </figcaption>
          </figure>

          <h3 className="text-xl font-bold text-[#166534] pt-2 mb-3">
            Checklist Técnico de Manutenção Preventiva (2T vs. 4T)
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5">Procedimento de Bancada</th>
                  <th className="p-3.5 text-[#4ade80]">Motor 2 Tempos (Pré-mistura)</th>
                  <th className="p-3.5">Motor 4 Tempos (Cárter)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 font-bold text-gray-900">Lubrificação antes do uso</td>
                  <td className="p-3.5 text-gray-700">Dosar óleo 2T na gasolina fresca (25:1 a 50:1)</td>
                  <td className="p-3.5 text-gray-700">Checar nível na vareta e completar óleo SAE 10W-30</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Troca periódica de óleo</td>
                  <td className="p-3.5 text-gray-700">Não aplicável (óleo é queimado no ciclo)</td>
                  <td className="p-3.5 text-gray-700">Troca obrigatória a cada 25–50 horas de operação</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 font-bold text-gray-900">Vela, filtro de ar e escape</td>
                  <td className="p-3.5 text-gray-700">Limpeza frequente contra carbonização do óleo</td>
                  <td className="p-3.5 text-gray-700">Inspeção regular e checagem da folga das válvulas</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 font-bold text-gray-900">Parada superior a 15 dias</td>
                  <td className="p-3.5 text-gray-700">Drenar tanque e secar o carburador funcionando</td>
                  <td className="p-3.5 text-gray-700">Drenar gasolina pura do tanque e esgotar a cuba</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl shadow-sm space-y-2 mt-6">
            <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="text-amber-700 shrink-0" /> A Roçadeira 4 Tempos Pode Trabalhar Inclinada em Barrancos?
            </h3>
            <p className="text-sm sm:text-base text-amber-950 leading-relaxed m-0">
              Enquanto o motor 2 tempos trabalha de cabeça para baixo ou em qualquer ângulo sem perder lubrificação, a roçadeira 4 tempos convencional depende da bomba ou pescador mergulhado no cárter: inclinar além do limite descrito no manual deixa o cabeçote sem óleo. Se você limpa taludes muito íngremes, prefira motores 2T ou sistemas projetados para 360 graus (e compare antes{' '}
              <a href="/qual-a-melhor-rocadeira-costal-ou-lateral" className={linkClass}>
                qual a melhor roçadeira costal ou lateral
              </a>
              ).
            </p>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 5: POTÊNCIA REAL E QUAL ESCOLHER PARA CADA TIPO DE TERRENO
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Qual é Mais Potente e Como Escolher para Cada Tipo de Terreno?
          </h2>

          <p className={pClass}>
            A ideia de que todo motor 2 tempos é mais forte que um 4 tempos ignora a curva de torque: motores 2T respondem mais rápido e giram em rotações mais altas, enquanto os blocos 4T entregam torque constante em rotações médias sem engasgar com facilidade.
          </p>
          <p className={pClass}>
            Por isso, antes de comparar apenas a cilindrada na embalagem, confira também{' '}
            <a href="/qual-a-melhor-cilindrada-para-rocadeira" className={linkClass}>
              qual a melhor cilindrada para roçadeira
            </a>{' '}
            e alinhe a tecnologia do motor ao seu terreno real nos cinco cenários abaixo:
          </p>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                1. Quintal Pequeno e Jardim Residencial Plano
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Para áreas urbanas pequenas e uso esporádico, motores 4T compactos oferecem partida limpa sem cheiro de óleo queimado; se houver tomada ou preferência por silêncio total, modelos elétricos e a bateria reduzem ainda mais a manutenção.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                2. Sítio e Chácara (Gramado + Capim Variado)
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Quem limpa terrenos planos com manutenção frequente aproveita a economia da 4 tempos sem mexer com misturador; já quem enfrenta capoeira e vegetação irregular ganha agilidade e manutenção barata com um bloco 2 tempos de 43 cc (como os que analisamos no guia se a{' '}
                <a href="/rocadeira-toyama-e-boa" className={linkClass}>
                  roçadeira Toyama é boa
                </a>
                ).
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                3. Capim Alto, Braquiária e Mato Denso
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                No mato fechado pesado com lâmina metálica, os motores 2 tempos de 43 cc a 63 cc dominam o mercado brasileiro por entregarem pico rápido de rotação e peças de transmissão robustas com menor custo de reposição.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                4. Terrenos Inclinados, Barrancos e Taludes
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Em ladeiras acentuadas onde a máquina muda de ângulo a cada passo, o motor 2 tempos (ou tecnologias como Stihl 4-MIX e Honda GX35 multiposição) é obrigatório para evitar falta de óleo no cabeçote.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                5. Uso Profissional Diário (Empreitas e Condomínios)
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Equipes que rodam o dia inteiro devem pesar dois fatores locais: a economia diária de gasolina dos modelos 4T/2-MIX contra a facilidade imediata de achar peças de reposição 2T em qualquer oficina da cidade.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 6: TECNOLOGIAS DE MERCADO E ERROS NA COMPRA
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className={h2Class}>
            Exemplos de Tecnologias (2-MIX, GX e 4-MIX) e Erros Comuns na Compra
          </h2>

          <p className={pClass}>
            As principais fabricantes evoluíram além do motor 2T tradicional com soluções que aproximam os dois mundos em eficiência e autonomia.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 my-6">
            <div className="bg-[#F0FDF4] p-5 rounded-2xl border border-[#16A34A]/30">
              <h3 className="font-bold text-[#166534] text-base mb-2">
                Stihl 2-MIX e Stihl 4-MIX
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                A tecnologia 2-MIX reduz desperdício de combustível na exaustão dos motores 2T, enquanto a linha 4-MIX usa ciclo de 4 tempos valvulado com mistura 2T (50:1) para entregar alto torque, menos ruído e lubrificação em 360°.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-[#166534] text-base mb-2">
                Honda GX (4T Puro) e Linha Multimarcas 2T
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                A família Honda 4T dispensa mistura no tanque operando com cárter independente de baixa vibração, enquanto linhas como Toyama e Tekna oferecem ampla oferta de peças 2T e versões 4T com ótimo custo inicial.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
              <ShieldAlert className="text-[#15803d] shrink-0" /> Quatro Armadilhas para Evitar Antes de Fechar a Compra
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
              Não escolha olhando só a cilindrada da caixa: avalie o conjunto completo verificando estes quatro pontos críticos de bancada:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-disc list-inside leading-relaxed">
              <li>Ignorar a rede de oficinas locais para encontrar filtros, juntas, válvulas ou reparos de carburador na sua cidade (se falhar por gasolina parada, saiba <a href="/como-limpar-o-carburador-da-rocadeira" className={linkClass}>como limpar o carburador da roçadeira</a>).</li>
              <li>Comprar uma máquina pesada demais sem conferir o colete de sustentação duplo para jornadas longas.</li>
              <li>Esquecer de incluir o custo do óleo de cárter e ajustes periódicos de válvulas na conta da 4T, ou o gasto mensal com óleo 2T JASO FC/FD na conta da 2T.</li>
              <li>Adaptar lâminas maiores que a capacidade do tubo e da embreagem, forçando rolamentos e eixo cardã.</li>
            </ul>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 7: FAQ (PERGUNTAS FREQUENTES - PRIMEIRO ABERTO POR PADRÃO)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Roçadeira 2T e 4T
          </h2>

          <div className="space-y-4">
            {faqList.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left font-bold text-gray-900 flex justify-between items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <span className="text-base sm:text-lg">{item.q}</span>
                    <span className="text-[#166534] shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-gray-700 text-sm sm:text-base leading-relaxed border-t border-gray-100 bg-gray-50/50 space-y-3">
                      {item.a.map((paragraph, pIdx) => (
                        <p key={pIdx} className="m-0">
                          {paragraph}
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
            SEÇÃO 8: CONCLUSÃO (BOX ESCURO NOBRE COM BARRA VERDE)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Afinal, Qual Escolher Entre Roçadeira 2T ou 4T?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Não existe um vencedor absoluto entre os dois motores: a melhor roçadeira é aquela cujo regime de lubrificação combina com o seu terreno e com a sua disciplina de manutenção.
              </p>
              <p className="mb-4 leading-relaxed">
                Escolha a roçadeira 2 tempos se você precisa enfrentar capim alto denso, barrancos inclinados em qualquer ângulo e quer manutenção simples com peças baratas fáceis de achar no interior; escolha a 4 tempos se você trabalha em áreas planas, busca menor ruído, economia de até 30% de gasolina e quer abastecer combustível puro sem misturar óleo no galão.
              </p>
              <p className="mb-0 leading-relaxed">
                Respeitando a troca pontual do óleo do cárter na 4T ou a dosagem graduada na 2T e drenando o tanque antes de guardar a máquina, ambos os motores entregam anos de trabalho firme no campo!
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. AVATAR CIRCULAR DO AUTOR + SEGREDO DE OFICINA DO CARLOS HENRIQUE
            =================================================================== */}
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
              Segredo de Oficina do Carlos Henrique: Etiqueta de Tanque para Quem Tem Máquinas 2T e 4T no Galpão
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Grande parte dos motores 2 tempos que chegam travados na oficina vem de chácaras onde o proprietário tem um cortador de carrinho 4 tempos (que usa gasolina pura) e uma roçadeira 2 tempos no mesmo galpão.
              </p>
              <p className="mb-0">
                Cole uma etiqueta vermelha bem visível na tampa do tanque e no galão exclusivo da mistura 2T ("SOMENTE MISTURA 2T") e outra etiqueta verde no galão de gasolina pura: essa regra simples evita que um ajudante ou familiar abasteça a roçadeira 2 tempos com gasolina sem óleo por engano e funda o cilindro no primeiro tanque!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          10. EXIT INTENT POPUP (ROÇADEIRAS)
          ===================================================================== */}
      <ExitIntentPopuprocadeira />
    </div>
  );
};

export default QualAMelhorRocadeira2TemposOu4Tempos;
