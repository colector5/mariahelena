import React, { useState } from 'react';
import { AffiliateCard } from '../AffiliateCard';
import { products, type ProductId } from '../../data/productsrocadeira';
import { BunnerDoMeiorocadeira as BunnerDoMeio } from './BunnerDoMeiorocadeira';
import { AuthorBoxReact } from '../AuthorBoxReact';

const CheckIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArrowRightIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ChevronDownIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUpIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const SparklesIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

interface ShowcaseItem {
  productId: ProductId;
  anchorId: string;
  shortName: string;
  profile: string;
  score: string;
  thumbSrc: string;
}

export const RocadeiraStihlFs161EBoa: React.FC = () => {
  const [quizChoice, setQuizChoice] = useState<'sitio' | 'jardim' | 'pesado' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const fs161Product = products['rocadeira-stihl-fs-161'] || products['rocadeira-stihl-fs-160'];
  const fs161Url = fs161Product?.link || 'https://meli.la/1AVMNiJ';

  const showcaseItems: ShowcaseItem[] = [
    {
      productId: 'rocadeira-stihl-fs-161',
      anchorId: 'analise-stihl-fs-161',
      shortName: 'STIHL FS 161L (36,3 cm³ / 2,0 CV 2-MIX)',
      profile: 'Sítios, chácaras, capim alto e arbustos',
      score: '9.8 / 10',
      thumbSrc: '/images/rocadeiras/thumbs/Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl-thumb.webp',
    },
  ];

  const crossSellItems = [
    {
      id: 'lamina-3-pontas-stihl' as ProductId,
      badge: 'Corte Pesado 20 mm',
      name: products['lamina-3-pontas-stihl']?.name || 'Lâmina Roçadeira 3 Pontas Stihl Fs160 161 220 221 290 300',
      link: products['lamina-3-pontas-stihl']?.link || 'https://meli.la/1FsLBZW',
      image: '/images/rocadeiras/thumbs/Lâmina Roçadeira 3 Pontas Stihl Fs160 161 220 221 290 300-thumb.webp',
      description: 'Faca original no padrão profissional de furo 20 mm para reposição imediata em braquiária densa e capoeira.',
    },
    {
      id: 'autocut-46-2' as ProductId,
      badge: 'Acabamento Nylon',
      name: products['autocut-46-2']?.name || 'Cabeçote De Corte Autocut P Roçadeiras 46-2 Sthil',
      link: products['autocut-46-2']?.link || 'https://meli.la/2QWaaN7',
      image: '/images/rocadeiras/thumbs/Cabeçote De Corte Autocut P Roçadeiras 46-2 Sthil.webp',
      description: 'Carretel automático com rosca esquerda M12 x 1,5 compatível com a FS 161 para acabamentos junto a muros e cercas.',
    },
    {
      id: 'oleo-lubrificante-stihl-2-tempos-8017' as ProductId,
      badge: 'Proteção do Motor',
      name: products['oleo-lubrificante-stihl-2-tempos-8017']?.name || 'Oleo Lubrificante Stihl 2 Tempos 8017',
      link: products['oleo-lubrificante-stihl-2-tempos-8017']?.link || 'https://meli.la/2TVWK2f',
      image: '/images/rocadeiras/thumbs/Oleo Lubrificante Stihl 2 Tempos 8017-thumb.webp',
      description: 'Óleo dois tempos genuíno para mistura 50:1 sem carbonizar o pistão nem comprometer a garantia do motor 2-MIX.',
    },
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: 'A roçadeira STIHL FS 161 é boa para uso profissional e em sítios?',
      answer: [
        'Sim, a STIHL FS 161 (versão FS 161L) pertence à linha profissional da marca, equipada com motor 2-MIX de 36,3 cm³, 1,5 kW (2,0 CV) de potência e eixo cardã rígido.',
        'Ela foi dimensionada para lidar com jornadas longas em sítios, chácaras, limpeza de pastagens, capim alto e vegetação arbustiva jovem sem queda de rotação.',
      ],
    },
    {
      question: 'Qual a diferença entre STIHL FS 160 e STIHL FS 161?',
      answer: [
        'A FS 161 é a evolução direta da tradicional FS 160 no catálogo da STIHL, trazendo o motor com tecnologia 2-MIX que reduz o consumo de combustível em até 20% e diminui as emissões.',
        'Além disso, a FS 161L conta com válvula de descompressão na partida, conjunto antivibração atualizado e reservatório de 0,75 litro com maior autonomia por abastecimento.',
      ],
    },
    {
      question: 'Qual o furo da lâmina compatível com a STIHL FS 161?',
      answer: [
        <>
          Diferente dos modelos domésticos e da FS 120 (que usam furo de 25,4 mm), a STIHL FS 161 utiliza encaixe profissional padrão de 20 mm e rosca esquerda M12 x 1,5 no cabeçote de corte, conforme detalhado no guia sobre{' '}
          <a href="/qual-o-furo-da-lamina-da-rocadeira-stihl-220" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            qual o furo da lâmina na linha profissional STIHL
          </a>
          .
        </>,
        'Ao comprar facas de 3 pontas ou discos circulares sobressalentes, confira sempre se a especificação indica furo central de 20 mm.',
      ],
    },
    {
      question: 'Qual óleo 2 tempos e proporção de mistura usar na STIHL FS 161?',
      answer: [
        <>
          Com o óleo original STIHL 8017H, a proporção recomendada é de 50:1 (20 ml de óleo para cada 1 litro de gasolina comum limpa e fresca), como explicamos no comparativo de{' '}
          <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            qual o melhor óleo 2 tempos para roçadeira
          </a>
          .
        </>,
        'Evite armazenar mistura pronta por mais de 15 a 20 dias no galão e não utilize gasolina aditivada velha para não formar borras no carburador.',
      ],
    },
    {
      question: 'Qual é o peso da STIHL FS 161 e ela cansa muito os braços?',
      answer: [
        'Sem combustível e sem o conjunto de corte, a máquina pesa cerca de 7,5 kg.',
        'Embora seja mais robusta que modelos residenciais de 4 a 5 kg, o cinto duplo acolchoado e o guidão aberto tipo bike distribuem o peso nos ombros e quadris, reduzindo o formigamento nas mãos.',
      ],
    },
  ];

  return (
    <article className="max-w-[860px] mx-auto px-4 sm:px-6 py-10 text-[#4a4642]" itemScope itemType="https://schema.org/Article">
      {/* CABEÇALHO EDITORIAL */}
      <header className="text-center mb-10 pb-8 border-b border-[#e7e1d8]">
        <a
          href="/jardim"
          className="inline-block text-xs font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-3.5 py-1.5 rounded-[3px] mb-4 hover:bg-[#364D3E] hover:text-white transition-colors"
        >
          Jardim & Equipamentos
        </a>

        <h1 className="text-3xl sm:text-[40px] font-normal text-[#333533] leading-[1.22] mb-4" itemProp="headline">
          Roçadeira STIHL FS 161 é Boa Mesmo?{' '}
          <span className="text-[#364D3E] font-medium">Análise de Bancada, Potência e Veredito (2026)</span>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#7a746c]">
          <span>Por</span>
          <a href="/author/carlos-henrique" className="inline-flex items-center gap-2 text-[#364D3E] underline underline-offset-4 font-medium hover:text-[#B86B4B]">
            <img
              src="/images/autores/carlos-henrique-thumb.webp"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full border border-[#364D3E] object-cover"
            />
            Carlos Henrique Menezes
          </a>
          <span aria-hidden="true">·</span>
          <span>Técnico Especialista em Mecânica de Roçadeiras</span>
        </div>
      </header>

      {/* IMAGEM PRINCIPAL HERO (LCP) */}
      <figure className="mb-10">
        <img
          fetchPriority="high"
          src="/images/rocadeiras/rocadeira-stihl-fs-161-e-boa.webp"
          alt="Operador rural utilizando roçadeira a gasolina STIHL FS 161 com guidão bicicleta e EPIs completos em capim alto"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      {/* INTRODUÇÃO DIRETA DE OFICINA (1 frase por parágrafo, zero clichê, zero negrito) */}
      <div className="text-[17.5px] leading-relaxed space-y-5 mb-10">
        <p className="mb-5">
          Quem trabalha com limpeza de sítios, chácaras e terrenos tomados por capim alto precisa saber se a roçadeira STIHL FS 161 suporta horas seguidas de corte sem perder rotação.
        </p>
        <p className="mb-5">
          Na bancada e no campo, esse modelo se diferencia das máquinas amadoras pelo motor 2-MIX de 36,3 cm³, que combina torque constante com consumo menor de gasolina.
        </p>
        <p className="mb-5">
          Abaixo, detalhamos o comportamento real de potência, ergonomia, manutenção preventiva, comparação com as irmãs da marca e faixa de preço para ajudar na sua decisão.
        </p>
      </div>

      {/* SIMULADOR RÁPIDO */}
      <section className="my-10 p-6 sm:p-8 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#B86B4B] shadow-md">
        <span className="inline-block text-[11px] uppercase tracking-[1.6px] text-[#e6a98e] mb-2">
          Diagnóstico Rápido de Bancada
        </span>
        <h2 className="text-xl sm:text-2xl font-normal text-white m-0 mb-2">
          A STIHL FS 161 é a escolha certa para o seu terreno?
        </h2>
        <p className="text-sm text-[#dedad3] mb-5 leading-relaxed">
          Selecione o seu cenário de corte principal para conferir o veredito técnico imediato:
        </p>

        <div className="grid sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setQuizChoice('sitio')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'sitio'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Sítio, Chácara e Capim Alto</span>
            <ArrowRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={() => setQuizChoice('jardim')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'jardim'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Quintal Pequeno Urbano</span>
            <ArrowRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={() => setQuizChoice('pesado')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'pesado'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Desbaste Pesado Diário (8h)</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>

        {quizChoice && (
          <div className="mt-5 p-4 bg-[#2a2c2a] border-l-[3px] border-l-[#e6a98e] rounded-[3px] text-sm text-[#efebe4] leading-relaxed">
            {quizChoice === 'sitio' && (
              <p className="mb-0 leading-relaxed">
                Veredito direto: sim, a{' '}
                <a href="#analise-stihl-fs-161" className="text-[#e6a98e] underline font-medium">
                  STIHL FS 161L (36,3 cm³ / 2,0 CV)
                </a>{' '}
                é a máquina indicada, entregando torque elevado no motor 2-MIX e conforto em jornadas extensas.
              </p>
            )}
            {quizChoice === 'jardim' && (
              <p className="mb-0 leading-relaxed">
                Veredito direto: para quintais pequenos ou gramados baixos, os 7,5 kg da FS 161 são exagerados; vale avaliar modelos menores no{' '}
                <a href="/qual-a-melhor-rocadeira-da-stihl" className="text-[#e6a98e] underline font-medium">
                  comparativo completo da linha STIHL
                </a>
                .
              </p>
            )}
            {quizChoice === 'pesado' && (
              <p className="mb-0 leading-relaxed">
                Veredito direto: ela atende bem a limpeza semi-intensiva e arbustos jovens, mas para desbaste florestal diário de 8 horas vale conferir a diferença no{' '}
                <a href="#comparativo-stihl" className="text-[#e6a98e] underline font-medium">
                  quadro comparativo FS 120 vs. FS 161 vs. FS 221
                </a>
                .
              </p>
            )}
          </div>
        )}
      </section>

      {/* VITRINE RESUMO RESPONSIVA (ZERO SCROLL LATERAL NO MOBILE) */}
      <section className="my-12 p-4 sm:p-6 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px]">
        <h2 className="text-xl sm:text-2xl font-normal text-[#333533] text-center m-0 mb-5">
          Resumo Rápido: Avaliação Técnica da STIHL FS 161
        </h2>

        <div className="overflow-x-auto rounded-[4px] border border-[#e7e1d8] bg-white">
          <table className="w-full border-collapse">
            <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[1px] font-medium border-b border-[#e2dcd3]">
              <tr>
                <th className="p-3 text-center w-[70px] sm:w-[90px]">Foto</th>
                <th className="p-3 text-left">Modelo / Opção</th>
                <th className="p-3 text-left hidden md:table-cell">Perfil Indicado</th>
                <th className="p-3 text-center hidden sm:table-cell">Avaliação</th>
                <th className="p-3 text-center w-[105px] sm:w-[145px]">Ação</th>
              </tr>
            </thead>
            <tbody>
              {showcaseItems.map((item) => {
                const prod = products[item.productId];
                const displayName = prod?.name || item.shortName;
                const affiliateUrl = prod?.link || fs161Url;

                return (
                  <tr key={item.productId} className="border-b border-[#eee9e1] last:border-b-0 hover:bg-[#faf8f5] transition-colors">
                    <td className="p-2.5 align-middle text-center">
                      <div className="w-[46px] h-[46px] sm:w-[60px] sm:h-[60px] border border-[#e7e1d8] rounded-[4px] flex items-center justify-center p-1 bg-white mx-auto overflow-hidden">
                        <img
                          src={item.thumbSrc}
                          alt={displayName}
                          width={60}
                          height={60}
                          loading="lazy"
                          className="w-full h-full object-contain mix-blend-multiply rounded-[2px]"
                        />
                      </div>
                    </td>
                    <td className="p-2.5 align-middle">
                      <a
                        href={`#${item.anchorId}`}
                        className="text-sm sm:text-[15.5px] font-medium text-[#333533] hover:text-[#364D3E] hover:underline leading-snug block"
                      >
                        {item.shortName}
                      </a>
                      <div className="text-[11.5px] text-[#7a746c] mt-1 md:hidden">{item.profile}</div>
                      <div className="text-[11.5px] font-medium text-[#364D3E] mt-0.5 sm:hidden">
                        Nota: {item.score}
                      </div>
                    </td>
                    <td className="p-2.5 align-middle text-[#5a5550] text-xs sm:text-sm hidden md:table-cell">
                      {item.profile}
                    </td>
                    <td className="p-2.5 align-middle text-center hidden sm:table-cell">
                      <span className="bg-[#eef2ef] text-[#364D3E] border border-[#cfdcd3] text-xs font-medium px-2.5 py-1 rounded-[3px] whitespace-nowrap">
                        {item.score}
                      </span>
                    </td>
                    <td className="p-2.5 align-middle text-center">
                      <a
                        href={affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored nofollow"
                        className="bg-[#364D3E] hover:bg-[#293c30] text-white font-medium text-xs tracking-[0.8px] uppercase py-2 px-3 sm:py-2.5 sm:px-4 rounded-[3px] whitespace-nowrap inline-block transition-colors"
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

      {/* SEÇÃO: CARACTERÍSTICAS PRINCIPAIS */}
      <section id="analise-stihl-fs-161" className="scroll-mt-24 space-y-6 mt-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3">
          Características Principais da STIHL FS 161
        </h2>

        <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4">
          Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl
        </h3>

        <figure className="my-6 bg-white p-6 rounded-[6px] border border-[#e7e1d8] flex justify-center">
          <img
            src="/images/rocadeiras/Roçadeira Gasolina Fs 161l Faca 3 Pontas Stihl.webp"
            alt="Roçadeira a gasolina STIHL FS 161L com faca 3 pontas e guidão bicicleta"
            width={800}
            height={533}
            loading="lazy"
            className="max-h-80 w-auto object-contain mix-blend-multiply"
          />
        </figure>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            A FS 161 faz parte da linha profissional da STIHL e foi construída para manter estabilidade mecânica mesmo em rotinas severas de roçada.
          </p>
          <p className="mb-4">
            Cada componente do conjunto, do eixo cardã rígido ao sistema de filtragem, prioriza confiabilidade contínua em vez de apenas pico momentâneo de força.
          </p>

          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 pt-3">
            Motor e Desempenho
          </h3>
          <p className="mb-4">
            O conjunto conta com o motor 2-MIX de 36,3 cm³, que entrega 1,5 kW (2,0 CV) com resposta rápida no gatilho e torque firme em vegetação densa.
          </p>
          <p className="mb-4">
            Diferente de motores dois tempos convencionais, a tecnologia 2-MIX cria uma barreira de ar limpo entre os gases queimados e a mistura nova, promovendo queima mais completa e menor gasto de gasolina ao longo do mês.
          </p>
          <p className="mb-4">
            Essa eficiência reduz a emissão de gases poluentes e evita que o motor trabalhe esgoelado em jornadas exaustivas.
          </p>

          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 pt-3">
            Uso Indicado
          </h3>
          <p className="mb-4">
            A máquina foi projetada para atividades semi-intensivas e profissionais em sítios, chácaras e pequenas propriedades produtivas.
          </p>
          <p className="mb-4">
            Ela trabalha com folga no manejo de capim alto, braquiária fechada, vegetação arbustiva e limpeza de cercas e pomares.
          </p>
          <p className="mb-4">
            Também permite alternar entre acabamentos com fio de nylon reforçado e roçadas pesadas usando faca de três pontas ou serra circular sem comprometer a transmissão.
          </p>

          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 pt-3">
            Conforto e Facilidade de Uso
          </h3>
          <p className="mb-4">
            Para reduzir o desgaste físico após horas de trabalho, a FS 161 traz sistema antivibração de múltiplos pontos que isola os impactos do motor e do cabeçote.
          </p>
          <p className="mb-4">
            O guidão aberto estilo bike permite ajuste natural da postura e movimentos amplos com menos esforço nos braços e ombros.
          </p>
          <p className="mb-4">
            Outro recurso prático é a válvula de descompressão, que alivia a pressão interna do cilindro na hora da partida e deixa o puxão na corda bem mais leve.
          </p>

          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 pt-3">
            Manutenção e Assistência Técnica
          </h3>
          <p className="mb-4">
            A ampla rede de concessionárias autorizadas STIHL facilita encontrar peças de reposição originais, mesmo fora dos grandes centros urbanos.
          </p>
          <p className="mb-4">
            Ao contrário de marcas genéricas que deixam o equipamento parado na oficina por falta de componentes, a reposição de filtros, velas, molas e cabeçotes costuma ser rápida.
          </p>
          <p className="mb-4">
            Realizar a manutenção preventiva com{' '}
            <a href="/como-limpar-o-filtro-da-rocadeira-stihl" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
              limpeza do filtro de ar
            </a>
            , lubrificação da ponteira e mistura correta de óleo preserva a potência original do motor por muitos anos.
          </p>
        </div>

        {/* FICHA TÉCNICA COMPLETA */}
        <div className="overflow-x-auto my-8 rounded-[6px] border border-[#e7e1d8] bg-white">
          <table className="min-w-full border-collapse">
            <thead className="bg-[#f6f4f0] border-b border-[#e2dcd3]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#364D3E] uppercase tracking-[1px]">Ficha Técnica</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#364D3E] uppercase tracking-[1px]">Especificação STIHL FS 161L</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1] text-sm text-[#4a4642]">
              <tr>
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533] w-2/5">Cilindrada / Motor</th>
                <td className="px-4 py-3">36,3 cm³ (Motor STIHL 2-MIX — 2 Tempos econômico)</td>
              </tr>
              <tr className="bg-[#eef2ef]/50">
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533]">Potência</th>
                <td className="px-4 py-3 font-medium text-[#364D3E]">1,5 kW (2,0 HP / 2,0 CV)</td>
              </tr>
              <tr>
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533]">Peso (sem conjunto de corte)</th>
                <td className="px-4 py-3">7,5 kg (equilibrada com cinto duplo acolchoado)</td>
              </tr>
              <tr>
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533]">Tanque de Combustível</th>
                <td className="px-4 py-3">0,75 Litro (750 mL) — alta autonomia por abastecimento</td>
              </tr>
              <tr>
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533]">Eixo e Guidão</th>
                <td className="px-4 py-3">Eixo cardã rígido / Guidão aberto tipo bicicleta com antivibração</td>
              </tr>
              <tr>
                <th className="px-4 py-3 bg-[#faf8f5] text-left font-medium text-[#333533]">Furo de Lâmina / Rosca</th>
                <td className="px-4 py-3">Furo profissional 20 mm / Rosca M12 x 1,5 esquerda (AutoCut 46-2)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <AffiliateCard id="rocadeira-stihl-fs-161" />

        {/* PRÓS E CONTRAS */}
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <div className="bg-[#eef2ef] p-5 rounded-[4px] border border-[#cfdcd3]">
            <h4 className="font-medium text-[#364D3E] m-0 mb-3 flex items-center gap-2 text-base">
              <CheckIcon size={18} /> Pontos Positivos
            </h4>
            <ul className="space-y-2 text-[#333533] text-sm list-disc pl-5 m-0">
              <li>Motor 2-MIX de 36,3 cm³ com excelente torque em capim denso e menor consumo de gasolina.</li>
              <li>Válvula de descompressão que alivia o tranco na corda de partida a frio.</li>
              <li>Tanque amplo de 750 mL e eixo rígido resistente para jornadas prolongadas.</li>
              <li>Ampla rede autorizada STIHL com reposição imediata de peças originais e alto valor de revenda.</li>
            </ul>
          </div>

          <div className="bg-[#fdf6f3] p-5 rounded-[4px] border border-[#ead4c9]">
            <h4 className="font-medium text-[#8c4a30] m-0 mb-3 flex items-center gap-2 text-base">
              <CloseIcon size={18} /> Pontos de Atenção
            </h4>
            <ul className="space-y-2 text-[#5a463e] text-sm list-disc pl-5 m-0">
              <li>Peso de 7,5 kg exige regulagem correta do cinto duplo para não cansar lombar e ombros.</li>
              <li>Investimento inicial superior às roçadeiras de entrada, compensado pela vida útil.</li>
              <li>Usa lâmina com furo de 20 mm; discos de 25,4 mm não servem sem bucha adaptadora adequada.</li>
            </ul>
          </div>
        </div>

        {/* TABELA DE NOTAS POR CRITÉRIO */}
        <div className="mt-8 overflow-x-auto rounded-[6px] border border-[#e7e1d8] bg-white">
          <table className="min-w-full divide-y divide-[#eee9e1]">
            <thead className="bg-[#f6f4f0]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#364D3E] uppercase tracking-[1px]">Critério Avaliado</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-[#364D3E] uppercase tracking-[1px] w-[100px]">Nota</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#364D3E] uppercase tracking-[1px]">Comportamento na Prática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1] text-sm text-[#4a4642]">
              <tr>
                <td className="px-4 py-3 font-medium text-[#333533]">Torque e Corte em Mato Alto</td>
                <td className="px-4 py-3 text-center font-medium text-[#364D3E]">9.8 / 10</td>
                <td className="px-4 py-3">Atravessa touceiras de braquiária e capoeira leve sem queda brusca de giro.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#333533]">Ergonomia e Antivibração</td>
                <td className="px-4 py-3 text-center font-medium text-[#364D3E]">9.5 / 10</td>
                <td className="px-4 py-3">Guidão bicicleta e válvula de descompressão deixam partida e condução bem leves.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#333533]">Assistência e Durabilidade</td>
                <td className="px-4 py-3 text-center font-medium text-[#364D3E]">9.9 / 10</td>
                <td className="px-4 py-3">Rede autorizada ampla no Brasil e peças originais fáceis de achar.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <BunnerDoMeio />

      {/* SEÇÃO: AVALIAÇÕES PRÁTICAS */}
      <section className="space-y-5 mt-14 pt-6 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533]">
          Avaliações Práticas em Campo
        </h2>

        <figure className="my-6">
          <img
            src="/images/rocadeiras/manutencao-bancada-rocadeira-stihl.webp"
            alt="Inspeção técnica e manutenção de bancada em roçadeira STIHL de linha profissional"
            width={800}
            height={533}
            loading="lazy"
            className="w-full h-auto rounded-[6px] border border-[#e7e1d8] object-cover"
          />
        </figure>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            Longe das especificações de catálogo, é no trabalho contínuo em terreno irregular que a FS 161 mostra a diferença de torque do motor 2-MIX.
          </p>
          <p className="mb-4">
            Em áreas tomadas por capim-colonião, braquiária fechada e juquira fina, a faca de três pontas atravessa touceiras espessas sem o engasgo comum em motores de 25 a 30 cc.
          </p>
          <p className="mb-4">
            Ao alternar para o carretel de nylon perto de muros, cercas e árvores, a reserva de potência permite cortar com meio acelerador, reduzindo o consumo e preservando o fio.
          </p>
          <p className="mb-4">
            Mesmo trabalhando sob calor intenso até esvaziar o tanque de 750 mL, o motor mantém marcha lenta estável quando você solta o gatilho em áreas inclinadas.
          </p>
        </div>

        {/* COMPARATIVO NA LINHA STIHL */}
        <div id="comparativo-stihl" className="scroll-mt-24 mt-8">
          <h3 className="text-xl font-medium text-[#333533] mb-4">
            Onde a STIHL FS 161 se posiciona entre a FS 120 e a FS 221
          </h3>
          <div className="overflow-x-auto rounded-[6px] border border-[#e7e1d8] bg-white">
            <table className="min-w-full border-collapse text-sm">
              <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[0.8px] border-b border-[#e2dcd3]">
                <tr>
                  <th className="p-3.5 text-left font-medium">Modelo STIHL</th>
                  <th className="p-3.5 text-left font-medium">Motor / Potência</th>
                  <th className="p-3.5 text-left font-medium">Peso</th>
                  <th className="p-3.5 text-left font-medium">Indicação Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee9e1] text-[#4a4642]">
                <tr>
                  <td className="p-3.5 font-medium text-[#333533]">
                    <a href="/rocadeira-stihl-fs-120-e-boa" className="text-[#364D3E] underline underline-offset-4 hover:text-[#B86B4B]">
                      STIHL FS 120
                    </a>
                  </td>
                  <td className="p-3.5">30,8 cm³ / 1,3 kW (1,8 CV)</td>
                  <td className="p-3.5">6,3 kg</td>
                  <td className="p-3.5">Chácaras médias, capim alto e uso ágil</td>
                </tr>
                <tr className="bg-[#eef2ef]/60">
                  <td className="p-3.5 font-medium text-[#364D3E]">STIHL FS 161L</td>
                  <td className="p-3.5 font-medium text-[#364D3E]">36,3 cm³ / 1,5 kW (2,0 CV 2-MIX)</td>
                  <td className="p-3.5 font-medium">7,5 kg</td>
                  <td className="p-3.5 font-medium">Sítios, pastagens, capim denso e rotina semi-intensiva</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#333533]">STIHL FS 221</td>
                  <td className="p-3.5">37,7 cm³ / 1,7 kW (2,3 CV 2-MIX)</td>
                  <td className="p-3.5">7,8 kg</td>
                  <td className="p-3.5">Uso florestal pesado contínuo em fazendas e rodovias</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SEÇÃO: MELHORES MARCAS (AUTORIDADE TÓPICA) */}
      <section className="mt-14 pt-6 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] mb-6">
          Melhores Marcas de Roçadeiras e Como a STIHL Se Posiciona
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Stihl</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              A marca alemã lidera em capilaridade de concessionárias e facilidade de encontrar peças originais no Brasil.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              A linha 2-MIX entrega economia real de combustível e alto valor de revenda para quem usa o equipamento com frequência.
            </p>
          </div>
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Husqvarna</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              Principal concorrente sueca no segmento rural e florestal, reconhecida pelo excelente torque em rotações altas.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              Seus cinturões ergonômicos distribuem muito bem a carga do conjunto durante jornadas prolongadas.
            </p>
          </div>
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Toyama</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              Alternativa de menor investimento inicial para proprietários de chácaras que fazem uso periódico.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              Oferece boa variedade de motores de 43 a 52 cc com peças paralelas fáceis de repor nas oficinas.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO: PONTOS DE ATENÇÃO */}
      <section className="space-y-5 mt-14 pt-6 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533]">
          Pontos de Atenção Antes de Operar
        </h2>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            Mesmo uma roçadeira profissional exige ajustes simples de operação para preservar sua saúde física e aumentar a vida útil do motor.
          </p>
          <p className="mb-4">
            Antes de começar o corte, regule o cinto duplo na altura do quadril para que a máquina fique em equilíbrio natural sem puxar o tronco para frente.
          </p>
          <p className="mb-4">
            Utilize sempre capacete com viseira e abafador, óculos de proteção internos, calça grossa com perneira e botina, sobretudo ao trabalhar com lâmina metálica em terrenos com pedras ou tocos.
          </p>
          <p className="mb-4">
            Respeite também o padrão da ponteira: a FS 161 usa lâminas com furo central de 20 mm e cabeçotes com rosca esquerda M12 x 1,5.
          </p>
          <p className="mb-4">
            Usar discos empenados ou sem balanceamento transfere vibração excessiva para a caixa de transmissão e acelera o desgaste dos rolamentos.
          </p>
        </div>

        {/* DICA PRÁTICA DO ESPECIALISTA */}
        <aside className="my-8 p-6 bg-[#eef2ef] border-l-4 border-l-[#364D3E] rounded-r-[4px]">
          <div className="flex items-center gap-2 mb-2">
            <SparklesIcon className="text-[#364D3E]" size={20} />
            <h3 className="text-lg font-medium text-[#364D3E] m-0">
              Dica de Bancada: Primeira Partida e Lubrificação
            </h3>
          </div>
          <p className="mb-3 text-[15.5px] leading-relaxed text-[#333533]">
            Ao tirar sua STIHL FS 161 da caixa, siga corretamente o procedimento de{' '}
            <a href="/como-ligar-rocadeira" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
              como ligar roçadeira com motor frio sem afogar
            </a>{' '}
            usando a válvula de descompressão.
          </p>
          <p className="mb-0 text-[15.5px] leading-relaxed text-[#333533]">
            Confira também o nível de graxa própria na engrenagem cônica da ponteira antes de encarar vegetação pesada pela primeira vez.
          </p>
        </aside>
      </section>

      {/* SEÇÃO: PREÇO E ONDE COMPRAR */}
      <section className="space-y-5 mt-14 pt-6 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533]">
          Preço e Onde Comprar com Segurança
        </h2>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            Avaliar o preço da FS 161 vai além da etiqueta inicial, porque a economia de combustível do motor 2-MIX e o baixo custo de parada em oficina compensam o investimento ao longo dos anos.
          </p>
          <p className="mb-4">
            A faixa de preço costuma ficar entre R$ 3.400 e R$ 4.300 conforme a região, o parcelamento e os acessórios incluídos no kit, como faca 3 pontas, cinto duplo e recipiente dosador.
          </p>
          <p className="mb-4">
            Dê preferência a lojas oficiais ou distribuidores autorizados que emitam nota fiscal e garantam procedência para você contar com suporte válido e peças originais.
          </p>
          <p className="mb-4">
            Desconfie de anúncios muito abaixo da média sem descrição completa do modelo ou sem garantia de fábrica, e confira antes{' '}
            <a href="/como-saber-se-a-rocadeira-stihl-e-original" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
              como saber se a roçadeira STIHL é original
            </a>
            .
          </p>
        </div>

        <AffiliateCard id="rocadeira-stihl-fs-161" />
      </section>

      {/* VITRINE CROSS-SELL (3 ITENS COMPLEMENTARES COM FOTO, TAG, DESCRIÇÃO E BOTÃO) */}
      <section className="my-14 p-6 sm:p-8 bg-[#f6f4f0] border border-[#e5dfd6] rounded-[6px]">
        <h3 className="text-xl sm:text-2xl font-normal text-[#333533] m-0 mb-2">
          Acessórios Compatíveis para Completar Sua STIHL FS 161
        </h3>
        <p className="text-sm text-[#66615b] mb-6 leading-relaxed">
          Itens originais e compatíveis no padrão 20 mm, rosca M12 e óleo 50:1 para manter o corte limpo e o motor protegido:
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {crossSellItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-[4px] border border-[#e7e1d8] border-t-[3px] border-t-[#364D3E] flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="inline-block text-[11px] font-medium uppercase tracking-[1.4px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-2.5 py-0.5 rounded-[3px] mb-3">
                  {item.badge}
                </span>
                <div className="h-44 w-full flex items-center justify-center p-3 mb-4 bg-[#faf8f5] rounded-[4px] border border-[#e7e1d8] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={120}
                    height={120}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-base font-medium text-[#333533] leading-snug mb-2">
                  {item.name}
                </h4>
                <p className="text-sm text-[#66615b] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer sponsored nofollow"
                className="bg-[#364D3E] hover:bg-[#293c30] text-white text-center font-medium text-xs tracking-[1px] uppercase py-2.5 px-4 rounded-[3px] block mt-2 transition-colors no-underline"
              >
                VER PREÇO
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ EM ACORDEÃO */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Perguntas Frequentes sobre a STIHL FS 161
        </h2>
        <div className="space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="border border-[#e7e1d8] rounded-[4px] bg-[#faf8f5] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full px-5 py-4 text-left font-medium text-[#333533] flex justify-between items-center gap-4 hover:bg-[#f3efe8] transition-colors cursor-pointer"
                >
                  <span className="text-base">{faq.question}</span>
                  <span className="text-[#364D3E] shrink-0">
                    {isOpen ? <ChevronUpIcon size={18} /> : <ChevronDownIcon size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-3 text-[#5a5550] text-[15px] leading-relaxed border-t border-[#e7e1d8] bg-white space-y-3">
                    {faq.answer.map((p, i) => (
                      <p key={i} className="mb-2.5 last:mb-0 leading-relaxed">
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

      {/* CONCLUSÃO FINAL */}
      <section className="mt-14 p-7 sm:p-10 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#364D3E]">
        <h2 className="text-2xl font-normal text-white m-0 mb-4">
          Conclusão: A Roçadeira STIHL FS 161 Vale a Pena?
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Sim, a roçadeira STIHL FS 161 vale muito a pena para proprietários de sítios, chácaras e prestadores de serviço que enfrentam capim alto e vegetação arbustiva com frequência.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          O motor 2-MIX de 36,3 cm³ (2,0 CV) entrega reserva de potência confiável com menor gasto de combustível por hectare roçado.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-0">
          Somando a partida leve da válvula de descompressão, o sistema antivibração e a ampla rede de assistência técnica, trata-se de uma máquina feita para durar anos sem perder desempenho.
        </p>
      </section>

      <AuthorBoxReact tipo="carlos-henrique" />
    </article>
  );
};

export default RocadeiraStihlFs161EBoa;
