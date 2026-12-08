import React, { useState } from 'react';
import { BunnerDoMeiooleo2tempos } from './BunnerDoMeiooleo2tempos';
import { ExitIntentPopupoleo2tempos } from './ExitIntentPopupoleo2tempos';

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

// ============================================================================
// COMPONENTE PRINCIPAL DO GUIA: QUAL A MELHOR GASOLINA PARA ROÇADEIRA
// ============================================================================
export const QualAMelhorGasolinaParaRocadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      q: "Qual a melhor gasolina para roçadeira 2 tempos: comum ou aditivada?",
      a: [
        "A gasolina comum fresca e de posto confiável é a melhor escolha para 99% das roçadeiras 2 tempos (incluindo Stihl, Husqvarna, Toyama, Vulcan e Brudden).",
        "A gasolina aditivada contém detergentes automotivos que podem reagir quimicamente com determinados óleos 2 tempos formando uma borra gelatinosa, além de soltar crostas antigas que entopem a micropeneira do carburador."
      ]
    },
    {
      q: "Vale a pena colocar gasolina Podium ou de alta octanagem (98 octanas) na roçadeira?",
      a: [
        "Do ponto de vista de potência, não há ganho de torque nem de rotação, pois os motores de roçadeiras possuem taxa de compressão baixa a moderada e já queimam perfeitamente na octanagem da gasolina comum.",
        "O único cenário em que a gasolina premium (como Podium ou Octapro) traz vantagem real é para usuários muito esporádicos, já que sua formulação mais pura oxida mais devagar que a gasolina comum."
      ]
    },
    {
      q: "Por quantos dias a gasolina misturada com óleo 2T pode ficar guardada?",
      a: [
        "Embora alguns manuais citem até 30 dias em condições ideais de laboratório, no clima quente e úmido do Brasil o limite seguro para a mistura de gasolina com óleo 2 tempos é de 15 dias.",
        "Após duas semanas, o etanol anidro presente na gasolina brasileira absorve umidade do ar, separa-se dos hidrocarbonetos e degrada o poder lubrificante do óleo."
      ]
    },
    {
      q: "Roçadeira 4 tempos também usa gasolina misturada com óleo?",
      a: [
        "Não! Nas roçadeiras de 4 tempos (como a Honda UMK435T ou modelos 4T multimarcas), o tanque recebe exclusivamente gasolina comum pura, enquanto o óleo lubrificante (geralmente SAE 10W-30) vai separado no reservatório do cárter."
      ]
    },
    {
      q: "Posso colocar álcool (etanol de posto) ou gasolina de aviação na roçadeira?",
      a: [
        "Jamais utilize etanol hidratado nem gasolina de aviação (Avgas): o álcool puro corrói os diafragmas do carburador e funde o pistão por falta de lubrificação e mistura pobre, enquanto a gasolina de aviação contém chumbo tetraetila e aditivos incompatíveis com motores terrestres refrigerados a ar."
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
            src="/images/rocadeiras/qual-a-melhor-gasolina-para-rocadeira.webp"
            alt="Operador em bancada de oficina preparando gasolina comum fresca em frasco dosador graduado ao lado do tanque de uma roçadeira 2 tempos"
            title="Qual a Melhor Gasolina para Roçadeira: Comum, Aditivada ou Premium?"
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
            Química de Combustão • Motores 2T & 4T
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Qual a Melhor Gasolina para Roçadeira:{' '}
            <span className="text-[#166534]">Comum, Aditivada ou Premium?</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Entenda por que a gasolina aditivada pode criar borra gelatinosa com o óleo 2T, o efeito do etanol brasileiro no carburador, o mito das 98 octanas e o prazo real de validade da mistura.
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
            Manter o motor de uma roçadeira operando com potência máxima e compressão saudável depende diretamente do que entra no tanque de combustível antes de cada jornada.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Na oficina, recebemos semanalmente máquinas com perda repentina de força ou dificuldade de partida em que o operador culpa a bobina ou a vela, quando a causa real está no tipo de gasolina escolhido na bomba ou no combustível oxidado no galão.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Saber qual a melhor gasolina para roçadeira evita que aditivos incompatíveis ressequem as membranas do carburador ou que a separação de fase do etanol comprometa a película lubrificante do pistão.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, comparamos tecnicamente a gasolina comum, a aditivada, a premium de alta octanagem e os combustíveis alquilados segundo as diretrizes oficiais da Stihl, Husqvarna e Toyama.
          </p>
        </div>

        {/* Imagem Principal Visível no Topo do Artigo */}
        <figure className="mb-12 flex flex-col items-center">
          <img
            src="/images/rocadeiras/qual-a-melhor-gasolina-para-rocadeira.webp"
            alt="Operador em bancada de oficina preparando gasolina comum fresca em frasco dosador graduado ao lado do tanque de uma roçadeira 2 tempos"
            title="Preparo de gasolina comum fresca com óleo 2 tempos em dosador graduado"
            width={800}
            height={533}
            className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
            loading="eager"
          />
          <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
            A gasolina comum fresca de posto com alto giro é o combustível padrão recomendado pelas fabricantes para diluir o óleo 2 tempos com estabilidade.
          </figcaption>
        </figure>

        {/* ===================================================================
            SEÇÃO 1: TABELA COMPARATIVA DOS COMBUSTÍVEIS
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Gasolina Comum, Aditivada ou Premium: Qual Usar na Roçadeira?
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Embora um motor automotivo moderno com injeção eletrônica aceite qualquer variação de gasolina da bomba, o motor 2 tempos de uma roçadeira trabalha com o lubrificante misturado diretamente ao combustível e passa por orifícios capilares no carburador.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            Confira na tabela técnica abaixo como cada classificação de combustível interage com a arquitetura interna da sua máquina:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Classificação do Combustível</th>
                  <th className="p-3.5 sm:p-4">Propriedades Físico-Químicas</th>
                  <th className="p-3.5 sm:p-4">Compatibilidade no Motor 2T</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Recomendação de Oficina</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="bg-green-50/40">
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">Gasolina Comum (Tipo C)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Base hidrocarbônica sem detergentes ou dispersantes extras</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-gray-900">100% compatível e homologada por todas as marcas</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">Escolha ideal! Compre sempre fresca em posto de confiança</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Gasolina Aditivada</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Gasolina comum + pacote de detergentes e dispersantes automotivos</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Risco de reação química com o óleo 2T e soltura de crostas</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-amber-800">Evitar (especialmente em motores já acostumados à gasolina comum)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Gasolina Premium (95 / 98 RON)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Alta octanagem e menor teor de enxofre (ex.: Podium / Octapro)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Compatível, porém não aumenta a potência da roçadeira</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Opcional apenas para uso esporádico (custo elevado para uso diário)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Combustível Alquilado (Pronto)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Sintético isento de etanol, benzeno e aromáticos (ex.: MotoMix / XP Power)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Excelente estabilidade por até 2 anos sem degradar</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Padrão ouro europeu, mas raro e muito caro no mercado brasileiro</td>
                </tr>
                <tr className="bg-red-50/40">
                  <td className="p-3.5 sm:p-4 font-bold text-red-900">Etanol Hidratado ou Avgas</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Álcool etílico de bomba ou gasolina aeronáutica com chumbo</td>
                  <td className="p-3.5 sm:p-4 font-bold text-red-800">Incompatível: corrói vedações e trava o pistão</td>
                  <td className="p-3.5 sm:p-4 font-bold text-red-900">Uso terminantemente proibido (perda imediata do motor e garantia)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 2: GASOLINA COMUM — A ESCOLHA MAIS SEGURA E SIMPLES
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            1. Gasolina Comum: Por Que É a Escolha Mais Segura e Recomendada
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A gasolina comum é a alternativa oficialmente recomendada nos manuais de operação para a totalidade das roçadeiras comercializadas no Brasil, desde modelos domésticos de 26 cc até máquinas profissionais pesadas de 63 cc.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Por possuir uma formulação química limpa de solventes detergentes extras, ela permite que o óleo 2 tempos (seja mineral, semissintético ou sintético) se dissolva de maneira 100% homogênea sem alterar a viscosidade do filme lubrificante.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-6">
            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Vantagens da Gasolina Comum
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Além do menor custo por litro nas bombas e da disponibilidade em qualquer cidade, a gasolina comum garante estabilidade química previsível quando misturada ao óleo 2T e possui giro rápido nos tanques subterrâneos dos postos, reduzindo o risco de comprar combustível envelhecido.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <ShieldAlert className="text-[#15803d] shrink-0" /> Quando a Gasolina Comum Dá Problema?
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Ela só se torna vilã quando é adquirida em postos sem bandeira ou com suspeita de adulteração por solventes e excesso de álcool, ou quando fica esquecida por semanas em galões expostos ao sol — fatores que derrubam a octanagem e provocam pré-ignição e superaquecimento no cilindro.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 3: PODE USAR GASOLINA ADITIVADA? O ALERTA DA STIHL
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            2. Pode Usar Gasolina Aditivada na Roçadeira? O Alerta Técnico
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Muitos operadores abastecem a roçadeira com gasolina aditivada acreditando que estão dando um tratamento superior ao motor, mas a engenharia dos motores 2 tempos reage de forma muito diferente do motor 4 tempos de um automóvel.
          </p>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
              <AlertTriangle className="text-amber-700 shrink-0" /> O Que a Stihl Orienta sobre Gasolina Aditivada?
            </h3>
            <p className="text-sm sm:text-base text-amber-950 leading-relaxed mb-3">
              A documentação técnica da Stihl (como nos manuais das linhas{' '}
              <a href="/rocadeira-stihl-fs-120-e-boa" className="text-[#166534] font-semibold hover:underline">
                FS 120
              </a>
              , FS 160 e FS 220) adota cautela rigorosa por dois motivos mecânicos comprovados em oficina:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-950 list-disc list-inside leading-relaxed">
              <li><strong>Incompatibilidade química (formação de gel):</strong> Os pacotes de detergentes e dispersantes adicionados pelas distribuidoras na gasolina aditivada podem reagir com os aditivos do óleo 2 tempos, formando uma substância gelatinosa no fundo do tanque que bloqueia o filtro pescador.</li>
              <li><strong>Desprendimento de crostas em motores usados:</strong> Se a roçadeira já trabalhou com gasolina comum, colocar gasolina aditivada de repente faz os detergentes soltarem placas de carvão acumuladas, que descem direto para entupir os giclês do carburador ou riscar a parede do cilindro.</li>
            </ul>
          </div>

          <h3 className="text-xl font-bold text-[#166534] pt-4 mb-3">
            A Gasolina Aditivada Limpa o Carburador da Roçadeira?
          </h3>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Acreditar que a gasolina aditivada vai desentupir uma roçadeira que está engasgando ou morrendo na aceleração é um mito perigoso.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Os detergentes do combustível não dissolvem verniz seco nem desobstruem a micropeneira interna; quando o motor falha por sujeira acumulada, a única solução eficaz é desmontar as tampas e seguir o procedimento físico do nosso guia sobre{' '}
            <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
              como limpar o carburador da roçadeira passo a passo
            </a>
            .
          </p>
        </section>

        {/* ===================================================================
            BANNER DO MEIO (ÓLEO 2 TEMPOS)
            =================================================================== */}
        <div className="my-12 flex justify-center">
          <BunnerDoMeiooleo2tempos />
        </div>

        {/* ===================================================================
            SEÇÃO 4: GASOLINA PREMIUM / 95 E 98 OCTANAS VALE A PENA?
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            3. Gasolina Premium (95 e 98 Octanas / Podium): Vale a Pena na Roçadeira?
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Nas bombas e nos manuais europeus, é comum encontrar as numerações 95 e 98 (índice RON de octanagem), que medem exclusivamente a resistência do combustível à autodetonação sob alta pressão e temperatura.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Em carros esportivos turbo ou de altíssima taxa de compressão, a gasolina de 98 octanas (como a Podium ou Octapro) é obrigatória para evitar a batida de pino; porém, o cilindro de uma roçadeira opera com taxa de compressão baixa a moderada, projetada para queimar perfeitamente com a octanagem padrão da gasolina comum brasileira (que já supera 92/93 RON).
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Na prática do corte no campo, abastecer gasolina de 98 octanas não aumenta a potência em cavalos (HP), não faz a lâmina girar mais rápido e não reduz o consumo por hectare.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Quem determina a limpeza da queima e a ausência de carbonização na cabeça do pistão não é o preço da gasolina premium, mas a qualidade superior escolhida no nosso comparativo de{' '}
            <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
              qual o melhor óleo 2 tempos para roçadeira
            </a>
            .
          </p>
        </section>

        {/* ===================================================================
            SEÇÃO 5: O ETANOL NA GASOLINA BRASILEIRA E RECOMENDAÇÃO POR MARCA
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            4. O Etanol na Gasolina Brasileira Prejudica a Roçadeira?
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Toda gasolina comercializada nos postos brasileiros contém percentual obrigatório por lei de etanol anidro misturado na refinaria (em torno de 27% a 30%), e compreender a química desse álcool é vital para não perder o carburador.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            O etanol é altamente higroscópico, ou seja, ele puxa a umidade do ar para dentro do tanque da roçadeira: quando a máquina fica guardada semanas parada, a água absorvida faz o álcool se separar da gasolina e descer para o fundo da cuba em um fenômeno chamado separação de fase, oxidando o alumínio e endurecendo o diafragma.
          </p>

          {/* Imagem Contextual 2: Comparativo Gasolina Fresca vs Degradada na Bancada */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/comparativo-gasolina-fresca-vs-velha-rocadeira.webp"
              alt="Bancada de oficina mecânica com dois frascos de vidro comparando mistura de gasolina 2T fresca e limpa ao lado de gasolina envelhecida com separação de fase, junto a um carburador, filtro pescador e vela"
              title="Comparação de oficina: gasolina 2T fresca vs gasolina oxidada com separação de fase do etanol"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Diagnóstico visual na bancada: após 15 a 30 dias parada, a umidade absorvida pelo etanol separa a mistura e forma depósitos que travam a agulha e o filtro pescador.
            </figcaption>
          </figure>

          <h3 className="text-xl font-bold text-[#166534] pt-2 mb-4">
            O Que Recomendam Stihl, Husqvarna e Toyama no Brasil?
          </h3>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-[#166534] text-base">
                1. Roçadeiras Stihl
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Os carburadores das máquinas Stihl vendidas no Brasil (como a clássica linha que detalhamos no guia sobre{' '}
                <a href="/qual-o-furo-da-lamina-da-rocadeira-stihl-220" className="text-[#166534] font-semibold hover:underline">
                  a roçadeira Stihl FS 220
                </a>
                ) já saem calibrados para o teor nacional de etanol anidro usando gasolina comum fresca e óleo Stihl 8017 H (Castrol) na medida 50:1.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-[#166534] text-base">
                2. Roçadeiras Husqvarna
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                A fabricante sueca (cujo motor avaliamos no review sobre se a{' '}
                <a href="/rocadeira-husqvarna-131r-e-boa" className="text-[#166534] font-semibold hover:underline">
                  roçadeira Husqvarna 131R é boa
                </a>
                ) exige gasolina comum nova e alerta para jamais guardar combustível no tanque, pois o etanol resseca rapidamente as membranas finas de nitrilo da linha 131R, 143R-II e 226R.
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-2">
              <h4 className="font-bold text-[#166534] text-base">
                3. Roçadeiras Toyama
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Na linha Toyama (confira nosso guia sobre{' '}
                <a href="/qual-o-melhor-oleo-para-rocadeira-toyama" className="text-[#166534] font-semibold hover:underline">
                  qual o melhor óleo para roçadeira Toyama
                </a>
                ), utilize gasolina comum fresca respeitando a proporção 25:1 para óleo mineral ou 50:1 exclusivamente quando utilizar o semissintético ToyamaLub FG50.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 6: MISTURA CORRETA 2T + DIFERENÇA PARA ROÇADEIRA 4 TEMPOS
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            5. Mistura Correta de Gasolina e Óleo 2T (e a Diferença para Motores 4 Tempos)
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Nos motores de 2 tempos, a gasolina fornece a energia térmica da explosão enquanto o óleo 2T diluído nela é o único responsável por lubrificar os anéis do pistão, a gaiola de agulhas e os rolamentos do virabrequim.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            Esqueça medidas improvisadas em tampinhas: prepare a emulsão sempre em um frasco graduado externo seguindo nosso tutorial completo de{' '}
            <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
              como temperar gasolina para roçadeira
            </a>{' '}
            e confira as três proporções padrão da indústria na tabela abaixo:
          </p>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Razão de Diluição</th>
                  <th className="p-3.5 sm:p-4">Óleo 2T para 1 Litro de Gasolina</th>
                  <th className="p-3.5 sm:p-4">Óleo 2T para 5 Litros de Gasolina</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Aplicação Típica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">50:1 (2%)</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">20 ml</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">100 ml</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Stihl (com óleo Stihl/Castrol), Husqvarna e óleos semissintéticos JASO FD</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">40:1 (2,5%)</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">25 ml</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">125 ml</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Roçadeiras importadas de média cilindrada conforme indicação do manual</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">25:1 (4%)</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">40 ml</td>
                  <td className="p-3.5 sm:p-4 font-bold text-[#166534]">200 ml</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Toyama, Vulcan, Brudden, Tekna e multimarcas usando óleo 2T mineral API TC</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-bold text-[#166534] pt-4 mb-3">
            Roçadeira 4 Tempos Usa Gasolina Misturada com Óleo?
          </h3>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Jamais misture óleo 2T na gasolina de uma roçadeira 4 tempos: nesses motores (como na linha Honda 4T que comparamos no guia sobre{' '}
            <a href="/qual-a-melhor-rocadeira-2-tempos-ou-4-tempos" className="text-[#166534] font-semibold hover:underline">
              qual a melhor roçadeira 2 tempos ou 4 tempos
            </a>
            ), a gasolina comum entra 100% pura no tanque de combustível, enquanto a lubrificação é feita por óleo automotivo/4T específico armazenado separadamente no cárter do motor.
          </p>
        </section>

        {/* ===================================================================
            SEÇÃO 7: VALIDADE, ARMAZENAMENTO E ESVAZIAMENTO DO TANQUE
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            6. Quanto Tempo a Gasolina Pode Ficar Guardada e Como Armazenar
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Embora manuais europeus mencionem até 30 dias de validade para o combustível armazenado, na realidade brasileira (onde a gasolina possui alto teor de etanol anidro e temperaturas ambientes elevadas) o prazo máximo seguro para a mistura pronta é de 15 dias.
          </p>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                1. Como Armazenar a Gasolina e a Mistura 2T com Segurança
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Guarde o combustível apenas em galões homologados de polietileno de alta densidade (PEAD) opacos e com tampa vedada (nunca em garrafas PET transparentes de refrigerante, que deixam a luz oxidar a gasolina e sofrem ataque químico). Mantenha o galão em local sombreado, ventilado e identificado com uma fita marcando a data do preparo.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#166534] mb-2">
                2. O Que Fazer com a Gasolina Velha e Como Guardar a Roçadeira
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0">
                Nunca despeje gasolina vencida na terra, no ralo ou no tanque do seu carro (pois o óleo 2T contamina os bicos injetores e a sonda lambda automotiva): entregue o resíduo em um posto de combustível ou oficina com coleta de óleo. Se a roçadeira for ficar parada por mais de 15 dias, esvazie o tanque e ligue o motor em marcha lenta até consumir toda a gasolina do carburador e apagar sozinho — veja todos os detalhes no tutorial de{' '}
                <a href="/como-guardar-rocadeira-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                  como guardar roçadeira a gasolina
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 8: 7 ERROS FATAIS E DIAGNÓSTICO DE COMBUSTÍVEL + FILTRO DE AR
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            7. Sete Erros de Combustível e Como Diagnosticar Falhas na Roçadeira
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Para blindar o cilindro e os retentores do seu equipamento — seja ele uma máquina de entrada ou um modelo profissional do nosso ranking da{' '}
            <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
              melhor roçadeira do mercado
            </a>{' '}
            —, elimine imediatamente estes sete hábitos da sua rotina de abastecimento:
          </p>

          <div className="bg-[#F0FDF4] rounded-2xl border border-[#16A34A]/30 p-6 shadow-sm">
            <ul className="space-y-3 text-xs sm:text-sm text-gray-800">
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>1. Dosar o óleo 2T "a olho" ou na tampinha:</strong> Erros de 5 ml para menos já afinam a película lubrificante e riscam a saia do pistão.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>2. Misturar direto dentro do tanque da máquina:</strong> O óleo pesado desce direto para a mangueira pescadora antes de diluir, entupindo o carburador na partida.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>3. Usar óleo de motor 4T automotivo ou óleo de barco (TC-W3):</strong> Motores refrigerados a ar trabalham muito mais quentes e exigem óleo 2T classificação JASO FC/FD ou API TC.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>4. Reaproveitar gasolina misturada há mais de 30 dias:</strong> A mistura oxidada perde octanagem, trava a agulha do carburador e superaquece a câmara.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>5. Alternar entre gasolina comum e aditivada em motor antigo:</strong> Os detergentes soltam crostas de carvão acumuladas que entopem as passagens internas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>6. Abastecer com o motor fervendo ou sem limpar a tampa:</strong> Folhas e terra ao redor do bocal caem no tanque e saturam o filtro pescador.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>7. Esquecer de limpar o filtro de ar:</strong> Um filtro de espuma saturado de poeira bloqueia o oxigênio, deixa a mistura rica demais, faz a máquina soltar fumaça preta e encharca a vela.</span>
              </li>
            </ul>
          </div>

          <h3 className="text-xl font-bold text-[#166534] pt-4 mb-3">
            Como Saber se o Combustível Está Causando Problemas na Roçadeira?
          </h3>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Os três sintomas clássicos de combustível degradado ou mal proporcionado são: o motor pega com o afogador fechado mas apaga assim que você acelera (giclê de alta obstruído por goma), o bulbo primer demora para voltar quando apertado (membrana colada por verniz) ou o líquido retirado do tanque apresenta cheiro azedo de verniz velho e duas camadas separadas no fundo de um copo de vidro transparente.
          </p>
        </section>

        {/* ===================================================================
            SEÇÃO 9: FAQ (PERGUNTAS FREQUENTES - PRIMEIRO ABERTO POR PADRÃO)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Gasolina para Roçadeira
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
            SEÇÃO 10: CONCLUSÃO (BOX ESCURO NOBRE COM BARRA VERDE)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Afinal, Qual Gasolina Colocar na Roçadeira?
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                A resposta definitiva de oficina é direta: a melhor gasolina para roçadeira é a gasolina comum fresca, comprada em posto de alto giro há menos de 15 dias e misturada em frasco graduado externo com um óleo 2 tempos de classificação JASO FC ou FD na proporção exata do manual do seu motor.
              </p>
              <p className="mb-4 leading-relaxed">
                Evite a gasolina aditivada para não correr o risco de reação gelatinosa com o lubrificante 2T, nunca utilize etanol hidratado puro e drene sempre o tanque e o carburador antes de guardar a máquina por períodos prolongados.
              </p>
              <p className="mb-0 leading-relaxed">
                Com combustível fresco, dosagem precisa e filtro de ar limpo, sua roçadeira responderá com partida leve e potência máxima do primeiro ao último metro do terreno!
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            11. AVATAR CIRCULAR DO AUTOR + SEGREDO DE OFICINA DO CARLOS HENRIQUE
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
              Segredo de Oficina do Carlos Henrique: O Teste do Copo de Vidro Antes de Abastecer
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Se você encontrou um galão no galpão e não tem certeza se aquela gasolina misturada tem 5 dias ou 2 meses, nunca despeje direto no tanque da roçadeira para "testar se pega".
              </p>
              <p className="mb-0">
                Coloque 100 ml desse combustível em um copo de vidro transparente e aguarde dois minutos: se o líquido estiver turvo, com cheiro forte de verniz azedo ou formar uma linha divisória de água e álcool no fundo do copo, descarte imediatamente — esse teste de 2 minutos salva seu carburador de uma desmontagem completa!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          12. EXIT INTENT POPUP (ÓLEO 2 TEMPOS)
          ===================================================================== */}
      <ExitIntentPopupoleo2tempos />
    </div>
  );
};

export default QualAMelhorGasolinaParaRocadeira;
