export type CategorySlug =
  | 'decoracao-de-interiores'
  | 'reforma'
  | 'jardim'
  | 'ferramentas-para-casa';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  url: string;
  eyebrow: string;
  description: string;
}

export interface Article {
  title: string;
  url: string;
  image: string;
  excerpt: string;
  category: string;
  categorySlug: CategorySlug;
  secondaryCategories?: CategorySlug[];
  date: string;
  isoDate: string;
  author: 'carolina' | 'jose-ailton' | 'redacao';
}

export const categories: Record<CategorySlug, CategoryInfo> = {
  'decoracao-de-interiores': {
    slug: 'decoracao-de-interiores',
    name: 'Decoração de Interiores',
    shortName: 'Decoração',
    url: '/decoracao-de-interiores',
    eyebrow: 'Design, Layout & Estilo',
    description:
      'Guias de composição, iluminação, paletas de cores, texturas naturais, mobiliário e organização para criar ambientes acolhedores e funcionais.',
  },
  reforma: {
    slug: 'reforma',
    name: 'Reforma',
    shortName: 'Reforma',
    url: '/reforma',
    eyebrow: 'Planejamento & Obra',
    description:
      'Roteiros passo a passo, estimativas de orçamento, escolha de marcenaria, integração de espaços e práticas conscientes para reformar sem imprevistos.',
  },
  jardim: {
    slug: 'jardim',
    name: 'Jardim',
    shortName: 'Jardim',
    url: '/jardim',
    eyebrow: 'Paisagismo & Áreas Externas',
    description:
      'Espécies para interiores e varandas, montagem de jardins verticais, manutenção de gramados, cultivo em vasos e planejamento de áreas externas.',
  },
  'ferramentas-para-casa': {
    slug: 'ferramentas-para-casa',
    name: 'Ferramentas para Casa',
    shortName: 'Ferramentas',
    url: '/ferramentas-para-casa',
    eyebrow: 'Bricolagem, Reparos & Equipamentos',
    description:
      'Guias práticos e análises técnicas de ferramentas para montagem de móveis, jardinagem, fixação segura e eficiência elétrica na rotina doméstica.',
  },
};

export const categoryList: CategoryInfo[] = [
  categories['decoracao-de-interiores'],
  categories['reforma'],
  categories['jardim'],
  categories['ferramentas-para-casa'],
];

/**
 * Catálogo central de artigos do portal Arquitetura, Interiores, Reformas e Jardim.
 * - Os 6 primeiros itens alimentam automaticamente a vitrine de destaques da Home (`/`).
 * - Alimenta também o Blog (`/blog`), as páginas das 4 categorias, a busca (`/search`) e o Sitemap (`/sitemap.xml`).
 */
