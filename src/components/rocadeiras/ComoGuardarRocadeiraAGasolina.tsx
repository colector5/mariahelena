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

// ============================================================================
// COMPONENTE PRINCIPAL DO TUTORIAL: COMO GUARDAR ROÇADEIRA A GASOLINA
// ============================================================================
export const ComoGuardarRocadeiraAGasolina: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      q: "Posso guardar a roçadeira pendurada de cabeça para baixo (com o motor para baixo)?",
      a: [
        "Não: guardar a roçadeira com o motor voltado para baixo é um dos erros que mais causam defeitos na embreagem e no eixo de transmissão.",
        "Com o equipamento ainda morno após o trabalho, a graxa do varão interno amolece e escorre pela ação da gravidade para dentro do tambor da embreagem, fazendo as sapatas patinarem e deixando o eixo cardã seco."
      ]
    },
    {
      q: "Devo esvaziar o tanque toda vez que for guardar a roçadeira?",
      a: [
        "Se você vai usar a máquina novamente dentro de 3 a 7 dias, pode deixar uma pequena quantidade de mistura fresca no reservatório em local ventilado e à sombra.",
        "Porém, se o equipamento ficar parado por mais de 15 dias, esvazie todo o tanque para um galão vedado e funcione o motor em marcha lenta até ele apagar por falta de combustível, secando completamente as membranas do carburador."
      ]
    },
    {
      q: "Qual a melhor posição para guardar uma roçadeira lateral no galpão?",
      a: [
        "A melhor posição é pendurada na vertical por um suporte de parede firme no tubo de alumínio, mantendo o motor sempre para cima e o cabeçote de corte apontado para baixo sem encostar no piso úmido.",
        "Se precisar deixá-la na horizontal sobre prateleiras ou bancadas, apoie o conjunto plano com o tanque para baixo e nunca apoie todo o peso sobre o guidão ou a vela."
      ]
    },
    {
      q: "Por que a roçadeira não pega depois de ficar 1 mês guardada com gasolina?",
      a: [
        "A gasolina vendida no Brasil contém cerca de 27% a 30% de etanol anidro, que absorve umidade do ar quando fica parado e oxida rapidamente.",
        "Quando a fração volátil evapora na cuba do carburador, o óleo 2T antigo forma um verniz pegajoso que cola o diafragma e entope a micropeneira interna."
      ]
    },
    {
      q: "Posso guardar a roçadeira com o fio de nylon ou a lâmina montada?",
      a: [
        "Sim, desde que o cabeçote esteja limpo de seiva ácida de capim e protegido com capa plástica na lâmina metálica para evitar acidentes e ferrugem.",
        "Para paradas de vários meses, também é recomendado retirar o carretel de nylon para evitar ressecamento do fio e aplicar uma fina película de óleo protetivo ou graxa na faca de aço."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + H1 Original + José Ailton)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="/images/rocadeiras/como-guardar-rocadeira-a-gasolina.webp"
            alt="Roçadeiras laterais a gasolina guardadas corretamente penduradas na vertical em suporte de parede com o motor para cima dentro de galpão seco e ventilado"
            title="Como Guardar Roçadeira a Gasolina: Posição Certa e Cuidados no Galpão"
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
            Preservação Mecânica • Armazenamento Pós-Uso 2T
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Como Guardar Roçadeira a Gasolina:{' '}
            <span className="text-[#166534]">Posição Certa e Cuidados no Galpão</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Aprenda o protocolo de 5 minutos para esvaziar o carburador sem criar goma, por que o motor deve sempre ficar apontado para cima e como evitar oxidação e ressecamento de mangueiras.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-[#5a5550] border-t border-[#e7e1d8] pt-6">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/jose-ailton/"
                className="flex items-center gap-2 text-[#333533] hover:text-[#166534] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/jose-ailton-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#364D3E] group-hover:scale-105 transition-transform object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Jose+Ailton&background=16A34A&color=fff";
                  }}
                />
                <span>José Ailton da Silva</span>
              </a>
            </div>
            <span className="hidden sm:inline text-[#6f6a64]">•</span>
            <span className="text-[#5a5550]">Operador de Campo e Manutenção</span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. CONTEÚDO CENTRALIZADO (max-w-4xl)
          ===================================================================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introdução Direta de Campo (Regra: 1 frase por <p>, mb-5, zero negrito em prosa corrida) */}
        <div className="prose prose-lg text-gray-700 max-w-none mb-12">
          <p className="lead text-xl text-gray-800 border-l-4 border-[#16A34A] pl-5 py-1 mb-5">
            Metade das roçadeiras que chegam na oficina sem pegar na cordinha não quebrou durante o trabalho no mato, mas sim enquanto ficou parada por semanas encostada de qualquer jeito no galpão.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Basta esquecer mistura de gasolina na cuba do carburador ou pendurar a máquina de cabeça para baixo após o expediente para o etanol oxidar as membranas e a graxa quente escorrer para dentro da embreagem.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Saber como guardar roçadeira a gasolina no fim de cada roçada protege a vedação do motor, preserva a fluidez do eixo cardã e garante que o equipamento desperte leve na próxima temporada de corte.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, separei a tabela de defeitos causados pelo mau armazenamento, a lista rápida de materiais de bancada, os 5 passos de preparação pós-uso e a explicação mecânica sobre a posição correta do motor.
          </p>
        </div>

        {/* Imagem Principal Visível no Topo do Artigo */}
        <figure className="mb-12 flex flex-col items-center">
          <img
            src="/images/rocadeiras/como-guardar-rocadeira-a-gasolina.webp"
            alt="Roçadeiras laterais a gasolina guardadas corretamente penduradas na vertical em suporte de parede com o motor para cima dentro de galpão seco e ventilado"
            title="Posição vertical correta com o motor para cima para guardar roçadeira a gasolina"
            width={800}
            height={533}
            className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
            loading="eager"
          />
          <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
            Armazenamento correto em galpão ventilado: máquinas suspensas na parede com o motor voltado para cima e a ponteira longe da umidade do chão.
          </figcaption>
        </figure>

        {/* ===================================================================
            SEÇÃO 1: DIAGNÓSTICO DOS MALEFÍCIOS DE GUARDAR ERRADO + MATERIAIS
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Por Que a Armazenagem Errada Estraga a Roçadeira Parada?
            </h2>
            <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
              Quando a roçadeira é encostada suja e com tanque cheio após desligar, quatro reações silenciosas começam a atacar o sistema de alimentação, os rolamentos e a parte elétrica:
            </p>

            {/* Tabela de Diagnóstico (Information Gain) */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#1a1a1a] text-white uppercase font-bold">
                  <tr>
                    <th className="p-3.5 sm:p-4">Erro ao Guardar</th>
                    <th className="p-3.5 sm:p-4">O Que Acontece por Dentro</th>
                    <th className="p-3.5 sm:p-4 text-[#4ade80]">Sintoma Quando Você Tentar Ligar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Deixar gasolina 2T parada no tanque</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Etanol absorve umidade e evapora deixando verniz de óleo colado nos giclês</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Motor pega no afogador e apaga ao acelerar (ou não puxa combustível)</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Pendurar com o motor para baixo</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Graxa amolecida do varão escorre pela gravidade para o tambor da embreagem</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Embreagem patina, lâmina perde força e o eixo cardã ronca seco</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Guardar sem limpar seiva e palha</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Seiva ácida retém umidade sobre o aço da lâmina, parafusos e aletas do cilindro</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Ferrugem na ponteira, trava do carretel emperrada e superaquecimento</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Deixar no sol, umidade ou ao lado de adubo</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Raios UV e vapores químicos ressecam as mangueiras de silicone e o bulbo primer</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Mangueira racha, vaza gasolina e entra ar falso na partida</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Checklist de Materiais e Ferramentas */}
          <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
            <div className="flex items-center gap-2 font-black text-[#166534] text-lg">
              <Wrench className="text-[#16A34A] shrink-0" />
              <span>Checklist de Bancada Antes de Guardar (Leva 5 Minutos)</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-800">
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>Escova de cerdas macias e pano seco limpo:</strong> para varrer poeira, terra e restos de capim das entradas de ar e da carcaça.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>Funil e galão homologado para combustível:</strong> para devolver com segurança a sobra do tanque antes de secar o carburador.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>Bisnaga de graxa para transmissão + protetor plástico de lâmina:</strong> para lubrificar a ponteira e cobrir os gumes da faca antes de pendurar.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="text-[#166534] shrink-0 mt-0.5" />
                <span><strong>Suporte ou gancho reforçado de parede:</strong> para manter a roçadeira suspensa na vertical fora do contato direto com a umidade do piso.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 2: OS 5 PASSOS PRÁTICOS PARA GUARDAR A ROÇADEIRA
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Passo a Passo: Como Preparar e Armazenar Sua Roçadeira Corretamente
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Depois de desligar o motor e aguardar de 10 a 15 minutos até o escapamento e o cilindro esfriarem por completo, execute estes cinco passos na bancada:
            </p>
          </div>

          {/* Imagem Contextual 2: Limpeza das Aletas e Drenagem */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/drenagem-combustivel-limpeza-aletas-rocadeira.webp"
              alt="Mãos com luvas na bancada da oficina escovando palha seca das aletas de refrigeração da roçadeira ao lado de funil, galão de combustível e bisnaga de graxa"
              title="Limpeza das aletas do cilindro e drenagem de gasolina antes de guardar a roçadeira"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Rotina pós-uso de bancada: varrer a palha presa nas aletas do cilindro e drenar a sobra de gasolina para o galão vedado antes do repouso.
            </figcaption>
          </figure>

          <div className="space-y-6">
            {/* Passo 1 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  1
                </span>
                Escolha um Local Seco, Ventilado e Longe do Sol
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                O espaço de repouso deve ficar protegido de chuva, umidade do chão e incidência direta de sol, evitando tanto a ferrugem dos parafusos quanto o ressecamento precoce do tanque translúcido e das mangueiras de silicone.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Nunca encoste a roçadeira perto de sacos de adubo químico, calcário ou cloro de piscina, pois os vapores corrosivos desses produtos oxidam rapidamente o alumínio da transmissão e os contatos da bobina de ignição.
              </p>
            </div>

            {/* Passo 2 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  2
                </span>
                Limpe a Carcaça, as Aletas de Refrigeração e o Filtro de Ar
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Com uma escova de cerdas macias (ou jato moderado de ar comprimido), retire todo o capim picado, terra seca e respingos de seiva agarrados na saia defletora, na ponteira e nas entradas de ar do retrátil.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Aproveite para abrir a tampa traseira e{' '}
                <a href="/como-limpar-o-filtro-da-rocadeira-stihl" className="text-[#166534] font-semibold hover:underline">
                  lavar a espuma do filtro de ar
                </a>{' '}
                com água e detergente neutro caso esteja saturada de poeira fina (deixando secar totalmente antes de recolocar), garantindo respiração limpa na próxima partida que ensinamos em{' '}
                <a href="/como-ligar-rocadeira" className={ "text-[#166534] font-semibold hover:underline" }>
                  como ligar roçadeira a gasolina
                </a>
                .
              </p>
            </div>

            {/* Passo 3 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  3
                </span>
                Drene o Tanque e Seque o Carburador (Para Paradas Acima de 15 Dias)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Como explicamos no guia sobre{' '}
                <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor gasolina para roçadeira
                </a>
                , o etanol presente no combustível brasileiro atrai água do ar e cria uma borra ácida em menos de três semanas quando fica parado na cuba.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Despeje a sobra do reservatório através de um funil para um galão bem tampado, pressione o bulbo primer duas vezes e funcione o motor em marcha lenta até ele apagar sozinho por falta de combustível (ou aplique estabilizador de combustível específico caso prefira manter o tanque abastecido).
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Se a sua roçadeira já ficou meses parada e agora morre quando você aperta o gatilho, será preciso abrir a peça seguindo o tutorial de{' '}
                <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como limpar o carburador da roçadeira passo a passo
                </a>
                .
              </p>
            </div>

            {/* Passo 4 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  4
                </span>
                Lubrifique a Ponteira de Transmissão e Proteja a Lâmina
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Abra o parafuso lateral da caixa de engrenagens e reponha a quantidade recomendada no comparativo de{' '}
                <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual a melhor graxa para roçadeira
                </a>{' '}
                (geralmente a cada 15 a 25 horas de serviço), evitando que a umidade interna enferruje os dentes da coroa e do pinhão durante o repouso.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Se estiver usando lâmina metálica, passe um pano com fina camada de óleo protetivo no aço e aproveite a bancada para fazer a afiação simétrica conforme ensinamos em{' '}
                <a href="/como-amolar-disco-de-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como amolar disco de roçadeira
                </a>
                .
              </p>
            </div>

            {/* Passo 5 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  5
                </span>
                Inspecione Mangueiras, Cabos e Desconecte o Cachimbo da Vela
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Dê uma olhada rápida nas duas mangueiras do tanque, no cabo do acelerador e na porca autotravante da ponteira para garantir que não existem rachaduras nem folgas que precisem de peça nova antes da próxima roçada.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Encaixe o protetor plástico sobre a lâmina e deixe a chave de ignição na posição Stop (0), reforçando os hábitos de prevenção explicados no guia de{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            BANNER DO MEIO (ROÇADEIRAS)
            =================================================================== */}
        <div className="my-12 flex justify-center">
          <BunnerDoMeiorocadeira />
        </div>

        {/* ===================================================================
            SEÇÃO 3: A POSIÇÃO CORRETA (MOTOR PARA CIMA VS MOTOR PARA BAIXO)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Qual a Posição Correta para Guardar a Roçadeira? (Por Que o Motor Fica para Cima)
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A gravidade continua trabalhando depois que você desliga a máquina, e pendurar o equipamento no ângulo errado desloca o lubrificante interno para onde ele jamais deveria entrar.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            Dentro do tubo de alumínio gira o eixo cardã (ou varão) apoiado em buchas lubrificadas com graxa: veja abaixo o que muda na mecânica interna conforme a posição em que você apoia a roçadeira na parede:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-200 space-y-3">
              <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                <AlertTriangle className="text-red-600 shrink-0" /> Erro Grave: Motor Apontado para Baixo
              </h3>
              <p className="text-xs sm:text-sm text-red-900 leading-relaxed mb-3">
                Logo após o uso, o tubo de transmissão ainda retém calor, tornando a graxa interna mais líquida e fácil de escorrer.
              </p>
              <p className="text-xs sm:text-sm text-red-900 leading-relaxed m-0">
                Quando você pendura a roçadeira de ponta-cabeça (com o motor para baixo), a graxa desce pelo tubo, vaza para dentro da campana da embreagem — fazendo as sapatas patinarem por contaminação oleosa — enquanto deixa as buchas e o eixo cardã secos e sujeitos a desgaste metálico.
              </p>
            </div>

            <div className="bg-[#F0FDF4] p-6 rounded-2xl border border-[#16A34A]/30 space-y-3">
              <h3 className="text-lg font-bold text-[#166534] flex items-center gap-2">
                <Check className="text-[#16A34A] shrink-0" /> Posição Certa: Motor para Cima na Vertical
              </h3>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed mb-3">
                Ao suspender a roçadeira pelo tubo logo abaixo da campana ou em suporte de gancho com a unidade motora na parte superior e a ponteira apontada para baixo, a gravidade trabalha a favor da lubrificação.
              </p>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                A embreagem fica 100% seca e livre de óleo, o carburador e o tanque permanecem alinhados sem forçar o respiro da tampa e o peso total do conjunto não entorta o tubo nem amassa o filtro de ar contra o chão.
              </p>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl shadow-sm mt-6">
            <div className="flex items-center gap-2 font-bold text-amber-900 text-lg mb-2">
              <ShieldAlert className="text-amber-700 shrink-0" />
              <span>E se Eu Precisar Guardar a Roçadeira Deitada na Horizontal?</span>
            </div>
            <p className="text-sm sm:text-base text-amber-950 leading-relaxed m-0">
              Se o seu galpão não permite pendurar na parede, apoie a roçadeira deitada em uma prateleira plana com o tanque voltado para baixo (posição normal de repouso no chão), certificando-se de que nada esteja prensando a saia defletora, os cabos do punho ou o tubo de alumínio, e coloque antes a prática do nosso guia de <a href="/como-usar-rocadeira" className="text-[#166534] font-semibold hover:underline">como usar roçadeira com segurança</a> na próxima revisão.
            </p>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 4: FAQ (PERGUNTAS FREQUENTES - PRIMEIRO ABERTO POR PADRÃO)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Como Guardar Roçadeira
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
            SEÇÃO 5: CONCLUSÃO (BOX ESCURO NOBRE COM BARRA VERDE)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: 5 Minutos no Galpão Evitam Meses de Oficina
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Guardar a roçadeira a gasolina com critério técnico transforma um equipamento sensível ao tempo parado em uma máquina pronta para trabalhar no primeiro puxão do retrátil.
              </p>
              <p className="mb-4 leading-relaxed">
                Seguindo a sequência de esperar esfriar, varrer a palha das aletas, drenar o combustível e secar o carburador em paradas superiores a 15 dias, e pendurar o equipamento na parede com o motor sempre apontado para cima, você elimina as duas principais causas de quebra fora de hora.
              </p>
              <p className="mb-0 leading-relaxed">
                Faça desse protocolo um hábito automático ao fim de cada roçada e multiplique a vida útil da sua máquina por muitas temporadas!
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. AVATAR CIRCULAR DO AUTOR + DICA DE OURO DO JOSÉ AILTON
            =================================================================== */}
        <div className="w-full flex justify-center mt-12 mb-4">
          <a href="/author/jose-ailton/" aria-label="Ver perfil operacional de José Ailton da Silva">
            <img
              src="/images/autores/jose-ailton-thumb.webp"
              alt="José Ailton da Silva"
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
              Dica de Ouro do José Ailton: O Truque da Vela Antes do Repouso Longo de Entressafra
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Se a sua chácara vai entrar no período de seca e a roçadeira vai ficar guardada por dois ou três meses sem uso, existe um macete simples de oficina para blindar o cilindro contra ferrugem interna.
              </p>
              <p className="mb-0">
                Após secar o carburador com o motor frio, desrosqueie a vela de ignição, pingue exatamente duas ou três gotinhas de óleo 2 tempos novo dentro do orifício, puxe a cordinha de partida duas vezes bem devagar com a chave desligada para lubrificar a camisa e rosqueie a vela de volta: quando chegar a época das chuvas, a compressão estará intacta como zero-quilômetro!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          7. EXIT INTENT POPUP (ROÇADEIRAS)
          ===================================================================== */}
      <ExitIntentPopuprocadeira />
    </div>
  );
};

export default ComoGuardarRocadeiraAGasolina;
