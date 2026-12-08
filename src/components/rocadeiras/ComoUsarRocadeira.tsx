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
// COMPONENTE PRINCIPAL DO TUTORIAL: COMO USAR ROÇADEIRA
// ============================================================================
export const ComoUsarRocadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      q: "Para que lado se corta com a roçadeira?",
      a: [
        "O movimento de corte padrão deve ser sempre da direita para a esquerda, acompanhando o giro anti-horário da ponteira de transmissão.",
        "Cortar nesse sentido faz com que a zona frontal esquerda do cabeçote (entre 8h e 11h do mostrador de um relógio) arremesse os detritos e a grama cortada para longe das pernas do operador e evite o contragolpe da lâmina."
      ]
    },
    {
      q: "Pode usar a roçadeira no máximo o tempo todo?",
      a: [
        "Durante o corte ativo de capim denso ou com fio de nylon, você deve manter o gatilho acionado em alta rotação constante para que a embreagem centrífuga permaneça totalmente acoplada e a ventoinha refrigere o cilindro.",
        "Trabalhar dando pequenas aceleradas intermitentes ou com meia aceleração no mato pesado faz as sapatas da embreagem patinarem, superaquecendo o tambor e carbonizando o motor."
      ]
    },
    {
      q: "Quanto tempo uma roçadeira a gasolina pode ficar ligada direto?",
      a: [
        "O ciclo operacional seguro é ditado pela autonomia de um tanque de combustível, que dura entre 45 e 60 minutos de trabalho contínuo.",
        "Ao esvaziar o tanque, desligue a máquina e faça uma pausa de 10 a 15 minutos para o motor dissipar o calor acumulado e para o operador descansar as mãos da vibração antes de reabastecer."
      ]
    },
    {
      q: "Quando devo usar fio de nylon e quando devo usar lâmina metálica?",
      a: [
        "O carretel com fio de nylon é obrigatório para gramados, acabamento perto de muros, cercas, árvores, calçadas e terrenos com pedras ou tocos ocultos, pois o fio absorve o impacto sem quebrar a transmissão.",
        "Já as lâminas de aço (2, 3 pontas ou serra circular) são exclusivas para áreas abertas livres de pedras com capim alto, braquiária grossa, arbustos lenhosos e caules fibrosos que o nylon não consegue romper."
      ]
    }
  ];

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + Título H1 + Assinatura José Ailton)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="/images/rocadeiras/como-usar-rocadeira.webp"
            alt="Operador brasileiro usando roçadeira lateral a gasolina com postura ereta, cinto duplo e EPIs completos fazendo varredura da direita para a esquerda em chácara"
            title="Como Usar Roçadeira: Guia Completo e Seguro"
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
            Guia de Operação • Técnica de Campo & Ergonomia
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Como Usar Roçadeira:{' '}
            <span className="text-[#166534]">Guia Completo e Seguro</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Domine a regulagem do cinto duplo com a regra dos 10 cm do solo, o movimento de pêndulo da direita para a esquerda, o corte em 2 tempos para mato alto e a manutenção pós-uso.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-[#5a5550] border-t border-[#e7e1d8] pt-6">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/jose-ailton/"
                className="flex items-center gap-2 text-[#333533] hover:text-[#166534] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/José Ailton da Silva-thumb.webp"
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
            Manter um terreno em ordem exige esforço constante, mas o manuseio incorreto de equipamentos motorizados de corte pode transformar uma tarefa simples em um trabalho exaustivo ou perigoso.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Na maioria das propriedades rurais e jardins, a dificuldade do operador não está na falta de força do equipamento, mas no desconhecimento sobre a regulagem de equilíbrio e a mecânica de varredura da máquina.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Compreender as particularidades do conjunto de transmissão e do cabeçote é o primeiro passo para obter um corte nivelado sem comprometer a vida útil do motor nem a sua coluna lombar.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Dominar como usar roçadeira na prática exige atenção a ajustes ergonômicos, escolha correta do acessório de corte e procedimentos de segurança que garantem produtividade fluida em qualquer área verde.
          </p>
        </div>

        {/* Imagem Principal Visível no Topo do Artigo */}
        <figure className="mb-12 flex flex-col items-center">
          <img
            src="/images/rocadeiras/como-usar-rocadeira.webp"
            alt="Operador brasileiro usando roçadeira lateral a gasolina com postura ereta, cinto duplo e EPIs completos fazendo varredura da direita para a esquerda em chácara"
            title="Técnica correta de como usar roçadeira com varredura pendular e EPIs"
            width={800}
            height={533}
            className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
            loading="eager"
          />
          <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
            A postura ereta com o peso sustentado pelo cinto duplo e a varredura da direita para a esquerda são os pilares de uma roçada segura e sem fadiga.
          </figcaption>
        </figure>

        {/* ===================================================================
            SEÇÃO 1: O QUE É UMA ROÇADEIRA E AS 4 TECNOLOGIAS DO MERCADO
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            O Que É uma Roçadeira e Como Cada Tecnologia Funciona
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A roçadeira é uma máquina portátil de manutenção vegetal projetada para aparar gramados, desbastar capim alto e eliminar vegetação rasteira ou arbustiva onde cortadores de grama de empurrar não conseguem entrar.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Em sua arquitetura mecânica, uma unidade motora transmite rotação através de um tubo de alumínio até uma caixa de engrenagens na ponta inferior, que faz girar carretéis de fio de nylon ou lâminas metálicas em alta velocidade.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Dominar o funcionamento desse maquinário permite substituir o esforço braçal da foice e da enxada por uma operação mecanizada rápida, uniforme e com acabamento profissional.
          </p>
          <p className="mb-6 text-gray-700 leading-relaxed text-base sm:text-lg">
            Se você ainda está em dúvida sobre qual motorização se adapta melhor à sua rotina, consulte nosso comparativo detalhado entre{' '}
            <a href="/rocadeira-eletrica-ou-a-gasolina" className="text-[#166534] font-semibold hover:underline">
              roçadeira elétrica ou a gasolina
            </a>{' '}
            e veja as diferenças operacionais das quatro categorias abaixo:
          </p>

          {/* Tabela Comparativa das 4 Tecnologias (Information Gain) */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Tecnologia</th>
                  <th className="p-3.5 sm:p-4">Fonte de Energia</th>
                  <th className="p-3.5 sm:p-4">Perfil de Terreno Ideal</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Exigência de Operação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Elétrica (Com Fio)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Tomada 127V ou 220V com extensão</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Jardins residenciais planos, bordas de calçadas e canteiros pequenos</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Baixa: partida imediata por botão, leveza extrema e zero preparo de combustível</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">A Bateria (18V a 36V)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Bateria de íons de lítio recarregável</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Condomínios, quintais médios e áreas sensíveis a barulho ou fumaça</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Baixa: liberdade total sem cabos com autonomia de 30 a 50 minutos por carga</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Gasolina 2 Tempos</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Mistura de gasolina comum + óleo 2T</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Sítios, chácaras, taludes íngremes, pastagens e mato fechado pesado</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Média/Alta: exige mistura exata de óleo 2T e protocolo de partida a frio com afogador</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Gasolina 4 Tempos</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Gasolina pura no tanque e óleo no cárter</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Jornadas longas em propriedades rurais e manutenção municipal contínua</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Média: dispensa misturar óleo na gasolina, menor ruído e torque linear em baixa rotação</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-4">
            <h3 className="text-xl font-bold text-[#166534] mb-4">
              Como Escolher a Máquina Certa Antes de Começar
            </h3>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Para pequenos serviços domésticos próximos a tomadas, os modelos com cabo ou da lista de{' '}
              <a href="/melhor-rocadeira-a-bateria" className="text-[#166534] font-semibold hover:underline">
                melhor roçadeira a bateria
              </a>{' '}
              entregam praticidade instantânea sem exigir conhecimentos de carburação.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Por outro lado, terrenos acima de 500 m² com gramíneas fibrosas pedem a força bruta dos motores a combustão avaliados no guia da{' '}
              <a href="/melhor-rocadeira" className="text-[#166534] font-semibold hover:underline">
                melhor roçadeira
              </a>{' '}
              do mercado brasileiro.
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Antes de definir o equipamento para o seu lote, vale verificar também{' '}
              <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                qual a melhor cilindrada para roçadeira
              </a>{' '}
              conforme a altura e a dureza do mato que você pretende cortar.
            </p>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 2: PREPARAÇÃO ANTES DE LIGAR (SEGURANÇA, MISTURA E CABEÇOTE)
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Preparação Antes de Ligar: Segurança, Mistura e Conjunto de Corte
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Nenhuma roçadeira deve ser acionada sem antes cumprir três etapas de bancada: vestir a proteção individual, preparar o combustível na proporção correta e validar a trava do cabeçote de corte.
            </p>
          </div>

          <div className="space-y-6">
            {/* Etapa 1 */}
            <div className="bg-[#F0FDF4] rounded-2xl border border-[#16A34A]/30 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#166534] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  1
                </span>
                Checklist de Segurança Pré-Partida e Perímetro de 15 Metros
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-800 leading-relaxed">
                Como o conjunto de corte gira entre 7.500 e 10.000 RPM, qualquer pedra, arame ou toco escondido na grama pode ser lançado a velocidades superiores a 150 km/h.
              </p>
              <p className="mb-5 text-sm sm:text-base text-gray-800 leading-relaxed">
                Consulte nosso protocolo completo sobre{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>{' '}
                e nunca puxe o cordão de partida sem estar equipado com os itens obrigatórios abaixo:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-gray-800">
                <li className="flex items-start gap-2.5">
                  <Check className="text-[#166534] shrink-0 mt-1" />
                  <span><strong>Proteção da cabeça e visão:</strong> Capacete com viseira facial de tela ou acrílico abaixada, combinada com óculos de proteção fechados por baixo e protetor auricular tipo concha.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="text-[#166534] shrink-0 mt-1" />
                  <span><strong>Proteção de tronco e membros:</strong> Camisa de manga longa, luvas de couro antiderrapantes, calça comprida resistente, perneiras rígidas de proteção nas canelas e botina de couro com biqueira reforçada.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="text-[#166534] shrink-0 mt-1" />
                  <span><strong>Varredura prévia do lote:</strong> Caminhe pela área antes de ligar o motor e remova garrafas, latas, pedras soltas, tocos de madeira, ossos e pedaços de arame farpado.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="text-[#166534] shrink-0 mt-1" />
                  <span><strong>Zona de isolamento de 15 metros:</strong> Mantenha crianças, ajudantes, animais domésticos e veículos a uma distância mínima de 15 metros em todas as direções durante o funcionamento.</span>
                </li>
              </ul>
            </div>

            {/* Etapa 2 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  2
                </span>
                O Segredo da Mistura Perfeita (Gasolina + Óleo 2 Tempos)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Nos motores 2 tempos, a lubrificação do pistão, do cilindro e dos rolamentos do virabrequim depende exclusivamente do óleo diluído na gasolina comum.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Abastecer gasolina pura funde o motor em menos de três minutos de operação, enquanto o excesso de óleo carboniza a vela de ignição e entope a tela corta-chamas do escapamento.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Sempre utilize um frasco dosador graduado seguindo a tabela exata do nosso guia de{' '}
                <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como temperar gasolina para roçadeira
                </a>
                : máquinas multimarcas (40:1 ou 25:1) costumam pedir de 25 ml a 40 ml por litro, enquanto modelos com lubrificante semissintético de alta performance usam 20 ml por litro (50:1).
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                A escolha do lubrificante também impacta diretamente a temperatura interna do cilindro, por isso veja nossa análise sobre{' '}
                <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual o melhor óleo 2 tempos para roçadeira
                </a>{' '}
                antes de preparar o seu galão.
              </p>
            </div>

            {/* Etapa 3 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  3
                </span>
                Montagem Correta do Conjunto de Corte (Fio de Nylon vs. Lâmina)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                A escolha do acessório na ponteira deve respeitar rigorosamente o tipo de vegetação e a presença de obstáculos rígidos no solo.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Use o carretel de nylon sempre que for aparar grama próxima a muros, postes, troncos de árvores, meio-fio ou terrenos pedregosos — confira{' '}
                <a href="/como-usar-rocadeira-com-fio-de-nylon" className="text-[#166534] font-semibold hover:underline">
                  como usar roçadeira com fio de nylon
                </a>{' '}
                sem quebrar a linha e verifique antes{' '}
                <a href="/qual-o-tamanho-do-fio-de-nylon-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual o tamanho do fio de nylon para roçadeira
                </a>{' '}
                suportado pela cilindrada do seu motor.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Se precisar substituir ou reabastecer o cabeçote automático, siga o passo a passo de{' '}
                <a href="/como-tirar-e-colocar-o-carretel-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como tirar e colocar o carretel da roçadeira
                </a>{' '}
                lembrando que a rosca da transmissão é esquerda (anti-horária).
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Já para capim colonião fechado, braquiária alta e arbustos lenhosos em campo aberto livre de pedras, instale uma{' '}
                <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  lâmina para roçadeira
                </a>{' '}
                de 2 ou 3 pontas devidamente centralizada no flange.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Ao alternar entre os dois acessórios, confira a ordem exata das arruelas de pressão, do prato deslizador e da porca autotravante no tutorial de{' '}
                <a href="/como-trocar-a-lamina-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como trocar a lâmina da roçadeira
                </a>
                , além de confirmar que a saia protetora está firmemente parafusada.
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
            SEÇÃO 3: POSTURA E AJUSTE DE CINTO (REGRA DOS 10 CM)
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Postura e Ajuste de Cinto: A Regra dos 10 cm para Trabalhar sem Cansaço
          </h2>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            O erro mais comum entre iniciantes é tentar sustentar os 7 a 9 quilos da roçadeira nos braços e nos punhos, o que provoca dores agudas nas costas e exaustão muscular em menos de vinte minutos.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Em uma operação técnica correta, 100% do peso da máquina fica suspenso pelo cinto de sustentação nos dois ombros, enquanto as mãos no guidão servem apenas para direcionar o movimento lateral.
          </p>

          {/* Imagem Contextual 2: Ajuste do Cinto e Equilíbrio */}
          <figure className="my-8 flex flex-col items-center">
            <img
              src="/images/rocadeiras/postura-ajuste-cinto-como-usar-rocadeira.webp"
              alt="Operador rural ajustando o gancho de quadril e o cinto duplo acolchoado da roçadeira lateral para equilibrar o cabeçote a 10 centímetros do solo"
              title="Ajuste do cinto duplo e ponto de equilíbrio da roçadeira a 10 cm do solo"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="text-xs text-gray-500 mt-2 text-center italic">
              Quando o mosquetão do cinto é engatado no furo correto da régua do tubo, a roçadeira flutua sozinha com a ponteira a cerca de 10 cm do chão.
            </figcaption>
          </figure>

          <h3 className="text-xl font-bold text-[#166534] mt-6 mb-4">
            Como a Regulagem em 3 Pontos Elimina o Peso nos Braços
          </h3>
          <div className="grid md:grid-cols-3 gap-5 my-6">
            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50 shadow-sm">
              <h4 className="font-bold text-[#166534] text-base mb-2">
                1. Altura do Gancho de Quadril
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Vista o cinto de dois ombros, feche a fivela peitoral e ajuste as tiras até que a almofada plástica lateral e o mosquetão metálico fiquem posicionados na lateral direita do quadril, cerca de um palmo (20 cm) abaixo da cintura.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50 shadow-sm">
              <h4 className="font-bold text-[#166534] text-base mb-2">
                2. Posição do Guidão Bicicleta
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                Solte a borboleta da mesa do guidão e incline as manoplas de modo que seus cotovelos fiquem levemente flexionados em ângulo confortável de 120 graus e seus pulsos permaneçam retos enquanto você mantém a coluna ereta.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-[#16A34A]/30 bg-[#F0FDF4] shadow-sm">
              <h4 className="font-bold text-[#166534] text-base mb-2">
                3. Regra dos 10 cm na Régua
              </h4>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                Com a roçadeira engatada no cinto, solte as mãos do guidão com o motor desligado: o cabeçote de corte deve flutuar paralelo ao chão a cerca de 10 centímetros de altura sem pender para trás nem mergulhar de bico.
              </p>
            </div>
          </div>

          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Se a ponta da máquina cair pesada para o chão, mude o mosquetão para um furo mais próximo da ponteira na régua de engate do tubo; se o motor puxar a frente para o alto, recue um furo em direção ao motor.
          </p>
        </section>

        {/* ===================================================================
            SEÇÃO 4: PASSO A PASSO DE OPERAÇÃO E TÉCNICA DE CORTE
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Como Usar a Roçadeira na Prática: Da Partida ao Corte em 2 Tempos
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Com o cinto calibrado e os EPIs vestidos, o trabalho em campo segue uma sequência rítmica que protege a embreagem e aproveita a inércia do conjunto rotativo:
            </p>
          </div>

          <div className="space-y-6">
            {/* Passo 1 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  1
                </span>
                Partida Segura no Solo (Motor Frio vs. Motor Quente)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Nunca tente dar partida com a roçadeira pendurada no cinto, pois o cabeçote pode girar repentinamente na altura das pernas.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Apoie a máquina em chão firme e plano com a ferramenta de corte livre de qualquer contato com grama ou terra, pressione o bulbo injetor de combustível de 5 a 7 vezes e feche o afogador caso o motor esteja frio.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Puxe o manípulo até eliminar a folga inicial do retrátil e dê puxadas curtas e firmes sem esticar a corda até o final; assim que o motor der o primeiro sinal de explosão, abra o afogador imediatamente para não afogar a vela, conforme detalhamos no guia de{' '}
                <a href="/como-ligar-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como ligar roçadeira
                </a>{' '}
                passo a passo.
              </p>
            </div>

            {/* Passo 2 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  2
                </span>
                O Movimento de Pêndulo pelo Tronco (Direita para a Esquerda)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Engate a máquina no cinto, posicione os pés afastados na largura dos ombros para garantir base firme e inicie a varredura girando a cintura em movimento pendular suave, nunca remando apenas com os braços.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Como a ponteira gira no sentido anti-horário (vista de cima), o corte ativo deve sempre ocorrer da direita para a esquerda, mantendo o carretel ou a lâmina paralelo ao terreno na altura desejada (cerca de 5 a 10 cm do solo).
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Ao operar nessa direção, o quadrante frontal esquerdo do cabeçote — correspondente à posição entre 8 horas e 11 horas de um relógio — corta os caules e projeta toda a massa vegetal cortada e eventuais pedrinhas para o lado esquerdo já limpo, longe das suas botas.
              </p>
            </div>

            {/* Alerta Técnico sobre Zona de Rebote / Kickback */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl shadow-sm">
              <div className="flex items-center gap-2 font-bold text-amber-900 text-lg mb-2">
                <AlertTriangle className="text-amber-700 shrink-0" />
                <span>Atenção à Zona de Rebote (Kickback) ao Usar Lâmina Metálica</span>
              </div>
              <p className="text-sm sm:text-base text-amber-950 leading-relaxed m-0">
                Quando estiver utilizando lâmina de 2 ou 3 pontas ou serra circular, jamais encoste o quadrante frontal direito do disco (entre 12 horas e 4 horas do relógio) em caules grossos ou tocos. O sentido de rotação nessa região empurra a lâmina violentamente para trás e para a direita em um efeito conhecido como contragolpe (kickback), que pode tirar o controle do guidão ou entortar o eixo cardã.
              </p>
            </div>

            {/* Passo 3 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  3
                </span>
                Técnica de Corte em 2 Etapas para Mato Alto (Topo ➔ Base)
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Se o capim ou a braquiária ultrapassar 40 centímetros de altura, tentar cortar direto rente ao chão na primeira passada fará as hastes longas se enrolarem no pescoço da transmissão, travando o cabeçote e queimando a embreagem.
              </p>
              <p className="mb-5 text-sm sm:text-base text-gray-700 leading-relaxed">
                Para fazer uma{' '}
                <a href="/limpeza-de-terreno-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  limpeza de terreno com roçadeira
                </a>{' '}
                pesada sem forçar o motor, aplique o método profissional de duas passadas:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-[#16A34A]/30 bg-[#F0FDF4]">
                  <div className="inline-block bg-[#15803d] text-white text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase">
                    1º Movimento (Direita ➔ Esquerda)
                  </div>
                  <h4 className="font-bold text-[#166534] text-base mb-2">
                    Desbaste da Metade Superior
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed m-0">
                    Eleve o cabeçote até a metade da altura da touceira e varra da direita para a esquerda, triturando a ponta da vegetação e abrindo visão clara sobre pedras, formigueiros ou tocos escondidos na base.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50">
                  <div className="inline-block bg-[#1a1a1a] text-[#4ade80] text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase">
                    2º Movimento (Passada na Base)
                  </div>
                  <h4 className="font-bold text-gray-900 text-base mb-2">
                    Corte Final na Base do Caule
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed m-0">
                    Abaixe o cabeçote para a altura final de acabamento (5 a 10 cm do chão) e corte o restante do talo sem risco de embuchamento na ponteira, avançando um passo firme para a frente a cada ciclo concluído.
                  </p>
                </div>
              </div>
            </div>

            {/* Passo 4 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  4
                </span>
                Controle do Gatilho e Proteção da Embreagem Centrífuga
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                Muitos usuários acreditam que trabalhar com meio acelerador economiza gasolina ou preserva o motor, quando na verdade ocorre exatamente o oposto.
              </p>
              <p className="mb-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                A embreagem centrífuga da roçadeira precisa de alta rotação (acima de 6.000 RPM) para que suas sapatas se expandam com pressão total contra o tambor; além disso, o carretel de nylon depende da força centrífuga máxima para manter os fios esticados como lâminas rígidas.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Por isso, acione o acelerador totalmente durante o arco de corte ativo da direita para a esquerda e alivie o gatilho apenas no breve retorno do pêndulo ou ao caminhar entre um canteiro e outro.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 5: TABELA DE PROTOCOLO ANTES E DEPOIS + MANUTENÇÃO PÓS-USO
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
            Cuidados Antes e Depois da Operação e Manutenção Pós-Uso
          </h2>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            A durabilidade de uma roçadeira é decidida nos cinco minutos anteriores à partida e nos dez minutos seguintes ao desligamento do motor no fim do expediente:
          </p>

          {/* Tabela Resumo de Rotina Operacional */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Momento</th>
                  <th className="p-3.5 sm:p-4">Componente</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Procedimento Técnico Obrigatório</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Antes do Uso</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Parafusos, Saia e Porca da Lâmina</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Conferir reaperto da mesa do guidão, parafusos da saia defletora e aperto anti-horário da porca do cabeçote</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Antes do Uso</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Filtro de Ar e Tanque</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Checar se a espuma do filtro está limpa e abastecer mistura fresca preparada há menos de 15 dias</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Após o Uso</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Aletas do Cilindro e Ponteira</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Aguardar o motor esfriar e remover com escova seca toda a palha presa nas entradas de ar e ao redor do flange da ponteira</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Após o Uso (Parada &gt; 15 dias)</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Tanque e Carburador</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Drenar a gasolina do tanque para um galão vedado e ligar a máquina em marcha lenta até o motor apagar por falta de combustível</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">A Cada 15 a 20 Horas</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Caixa de Engrenagens (Transmissão)</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Abrir o bujão lateral da ponteira e repor de 5g a 10g de graxa para engrenagens de alta rotação</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-4">
            <h3 className="text-xl font-bold text-[#166534] mb-4">
              Como Evitar Entupimento no Carburador e Desgaste na Ponteira
            </h3>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              A gasolina brasileira contém etanol na composição, que absorve umidade do ar e forma uma borra gelatinosa capaz de colar as membranas internas caso o combustível fique esquecido dentro da máquina parada no galpão.
            </p>
            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Esvaziar o tanque e deixar o motor funcionar até consumir a última gota do bulbo evita que você precise desmontar o sistema; mas, se a máquina já ficou guardada com gasolina velha e estiver falhando, siga nosso guia de{' '}
              <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como limpar o carburador da roçadeira
              </a>
              .
            </p>
            <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
              Outro hábito indispensável para quem quer que a transmissão dure anos é verificar periodicamente o bujão lateral do cabeçote e aplicar o lubrificante indicado em nosso comparativo sobre{' '}
              <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                qual a melhor graxa para roçadeira
              </a>
              , além de seguir o protocolo correto de{' '}
              <a href="/como-guardar-rocadeira-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                como guardar roçadeira a gasolina
              </a>{' '}
              pendurada na vertical em local seco e ventilado.
            </p>
          </div>
        </section>

        {/* ===================================================================
            SEÇÃO 6: FAQ (PERGUNTAS FREQUENTES - PRIMEIRO ABERTO POR PADRÃO)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            FAQ – Perguntas Frequentes sobre Como Usar Roçadeira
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
            SEÇÃO 7: CONCLUSÃO (BOX ESCURO NOBRE COM BARRA VERDE)
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Técnica e Equilíbrio Valem Mais que Força Bruta
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Aprender como usar roçadeira com eficiência não exige esforço físico extremo, mas sim o alinhamento entre a regulagem do cinto duplo, a escolha correta entre nylon ou lâmina e a varredura sincronizada da direita para a esquerda.
              </p>
              <p className="mb-4 leading-relaxed">
                Quando o cabeçote flutua equilibrado a 10 centímetros do chão e o operador utiliza a rotação da cintura com aceleração firme no arco de corte, o rendimento diário dobra sem sobrecarregar a coluna nem patinar a embreagem.
              </p>
              <p className="mb-0 leading-relaxed">
                Aliando o uso rigoroso dos EPIs com a limpeza pós-uso das aletas e a drenagem do carburador antes de guardar a máquina, seu equipamento estará sempre pronto para pegar na primeira puxada em qualquer temporada de roçada!
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. AVATAR CIRCULAR DO AUTOR + DICA DE OURO DO JOSÉ AILTON
            =================================================================== */}
        <div className="w-full flex justify-center mt-12 mb-4">
          <a href="/author/jose-ailton/" aria-label="Ver perfil operacional de José Ailton da Silva">
            <img
              src="/images/autores/José Ailton da Silva-thumb.webp"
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
              Dica de Ouro do José Ailton: O Teste de Equilíbrio de 5 Segundos
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Antes de dar a partida pela manhã, abasteça o tanque até a metade (para simular o peso médio real de trabalho), engate a máquina no cinto e solte o guidão com o motor desligado.
              </p>
              <p className="mb-0">
                Se você precisar fazer qualquer força nos braços para levantar a ponteira ou segurar o motor para baixo, pare um minuto e mude a argola de furo na régua do tubo: esse simples ajuste economiza horas de dor nos ombros no fim do dia.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          9. EXIT INTENT POPUP (ROÇADEIRAS)
          ===================================================================== */}
      <ExitIntentPopuprocadeira />
    </div>
  );
};

export default ComoUsarRocadeira;
