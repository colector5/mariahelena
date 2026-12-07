export interface Product {
  name: string;
  link: string;
  image?: string;
  category?: 'ferramentas-para-casa' | 'jardim' | 'decoracao-de-interiores' | 'reforma';
  badge?: string;
}

export const products: Record<string, Product> = {
  // ==========================================
  // PRODUTOS ATUALIZADOS / REVISADOS
  // ==========================================

  // --- Ferramentas para Casa & Montagem de Móveis ---
  'parafusadeira-compacta-bateria-12v': {
    name: 'Parafusadeira e Furadeira Compacta a Bateria 12V com Regulagem de Torque',
    link: 'https://www.amazon.com.br/s?k=parafusadeira+12v+regulagem+torque',
    image: '/images/blog/montagem_parafusadeira.webp',
    category: 'ferramentas-para-casa',
    badge: 'Destaque Bricolagem',
  },
  'jogo-de-bits-parafusadeira': {
    name: 'Jogo Completo de Bits e Pontas Magnéticas para Parafusadeira',
    link: 'https://www.amazon.com.br/s?k=jogo+de+bits+parafusadeira',
    image: '/images/blog/montagem_jogo_de_bits.webp',
    category: 'ferramentas-para-casa',
    badge: 'Complemento Essencial',
  },
  'fita-metrica-5m-trava': {
    name: 'Trena / Fita Métrica 5 Metros com Trava e Fita Larga',
    link: 'https://www.amazon.com.br/s?k=trena+5+metros+trava',
    image: '/images/blog/montagem_fita_metrica.webp',
    category: 'ferramentas-para-casa',
    badge: 'Medição Precisa',
  },
  'nivel-de-bolha-aluminio': {
    name: 'Nível de Bolha em Alumínio 30cm para Prateleiras e Quadros',
    link: 'https://www.amazon.com.br/s?k=nivel+de+bolha+aluminio',
    image: '/images/blog/montagem_nivel.webp',
    category: 'ferramentas-para-casa',
    badge: 'Alinhamento',
  },
  'nivel-a-laser-autonivelante': {
    name: 'Nível a Laser Autonivelante Linhas Cruzadas para Instalação e Reforma',
    link: 'https://www.amazon.com.br/s?k=nivel+a+laser+autonivelante',
    image: '/images/blog/montagem_nivel.webp',
    category: 'reforma',
    badge: 'Precisão em Obra',
  },
  'jogo-chaves-fenda-philips': {
    name: 'Jogo de Chaves de Fenda e Philips em Aço Cromo-Vanádio',
    link: 'https://www.amazon.com.br/s?k=jogo+chaves+fenda+philips+cromo+vanadio',
    image: '/images/blog/montagem_chaves_de_fenda.webp',
    category: 'ferramentas-para-casa',
  },

  // --- Jardim, Vasos & Áreas Externas ---
  'tesoura-de-poda-bypass-aco': {
    name: 'Tesoura de Poda Tipo Bypass em Aço Temperado com Trava de Segurança',
    link: 'https://www.amazon.com.br/s?k=tesoura+de+poda+bypass+aco',
    image: '/images/blog/jardim_ferramentas_essenciais_capa.webp',
    category: 'jardim',
    badge: 'Corte Limpo',
  },
  'kit-jardinagem-vasos-3-pecas': {
    name: 'Kit Básico de Jardinagem Manual (Pá Larga, Pá Estreita e Garfo Cultivador)',
    link: 'https://www.amazon.com.br/s?k=kit+jardinagem+aco+inox+3+pecas',
    image: '/images/blog/jardim_ferramentas_essenciais_capa.webp',
    category: 'jardim',
    badge: 'Essencial para Vasos',
  },
  'regador-bico-longo-decorativo': {
    name: 'Regador de Bico Longo e Fino para Plantas de Interior e Apartamento',
    link: 'https://www.amazon.com.br/s?k=regador+bico+fino+plantas+apartamento',
    image: '/images/blog/jardim_plantas_apartamento_capa.webp',
    category: 'jardim',
  },
  'pulverizador-manual-pressao': {
    name: 'Pulverizador Manual de Pressão Acumulada para Folhagens e Adubação',
    link: 'https://www.amazon.com.br/s?k=pulverizador+manual+pressao+jardinagem',
    image: '/images/blog/jardim_ferramentas_essenciais_capa.webp',
    category: 'jardim',
  },
  'manta-geotextil-drenagem-bidim': {
    name: 'Manta Geotêxtil de Drenagem para Vasos, Jardineiras e Jardim Vertical',
    link: 'https://www.amazon.com.br/s?k=manta+ de+drenagem+vasos+bidim',
    image: '/images/blog/jardim_drenagem_vaso.webp',
    category: 'jardim',
  },
  'aparador-de-grama-eletrico': {
    name: 'Aparador de Grama para Acabamento de Bordas e Quintais Residenciais',
    link: 'https://www.amazon.com.br/s?k=aparador+de+grama',
    image: '/images/blog/jardim_gramado_cuidados_capa.webp',
    category: 'jardim',
  },

  // --- Iluminação & Decoração de Interiores ---
  'lampada-led-quente-2700k-irc90': {
    name: 'Lâmpada LED Luz Quente 2700K Alto IRC para Salas e Quartos',
    link: 'https://www.amazon.com.br/s?k=lampada+led+2700k+alto+irc',
    image: '/images/blog/tendencias_iluminacao_1790694483211.webp',
    category: 'decoracao-de-interiores',
  },
  'kit-ganchos-fitas-quadros': {
    name: 'Kit Fixação de Quadros sem Furos e Nivelador para Parede',
    link: 'https://www.amazon.com.br/s?k=fita+fixacao+quadros+sem+furo',
    image: '/images/blog/apartment_interior_4_1790629024613.webp',
    category: 'decoracao-de-interiores',
  },

  // ==========================================
  // ESPAÇO RESERVADO PARA FUTUROS PRODUTOS
  // (Ex.: Linha completa de Jardim, Ferramentas e Roçadeiras pós-aprovação AdSense)
  // ==========================================
};

export type ProductId = keyof typeof products;