export const articles: Article[] = [
  {
    title: 'Ferramentas Essenciais de Jardinagem para Casa: O Que Realmente Vale a Pena Ter',
    url: '/blog/ferramentas-essenciais-jardinagem',
    image: '/images/blog/jardim_ferramentas_essenciais_capa.webp',
    excerpt:
      'Conheça as ferramentas básicas, intermediárias e motorizadas que realmente fazem diferença na manutenção de vasos, varandas e quintais, além de como conservá-las.',
    category: 'Ferramentas para Casa',
    categorySlug: 'ferramentas-para-casa',
    secondaryCategories: ['jardim'],
    date: '07 Dez 2026',
    isoDate: '2026-12-07',
    author: 'jose-ailton',
  },
  {
    title: 'Cuidados Básicos com Gramado e Áreas Externas: Como Manter o Jardim Saudável o Ano Todo',
    url: '/blog/cuidados-basicos-gramado-areas-externas',
    image: '/images/blog/jardim_gramado_cuidados_capa.webp',
    excerpt:
      'Saiba como manter o gramado verde, denso e sem falhas em todas as estações: altura certa de corte, horários ideais de rega, adubação e controle de ervas daninhas.',
    category: 'Jardim',
    categorySlug: 'jardim',
    date: '05 Dez 2026',
    isoDate: '2026-12-05',
    author: 'jose-ailton',
  },
  {
    title: 'Como Montar um Jardim Vertical na Varanda ou Sala: Passo a Passo Prático',
    url: '/blog/como-montar-jardim-vertical',
    image: '/images/blog/jardim_vertical_varanda_capa.webp',
    excerpt:
      'Aprenda a planejar, impermeabilizar a parede sem infiltrações, escolher a estrutura certa e selecionar as melhores espécies para montar um jardim vertical durável.',
    category: 'Jardim',
    categorySlug: 'jardim',
    date: '03 Dez 2026',
    isoDate: '2026-12-03',
    author: 'jose-ailton',
  },
  {
    title: 'Plantas Ideais para Apartamento: Como Escolher Espécies Resistentes e Decorativas',
    url: '/blog/plantas-ideais-para-apartamento',
    image: '/images/blog/jardim_plantas_apartamento_capa.webp',
    excerpt:
      'Descubra quais plantas se adaptam melhor a apartamentos com sombra, meia-sombra ou sol direto, além de como acertar na drenagem do vaso e na rega.',
    category: 'Jardim',
    categorySlug: 'jardim',
    date: '01 Dez 2026',
    isoDate: '2026-12-01',
    author: 'jose-ailton',
  },
  {
    title: 'Como Planejar a Reforma do Seu Apartamento',
    url: '/blog/como-planejar-a-reforma-do-seu-apartamento',
    image: '/images/blog/reforma_planejamento_1790631120207.webp',
    excerpt:
      'Dicas essenciais para organizar cada etapa da reforma, desde o planejamento até a entrega final, sem dor de cabeça.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '10 Mai 2026',
    isoDate: '2026-05-10',
    author: 'carolina',
  },
  {
    title: 'Tendências de Interiores para 2026',
    url: '/blog/tendencias-de-interiores',
    image: '/images/blog/tendencias_cores_1790694254299.webp',
    excerpt:
      'Cores, materiais e estilos que estão em alta neste ano. Descubra como aplicar no seu espaço.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '25 Mai 2026',
    isoDate: '2026-05-25',
    author: 'carolina',
  },
  {
    title: 'Montagem de Móveis: Ferramentas que Ajudam a Deixar a Casa Mais Prática',
    url: '/blog/montagem-de-moveis-ferramentas',
    image: '/images/blog/montagem_ferramentas_capa.webp',
    excerpt:
      'Da parafusadeira à fita métrica, conheça as ferramentas que facilitam a montagem de móveis e os pequenos ajustes do dia a dia.',
    category: 'Ferramentas para Casa',
    categorySlug: 'ferramentas-para-casa',
    date: '30 Set 2026',
    isoDate: '2026-09-30',
    author: 'redacao',
  },
  {
    title: 'Organização e Decoração: Erros que Deixam a Casa Bagunçada',
    url: '/blog/organizacao-e-decoracao-erros',
    image: '/images/blog/organizacao_decoracao_capa_1790771787875.webp',
    excerpt:
      'Descubra os hábitos e escolhas que atrapalham a organização e como corrigi-los de forma simples.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '30 Set 2026',
    isoDate: '2026-09-30',
    author: 'carolina',
  },
  {
    title: 'Reforma Sustentável: Como Reduzir Desperdício e Impacto Ambiental',
    url: '/blog/reforma-sustentavel-reduzir-desperdicio',
    image: '/images/blog/reforma_sustentavel_capa_1790769481169.webp',
    excerpt:
      'Reaproveitamento de materiais, descarte correto de entulho e escolhas conscientes para uma obra mais verde.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '30 Set 2026',
    isoDate: '2026-09-30',
    author: 'carolina',
  },
  {
    title: 'Quartos Infantis: Como Planejar um Ambiente que Cresce com a Criança',
    url: '/blog/quartos-infantis-ambiente-que-cresce',
    image: '/images/blog/quarto_infantil_versatil_1790761210813.webp',
    excerpt:
      'Segurança, versatilidade e criatividade para projetar um quarto que acompanha cada fase.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '30 Set 2026',
    isoDate: '2026-09-30',
    author: 'carolina',
  },
  {
    title: 'Como Montar uma Galeria de Quadros que Valoriza Sua Parede',
    url: '/blog/como-montar-uma-galeria-de-quadros',
    image: '/images/blog/apartment_interior_4_1790629024613.webp',
    excerpt:
      'Composição, molduras, alturas, fixação segura e dicas práticas para criar uma parede de arte com identidade.',
    category: 'Ferramentas para Casa',
    categorySlug: 'ferramentas-para-casa',
    secondaryCategories: ['decoracao-de-interiores'],
    date: '30 Set 2026',
    isoDate: '2026-09-30',
    author: 'carolina',
  },
  {
    title: 'Estilo Japandi: A Mistura Perfeita entre Minimalismo Japonês e Conforto Escandinavo',
    url: '/blog/estilo-japandi-minimalismo-conforto',
    image: '/images/blog/paleta_cores_neutras_1790713319841.webp',
    excerpt:
      'Entenda os princípios desse estilo e como aplicá-lo com simplicidade, madeira clara e tons neutros.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '29 Set 2026',
    isoDate: '2026-09-29',
    author: 'carolina',
  },
  {
    title: 'Varandas Gourmet: Ideias para Transformar Sua Área Externa',
    url: '/blog/varandas-gourmet-ideias-para-transformar',
    image: '/images/blog/biofilia_sala_1790716561272.webp',
    excerpt:
      'Churrasqueira, bancadas, vegetação e mobiliário adequado para criar um espaço de convivência para o dia a dia.',
    category: 'Jardim',
    categorySlug: 'jardim',
    secondaryCategories: ['reforma'],
    date: '29 Set 2026',
    isoDate: '2026-09-29',
    author: 'carolina',
  },
  {
    title: 'Quanto Custa Reformar um Apartamento? Guia de Valores e Planejamento',
    url: '/blog/quanto-custa-reformar-um-apartamento',
    image: '/images/blog/reforma_obra_1790631154231.webp',
    excerpt:
      'Entenda os fatores que influenciam o preço da obra e como montar um orçamento realista.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '29 Set 2026',
    isoDate: '2026-09-29',
    author: 'carolina',
  },
  {
    title: 'Iluminação Eficiente: Como Reduzir o Consumo de Energia sem Perder o Estilo',
    url: '/blog/iluminacao-eficiente-consumo-de-energia',
    image: '/images/blog/tendencias_iluminacao_1790694483211.webp',
    excerpt:
      'LED, sensores de presença, dimmers e aproveitamento da luz natural para uma casa mais econômica e bonita.',
    category: 'Ferramentas para Casa',
    categorySlug: 'ferramentas-para-casa',
    secondaryCategories: ['decoracao-de-interiores'],
    date: '28 Set 2026',
    isoDate: '2026-09-28',
    author: 'carolina',
  },
  {
    title: 'Texturas e Materiais: Como Criar Profundidade nos Ambientes',
    url: '/blog/texturas-e-materiais',
    image: '/images/blog/tendencias_materiais_1790694301050.webp',
    excerpt:
      'Madeira, linho, pedra e metal: aprenda a misturar texturas para deixar a decoração mais rica e sofisticada.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '22 Set 2026',
    isoDate: '2026-09-22',
    author: 'carolina',
  },
  {
    title: 'Como Projetar uma Suíte Master Aconchegante e Funcional',
    url: '/blog/como-projetar-uma-suite-master',
    image: '/images/blog/feng_shui_quarto_1790714360379.webp',
    excerpt:
      'Closet, banheiro e quarto integrados: ideias de layout, iluminação e materiais para um refúgio completo.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '18 Set 2026',
    isoDate: '2026-09-18',
    author: 'carolina',
  },
  {
    title: 'Marcenaria Sob Medida ou Móveis Prontos? Saiba Qual Escolher',
    url: '/blog/marcenaria-sob-medida-ou-moveis-prontos',
    image: '/images/blog/cozinha_integrada_ampla_1790700489479.webp',
    excerpt:
      'Compare custo, prazo, personalização e durabilidade para decidir o que faz mais sentido no seu projeto.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '12 Set 2026',
    isoDate: '2026-09-12',
    author: 'carolina',
  },
  {
    title: 'Biofilia: Como Trazer a Natureza para Dentro de Casa',
    url: '/blog/biofilia-como-trazer-a-natureza',
    image: '/images/blog/biofilia_sala_1790716561272.webp',
    excerpt:
      'Plantas, materiais naturais e luz solar para criar ambientes que aliviam o estresse e melhoram o bem-estar.',
    category: 'Jardim',
    categorySlug: 'jardim',
    secondaryCategories: ['decoracao-de-interiores'],
    date: '05 Set 2026',
    isoDate: '2026-09-05',
    author: 'carolina',
  },
  {
    title: 'Home Office em Casa: Como Planejar um Espaço Produtivo',
    url: '/blog/home-office-em-casa',
    image: '/images/blog/home_office_decor_1790715306706.webp',
    excerpt:
      'Ergonomia, iluminação e organização para criar um cantinho de trabalho confortável em qualquer metragem.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '01 Set 2026',
    isoDate: '2026-09-01',
    author: 'carolina',
  },
  {
    title: 'Feng Shui na Decoração: Como Equilibrar Energia e Estética',
    url: '/blog/feng-shui-na-decoracao',
    image: '/images/blog/feng_shui_sala_1790714344417.webp',
    excerpt:
      'Princípios simples do Feng Shui para deixar os ambientes mais leves, organizados e acolhedores.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '20 Ago 2026',
    isoDate: '2026-08-20',
    author: 'carolina',
  },
  {
    title: 'Como Escolher a Paleta de Cores Ideal para Cada Ambiente',
    url: '/blog/como-escolher-a-paleta-de-cores',
    image: '/images/blog/paleta_cores_neutras_1790713319841.webp',
    excerpt:
      'Aprenda a combinar cores com a função de cada cômodo e crie uma casa harmoniosa e com personalidade.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '10 Ago 2026',
    isoDate: '2026-08-10',
    author: 'carolina',
  },
  {
    title: 'Pequenos Espaços, Grandes Ideias',
    url: '/blog/pequenos-espacos-grandes-ideias',
    image: '/images/blog/apartment_interior_1_1790628979911.webp',
    excerpt:
      'Soluções criativas de marcenaria e layout para apartamentos compactos no Rio de Janeiro.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '25 Jul 2026',
    isoDate: '2026-07-25',
    author: 'carolina',
  },
  {
    title: 'Sustentabilidade na Arquitetura Residencial',
    url: '/blog/sustentabilidade-na-arquitetura-residencial',
    image: '/images/blog/sustentabilidade_fachada_1790701120558.webp',
    excerpt:
      'Materiais ecológicos, eficiência energética e jardins verticais para uma casa mais verde.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '10 Jul 2026',
    isoDate: '2026-07-10',
    author: 'carolina',
  },
  {
    title: 'Cozinhas Integradas: Prós e Contras',
    url: '/blog/cozinhas-integradas-pros-e-contras',
    image: '/images/blog/cozinha_integrada_ampla_1790700489479.webp',
    excerpt:
      'Entenda as vantagens e desvantagens de integrar a cozinha à sala de estar e como fazer isso com elegância.',
    category: 'Reforma',
    categorySlug: 'reforma',
    date: '25 Jun 2026',
    isoDate: '2026-06-25',
    author: 'carolina',
  },
  {
    title: 'A Importância da Iluminação no Design de Interiores',
    url: '/blog/importancia-da-iluminacao-no-design-de-interiores',
    image: '/images/blog/iluminacao_camadas_1790699386656.webp',
    excerpt:
      'Como a luz natural e artificial transformam ambientes e influenciam o bem-estar dos moradores.',
    category: 'Decoração de Interiores',
    categorySlug: 'decoracao-de-interiores',
    date: '10 Jun 2026',
    isoDate: '2026-06-10',
    author: 'carolina',
  },
];

export function getArticlesByCategory(slug: CategorySlug): Article[] {
  return articles.filter(
    (a) => a.categorySlug === slug || a.secondaryCategories?.includes(slug)
  );
}
