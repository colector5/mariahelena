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

interface HusqvarnaModelData {
  id: ProductId;
  anchorId: string;
  badge: string;
  heading: string;
  imageSrc: string;
  imageAlt: string;
  paragraphs: React.ReactNode[];
  specs: { label: string; value: string; highlight?: boolean }[];
  pros: string[];
  cons: string[];
  criteria: { name: string; score: string; note: string }[];
}

export const QualAMelhorRocadeiraDaHusqvarna: React.FC = () => {
  const [quizChoice, setQuizChoice] = useState<'hobby' | 'semi' | 'pro' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const showcaseItems: ShowcaseItem[] = [
    {
      productId: 'rocadeira-husqvarna-143rii',
      anchorId: 'modelo-husqvarna-143rii',
      shortName: '1º Lugar: Husqvarna 143RII (41,5 cc / 2,04 hp)',
      profile: 'Uso profissional intenso e terrenos extensos',
      score: '9.8 / 10',
      thumbSrc: '/images/rocadeiras/thumbs/Roçadeira Husqvarna 143RII 41,5CC 1.5kW-thumb.webp',
    },
    {
      productId: 'rocadeira-husqvarna-236r',
      anchorId: 'modelo-husqvarna-236r',
      shortName: '2º Lugar: Husqvarna 236R (33,6 cc / 1,59 hp)',
      profile: 'Uso intermediário, chácaras e pastagens',
      score: '9.5 / 10',
      thumbSrc: '/images/rocadeiras/thumbs/Roçadeira Husqvarna 236R-thumb.webp',
    },
    {
      productId: 'rocadeira-husqvarna-131r',
      anchorId: 'modelo-husqvarna-131r',
      shortName: '3º Lugar: Husqvarna 131R (32,6 cc / 1,2 hp)',
      profile: 'Uso hobby, quintais e manutenção ocasional',
      score: '9.3 / 10',
      thumbSrc: '/images/rocadeiras/thumbs/Roçadeira Husqvarna-thumb.webp',
    },
  ];

  const mainModels: HusqvarnaModelData[] = [
    {
      id: 'rocadeira-husqvarna-131r',
      anchorId: 'modelo-husqvarna-131r',
      badge: '3º Lugar · Uso Hobby e Ocasional',
      heading: 'Husqvarna 131R: Equilíbrio para Quintais e Pequenas Chácaras',
      imageSrc: '/images/rocadeiras/Roçadeira Husqvarna.webp',
      imageAlt: 'Roçadeira a gasolina Husqvarna 131R com guidão bicicleta e conjunto de corte',
      paragraphs: [
        'A Husqvarna 131R atende quem busca a confiabilidade mecânica da marca sueca em tarefas domésticas e pequenos sítios sem pagar o valor das linhas pesadas.',
        'Seu motor de 32,6 cm³ entrega fôlego consistente para gramados densos e vegetação rasteira com baixo consumo por tanque.',
        'O guidão ajustável tipo bicicleta favorece a postura natural durante o corte em varredura lateral e ajuda o operador a manter o controle em terrenos irregulares.',
        <>
          Por ser leve e ter manutenção simples de filtro e vela, ela funciona muito bem em operações de baixa a média frequência — veja também todos os detalhes de bancada no review completo da{' '}
          <a href="/rocadeira-husqvarna-131r-e-boa" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            roçadeira Husqvarna 131R
          </a>
          .
        </>,
      ],
      specs: [
        { label: 'Cilindrada / Potência', value: '32,6 cm³ / 0,9 kW (1,2 hp)', highlight: true },
        { label: 'Peso sem conjunto de corte', value: '7,0 kg' },
        { label: 'Capacidade do tanque', value: '0,9 litro (mistura 50:1)' },
        { label: 'Transmissão', value: 'Eixo cardã rígido com tubo de 28 mm' },
        { label: 'Perfil indicado', value: 'Quintais amplos, jardins e chácaras de uso ocasional', highlight: true },
      ],
      pros: [
        'Partida prática e manutenção de rotina simples',
        'Guidão tipo bike ergonômico para longas sessões leves',
        'Boa economia de combustível para áreas residenciais',
        'Ótima porta de entrada na linha original Husqvarna',
      ],
      cons: [
        'Não foi dimensionada para mato lenhoso ou jornada diária de 8 horas',
        'Acompanha cinto simples na configuração padrão de fábrica',
      ],
      criteria: [
        { name: 'Facilidade de Uso', score: '9.5 / 10', note: 'Equilíbrio leve e comandos acessíveis para iniciantes.' },
        { name: 'Consumo e Autonomia', score: '9.4 / 10', note: 'Tanque de 900 ml rende bem em grama e capim baixo.' },
        { name: 'Custo-Benefício Hobby', score: '9.2 / 10', note: 'Construção superior a máquinas genéricas de mesma cilindrada.' },
      ],
    },
    {
      id: 'rocadeira-husqvarna-236r',
      anchorId: 'modelo-husqvarna-236r',
      badge: '2º Lugar · Uso Intermediário e Semi-Profissional',
      heading: 'Husqvarna 236R: Robustez para Manutenção Urbana e Pastagens',
      imageSrc: '/images/rocadeiras/Roçadeira Husqvarna 236R.webp',
      imageAlt: 'Roçadeira Husqvarna 236R semi-profissional com sistema antivibração e guidão ergonômico',
      paragraphs: [
        'Para quem alterna manutenção urbana em terrenos baldios e limpeza de pastagens em propriedades rurais, a Husqvarna 236R atua como um ponto de equilíbrio estratégico.',
        'Equipada com motor de 1,59 hp (1,2 kW) e sistema antivibração eficiente, ela absorve melhor os impactos da transmissão e reduz a fadiga nos punhos.',
        'Seu eixo rígido reforçado e o guidão ergonômico garantem firmeza tanto ao rodar com carretel de nylon em acabamentos quanto com lâmina metálica em capim mais fechado.',
        'O conjunto vem preparado para versatilidade no campo, desde que o operador respeite o peso ligeiramente maior e mantenha a revisão periódica em dia.',
      ],
      specs: [
        { label: 'Cilindrada / Potência', value: '33,6 cm³ / 1,2 kW (1,59 hp)', highlight: true },
        { label: 'Peso sem conjunto de corte', value: '7,2 kg' },
        { label: 'Sistema de conforto', value: 'Amortecedores antivibração e guidão ergonômico' },
        { label: 'Acompanhamento de kit', value: 'Fio de nylon e lâmina metálica para corte versátil' },
        { label: 'Perfil indicado', value: 'Uso semi-profissional, lotes urbanos e chácaras produtivas', highlight: true },
      ],
      pros: [
        'Motor robusto com boa reserva de torque em capim alto',
        'Sistema antivibração eficiente para reduzir o cansaço',
        'Transmissão reforçada preparada para troca entre nylon e faca',
        'Conjunto versátil para demandas urbanas e rurais',
      ],
      cons: [
        'Peso exige ajuste bem feito do cinturão em sessões longas',
        'Demanda atenção constante à limpeza de filtro e lubrificação da ponteira',
      ],
      criteria: [
        { name: 'Torque em Mato Médio', score: '9.5 / 10', note: 'Mantém rotação estável em capim alto sem engasgos.' },
        { name: 'Ergonomia e Vibração', score: '9.5 / 10', note: 'Amortecimento perceptível frente a modelos sem coxins completos.' },
        { name: 'Versatilidade de Uso', score: '9.6 / 10', note: 'Atende muito bem quem divide o serviço entre cidade e sítio.' },
      ],
    },
    {
      id: 'rocadeira-husqvarna-143rii',
      anchorId: 'modelo-husqvarna-143rii',
      badge: '1º Lugar · Uso Profissional e Intenso',
      heading: 'Husqvarna 143RII: Força Bruta e Produtividade no Campo',
      imageSrc: '/images/rocadeiras/Roçadeira Husqvarna 143RII 41,5CC 1.5kW.webp',
      imageAlt: 'Roçadeira profissional Husqvarna 143RII 41,5 cc 1,5 kW para serviço intenso e vegetação densa',
      paragraphs: [
        'A Husqvarna 143RII ocupa o topo do ranking para trabalho pesado porque entrega torque constante onde modelos menores perdem fôlego.',
        'Com motor de 41,5 cm³ e 1,5 kW (2,04 hp), ela corta vegetação densa, braquiária alta e grandes extensões de pasto mantendo ritmo forte de produção.',
        'A transmissão via cardã rígido trabalha em conjunto com o sistema antivibração e o cinturão duplo ergonômico para distribuir os cerca de 8 kg pelos ombros e quadris.',
        'Ela também permite alternar rapidamente entre lâmina de corte pesado e cabeçote de nylon reforçado, atendendo equipes de manutenção e fazendas.',
      ],
      specs: [
        { label: 'Cilindrada / Potência', value: '41,5 cm³ / 1,5 kW (2,04 hp)', highlight: true },
        { label: 'Peso sem conjunto de corte', value: 'Aprox. 8,0 kg' },
        { label: 'Transmissão', value: 'Eixo cardã rígido de alta resistência' },
        { label: 'Sustentação', value: 'Cinturão duplo ergonômico almofadado', highlight: true },
        { label: 'Perfil indicado', value: 'Prestadores de serviço, fazendas e vegetação fechada contínua' },
      ],
      pros: [
        'Potência de 2,04 hp com excelente resposta sob carga pesada',
        'Transmissão por cardã preparada para uso intenso contínuo',
        'Cinturão duplo ergonômico incluso para jornadas longas',
        'Versatilidade comprovada com lâmina metálica ou nylon grosso',
      ],
      cons: [
        'Peso próximo de 8 kg exige preparo físico e regulagem do cinto',
        'Consumo de gasolina mais elevado que os modelos de 32 a 34 cc',
      ],
      criteria: [
        { name: 'Potência Bruta e Torque', score: '9.9 / 10', note: 'Encara capim fechado e áreas extensas sem queda de giro.' },
        { name: 'Robustez Mecânica', score: '9.8 / 10', note: 'Projeto tradicional consagrado entre prestadores de serviço.' },
        { name: 'Conforto na Jornada', score: '9.6 / 10', note: 'Cinto duplo e antivibração compensam bem o porte maior.' },
      ],
    },
  ];

  const specializedModels = [
    {
      tag: 'Uso Profissional Pesado',
      title: 'Husqvarna 545RX (Máxima Potência)',
      specs: '45,7 cm³ · 2,8 hp · Uso industrial e arbustos densos',
      points: [
        'Indicada para grandes propriedades rurais e frentes de paisagismo em escala industrial.',
        'Os componentes internos reforçados suportam turnos seguidos em arbustos grossos e vegetação severa sem perda de rendimento.',
        'Apesar do investimento inicial mais alto, entrega produtividade contínua e resistência mecânica de ponta.',
      ],
    },
    {
      tag: 'Jardins e Acabamento',
      title: 'Husqvarna 321C e 321R',
      specs: '25,4 cm³ · 1,1 cv · Bordas de muro e canteiros',
      points: [
        'Desenhadas para acabamento detalhista ao redor de canteiros, árvores ornamentais e bordas de muro.',
        'A cilindrada compacta elimina a fadiga causada por máquinas pesadas e facilita movimentos ágeis de precisão.',
        'Oferecem partida descomplicada e menor custo de manutenção preventiva na rotina residencial.',
      ],
    },
    {
      tag: 'Silenciosa a Bateria',
      title: 'Husqvarna 325iR (Sem Gasolina)',
      specs: 'Bateria 36V · Aprox. 3,5 kg · Condomínios e áreas urbanas',
      points: [
        'Solução moderna para condomínios, hospitais, escolas e jardins urbanos sensíveis a ruído e fumaça.',
        'Com cerca de 3,5 kg, reduz drasticamente o desgaste físico e dispensa mistura 2 tempos ou limpeza de carburador.',
        'O sistema de bateria de 36V pode ser compartilhado com outros equipamentos da linha a bateria da marca.',
      ],
    },
  ];

  const crossSellItems = [
    {
      id: 'oleo-2-tempos-husqvarna-pro-1lt' as ProductId,
      badge: 'Mistura 50:1',
      name: products['oleo-2-tempos-husqvarna-pro-1lt']?.name || 'Óleo 2 Tempos Husqvarna Pro 1lt',
      link: products['oleo-2-tempos-husqvarna-pro-1lt']?.link || 'https://meli.la/1BsGXF2',
      image: '/images/rocadeiras/thumbs/Óleo 2 Tempos Husqvarna Pro 1lt-thumb.webp',
      description: 'Lubrificante semissintético original para trabalhar na proporção 50:1 mantendo o pistão limpo em rotações altas.',
    },
    {
      id: 'graxa-litio-husqvarna-80gr' as ProductId,
      badge: 'Caixa de Transmissão',
      name: products['graxa-litio-husqvarna-80gr']?.name || 'Graxa Litio Husqvarna 80gr',
      link: products['graxa-litio-husqvarna-80gr']?.link || 'https://meli.la/2ZRkq4i',
      image: '/images/rocadeiras/thumbs/Graxa Litio Husqvarna 80gr-thumb.webp',
      description: 'Bisnaga de graxa específica para engrenagens cônicas da ponteira sem derreter nem ressecar sob atrito intenso.',
    },
    {
      id: 'kit-seguranca-completo-epis' as ProductId,
      badge: 'Proteção Obrigatória',
      name: products['kit-seguranca-completo-epis']?.name || 'Kit Completo de EPIs',
      link: products['kit-seguranca-completo-epis']?.link || 'https://meli.la/1hqH1JJ',
      image: '/images/rocadeiras/thumbs/kit-epis-cross.webp',
      description: 'Capacete com viseira, abafador, luvas e perneira para operar nylon ou lâmina metálica sem risco de estilhaços.',
    },
  ];

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: '1. Qual a melhor roçadeira Husqvarna para uso doméstico?',
      answer: [
        'Para quintais residenciais e pequenas chácaras, a Husqvarna 131R entrega o melhor equilíbrio entre peso, facilidade de partida e resistência mecânica.',
        'Se o terreno for bem pequeno e exigir apenas acabamento ao redor de canteiros, as compactas 321C e 321R — ou a 325iR a bateria em condomínios — tornam o manejo ainda mais leve.',
      ],
    },
    {
      question: '2. Qual a diferença entre roçadeira hobby, semi-profissional e profissional?',
      answer: [
        'Os modelos hobby priorizam leveza e agilidade para cortes eventuais em gramados baixos e áreas residenciais.',
        'A linha semi-profissional acrescenta torque e componentes mais resistentes para capim alto e uso periódico em sítios, enquanto a linha profissional traz transmissão blindada, cinto duplo e refrigeração dimensionada para jornadas diárias severas.',
      ],
    },
    {
      question: '3. Como escolher a lâmina ou fio de nylon adequado?',
      answer: [
        'Use fio de nylon em gramados baixos e acabamentos junto a muros, árvores e cercas para evitar danos ao equipamento e à superfície.',
        <>
          Para capim alto e pasto fechado, prefira facas de duas ou três pontas, reservando discos de serra apenas para arbustos lenhosos — confira os detalhes no guia de{' '}
          <a href="/lamina-para-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            melhor lâmina e disco para roçadeira
          </a>
          .
        </>,
      ],
    },
    {
      question: '4. Quais os cuidados básicos para manter a roçadeira Husqvarna?',
      answer: [
        'Limpe o filtro de ar ao fim das jornadas poeirentas, inspecione a vela e mantenha as lâminas afiadas e balanceadas para não forçar os rolamentos.',
        <>
          Também lubrifique periodicamente a caixa de transmissão seguindo a recomendação do artigo sobre{' '}
          <a href="/qual-a-melhor-graxa-para-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            melhor graxa para roçadeira
          </a>{' '}
          e nunca guarde gasolina velha parada no tanque.
        </>,
      ],
    },
    {
      question: '5. A Husqvarna 236R pode ser usada profissionalmente?',
      answer: [
        'A 236R atende muito bem serviços semi-profissionais, limpeza de terrenos urbanos e manutenção periódica em pastagens médias.',
        'Contudo, para prestação de serviço diária em vegetação densa durante oito horas seguidas, a 143RII ou a 545RX suportam melhor a carga térmica contínua.',
      ],
    },
    {
      question: '6. Qual o tipo de combustível utilizado nas roçadeiras Husqvarna?',
      answer: [
        'As versões 2 tempos a gasolina utilizam gasolina comum limpa e fresca misturada a óleo 2T de alta qualidade na proporção de 50:1 quando usado óleo original recomendado.',
        <>
          Veja a tabela exata em mililitros por litro no comparativo de{' '}
          <a href="/qual-o-melhor-oleo-2-tempos-para-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
            qual o melhor óleo 2 tempos para roçadeira
          </a>{' '}
          para evitar carbonização ou fundição do cilindro.
        </>,
      ],
    },
    {
      question: '7. Como evitar que a roçadeira esquente demais?',
      answer: [
        'Mantenha as aletas de refrigeração do cilindro e a entrada de ar da carcaça livres de capim picado e poeira grudada.',
        'Evite trabalhar com o filtro de ar obstruído, respeite a dosagem correta de óleo 2T na mistura e não force lâmina cega em rotação insuficiente.',
      ],
    },
    {
      question: '8. Onde comprar peças e assistência técnica para roçadeiras Husqvarna?',
      answer: [
        'Dê preferência a revendedores autorizados e oficinas credenciadas que fornecem peças genuínas e nota fiscal de origem.',
        'Além de manter a garantia de fábrica válida, o uso de filtros, velas, molas de embreagem e lubrificantes originais preserva o desempenho original do motor por anos.',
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
          Qual a Melhor Roçadeira da Husqvarna em 2026?{' '}
          <span className="text-[#364D3E] font-medium">3 Modelos por Tipo de Uso</span>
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
          src="/images/rocadeiras/qual-a-melhor-rocadeira-da-husqvarna.webp"
          alt="Operador equipado com capacete florestal, viseira, luvas e cinto duplo operando roçadeira a gasolina em pastagem rural"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      {/* INTRODUÇÃO DIRETA DE OFICINA */}
      <div className="text-[17.5px] leading-relaxed space-y-5 mb-10">
        <p className="mb-5">
          Escolher a melhor roçadeira da Husqvarna exige cruzar a densidade da vegetação do terreno com a frequência semanal de corte.
        </p>
        <p className="mb-5">
          Olhar apenas para a potência máxima anunciada leva muitos compradores a adquirir uma máquina pesada demais para um quintal pequeno ou fraca demais para pastagem fechada.
        </p>
        <p className="mb-5">
          Nesta análise de bancada, comparamos os seis principais perfis da marca sueca — da linha hobby a bateria até os modelos profissionais de alto torque — para você investir no equipamento exato.
        </p>
      </div>

      {/* SIMULADOR RÁPIDO */}
      <section className="my-10 p-6 sm:p-8 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#B86B4B] shadow-md">
        <span className="inline-block text-[11px] uppercase tracking-[1.6px] text-[#e6a98e] mb-2">
          Diagnóstico Rápido de Bancada
        </span>
        <h2 className="text-xl sm:text-2xl font-normal text-white m-0 mb-2">
          Qual perfil de trabalho representa sua rotina hoje?
        </h2>
        <p className="text-sm text-[#dedad3] mb-5 leading-relaxed">
          Escolha o tipo de área para ir direto ao modelo Husqvarna mais dimensionado:
        </p>

        <div className="grid sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setQuizChoice('hobby')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'hobby'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Quintal, Jardim e Uso Ocasional</span>
            <ArrowRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={() => setQuizChoice('semi')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'semi'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Chácara, Lote e Capim Alto</span>
            <ArrowRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={() => setQuizChoice('pro')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'pro'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Sítio Extenso e Uso Profissional</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>

        {quizChoice && (
          <div className="mt-5 p-4 bg-[#2a2c2a] border-l-[3px] border-l-[#e6a98e] rounded-[3px] text-sm text-[#efebe4] leading-relaxed">
            {quizChoice === 'hobby' && (
              <p className="mb-0 leading-relaxed">
                Indicação direta: comece pela{' '}
                <a href="#modelo-husqvarna-131r" className="text-[#e6a98e] underline font-medium">
                  Husqvarna 131R (32,6 cc)
                </a>{' '}
                para quintais com grama e mato baixo, ou avalie as versões leves{' '}
                <a href="#perfis-especializados" className="text-[#e6a98e] underline font-medium">
                  321C / 321R e a bateria 325iR
                </a>
                .
              </p>
            )}
            {quizChoice === 'semi' && (
              <p className="mb-0 leading-relaxed">
                Indicação direta: a{' '}
                <a href="#modelo-husqvarna-236r" className="text-[#e6a98e] underline font-medium">
                  Husqvarna 236R (1,59 hp com sistema antivibração)
                </a>{' '}
                entrega a reserva de força ideal para alternar acabamento urbano e limpeza de chácaras.
              </p>
            )}
            {quizChoice === 'pro' && (
              <p className="mb-0 leading-relaxed">
                Indicação direta: vá na{' '}
                <a href="#modelo-husqvarna-143rii" className="text-[#e6a98e] underline font-medium">
                  Husqvarna 143RII (41,5 cc / 2,04 hp)
                </a>{' '}
                para serviço diário com cardã e cinto duplo — ou na{' '}
                <a href="#perfis-especializados" className="text-[#e6a98e] underline font-medium">
                  545RX (45,7 cc)
                </a>{' '}
                em escala industrial.
              </p>
            )}
          </div>
        )}
      </section>

      {/* VITRINE / TABELA RESUMO RESPONSIVA (3 COLUNAS NO MOBILE) */}
      <section className="my-12 p-4 sm:p-6 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px]">
        <h2 className="text-xl sm:text-2xl font-normal text-[#333533] text-center m-0 mb-5">
          Resumo Rápido: Top 3 Roçadeiras Husqvarna em Destaque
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
                const affiliateUrl = prod?.link || '#';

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

      {/* INTRODUÇÃO DO RANKING */}
      <section className="space-y-4 mb-10">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533]">
          Melhores Roçadeiras Husqvarna por Faixa de Uso
        </h2>
        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            Definir qual máquina levar para o campo começa pela análise de engenharia do motor, do sistema antivibração e da transmissão.
          </p>
          <p className="mb-4">
            Abaixo estão os três modelos principais ranqueados do uso hobby ao profissional intenso, seguidos pelas três opções especializadas da marca para situações específicas.
          </p>
        </div>
      </section>

      {/* BLOCOS DETALHADOS DOS 3 MODELOS PRINCIPAIS */}
      <div className="space-y-14">
        {mainModels.map((model, idx) => (
          <React.Fragment key={model.id}>
            <section id={model.anchorId} className="scroll-mt-24 pt-8 border-t border-[#e7e1d8]">
              <span className="inline-block text-[11px] font-medium uppercase tracking-[1.5px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-3 py-1 rounded-[3px] mb-3">
                {model.badge}
              </span>

              <h3 className="text-2xl sm:text-[27px] font-normal text-[#333533] leading-snug mb-6">
                {model.heading}
              </h3>

              <div className="mb-7 p-4 bg-white border border-[#e7e1d8] rounded-[6px] flex items-center justify-center">
                <img
                  src={model.imageSrc}
                  alt={model.imageAlt}
                  width={420}
                  height={420}
                  loading="lazy"
                  className="max-h-[320px] w-auto object-contain mix-blend-multiply"
                />
              </div>

              <div className="text-[17px] leading-relaxed space-y-4 mb-6">
                {model.paragraphs.map((text, pIdx) => (
                  <p key={pIdx} className="mb-4">
                    {text}
                  </p>
                ))}
              </div>

              {/* Ficha Técnica */}
              <div className="my-7 overflow-x-auto rounded-[4px] border border-[#e7e1d8] bg-white">
                <table className="w-full border-collapse text-sm">
                  <tbody className="divide-y divide-[#eee9e1]">
                    {model.specs.map((spec, sIdx) => (
                      <tr key={sIdx} className={spec.highlight ? 'bg-[#eef2ef]/55' : ''}>
                        <th className="p-3.5 text-left font-medium text-[#333533] bg-[#faf8f5] w-[38%]">
                          {spec.label}
                        </th>
                        <td className={`p-3.5 ${spec.highlight ? 'font-medium text-[#364D3E]' : 'text-[#5a5550]'}`}>
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <AffiliateCard id={model.id} />

              {/* Prós e Contras */}
              <div className="grid md:grid-cols-2 gap-5 my-8">
                <div className="bg-[#f4f7f5] p-6 rounded-[4px] border border-[#d6e2d9]">
                  <h4 className="font-medium text-[#364D3E] text-base mb-3.5 flex items-center gap-2">
                    <CheckIcon size={18} className="text-[#364D3E]" /> Pontos Positivos
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#3d4740] leading-relaxed list-none p-0 m-0">
                    {model.pros.map((pro, prIdx) => (
                      <li key={prIdx} className="flex items-start gap-2">
                        <span className="text-[#364D3E] mt-0.5 shrink-0">•</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#fbf5f3] p-6 rounded-[4px] border border-[#ecd9d2]">
                  <h4 className="font-medium text-[#8c4a30] text-base mb-3.5 flex items-center gap-2">
                    <CloseIcon size={18} className="text-[#8c4a30]" /> Pontos de Atenção
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#5d4238] leading-relaxed list-none p-0 m-0">
                    {model.cons.map((con, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2">
                        <span className="text-[#8c4a30] mt-0.5 shrink-0">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tabela de Critérios */}
              <div className="overflow-x-auto rounded-[4px] border border-[#e7e1d8] bg-white">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[1px] font-medium border-b border-[#e2dcd3]">
                    <tr>
                      <th className="p-3 text-left">Critério Avaliado</th>
                      <th className="p-3 text-center w-[95px]">Nota</th>
                      <th className="p-3 text-left hidden sm:table-cell">Avaliação de Bancada</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eee9e1]">
                    {model.criteria.map((crit, cIdx) => (
                      <tr key={cIdx}>
                        <td className="p-3.5 font-medium text-[#333533]">
                          {crit.name}
                          <div className="text-xs font-normal text-[#7a746c] mt-1 sm:hidden">{crit.note}</div>
                        </td>
                        <td className="p-3.5 text-center font-medium text-[#364D3E] whitespace-nowrap">{crit.score}</td>
                        <td className="p-3.5 text-[#5a5550] hidden sm:table-cell">{crit.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {idx === 1 && <BunnerDoMeio />}
          </React.Fragment>
        ))}
      </div>

      {/* OUTROS 3 PERFIS ESPECIALIZADOS DA LINHA HUSQVARNA */}
      <section id="perfis-especializados" className="scroll-mt-24 mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-3">
          Outros 3 Perfis da Linha Husqvarna por Cenário de Uso
        </h2>
        <p className="text-[17px] leading-relaxed mb-6">
          Além dos três destaques do pódio, o catálogo da fabricante cobre nichos específicos de potência extrema, acabamento fino residencial e corte silencioso sem gasolina.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {specializedModels.map((item) => (
            <div key={item.title} className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8] flex flex-col">
              <span className="inline-block self-start text-[11px] font-medium uppercase tracking-[1.4px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-2.5 py-0.5 rounded-[3px] mb-3">
                {item.tag}
              </span>
              <h3 className="text-lg font-medium text-[#333533] m-0 mb-1.5">
                {item.title}
              </h3>
              <div className="text-xs font-medium text-[#8c4a30] mb-4">
                {item.specs}
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-[#5a5550]">
                {item.points.map((pt, i) => (
                  <p key={i} className="mb-3 last:mb-0 leading-relaxed">
                    {pt}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMO ESCOLHER A ROÇADEIRA HUSQVARNA IDEAL + QUADRO COMPARATIVO */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8] space-y-5">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533]">
          Como Escolher a Roçadeira Husqvarna Ideal para o Seu Terreno
        </h2>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            A escolha segura depende de cruzar três fatores práticos: o volume de vegetação, a frequência de operação e o tempo seguido com a máquina nos ombros.
          </p>
          <p className="mb-4">
            Na categoria hobby e residencial (131R, 321C/321R e 325iR), o foco está na leveza, partida ágil e menor fadiga em gramados e bordas de jardim.
          </p>
          <p className="mb-4">
            No segmento semi-profissional (236R), filtros reforçados, sistema antivibração e motor de 1,59 hp sustentam capim alto em lotes e pequenas propriedades rurais sem desgaste prematuro.
          </p>
          <p className="mb-4">
            Já nas tarefas profissionais intensas (143RII e 545RX), transmissão por cardã, embreagem robusta e cinturão duplo garantem produtividade contínua em jornadas longas.
          </p>
          <p className="mb-4">
            Se quiser comparar faixas de motorização entre diferentes fabricantes antes de fechar a compra, consulte também o guia sobre{' '}
            <a href="/qual-a-melhor-cilindrada-para-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
              qual a melhor cilindrada para roçadeira
            </a>
            .
          </p>
        </div>

        <figure className="my-8">
          <img
            src="/images/rocadeiras/ergonomia-cinto-duplo-rocadeira.webp"
            alt="Operador usando cinto duplo ergonômico e guidão tipo bicicleta para distribuir o peso da roçadeira com segurança"
            width={800}
            height={533}
            loading="lazy"
            className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
          />
        </figure>

        {/* Tabela Comparativa dos 6 Perfis */}
        <div id="comparativo-husqvarna" className="scroll-mt-24 my-8 overflow-x-auto rounded-[4px] border border-[#e7e1d8] bg-white">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[1px] font-medium border-b border-[#e2dcd3]">
              <tr>
                <th className="p-3.5 text-left">Modelo Husqvarna</th>
                <th className="p-3.5 text-left">Motor / Energia</th>
                <th className="p-3.5 text-left hidden sm:table-cell">Peso Base</th>
                <th className="p-3.5 text-left">Melhor Aplicação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1] text-[#4a4642]">
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">325iR (Bateria)</td>
                <td className="p-3.5">36V Li-Ion</td>
                <td className="p-3.5 hidden sm:table-cell">~3,5 kg</td>
                <td className="p-3.5">Condomínios e áreas silenciosas sem combustível</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">321C / 321R</td>
                <td className="p-3.5">25,4 cm³ / 1,1 cv</td>
                <td className="p-3.5 hidden sm:table-cell">Leve residencial</td>
                <td className="p-3.5">Acabamentos em canteiros e bordas de jardim</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">131R</td>
                <td className="p-3.5">32,6 cm³ / 1,2 hp</td>
                <td className="p-3.5 hidden sm:table-cell">7,0 kg</td>
                <td className="p-3.5">Quintais amplos e chácaras (uso ocasional)</td>
              </tr>
              <tr className="bg-[#eef2ef]/55">
                <td className="p-3.5 font-medium text-[#364D3E]">236R</td>
                <td className="p-3.5 font-medium text-[#364D3E]">33,6 cm³ / 1,59 hp</td>
                <td className="p-3.5 hidden sm:table-cell">7,2 kg</td>
                <td className="p-3.5 font-medium">Lotes urbanos e pastagens (semi-profissional)</td>
              </tr>
              <tr className="bg-[#eef2ef]/75">
                <td className="p-3.5 font-medium text-[#364D3E]">143RII</td>
                <td className="p-3.5 font-medium text-[#364D3E]">41,5 cm³ / 2,04 hp</td>
                <td className="p-3.5 hidden sm:table-cell">~8,0 kg</td>
                <td className="p-3.5 font-medium">Fazendas, capim denso e rotina profissional</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">545RX</td>
                <td className="p-3.5">45,7 cm³ / 2,8 hp</td>
                <td className="p-3.5 hidden sm:table-cell">Pesada industrial</td>
                <td className="p-3.5">Arbustos grossos e operação florestal severa</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SEÇÃO: MELHORES MARCAS (AUTORIDADE TÓPICA) */}
      <section className="mt-14 pt-6 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Melhores Marcas de Roçadeiras e Onde a Husqvarna Se Posiciona
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Husqvarna</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              Referência sueca em torque de alta rotação e ergonomia de cinturões para jornadas extensas em pasto e campo aberto.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              Combina motores resistentes como os da série 143RII e 236R com boa durabilidade estrutural na haste.
            </p>
          </div>
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Stihl</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              Principal concorrente direta com enorme rede de assistência técnica e motores 2-MIX econômicos em todo o país.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              Se você está comparando modelos equivalentes das duas líderes, confira também{' '}
              <a href="/qual-a-melhor-rocadeira-da-stihl" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
                qual a melhor roçadeira da Stihl
              </a>
              .
            </p>
          </div>
          <div className="bg-[#faf8f5] p-5 rounded-[4px] border border-[#e7e1d8]">
            <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-3">Toyama</h3>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-3">
              Opção de entrada com preço inicial mais acessível para propriedades de uso esporádico e fácil reposição de peças paralelas.
            </p>
            <p className="text-sm leading-relaxed text-[#5a5550] mb-0">
              Veja todas as faixas de potência entre marcas líderes e custo-benefício no ranking de{' '}
              <a href="/melhor-rocadeira" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4 font-medium">
                melhores roçadeiras para comprar
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* DICA DE BANCADA + E-E-A-T */}
      <aside className="my-12 p-6 bg-[#eef2ef] border-l-4 border-l-[#364D3E] rounded-r-[4px]">
        <div className="flex items-center gap-2 mb-3">
          <SparklesIcon className="text-[#364D3E]" size={20} />
          <h3 className="text-lg font-medium text-[#364D3E] m-0">
            Dica de Bancada: Proteja o Motor e Sua Segurança
          </h3>
        </div>
        <p className="mb-3 text-[15.5px] leading-relaxed text-[#333533]">
          Em qualquer modelo 2 tempos da Husqvarna, respeite a mistura limpa de gasolina fresca com óleo na proporção 50:1 e limpe as aletas de resfriamento após o corte.
        </p>
        <p className="mb-0 text-[15.5px] leading-relaxed text-[#333533]">
          Antes de acelerar perto de pedras ou cercas, revise os equipamentos de proteção seguindo o guia prático de{' '}
          <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
            como evitar acidentes com roçadeira
          </a>
          .
        </p>
      </aside>

      <div className="w-full flex justify-center my-6">
        <a href="/author/carlos-henrique" aria-label="Perfil de Carlos Henrique Menezes">
          <img
            src="/images/autores/carlos-henrique-thumb.webp"
            alt="Carlos Henrique Menezes"
            width={120}
            height={120}
            loading="lazy"
            className="w-28 h-28 rounded-full object-cover border-4 border-[#364D3E] hover:scale-105 transition-transform duration-200 shadow-sm"
          />
        </a>
      </div>

      {/* VITRINE CROSS-SELL (3 ITENS COMPLEMENTARES COM FOTO, TAG, DESCRIÇÃO E BOTÃO) */}
      <section className="my-14 p-6 sm:p-8 bg-[#f6f4f0] border border-[#e5dfd6] rounded-[6px]">
        <h3 className="text-xl sm:text-2xl font-normal text-[#333533] m-0 mb-2">
          Insumos e EPIs Essenciais para Sua Roçadeira Husqvarna
        </h3>
        <p className="text-sm text-[#66615b] mb-6 leading-relaxed">
          Itens recomendados para manter a mistura 50:1 exata, preservar as engrenagens da ponteira e trabalhar protegido no campo:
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

      <BunnerDoMeio />

      {/* FAQ EM ACORDEÃO */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Perguntas Frequentes sobre Roçadeiras Husqvarna
        </h2>
        <div className="space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="border border-[#e7e1d8] rounded-[4px] bg-[#faf8f5] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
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
          Conclusão: Qual Roçadeira Husqvarna Vale Mais a Pena para Você?
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          A melhor roçadeira da Husqvarna é aquela dimensionada exatamente para o tamanho da sua área e para o ritmo de corte da sua semana.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Para quintais e pequenas chácaras, a Husqvarna 131R oferece simplicidade e economia, enquanto a 321C/321R e a 325iR atendem acabamentos delicados e ambientes silenciosos.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-0">
          Já em lotes grandes e pastagens médias, a Husqvarna 236R entrega o melhor meio-termo, deixando o trabalho profissional contínuo e pesado nas mãos da 143RII e da 545RX.
        </p>
      </section>

      <AuthorBoxReact tipo="carlos-henrique" />
    </article>
  );
};

export default QualAMelhorRocadeiraDaHusqvarna;
