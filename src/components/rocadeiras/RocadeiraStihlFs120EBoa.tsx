import React, { useState } from 'react';
import { AffiliateCard } from '../AffiliateCard';
import { products } from '../../data/productsrocadeira';
import { BunnerDoMeiorocadeira as BunnerDoMeio } from './BunnerDoMeiorocadeira';
import { ExitIntentPopuprocadeira as ExitIntentPopup } from './ExitIntentPopuprocadeira';

// Ícones SVG Inline Leves (Zero bloat de JS, acessibilidade e PageSpeed 100)
const Check = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const X = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ArrowRight = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const ChevronDown = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const ChevronUp = ({ size = 22, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const Sparkles = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
    <path d="M20 3v4"></path>
    <path d="M22 5h-4"></path>
    <path d="M4 17v2"></path>
    <path d="M5 18H3"></path>
  </svg>
);

const HelpCircle = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const ShoppingBag = ({ size = 26, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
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

const crossSellProducts = {
  "oleo-stihl": {
    name: "Óleo Lubrificante Stihl 2 Tempos 8017",
    link: products["oleo-lubrificante-stihl-2-tempos-8017"]?.link || "https://meli.la/2TVWK2f",
    image: "/images/rocadeiras/thumbs/Oleo Lubrificante Stihl 2 Tempos 8017-thumb.webp"
  },
  "carretel-stihl": {
    name: "Carretel AutoCut 26-2 Original",
    link: products["carretel-autocut-26-2-original"]?.link || "https://meli.la/2FeZ5D5",
    image: "/images/rocadeiras/thumbs/Carretel Para Roçadeira Autocut 26-2 Stihl Original-thumb.webp"
  },
  "kit-epi": {
    name: "Kit Completo de EPIs",
    link: products["kit-seguranca-completo-epis"]?.link || "https://meli.la/1hqH1JJ",
    image: "/images/rocadeiras/thumbs/kit-epis-cross.webp"
  }
};

const faqData: { question: string; answer: React.ReactNode[] }[] = [
  {
    question: "A STIHL FS 120 é uma roçadeira profissional?",
    answer: [
      "Sim, ela atua no patamar de uso profissional leve e semiprofissional exigente, posicionando-se muito acima das máquinas recreativas de entrada.",
      "Sua estrutura de eixo cardã rígido, filtro de longa duração e sistema antivibração suporta rotinas intensas em chácaras, sítios e prestações de serviço."
    ]
  },
  {
    question: "Quantos cavalos tem e qual é o peso da STIHL FS 120?",
    answer: [
      "O motor 2 tempos de 30,8 cm³ entrega 1,3 kW (equivalente a 1,70 HP / 1,8 CV no padrão comercial) com torque constante mesmo em mato alto.",
      "Sem o conjunto de corte e combustível, a máquina pesa 6,3 kg — massa equilibrada ao corpo quando ancorada corretamente no cinto de sustentação."
    ]
  },
  {
    question: "Qual a mistura de combustível e a autonomia por tanque?",
    answer: [
      "A proporção padrão exigida para trabalhar com óleo original Stihl é de 50:1, ou seja, 20 ml de óleo 2 tempos para cada 1 litro de gasolina comum fresca.",
      <>
        Com tanque de 0,64 litro (640 mL), a autonomia média gira entre 40 e 50 minutos em carga pesada — confira nossa análise sobre{' '}
        <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
          qual a melhor gasolina para roçadeira
        </a>{' '}
        para evitar borras no carburador.
      </>
    ]
  },
  {
    question: "A STIHL FS 120 pode usar lâmina e fio de nylon?",
    answer: [
      "Sim, ela trabalha tanto com cabeçote de fio de nylon para acabamentos perto de muros, árvores e cercas quanto com lâminas metálicas de 2 ou 3 pontas em pastos e capoeiras.",
      <>
        Lembre-se apenas de conferir o encaixe nativo de 25,4 mm da linha intermediária antes de comprar discos avulsos — veja também{' '}
        <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
          qual lâmina escolher para cada tipo de mato
        </a>
        .
      </>
    ]
  },
  {
    question: "A STIHL FS 120 é indicada para pequenos jardins residenciais?",
    answer: [
      "Para quintais pequenos e aparos ocasionais ao redor de canteiros, ela costuma ser grande e pesada além do necessário.",
      <>
        Nesses espaços limitados, modelos mais leves como a FS 55 ou opções a bateria oferecem maior agilidade — veja a comparação completa em{' '}
        <a href="/qual-a-melhor-rocadeira-da-stihl" className="text-[#166534] font-semibold hover:underline">
          qual a melhor roçadeira da Stihl
        </a>
        .
      </>
    ]
  },
  {
    question: "Qual o limite de vegetação indicado para a STIHL FS 120?",
    answer: [
      "Ela entrega ótimo rendimento em capim-braquiária, capim alto e arbustos jovens de caule fino.",
      "Para corte frequente de madeira grossa acima da espessura de um polegar ou manejo florestal diário contínuo de 8 horas, o ideal é subir para a FS 161L ou FS 221."
    ]
  }
];

export const RocadeiraStihlFs120EBoa: React.FC = () => {
  const [quizProfile, setQuizProfile] = useState<'chacara' | 'jardim' | 'florestal' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const fs120Product = products["rocadeira-stihl-fs-120"];
  const fs120Url = fs120Product?.link || "https://meli.la/2FVz4xB";
  const fs120Name = fs120Product?.name || "Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl";

  return (
    <div className="font-sans bg-white text-[#1a1a1a]">
      {/* =====================================================================
          1. HERO SECTION (LCP Otimizado + H1 Único + Autor)
          ===================================================================== */}
      <div className="relative bg-[#faf8f5] text-[#1a1a1a] py-14 md:py-20 px-4 overflow-hidden border-t-4 border-t-[#364D3E] border-b border-b-[#e7e1d8]">
        <div className="absolute inset-0 z-0">
          <img
            fetchPriority="high"
            src="/images/rocadeiras/rocadeira-stihl-fs-120-e-boa.webp"
            alt="Operador rural usando roçadeira a gasolina STIHL FS 120 com guidão bicicleta, lâmina de 2 pontas e EPIs completos em capim alto"
            title="Roçadeira STIHL FS 120 é Boa? Análise Completa"
            width={800}
            height={533}
            className="w-full h-full object-cover opacity-10 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff]/90 via-[#faf8f5]/92 to-[#faf8f5]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight text-[#1a1a1a]">
            Roçadeira STIHL FS 120 é Boa em 2026? <br />
            <span className="text-[#166534]">Análise de Bancada e Veredito</span>
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-[#333533] text-sm md:text-base">
            <div className="flex items-center gap-2">
              <span>Por</span>
              <a
                href="/author/carlos-henrique/"
                className="flex items-center gap-2 hover:text-[#166534] transition-colors font-semibold group"
              >
                <img
                  src="/images/autores/carlos-henrique-thumb.webp"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full border-2 border-[#364D3E] group-hover:scale-110 transition-transform object-cover"
                />
                Carlos Henrique Menezes
              </a>
              <span className="text-[#6f6a64]">•</span>
              <span className="text-[#5a5550] text-xs sm:text-sm">Técnico em Mecânica</span>
            </div>
          </div>
        </div>
      </div>

      {/* Container Principal */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ExitIntentPopup />

        {/* ===================================================================
            2. INTRODUÇÃO DIRETA DE OFICINA
            =================================================================== */}
        <div className="space-y-4 prose prose-lg max-w-none text-gray-700 mb-10">
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Na bancada da oficina, a dúvida se a roçadeira STIHL FS 120 é boa costuma vir de quem precisa sair dos modelos leves de jardim mas não quer carregar o peso nem pagar o preço das máquinas florestais pesadas.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Com motor 2 tempos de 30,8 cm³, potência de 1,3 kW (1,70 HP / 1,8 CV) e eixo de transmissão rígido, ela entrega torque firme para atravessar braquiária e capim alto sem perder rotação.
          </p>
          <p className="mb-5 leading-relaxed text-base sm:text-lg">
            Neste review técnico, avaliamos o comportamento real de potência, ergonomia nos 6,3 kg, autonomia do tanque de 640 mL, manutenção preventiva e quando vale escolher a FS 120 frente à FS 55, FS 161L e FS 221.
          </p>
        </div>

        {/* ===================================================================
            3. SIMULADOR RÁPIDO DE PERFIL
            =================================================================== */}
        <div className="my-8 p-6 bg-gradient-to-br from-[#1a1a1a] to-gray-900 text-white rounded-2xl shadow-xl border border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="text-[#4ade80] w-6 h-6 shrink-0" />
            <h2 className="text-xl font-bold">Teste Rápido: A STIHL FS 120 atende o seu terreno?</h2>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Escolha o cenário mais próximo do seu trabalho para ver o veredito imediato:
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setQuizProfile('chacara')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'chacara'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Chácara, Sítio e Mato Alto</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('jardim')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'jardim'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Quintal Residencial Pequeno</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setQuizProfile('florestal')}
              className={`py-3 px-4 rounded-xl font-semibold border-2 transition-all text-left flex justify-between items-center text-sm ${
                quizProfile === 'florestal'
                  ? 'bg-[#15803d] text-white border-[#15803d]'
                  : 'bg-gray-800 border-gray-700 hover:border-[#16A34A]'
              }`}
            >
              <span>Pasto Bruto e Uso 8h/dia</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {quizProfile && (
            <div className="mt-6 p-4 bg-gray-800/80 border border-gray-700 rounded-xl">
              {quizProfile === 'chacara' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Veredito de Bancada: Sim, a{' '}
                  <a href="#item-fs-120" className="text-[#4ade80] underline font-bold">
                    STIHL FS 120 (30,8 cm³)
                  </a>{' '}
                  é a escolha certa — entrega reserva de torque real para capim denso, compensador no carburador e excelente agilidade em áreas médias.
                </p>
              )}
              {quizProfile === 'jardim' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Veredito de Bancada: Evite superdimensionar o equipamento; para gramados pequenos, confira alternativas mais leves em{' '}
                  <a href="#comparativo-linha-stihl" className="text-[#4ade80] underline font-bold">
                    FS 55 vs. FS 120
                  </a>
                  .
                </p>
              )}
              {quizProfile === 'florestal' && (
                <p className="text-sm leading-relaxed text-gray-200">
                  Veredito de Bancada: Para derrubada contínua de brotos lenhosos grossos em grandes fazendas, suba de categoria no{' '}
                  <a href="#comparativo-linha-stihl" className="text-[#4ade80] underline font-bold">
                    comparativo com FS 161L e FS 221
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* ===================================================================
            4. VITRINE RESUMO (Padrão Mobile Sem Scroll Lateral)
            =================================================================== */}
        <div className="mb-16 max-w-[850px] mx-auto bg-white p-3 rounded-2xl sm:p-6 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-6 text-center">
            Resumo Rápido: Avaliação da Roçadeira STIHL FS 120
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                  <th className="p-3 text-left">Modelo / Opção</th>
                  <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                  <th className="p-3 text-center hidden sm:table-cell">Nota</th>
                  <th className="p-3 text-center w-[100px] sm:w-[150px]">Ação</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/80 transition-colors">
                  <td className="p-2 align-middle text-center">
                    <div className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px] border border-gray-200 rounded flex items-center justify-center p-0.5 bg-white mx-auto">
                      <img
                        src="/images/rocadeiras/thumbs/Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl-thumb.webp"
                        alt={fs120Name}
                        title={fs120Name}
                        width={60}
                        height={60}
                        className="max-w-full max-h-full block object-contain mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                  </td>
                  <td className="p-2 align-middle">
                    <a href="#item-fs-120" className="text-sm sm:text-base font-bold text-[#1a1a1a] hover:text-[#166534] hover:underline leading-tight block">
                      STIHL FS 120 (30,8 cm³ / 1,8 CV)
                    </a>
                    <div className="text-[11px] text-gray-600 mt-1 md:hidden">Chácaras, Sítios e Mato Alto</div>
                    <div className="text-[11px] font-bold text-[#166534] mt-0.5 sm:hidden">Nota: 9.6 / 10</div>
                  </td>
                  <td className="p-2 align-middle text-gray-600 text-xs sm:text-sm hidden md:table-cell">
                    Chácaras, Sítios e Mato Alto
                  </td>
                  <td className="p-2 align-middle text-center hidden sm:table-cell">
                    <span className="bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      9.6 / 10
                    </span>
                  </td>
                  <td className="p-2 align-middle text-center">
                    <a
                      href={fs120Url}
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
        </div>

        {/* ===================================================================
            5. ANÁLISE DO PRODUTO + FICHA TÉCNICA + PRÓS E CONTRAS + NOTAS
            =================================================================== */}
        <section id="item-fs-120" className="scroll-mt-24 mb-16">
          <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
            Resumo Técnico • Profissional Leve / Uso Rural
          </span>

          <h2 className="text-3xl font-extrabold text-[#1a1a1a] mb-6 border-l-4 border-[#16A34A] pl-4">
            Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl
          </h2>

          <div className="w-full flex justify-center mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <img
              src="/images/rocadeiras/Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl.webp"
              alt="Roçadeira STIHL FS 120 a gasolina com guidão bicicleta e lâmina de 2 pontas"
              title="Roçadeira STIHL À Gasolina 1.8cv Fs 120 Com Lâmina De 2 Pontas Stihl"
              width={800}
              height={533}
              className="max-h-80 w-auto object-contain mix-blend-multiply"
              loading="lazy"
            />
          </div>

          <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-8">
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Em poucas palavras, a STIHL FS 120 vale a pena porque combina motor forte de 30,8 cm³ com transmissão cardã rígida em um conjunto ainda manobrável de 6,3 kg.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Ela ocupa exatamente o meio-termo entre máquinas domésticas que sofrem em capim alto e equipamentos pesados acima de 8 kg voltados apenas ao desbaste florestal.
            </p>
            <p className="mb-5 leading-relaxed text-base sm:text-lg">
              Seu sistema de filtragem de ar de longa duração com compensador no carburador mantém a mistura estável mesmo quando o filtro acumula poeira fina ao longo da jornada.
            </p>
          </div>

          {/* Ficha Técnica Completa */}
          <div className="overflow-x-auto mb-8">
            <table className="min-w-full border-collapse bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Ficha Técnica</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Especificação Oficial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                <tr>
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800 w-2/5">Cilindrada</th>
                  <td className="px-4 py-3 text-gray-700">30,8 cm³ (Motor 2 Tempos a Gasolina)</td>
                </tr>
                <tr className="bg-[#F0FDF4]/60">
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800">Potência</th>
                  <td className="px-4 py-3 font-semibold text-[#166534]">1,3 kW (1,70 HP / 1,8 CV comerciais)</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800">Peso (sem conjunto de corte)</th>
                  <td className="px-4 py-3 text-gray-700">6,3 kg</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800">Tanque de Combustível</th>
                  <td className="px-4 py-3 text-gray-700">0,64 Litro (640 mL) — autonomia de 40 a 50 min</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800">Transmissão e Empunhadura</th>
                  <td className="px-4 py-3 text-gray-700">Eixo cardã rígido / Guidão aberto tipo bicicleta com antivibração</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 bg-gray-50/70 text-left font-semibold text-gray-800">Furo de Lâmina / Mistura</th>
                  <td className="px-4 py-3 text-gray-700">Furo 25,4 mm (1 polegada) / Mistura 50:1 com óleo Stihl</td>
                </tr>
              </tbody>
            </table>
          </div>

          <AffiliateCard id="rocadeira-stihl-fs-120" />

          {/* Prós e Contras */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-green-50 p-6 rounded-xl border border-green-200">
              <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2 text-lg">
                <Check size={20} className="text-[#166534]" /> Pontos Fortes
              </h3>
              <ul className="space-y-2 text-green-900 text-sm list-disc list-inside">
                <li>Reserva de torque real (1,3 kW) para braquiária e mato alto sem perder giros.</li>
                <li>Carburador com compensador mantém a performance quando o filtro junta pó.</li>
                <li>Eixo rígido e sistema antivibração eficientes com guidão tipo bicicleta.</li>
                <li>Ampla rede autorizada de peças e manutenção em todo o Brasil.</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-xl border border-red-200">
              <h3 className="font-bold text-red-900 mb-4 flex items-center gap-2 text-lg">
                <X size={20} className="text-red-700" /> Pontos de Atenção
              </h3>
              <ul className="space-y-2 text-red-900 text-sm list-disc list-inside">
                <li>Peso de 6,3 kg exige cinto bem ajustado para evitar fadiga em iniciantes.</li>
                <li>Carburador sensível a gasolina velha ou mistura fora da medida 50:1.</li>
                <li>Superdimensionada para quintais pequenos e aparos residenciais curtos.</li>
              </ul>
            </div>
          </div>

          {/* Tabela de Notas por Critério */}
          <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Critério Avaliado</th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider w-[110px]">Nota</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Avaliação na Prática</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-gray-900">Força em Mato Alto</td>
                  <td className="px-4 py-3 text-center font-bold text-[#166534]">9.6 / 10</td>
                  <td className="px-4 py-3 text-gray-600">Sustenta o giro em capim fechado e ervas de caule fibroso.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-gray-900">Ergonomia e Controle</td>
                  <td className="px-4 py-3 text-center font-bold text-[#166534]">9.5 / 10</td>
                  <td className="px-4 py-3 text-gray-600">Guidão duplo e amortecimento reduzem formigamento nas mãos.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-gray-900">Durabilidade e Peças</td>
                  <td className="px-4 py-3 text-center font-bold text-[#166534]">9.8 / 10</td>
                  <td className="px-4 py-3 text-gray-600">Eixo rígido resistente e fácil reposição em autorizadas.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <BunnerDoMeio />

        {/* ===================================================================
            6. DESEMPENHO DO MOTOR, FERRAMENTAS DE CORTE E ERGONOMIA
            =================================================================== */}
        <section className="mt-14 space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-5">
              Motor de 30,8 cm³, Transmissão Rígida e Ferramentas de Corte
            </h2>
            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-6">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Diferente dos modelos de entrada com cabo flexível que absorvem parte da força, o eixo cardã rígido da FS 120 entrega os 1,3 kW (1,70 HP) diretamente na ponteira sem perda de torque.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Na prática, isso permite atravessar capim-braquiária e vegetação emaranhada em cadência contínua, sem exigir múltiplas passadas ou pausas constantes para o motor recuperar o giro.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Além disso, você pode alternar entre fio de nylon nos acabamentos perto de obstáculos e lâminas metálicas com furo de 25,4 mm quando a vegetação engrossar (confira nossa tabela de{' '}
                <a href="/qual-o-furo-da-lamina-da-rocadeira-stihl-220" className="text-[#166534] font-semibold hover:underline">
                  compatibilidade de furos na linha Stihl
                </a>
                ).
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                  <tr>
                    <th className="p-3.5 sm:p-4">Acessório na Ponteira</th>
                    <th className="p-3.5 sm:p-4">Indicação Correta</th>
                    <th className="p-3.5 sm:p-4 text-[#4ade80]">Cuidado Operacional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Cabeçote com Fio de Nylon</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Gramados baixos, cercas, muros, árvores e áreas com pedras.</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">
                      Siga a técnica de{' '}
                      <a href="/como-usar-rocadeira-com-fio-de-nylon" className="text-[#166534] font-semibold hover:underline">
                        como usar roçadeira com fio de nylon
                      </a>{' '}
                      cortando só com a ponta.
                    </td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">Lâmina de 2 ou 3 Pontas</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Capim alto, braquiária densa, pastos e capoeira jovem.</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">
                      Escolha o disco certo em{' '}
                      <a href="/lamina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                        melhor lâmina para roçadeira
                      </a>{' '}
                      e evite pedras e arames.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Ergonomia: Guidão Tipo Bicicleta, Antivibração e Peso de 6,3 kg
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              O guidão aberto tipo bicicleta trabalha em conjunto com o cinto de sustentação para transferir o peso de 6,3 kg para o tronco, permitindo conduzir o corte com o movimento natural do quadril em pêndulo.
            </p>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Os amortecedores internos do sistema antivibratório isolam grande parte da oscilação do motor de 30,8 cm³, evitando formigamento precoce nas mãos mesmo em roçadas longas em terrenos irregulares.
            </p>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Embora exija mais preparo físico do que modelos domésticos abaixo de 5 kg, essa massa ajuda a manter a estabilidade da ponteira quando a lâmina entra em vegetação espessa.
            </p>
          </div>
        </section>

        {/* ===================================================================
            7. COMBUSTÍVEL, MANUTENÇÃO PREVENTIVA E SEGURANÇA
            =================================================================== */}
        <section className="mt-14 pt-10 border-t border-gray-200 space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-5">
              Mistura 50:1, Autonomia e Cronograma de Manutenção
            </h2>

            <div className="w-full flex justify-center mb-8">
              <img
                src="/images/rocadeiras/manutencao-preventiva-rocadeira-stihl-fs-120.webp"
                alt="Bancada de oficina com roçadeira, filtro de ar limpo, vela de ignição, copo medidor de óleo 2T e lâmina de 2 pontas"
                title="Manutenção preventiva e preparo correto de combustível da STIHL FS 120"
                width={800}
                height={533}
                className="rounded-2xl shadow-sm border border-gray-200 max-w-full h-auto"
                loading="lazy"
              />
            </div>

            <div className="space-y-4 prose prose-lg text-gray-700 max-w-none mb-6">
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Com tanque de 0,64 litro, a autonomia da FS 120 fica entre 40 e 50 minutos sob carga pesada, criando o intervalo natural ideal para reabastecer e inspecionar o filtro.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Prepare sempre a mistura exata de 50:1 — 20 ml de{' '}
                <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  óleo 2 tempos de alta qualidade para roçadeira
                </a>{' '}
                para cada 1 litro de{' '}
                <a href="/qual-a-melhor-gasolina-para-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  gasolina comum fresca
                </a>
                , misturando em recipiente graduado antes de abastecer com o motor frio.
              </p>
              <p className="mb-5 leading-relaxed text-base sm:text-lg">
                Caso o motor apresente engasgos após semanas parado com combustível no tanque, confira{' '}
                <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como limpar o carburador da roçadeira
                </a>{' '}
                ou ajuste a lenta em{' '}
                <a href="/como-regular-rocadeira" className="text-[#166534] font-semibold hover:underline">
                  como regular o carburador
                </a>
                .
              </p>
            </div>

            {/* Tabela Enxuta de Manutenção Preventiva */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm bg-white">
                <thead className="bg-gray-100 text-gray-800 text-xs uppercase font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3.5 sm:p-4">Frequência</th>
                    <th className="p-3.5 sm:p-4">Item Verificado</th>
                    <th className="p-3.5 sm:p-4">Ação Recomendada na Bancada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">Antes de Cada Uso</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Fixações, lâmina e cinto</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Conferir aperto de porcas, trincas na faca e altura do mosquetão no quadril.</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">Semanalmente</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Filtro de ar e ponteira</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Limpar filtro de dentro para fora e checar graxa na caixa de transmissão.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">A Cada 50 Horas</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Vela e carburador</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Inspecionar eletrodos da vela (trocar se carbonizada) e checar marcha lenta.</td>
                  </tr>
                  <tr className="bg-green-50/30">
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">Parada &gt; 30 Dias</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-gray-900">Tanque e armazenamento</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">
                      Esvaziar gasolina, secar o carburador e seguir{' '}
                      <a href="/como-guardar-rocadeira-a-gasolina" className="text-[#166534] font-semibold hover:underline">
                        como guardar roçadeira a gasolina
                      </a>
                      .
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Box de Alerta de Segurança */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 sm:p-8 rounded-r-2xl shadow-sm">
            <div className="flex items-start gap-4">
              <AlertTriangle className="text-amber-700 shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-black text-amber-900 mb-2 uppercase tracking-wide">
                  Segurança Obrigatória na Operação com a STIHL FS 120
                </h3>
                <p className="text-amber-950 text-sm sm:text-base leading-relaxed mb-3">
                  Nunca ligue a roçadeira sem protetor facial (viseira), abafador auricular, luvas reforçadas, calça grossa e botas fechadas, mantendo crianças e animais a pelo menos 15 metros de distância.
                </p>
                <p className="text-amber-950 text-sm sm:text-base leading-relaxed">
                  Ao trabalhar com lâmina de 2 pontas, evite bater em pedras ou tocos para não provocar contragolpe (rebote) e revise o checklist completo em{' '}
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
            8. BANNER DE CROSS-SELL (ACESSÓRIOS STIHL)
            =================================================================== */}
        <div className="my-16 p-6 sm:p-8 bg-gray-100/70 border border-gray-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShoppingBag className="text-[#166534] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Complementos Recomendados para Rodar a FS 120 com Segurança
            </h2>
          </div>
          <p className="text-gray-700 mb-6 text-base leading-relaxed">
            Como esta versão sai equipada com lâmina de 2 pontas, vale manter o óleo original 50:1, um carretel AutoCut para acabamentos e o kit completo de proteção individual:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Mistura 50:1
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["oleo-stihl"].image}
                    alt={crossSellProducts["oleo-stihl"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["oleo-stihl"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Óleo dois tempos genuíno para mistura exata 1:50 sem carbonizar o pistão nem comprometer a garantia.
                </p>
              </div>
              <a
                href={crossSellProducts["oleo-stihl"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Acabamento Nylon
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["carretel-stihl"].image}
                    alt={crossSellProducts["carretel-stihl"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["carretel-stihl"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Cabeçote semiautomático compatível com a linha intermediária Stihl para aparar perto de cercas e muros.
                </p>
              </div>
              <a
                href={crossSellProducts["carretel-stihl"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <span className="text-xs font-bold bg-[#F0FDF4] text-[#166534] border border-[#16A34A]/30 py-1 px-3 rounded-full uppercase tracking-wider mb-3 inline-block">
                  Segurança
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                  <img
                    src={crossSellProducts["kit-epi"].image}
                    alt={crossSellProducts["kit-epi"].name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">
                  {crossSellProducts["kit-epi"].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Proteção completa de rosto, ouvidos e canelas contra pedras e fragmentos arremessados pela lâmina.
                </p>
              </div>
              <a
                href={crossSellProducts["kit-epi"].link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#15803d] hover:bg-[#166534] text-white text-center font-bold text-sm py-2.5 px-4 rounded-lg block mt-4 transition-all no-underline shadow-sm"
              >
                VER PREÇO
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            9. COMPARATIVO NA LINHA STIHL + PARA QUEM É INDICADA + AUTORIDADE
            =================================================================== */}
        <section id="comparativo-linha-stihl" className="scroll-mt-24 mt-16 pt-12 border-t border-gray-200 space-y-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4">
              STIHL FS 120 vs. FS 55 vs. FS 161L vs. FS 221: Qual Escolher?
            </h2>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
              Se você ainda compara faixas de potência dentro da marca, veja a tabela direta abaixo ou confira todos os detalhes em{' '}
              <a href="/qual-a-melhor-rocadeira-da-stihl" className="text-[#166534] font-semibold hover:underline">
                qual a melhor roçadeira da Stihl
              </a>
              :
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#1a1a1a] text-white text-xs uppercase font-bold">
                  <tr>
                    <th className="p-3.5 sm:p-4">Modelo Stihl</th>
                    <th className="p-3.5 sm:p-4">Cilindrada / Potência</th>
                    <th className="p-3.5 sm:p-4">Tanque</th>
                    <th className="p-3.5 sm:p-4 text-[#4ade80]">Onde se Encaixa Melhor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">FS 55</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">27,2 cm³ / 1,0 CV</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">330 mL</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Jardins residenciais e pequenos quintais leves</td>
                  </tr>
                  <tr className="bg-[#F0FDF4]">
                    <td className="p-3.5 sm:p-4 font-bold text-[#166534]">FS 120 (Avaliada)</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">30,8 cm³ / 1,8 CV</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">640 mL</td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#166534]">Chácaras, sítios e mato alto com agilidade</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">
                      <a href="/rocadeira-stihl-fs-161-e-boa" className="text-[#166534] hover:underline">
                        FS 161L
                      </a>
                    </td>
                    <td className="p-3.5 sm:p-4 text-gray-700">36,3 cm³ / 2,0 CV (2-MIX)</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">750 mL</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Uso intermediário intenso com faca de 3 pontas</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 sm:p-4 font-bold text-gray-900">FS 221 (2-MIX)</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">37,7 cm³ / 2,31 HP</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">750 mL</td>
                    <td className="p-3.5 sm:p-4 text-gray-700">Limpeza pesada diária em fazendas e rodovias</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Para Quem Vale a Pena vs. Quando Evitar */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-green-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-[#166534] flex items-center gap-2">
                <Check size={20} /> Quando a STIHL FS 120 Vale a Pena
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Indispensável para donos de chácaras, sítios e prestadores autônomos que roçam semanalmente capim-braquiária, talos firmes e terrenos irregulares.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Também faz sentido para quem valoriza rede ampla de assistência técnica e alta liquidez na revenda de equipamentos originais.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-red-200 shadow-sm space-y-3">
              <h3 className="text-xl font-bold text-red-900 flex items-center gap-2">
                <X size={20} className="text-red-700" /> Quando Evitar a Compra
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Para jardins urbanos pequenos com grama baixa, os 6,3 kg e a exigência de mistura 2T trazem trabalho extra que um modelo leve ou a bateria resolve com mais conforto.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Já se o seu foco for corte contínuo de brotos lenhosos grossos acima de um polegar de diâmetro, suba diretamente para a linha profissional FS 221.
              </p>
            </div>
          </div>

          {/* Seção de Autoridade de Marca */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-6">
              Melhores Marcas e Como a STIHL Se Posiciona Frente às Rivais
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">Stihl</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Líder em rede de concessionárias no Brasil, com excelente padronização de peças e modelos duráveis como a FS 120 e a linha 2-MIX.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">Husqvarna</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Principal concorrente sueca em máquinas rurais e florestais, destacando-se pelo conforto dos cinturões Balance e ótima relação torque-peso.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xl font-bold text-[#166534]">Toyama</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Alternativa de menor investimento inicial para chácaras médias, entregando motores de 43 cc a 52 cc com peças acessíveis nas oficinas.
                </p>
              </div>
            </div>
          </div>

          {/* Avatar E-E-A-T + Dica do Especialista */}
          <div className="w-full flex justify-center my-6">
            <a href="/author/carlos-henrique/" aria-label="Perfil de Carlos Henrique Menezes">
              <img
                src="/images/autores/carlos-henrique.webp"
                alt="Carlos Henrique Menezes"
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover border-4 border-[#16A34A] hover:scale-105 transition-transform duration-200 shadow-md"
                loading="lazy"
              />
            </a>
          </div>

          <div className="p-6 bg-[#F0FDF4] border-l-4 border-[#16A34A] rounded-r-xl shadow-sm text-gray-800 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="text-[#166534] shrink-0" />
              <h3 className="text-lg font-bold text-[#166534]">
                Dica Prática do Especialista Antes da Primeira Partida
              </h3>
            </div>
            <p className="text-base leading-relaxed text-gray-800">
              Antes de acelerar forte com sua FS 120 nova, confira o guia de{' '}
              <a href="/como-ligar-rocadeira" className="text-[#166534] font-semibold hover:underline">
                como ligar roçadeira com motor frio sem afogar
              </a>{' '}
              e faça a Entrega Técnica para estender a garantia legal de 90 dias para 1 ano completo.
            </p>
          </div>
        </section>

        <BunnerDoMeio />

        {/* ===================================================================
            10. FAQ EM ACORDEÃO EXPANSÍVEL
            =================================================================== */}
        <section className="mt-16 bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-4 text-center">
            Perguntas Frequentes sobre a Roçadeira STIHL FS 120
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Respostas diretas de bancada sobre potência, mistura 50:1, peso e compatibilidade de acessórios.
          </p>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#15803d] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {index + 1}
                    </span>
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="text-gray-600 shrink-0" />
                  ) : (
                    <ChevronDown className="text-gray-600 shrink-0" />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 pt-2 text-gray-700 border-t border-gray-200 space-y-3 bg-white">
                    {faq.answer.map((paragraph, pIndex) => (
                      <p key={pIndex} className="leading-relaxed text-sm sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            11. CONCLUSÃO FINAL (BOX ESCURO DE ALTO CONTRASTE)
            =================================================================== */}
        <section className="mt-16 bg-[#1a1a1a] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#16A34A] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#16A34A] opacity-10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-3xl font-black mb-6 text-[#4ade80] tracking-tight">
              Conclusão: A Roçadeira STIHL FS 120 Vale a Pena?
            </h2>
            <p className="text-gray-200 text-lg leading-relaxed">
              Sim, a roçadeira STIHL FS 120 vale muito a pena para proprietários de chácaras, sítios e prestadores de serviço que enfrentam mato alto com regularidade e não querem perder tempo em oficina.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed">
              Seu conjunto de 30,8 cm³, eixo rígido, carburador com compensador de sujeira e 6,3 kg bem distribuídos no guidão bicicleta entrega o melhor equilíbrio entre fôlego rural e mobilidade da marca.
            </p>
            <p className="text-gray-200 text-lg leading-relaxed">
              Respeitando a mistura 50:1 com óleo original e a manutenção básica do filtro de ar, trata-se de um equipamento durável feito para rodar anos sem queda de rendimento.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RocadeiraStihlFs120EBoa;
