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
// COMPONENTE PRINCIPAL DO TUTORIAL: COMO LIMPAR O CARBURADOR DA ROÇADEIRA
// ============================================================================
export const ComoLimparOCarburadorDaRocadeira: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      q: "Posso usar WD-40 para limpar o carburador da roçadeira?",
      a: [
        "Não! O uso de WD-40 para desentupir carburador é um erro técnico clássico: embora seja um ótimo lubrificante e desengripante para parafusos externos, sua fórmula deixa uma película oleosa que não dissolve o verniz da gasolina velha.",
        "Pior ainda, esse filme de óleo retém poeira fina dentro dos giclês; utilize sempre spray descarbonizante específico (Car 80 ou similar), que dissolve a goma e evapora 100% a seco."
      ]
    },
    {
      q: "Posso passar uma agulha de costura ou arame de aço dentro dos furinhos (giclês) do carburador?",
      a: [
        "Jamais faça isso: os orifícios calibrados do carburador são feitos em latão ou alumínio macio com precisão de centésimos de milímetro.",
        "Se você enfiar um arame de aço ou agulha, vai alargar ou riscar o giclê para sempre, fazendo a roçadeira trabalhar afogada e beber o dobro de combustível sem aceitar regulagem."
      ]
    },
    {
      q: "Qual é a ordem correta de montagem da junta e da membrana (diafragma) do carburador?",
      a: [
        "Essa é a dúvida que mais dá erro na bancada: no lado da tampa metálica de dosagem (onde fica o balancim da agulha), coloque PRIMEIRO a junta de papel/fibra encostada no alumínio do carburador e, por cima dela, a membrana preta do diafragma.",
        "Já no lado oposto (lado da bomba e do bulbo injetor primer), a ordem se inverte: a membrana fina da bomba vai direto encostada no alumínio do corpo e a junta grossa vai por cima dela."
      ]
    },
    {
      q: "Por que o bulbo injetor (primer) não enche de gasolina mesmo depois de limpar o carburador?",
      a: [
        "Existem três causas diretas: as duas mangueiras (entrada e retorno) foram conectadas invertidas, o filtro pescador dentro do tanque está entupido ou a membrana do diafragma ficou montada virada ao contrário sem acionar a agulha."
      ]
    },
    {
      q: "Quando devo apenas limpar o carburador e quando preciso comprar um kit reparo de juntas novo?",
      a: [
        "Se a membrana preta do diafragma ainda estiver macia e flexível como uma luva cirúrgica, a limpeza com descarbonizante resolve 100%.",
        "Porém, se a membrana estiver dura, ressecada fazendo barulho de plástico seco (efeito 'casca de ovo') ou furada, a limpeza sozinha não basta: substitua o kit de membranas e agulha."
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
            src="/images/rocadeiras/como-limpar-o-carburador-da-rocadeira.webp"
            alt="Mãos de mecânico com luvas nitrílicas aplicando jato de spray descarbonizante nos canais internos do carburador de uma roçadeira sobre bandeja metálica"
            title="Como Limpar o Carburador da Roçadeira: Passo a Passo Completo de Oficina"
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
            Manutenção Mecânica de Alimentação 2T
          </span>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight text-[#1a1a1a]">
            Como Limpar o Carburador da Roçadeira:{' '}
            <span className="text-[#166534]">Passo a Passo de Oficina</span>
          </h1>

          <p className="text-[#333533] text-base sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
            Aprenda como desmontar, descarbonizar a micropeneira e os giclês sem descalibrar as agulhas, a ordem exata das membranas na montagem e por que você nunca deve usar WD-40 ou arame.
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
          CONTEÚDO CENTRALIZADO
          ===================================================================== */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* ===================================================================
            2. INTRODUÇÃO DIRETA DE CAMPO (1 frase por <p>, mb-5, zero negrito)
            =================================================================== */}
        <div className="prose prose-lg text-gray-700 max-w-none mb-12">
          <p className="lead text-xl text-gray-800 border-l-4 border-[#16A34A] pl-5 py-1 mb-5">
            Quando a roçadeira pega na partida mas morre no exato segundo em que você aperta o gatilho do acelerador, em 90% das vezes o culpado é o verniz de gasolina velha entupindo as galerias microscópicas do carburador.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Basta o equipamento ficar guardado duas ou três semanas com mistura no tanque (ou com combustível aditivado incompatível, como explicamos no guia sobre <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">qual a melhor gasolina para roçadeira</a>) para a gasolina evaporar e deixar uma borra pegajosa de óleo 2 tempos colada na peneirinha interna e na agulha do diafragma.
          </p>
          <p className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg">
            Aprender como limpar o carburador da roçadeira na sua própria bancada economiza o valor de uma peça nova e devolve a resposta imediata do motor em menos de 30 minutos.
          </p>
          <p className="mb-0 text-gray-700 leading-relaxed text-base sm:text-lg">
            Abaixo, montei a tabela de diagnóstico por sintoma, a lista de ferramentas seguras e o passo a passo cirúrgico de desmontagem, limpeza química e remontagem das membranas.
          </p>
        </div>

        {/* ===================================================================
            3. TABELA DE DIAGNÓSTICO + MATERIAIS E FERRAMENTAS NA BANCADA
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Diagnóstico Rápido: Qual Parte do Carburador Está Suja?
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Antes de soltar o primeiro parafuso, identifique na tabela abaixo qual componente interno está travado de acordo com o comportamento da sua máquina:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                <tr>
                  <th className="p-3.5 sm:p-4">Sintoma no Motor</th>
                  <th className="p-3.5 sm:p-4">Peça Interna Obstruída</th>
                  <th className="p-3.5 sm:p-4 text-[#4ade80]">Ação Corretiva na Limpeza</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Liga na lenta, mas apaga ("afoga de ar") ao acelerar</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Micropeneira interna ou giclê de alta (H) entupido por verniz</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Lavar a telinha metálica e injetar spray descarbonizante nos canais</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Bulbo injetor (primer) fica murcho ou não puxa gasolina</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Membrana da bomba colada ou válvula de retenção suja</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Descolar a membrana com cuidado e limpar a face sob o bulbo</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Vaza gasolina pelo filtro de ar e encharca a vela</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Cisco preso na ponta emborrachada da agulha do balancim</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Limpar a sede da agulha com jato de spray e testar a mola do balancim</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-green-50/30">
                  <td className="p-3.5 sm:p-4 font-bold text-gray-900">Não segura marcha lenta mesmo limpando os canais</td>
                  <td className="p-3.5 sm:p-4 text-gray-700">Diafragma preto ressecado ("duro") ou junta do coletor rasgada</td>
                  <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Trocar o kit reparo de membranas e reaperto cruzado da base</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Checklist de Ferramentas */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#15803d] text-white p-2.5 rounded-xl shrink-0">
                <Wrench size={22} />
              </div>
              <h3 className="text-xl font-black text-[#1a1a1a] uppercase tracking-tight m-0">
                Ferramentas e Insumos Necessários na Bancada
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex items-center gap-2.5">
                <Check size={18} className="text-[#16A34A] shrink-0" />
                <span>Spray Descarbonizante específico para carburadores (com canudo extensor)</span>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex items-center gap-2.5">
                <Check size={18} className="text-[#16A34A] shrink-0" />
                <span>Chave Philips média/pequena de ponta firme e chave Allen 4 mm ou 5 mm</span>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex items-center gap-2.5">
                <Check size={18} className="text-[#16A34A] shrink-0" />
                <span>Pincel de cerdas macias + Pano branco limpo ou bandeja magnética</span>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex items-center gap-2.5">
                <Check size={18} className="text-[#16A34A] shrink-0" />
                <span>Óculos de proteção (obrigatório contra respingos de solvente nos olhos)</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. PREPARAÇÃO E REMOÇÃO DO CARBURADOR DA ROÇADEIRA
            =================================================================== */}
        <section className="mb-14 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3">
            Fase 1: Preparação e Remoção Segura do Carburador
          </h2>

          <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
            Nunca tente abrir o carburador com ele pendurado na máquina no meio da terra; siga os três passos de isolamento na bancada:
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                <ShieldAlert size={20} />
              </div>
              <h3 className="font-bold text-gray-900 text-base">
                1. Segurança e Motor Frio
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Certifique-se de que o motor esteja 100% frio, desconecte o cachimbo da vela de ignição (regra básica de{' '}
                <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como evitar acidentes com roçadeira
                </a>
                ) e abra e feche a tampa do tanque rapidamente para aliviar a pressão residual das mangueiras.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                <Wrench size={20} />
              </div>
              <h3 className="font-bold text-gray-900 text-base">
                2. Acesso e Foto das Mangueiras
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Retire a tampa e a espuma do filtro de ar, tire uma foto com o celular mostrando a posição do cabo do acelerador e qual mangueira é a de entrada (vem do filtro pescador) e qual é o retorno, e solte os 2 parafusos longos de fixação.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-2">
              <div className="bg-[#15803d] text-white p-2 rounded-xl w-fit">
                <Check size={20} />
              </div>
              <h3 className="font-bold text-gray-900 text-base">
                3. Proteção do Coletor e Bandeja
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Assim que puxar o carburador para fora, tampe a boca do coletor do cilindro com um pano limpo sem fiapos e disponha a peça sobre um pano branco ou papel toalha numerado para não perder nenhuma mola.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. BANNER DO MEIO (ÓLEO 2 TEMPOS)
            =================================================================== */}
        <div className="my-12 flex justify-center">
          <BunnerDoMeiooleo2tempos />
        </div>

        {/* ===================================================================
            6. LIMPEZA INTERNA E EXTERNA DO CARBURADOR (PASSO A PASSO)
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Fase 2: Passo a Passo da Limpeza Externa e Interna
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Com o carburador sobre o pano branco, siga esta sequência exata de 4 etapas para dissolver toda a borra sem agredir as vedações:
            </p>
          </div>

          <div className="my-6 flex flex-col items-center">
            <img
              src="/images/rocadeiras/pecas-internas-carburador-rocadeira.webp"
              alt="Carburador de diafragma de roçadeira 2 tempos desmontado em ordem sobre pano branco na bancada mostrando corpo de alumínio, micropeneira, balancim da agulha, membrana preta do diafragma, junta e bulbo primer"
              title="Ordem das peças internas do carburador da roçadeira na bancada"
              width={800}
              height={533}
              className="rounded-2xl shadow-md border border-gray-200 max-w-full h-auto object-cover"
              loading="lazy"
            />
            <span className="text-xs text-gray-500 italic mt-2 text-center">
              Organização de oficina: alinhar o corpo, a junta, a membrana do diafragma, o bulbo primer e os 4 parafusos em fila evita inversões na montagem.
            </span>
          </div>

          <div className="space-y-6">
            {/* Passo 1 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  1
                </span>
                Limpeza da parte externa antes de abrir
              </h3>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Passe o pincel firme com um pouco de gasolina limpa ou spray descarbonizante por toda a carcaça externa do carburador ainda fechado e seque com pano de microfibra; isso impede que a crosta de terra e serragem de fora caia dentro dos giclês na hora em que você remover as tampas.
              </p>
            </div>

            {/* Passo 2 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  2
                </span>
                Abertura cuidadosa das tampas e remoção das membranas
              </h3>
              <p className="mb-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                Solte os 4 parafusos Philips da tampa do bulbo primer e da tampa metálica inferior pressionando a chave firme para baixo para não espanar a fenda.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                DesCole a membrana preta do diafragma e a junta com extremo cuidado (sem puxar com chave de fenda afiada) e separe-as no canto seco da bancada, pois o jato direto de solvente forte faz a borracha inchar e deformar.
              </p>
            </div>

            {/* Passo 3 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  3
                </span>
                Desobstrução da micropeneira, agulha e canais com descarbonizante
              </h3>
              <p className="mb-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                Localize a pequena peneirinha redonda de tela metálica alojada no corpo de alumínio (é ali que 80% da sujeira para): aplique o spray descarbonizante com o canudo direto sobre ela e nos furos internos até ver o jato sair limpo do outro lado.
              </p>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Pressione levemente o balancim da agulha para abrir a sede e dê uma borrifada curta para expulsar qualquer cisco — jamais introduza agulhas, clipes ou fios de aço nos furinhos calibrados.
              </p>
            </div>

            {/* Passo 4 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-3 mb-3">
                <span className="bg-[#15803d] text-white w-8 h-8 rounded-full flex items-center justify-center text-base font-black shrink-0">
                  4
                </span>
                Secagem completa à sombra antes de fechar
              </h3>
              <p className="mb-0 text-sm sm:text-base text-gray-700 leading-relaxed">
                Se tiver compressor, aplique ar comprimido com pressão moderada e à distância (nunca sopre ar forte com as membranas ou a mola do balancim soltas para a mola não voar longe); caso não tenha compressor, seque a carcaça com papel toalha absorvente e deixe evaporar à sombra por 5 minutos.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. MONTAGEM, REINSTALAÇÃO E PREVENÇÃO
            =================================================================== */}
        <section className="mb-14 space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase tracking-tight border-b-2 border-gray-100 pb-3 mb-4">
              Fase 3: Montagem Cruzada, Reinstalação e Prevenção
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              A remontagem exige vedação perfeita para que os pulsos de vácuo do cárter consigam bombear a gasolina do tanque:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="font-bold text-[#166534] text-lg">
                1. Montagem e Aperto em X
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Alinhe as juntas e o diafragma nos pinos-guia sem deixar vincos (confirmando que o pino central da membrana encosta no balancim) e aperte os 4 parafusos da tampa em formato de X (cruzado) com força manual firme e uniforme.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="font-bold text-[#166534] text-lg">
                2. Reinstalação e Ajuste Final
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Reconecte as mangueiras de entrada e retorno conferindo a foto inicial, encaixe o cabo do acelerador, aperte o bulbo primer 6 vezes até encher de gasolina e, após dar a partida, faça o ajuste fino de lenta caso necessário seguindo o guia de{' '}
                <a href="/como-regular-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como regular o carburador da roçadeira
                </a>
                .
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-3">
              <h3 className="font-bold text-[#166534] text-lg">
                3. Prevenção Contra Novas Borras
              </h3>
              <p className="mb-0 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Prepare sempre combustível novo seguindo a proporção correta de{' '}
                <a href="/como-temperar-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como temperar a gasolina da roçadeira
                </a>{' '}
                com um lubrificante certificado do nosso ranking de{' '}
                <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  melhor óleo 2 tempos para roçadeira
                </a>
                .
              </p>
            </div>
          </div>

          {/* Quadro de Alerta: WD-40 vs Spray Descarbonizante */}
          <div className="bg-amber-50 p-6 sm:p-8 rounded-2xl border border-amber-200">
            <h3 className="text-xl font-black text-amber-950 uppercase tracking-tight mb-3 flex items-center gap-2">
              <AlertTriangle size={24} className="text-amber-700 shrink-0" /> Alerta de Oficina: Por Que NUNCA Usar WD-40 Dentro do Carburador?
            </h3>
            <p className="mb-3 text-sm sm:text-base text-amber-950 leading-relaxed">
              Muitos operadores aplicam WD-40 achando que ele limpa os giclês, mas a química dele foi feita para lubrificar dobradiças e repelir água, não para dissolver verniz petroquímico de gasolina oxidada.
            </p>
            <p className="mb-0 text-sm sm:text-base text-amber-950 leading-relaxed">
              Além de não derreter a goma, o WD-40 deixa um resíduo oleoso nas galerias de ar que cola a poeira fina aspirada e faz a roçadeira afogar nas primeiras puxadas (se isso já aconteceu, veja{' '}
              <a href="/como-desafogar-rocadeira" className="text-[#166534] font-bold underline">
                como desafogar a roçadeira em 2 minutos
              </a>
              ); use exclusivamente spray descarbonizante volátil (Car 80 ou limpa-carburador).
            </p>
          </div>
        </section>

        {/* ===================================================================
            8. PERGUNTAS FREQUENTES (FAQ EM ACORDEÃO EXPANSÍVEL)
            =================================================================== */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">
            Perguntas Frequentes sobre Limpeza de Carburador de Roçadeira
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
            9. CONCLUSÃO (BOX ESCURO NOBRE) + DICA DO JOSÉ AILTON + AUTOR
            =================================================================== */}
        <section className="mt-16 pt-12 border-t-4 border-[#16A34A]">
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-[#16A34A] to-green-600"></div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Conclusão: Carburador Limpo é Motor Forte na Primeira Puxada
            </h2>

            <div className="prose prose-lg text-gray-300 max-w-none mx-auto font-medium space-y-4 text-sm sm:text-base">
              <p className="mb-4 leading-relaxed">
                Limpar o carburador da roçadeira com calma, bancada organizada e spray descarbonizante resolve a grande maioria das falhas de aceleração sem que você precise gastar com peças novas ou mão de obra.
              </p>
              <p className="mb-4 leading-relaxed">
                Lembre-se sempre de preservar a borracha do diafragma longe do solvente forte, desobstruir a micropeneira interna apenas com jato químico e apertar a tampa de forma cruzada.
              </p>
              <p className="mb-0 leading-relaxed">
                Adote o hábito de esgotar a gasolina antes de guardar a máquina por longos períodos e tenha uma roçadeira sempre pronta para acelerar fundo no trecho!
              </p>
            </div>
          </div>
        </section>

        {/* Avatar Circular do Autor + Box Dica de Ouro do José Ailton */}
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
              Dica de Ouro do José Ailton: Sempre Troque ou Lave o Filtro Pescador Dentro do Tanque
            </h3>
            <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
              <p className="mb-3">
                Vejo muito roçador deixar o carburador brilhando na bancada, montar na máquina e, dez minutos depois, a roçadeira voltar a falhar do mesmo jeito.
              </p>
              <p className="mb-0">
                O motivo é simples: o filtro pescador (aquele pesinho de feltro ou cerâmica na ponta da mangueira dentro do tanque) continuou sujo e soltando farelo para a micropeneira do carburador; aproveite que o tanque está aberto, puxe o pescador com um gancho de arame limpo e lave ou troque o feltro junto com a limpeza do carburador!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Intent Popup de Óleo 2 Tempos */}
      <ExitIntentPopupoleo2tempos />
    </div>
  );
};

export default ComoLimparOCarburadorDaRocadeira;
