import React, { useState } from 'react';
import { BunnerDoMeiofiodenylonpararocadeira as BannerDoMeio } from './BunnerDoMeiofiodenylonpararocadeira';
import { ExitIntentPopupfiodenylonpararocadeira as ExitIntentPopup } from './ExitIntentPopupfiodenylonpararocadeira';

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

const Info = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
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

const Clock = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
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
// COMPONENTE PRINCIPAL DO TUTORIAL: COMO USAR ROÇADEIRA COM FIO DE NYLON
// ============================================================================
export const ComoUsarRocadeiraComFioDeNylon: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList: { q: string; a: React.ReactNode[] }[] = [
    {
      q: "Por que o fio de nylon da minha roçadeira quebra toda hora na saída do carretel?",
      a: [
        "Na maioria das vezes, a quebra repetida acontece por dois motivos: fio ressecado por estoque antigo ou contato direto do nylon com muros, pedras e alambrados em aceleração máxima.",
        "Deixar o nylon submerso em água antes da recarga devolve elasticidade à poliamida, e aliviar ligeiramente o gatilho ao contornar concreto evita que a ponta chicoteie e parta no ilhós."
      ]
    },
    {
      q: "Qual é o comprimento certo das pontas do fio de nylon para fora do cabeçote?",
      a: [
        "O ideal fica entre 10 cm e 15 cm de cada lado, sempre limitado pela faca aparadora fixada na saia de proteção da roçadeira.",
        "Pontas longas demais aumentam o arrasto no ar, derrubam a rotação do motor e fazem a embreagem superaquecer rapidamente."
      ]
    },
    {
      q: "Devo acelerar no máximo ou usar meia aceleração ao roçar com nylon?",
      a: [
        "Durante o arco de corte na vegetação livre, mantenha a aceleração firme e constante para que a força centrífuga deixe o fio rígido como uma lâmina fina.",
        "Meia aceleração no mato denso faz o fio dobrar para trás, mastigar o capim e patinar as sapatas da embreagem."
      ]
    },
    {
      q: "O carretel pode encostar ou arrastar no chão durante a roçada?",
      a: [
        "Não deve arrastar no solo, exceto no toque rápido e intencional feito nos modelos bate-libera (automáticos) para soltar alguns centímetros de fio novo.",
        "Arrastar a bobina continuamente no chão desgasta a tampa inferior por atrito, joga terra para dentro das molas e pode travar o sistema de alimentação."
      ]
    },
    {
      q: "Em quais áreas o fio de nylon é melhor do que a lâmina metálica?",
      a: [
        "O fio de nylon é obrigatório em gramados residenciais, canteiros, bordas de calçada, ao redor de troncos de árvores, cercas e terrenos com pedras escondidas.",
        <>
          Para mato muito alto ou caules grossos em áreas limpas de pedras, vale conferir nosso guia sobre{' '}
          <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
            qual lâmina ou disco usar na roçadeira
          </a>{' '}
          sem forçar a transmissão.
        </>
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
            src="/images/rocadeiras/como-usar-rocadeira-com-fio-de-nylon.webp"
            alt="Operador equipado com viseira, abafador, luvas e perneiras cortando gramado com roçadeira com fio de nylon"
            title="Como Usar Roçadeira com Fio de Nylon: Técnica de Corte Sem Quebras"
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
            Guia Prático de Campo • Fio de Nylon & Carretel
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Como Usar Roçadeira com Fio de Nylon:{' '}
            <span className="text-[#166534]">Técnica de Corte Sem Quebras</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Aprenda a regular o cinto na altura certa, ajustar a ponta do fio entre 10 e 15 cm, cortar usando apenas a extremidade do nylon e preservar o motor sem estourar o carretel.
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
        <ExitIntentPopup />

        {/* Introdução Direta de Campo (1 frase por <p>, mb-5, sem negrito no texto corrido) */}
        <div className="prose prose-lg text-gray-700 max-w-none mb-12">
          <p className="lead text-xl text-gray-800 border-l-4 border-[#16A34A] pl-5 py-1 mb-5">
            Quando o fio de nylon arrebenta a cada cinco minutos ou mastiga a grama deixando o corte todo arrepiado, o problema quase nunca é falta de potência do motor.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Na prática do campo, a quebra prematura do nylon vem da combinação entre fio ressecado, pontas fora de medida e técnica errada ao encostar o centro do carretel direto na touceira.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Diferente da lâmina de aço, o nylon corta por força centrífuga pura, funcionando como uma navalha flexível apenas nos últimos centímetros da extremidade.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, você confere o passo a passo completo da preparação de segurança, escolha da bitola, regulagem do cinto e controle do gatilho para render o dobro sem desperdiçar linha.
          </p>
        </div>

        {/* =====================================================================
            3. DIAGNÓSTICO: COMO FUNCIONA E ESCOLHA DE NYLON / CARRETEL
            ===================================================================== */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-5">
            Como Funciona a Roçadeira com Fio de Nylon e Por Que Ele Quebra?
          </h2>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Ao acionar o acelerador, a rotação do motor passa pelo eixo de transmissão e gira o cabeçote em alta velocidade, esticando as duas pontas de poliamida pela força centrífuga.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            É exatamente na ponta extrema do fio que a velocidade linear atinge o ponto máximo, gerando impacto suficiente para seccionar folhas e caules finos com corte limpo.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Se você trabalhar com fio fino demais para capim fibroso, deixar as pontas passarem da faca limitadora ou enfiar o cabeçote inteiro dentro do mato, a linha dobra, perde velocidade e esquenta até soldar ou partir no ilhós.
          </p>

          {/* Tabela Comparativa de Perfis de Nylon */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mt-6">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Perfil do Fio</th>
                  <th className="p-3.5 sm:p-4">Comportamento no Corte</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Onde Rende Melhor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Perfil Redondo</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Menor arrasto aerodinâmico e desliza suave ao raspar em muros e pedras.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Gramados domésticos e acabamentos perto de obstáculos</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Perfil Quadrado</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Quatro arestas vivas que fatiam o talo como pequena navalha sem amassar a folha.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Capim denso, ervas resistentes e terrenos maiores</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Perfil Estriado / Torcido</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Corte agressivo com redução de assobio do ar em altas rotações.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Manutenção rápida de áreas médias e médias-altas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-5 mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Se quiser comparar resistência de cada marca antes da próxima compra, vale consultar nosso comparativo sobre{' '}
            <a href="/qual-o-melhor-fio-de-nylon-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
              qual o melhor fio de nylon para roçadeira
            </a>{' '}
            testado no trecho.
          </p>
        </section>

        {/* =====================================================================
            4. MATERIAIS E FERRAMENTAS NECESSÁRIAS (ZERO LINKS EXTERNOS)
            ===================================================================== */}
        <section className="mb-12 bg-gray-50 p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Wrench className="text-[#166534] shrink-0" />
            <h2 className="text-2xl font-black text-[#1a1a1a]">
              Materiais e Equipamentos para Separar Antes de Começar
            </h2>
          </div>

          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Deixe tudo conferido na bancada antes de ligar o motor para não precisar interromper o serviço no meio do terreno:
          </p>

          <ul className="space-y-3 text-gray-800 text-sm sm:text-base">
            <li className="flex items-start gap-2.5">
              <Check className="text-[#166534] shrink-0 mt-0.5" size={18} />
              <span>
                Fio de nylon compatível com o cabeçote (entre 2,0 mm e 3,0 mm), observando sempre{' '}
                <a href="/qual-o-tamanho-do-fio-de-nylon-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  qual o tamanho do fio de nylon ideal para sua roçadeira
                </a>
                .
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="text-[#166534] shrink-0 mt-0.5" size={18} />
              <span>
                Carretel manual ou automático bate-libera em bom estado (se o seu estiver gasto, veja nossa análise do{' '}
                <a href="/melhor-carretel-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  melhor carretel para roçadeira
                </a>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="text-[#166534] shrink-0 mt-0.5" size={18} />
              <span>Balde com água limpa para hidratar o nylon na véspera do trabalho e pano seco para enxugar o carretel antes da montagem.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="text-[#166534] shrink-0 mt-0.5" size={18} />
              <span>Alicate de corte para aparar pontas desfiadas no tamanho certo antes de encaixar nos ilhoses.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="text-[#166534] shrink-0 mt-0.5" size={18} />
              <span>
                Kit completo de EPIs obrigatórios: protetor facial (viseira), protetor auricular, luvas aderentes, calça reforçada, perneiras e botas antiderrapantes.
              </span>
            </li>
          </ul>
        </section>

        {/* Banner do Meio Fio de Nylon */}
        <BannerDoMeio />

        {/* =====================================================================
            5. PASSO A PASSO PRÁTICO NUMERADO (4 ETAPAS)
            ===================================================================== */}
        <section className="space-y-12 mt-12">
          <h2 className="text-3xl font-black text-[#1a1a1a] border-b-4 border-[#16A34A] pb-3">
            Passo a Passo: Como Usar Roçadeira com Fio de Nylon com Segurança
          </h2>

          {/* PASSO 1 */}
          <section className="scroll-mt-24">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-5 flex items-center gap-3">
              <span className="bg-[#15803d] text-white w-9 h-9 rounded-full flex items-center justify-center font-black text-base shrink-0">
                1
              </span>
              Preparação da Área, EPIs, Ajuste do Cinto e Hidratação do Fio
            </h3>

            <div className="w-full flex justify-center mb-6">
              <img
                src="/images/rocadeiras/ajuste-cinto-epis-rocadeira-fio-nylon.webp"
                alt="Operador usando viseira, protetor auricular, luvas e botas ajustando o cinto de sustentação da roçadeira com fio de nylon"
                title="Ajuste correto do cinto e EPIs antes da roçada com fio de nylon"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-200 max-w-full h-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Antes de dar partida, percorra o terreno por dez minutos recolhendo pedras soltas, pedaços de arame, cacos de vidro e garrafas escondidas no mato.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Sob força centrífuga, qualquer detrito sólido vira projétil de alta velocidade capaz de quebrar o nylon na hora ou atingir suas pernas e rosto.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Vista viseira facial completa, abafador auricular, luvas antiderrapantes, calça grossa e bota fechada — para revisar todos os cuidados preventivos, confira{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Regule as alças do cinto até que o mosquetão mantenha a máquina equilibrada na altura do quadril, deixando o cabeçote flutuar paralelo ao solo sem pesar nos braços.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se o nylon estiver guardado há meses no seco, mergulhe o rolo em água limpa por algumas horas ou na noite anterior para recuperar a flexibilidade e evitar estilhaços prematuros.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Apenas certifique-se de secar completamente o carretel antes de montar no eixo para não enferrujar molas e peças metálicas internas.
              </p>
            </div>
          </section>

          {/* PASSO 2 */}
          <section className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-5 flex items-center gap-3">
              <span className="bg-[#15803d] text-white w-9 h-9 rounded-full flex items-center justify-center font-black text-base shrink-0">
                2
              </span>
              Ajuste de Comprimento, Espessura e Escolha do Carretel
            </h3>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-6">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Verifique se as duas pontas do fio medem entre 10 cm e 15 cm para fora de cada lado do carretel, respeitando exatamente a faca aparadora da saia de proteção.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Fios longos demais forçam a transmissão, esquentam a embreagem e consomem mais combustível, enquanto deixam a ponta chicotear e mastigar a grama.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Se precisar repor a linha antes de começar, siga o guia prático de{' '}
                <a href="/como-colocar-fio-na-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como colocar fio na roçadeira sem embolar
                </a>{' '}
                ou veja{' '}
                <a href="/como-tirar-e-colocar-o-carretel-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como tirar e colocar o carretel da roçadeira
                </a>{' '}
                sem espanar a rosca esquerda.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-6">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-gray-100 text-gray-800 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3.5 sm:p-4">Tipo de Vegetação</th>
                    <th className="p-3.5 sm:p-4">Bitola Recomendada</th>
                    <th className="p-3.5 sm:p-4">Tipo de Carretel Ideal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Gramados leves e aparos residenciais</td>
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">2,0 mm (até 2,4 mm)</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Manual (máximo controle) ou Bate-Libera leve</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Capim alto, ervas fibrosas e áreas amplas</td>
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">2,4 mm a 3,0 mm</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Semiautomático / Automático reforçado (toque no solo)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
              Fios abaixo de 2,0 mm arrebentam fácil em talos duros, mas colocar bitola grossa demais em máquinas de baixa potência reduz o torque e sobrecarrega o motor.
            </p>
          </section>

          {/* PASSO 3 */}
          <section className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-5 flex items-center gap-3">
              <span className="bg-[#15803d] text-white w-9 h-9 rounded-full flex items-center justify-center font-black text-base shrink-0">
                3
              </span>
              Técnica de Corte com a Ponta do Fio, Altura e Controle do Gatilho
            </h3>

            <div className="w-full flex justify-center mb-6">
              <img
                src="/images/rocadeiras/tecnica-corte-ponta-fio-nylon-rocadeira.webp"
                alt="Detalhe do cabeçote de nylon inclinado cortando apenas com a ponta do fio acima do solo"
                title="Técnica correta de corte usando a ponta do fio de nylon"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-200 max-w-full h-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em vez de empurrar o centro do cabeçote para dentro do mato fechado, mantenha o corpo do carretel recuado e corte utilizando apenas os últimos centímetros da ponta do fio.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Como a velocidade máxima se concentra nessa extremidade, a ponta atua como um bisturi e fatia a grama sem frear a rotação do motor.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Incline levemente o cabeçote mantendo uma altura constante e flutuante sobre o gramado para impedir que a bobina raspe no chão ou bata em pedras.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Execute a varredura em arco suave da direita para a esquerda usando o giro natural do quadril — para dominar toda a postura ergonômica, confira também{' '}
                <a href="/como-usar-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como usar roçadeira com técnica de pêndulo
                </a>
                .
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Durante a passada ativa, mantenha a aceleração firme para que a força centrífuga estique o nylon e a embreagem não patine, soltando o gatilho ao caminhar entre canteiros.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Quando for contornar muros de concreto, postes ou telas metálicas, reduza ligeiramente a rotação para evitar que a ponta chicoteie a parede e quebre na base.
              </p>
            </div>
          </section>

          {/* PASSO 4 */}
          <section className="scroll-mt-24 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-[#1a1a1a] mb-5 flex items-center gap-3">
              <span className="bg-[#15803d] text-white w-9 h-9 rounded-full flex items-center justify-center font-black text-base shrink-0">
                4
              </span>
              Onde Usar Fio de Nylon no Terreno e Cuidados Após a Roçada
            </h3>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                O fio de nylon brilha em gramados residenciais, acabamentos de meio-fio, bordas de jardins, contorno de árvores frutíferas e terrenos com pedras ou raízes aparentes.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Em lotes com mato alto acima de 40 centímetros sem pedras, combine o corte em duas alturas usando o método descrito em{' '}
                <a href="/limpeza-de-terreno-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  limpeza de terreno com roçadeira
                </a>{' '}
                para não enrolar capim comprido no eixo.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Ao terminar o serviço, desligue a máquina, remova restos de seiva e grama presos na faca limitadora da saia e verifique se os ilhoses de saída do carretel não criaram rebarbas cortantes.
              </p>
            </div>
          </section>
        </section>

        {/* =====================================================================
            6. BOX DE ALERTA DE SEGURANÇA
            ===================================================================== */}
        <div className="my-12 bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
          <div className="flex items-start gap-4">
            <AlertTriangle className="text-amber-700 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-black text-amber-900 mb-2 uppercase tracking-wide">
                Alerta de Segurança Antes de Mexer no Carretel
              </h3>
              <p className="text-amber-950 text-sm sm:text-base leading-relaxed mb-3">
                Nunca faça ajustes no comprimento do fio, limpeza da saia limitadora ou abertura da tampa do carretel com o motor ligado ou em marcha lenta.
              </p>
              <p className="text-amber-950 text-sm sm:text-base leading-relaxed">
                Sempre desligue o interruptor, desconecte o cachimbo da vela de ignição (ou retire a bateria) e mantenha crianças e animais a pelo menos 15 metros de distância durante toda a operação.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================================
            7. ERROS COMUNS E MANUTENÇÃO PREVENTIVA
            ===================================================================== */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-5 flex items-center gap-2">
            <ShieldAlert className="text-[#166534] shrink-0" /> Erros Comuns Que Consomem Fio e Como Corrigir
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-8">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Erro Comum</th>
                  <th className="p-3.5 sm:p-4">Efeito na Máquina / Fio</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Correção Imediata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Trabalhar sem a saia ou sem faca limitadora</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Fio fica comprido demais, derruba giros e queima embreagem.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Mantenha a proteção instalada e pontas de 10 a 15 cm.</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Acelerar no máximo encostado em muros</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Chicoteia o concreto e parte o nylon rente ao ilhós.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Diminua a rotação nos cantos e corte só com a ponta.</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Arrastar o carretel no chão</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Gasta a tampa, trava a mola interna e libera fio à toa.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Regule o cinto na altura do quadril e flutue a ponteira.</td>
                </tr>
                <tr className="bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Guardar rolo de nylon sob sol ou telha quente</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Poliamida resseca e estilhaça ao bater em talos médios.</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Armazene à sombra e hidrate em água antes de usar.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex items-start gap-4">
            <Clock className="text-[#166534] shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                Rotina Rápida de Manutenção Pós-Uso
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3">
                Escove o pó de grama da caixa de transmissão e limpe a entrada de ar do motor para preservar a refrigeração na próxima partida.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Guarde o rolo reserva de nylon dentro de um saco fechado na sombra ou com uma esponja úmida por perto, preservando a maciez do material por muito mais tempo.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================================
            8. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO)
            ===================================================================== */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-6 text-center uppercase tracking-tight">
            Perguntas Frequentes sobre Roçadeira com Fio de Nylon
          </h2>

          <div className="space-y-4">
            {faqList.map((item, idx) => (
              <div
                key={idx}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#15803d] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 1}
                    </span>
                    {item.q}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {item.a.map((para, pIdx) => (
                      <p key={pIdx} className="leading-relaxed text-sm sm:text-base">
                        {para}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            9. CONSIDERAÇÕES FINAIS (BOX ESCURO NOBRE) + AUTOR + DICA DE OURO
            ===================================================================== */}
        <section className="bg-[#1a1a1a] text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#4ade80] tracking-tight">
              Considerações Finais: Domine o Fio de Nylon Sem Desperdício
            </h2>
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
              Operar bem uma roçadeira com fio de nylon não depende de força bruta nos braços, mas do equilíbrio entre cinto bem regulado, nylon hidratado e corte executado apenas com a ponta da linha.
            </p>
            <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
              Mantendo as pontas entre 10 cm e 15 cm, limpando pedras do caminho antes da partida e controlando a aceleração perto de muros, o carretel rende muito mais e o motor trabalha sempre leve.
            </p>
          </div>
        </section>

        {/* Avatar Circular do Autor (E-E-A-T) */}
        <div className="w-full flex justify-center my-8">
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

        {/* Box Dica de Ouro do Especialista */}
        <div className="mt-6 bg-green-50 border-l-4 border-[#16A34A] p-6 sm:p-8 rounded-r-2xl shadow-sm flex flex-col sm:flex-row gap-5 items-start">
          <div className="bg-green-100 text-[#166534] p-3 rounded-xl shrink-0">
            <Lightbulb size={26} />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#166534] mb-2 uppercase tracking-wide flex items-center gap-2">
              <Info size={18} className="shrink-0" /> Dica de Ouro de Oficina (Teste do Ilhós)
            </h3>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed mb-3">
              Se o seu fio quebra sempre exatamente na saída do carretel mesmo após hidratar na água, passe o dedo com cuidado nos dois ilhoses metálicos por onde a linha sai.
            </p>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
              Qualquer sulco ou quina afiada criada por areia desgasta e corta o nylon por atrito em segundos — basta girar o ilhós desgastado ou substituí-lo para resolver o problema na hora.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComoUsarRocadeiraComFioDeNylon;
