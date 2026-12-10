/**
 * ============================================================================
 * GUIA MESTRE E PADRÃO DE CRIAÇÃO DE ARTIGOS COMERCIAIS / COMPARATIVOS
 * (NOTA 100 NO PAGESPEED INSIGHTS — DESIGN EDITORIAL CASA, DECORAÇÃO & JARDIM)
 * Portal: Arquitetura, Interiores, Reformas e Jardim (mariahelenatorres.com)
 * Caminho: src/components/GuiaPadraoArtigo.tsx
 * ============================================================================
 *
 * OBJETIVO DESTE ARQUIVO:
 * Servir como documentação definitiva, molde de código (.tsx / .astro) e
 * template de prompt para criar QUALQUER artigo comercial, review ou guia de
 * escolha de produtos nas 4 categorias do portal mantendo 100 pontos no Google
 * PageSpeed (Performance, Acessibilidade, Práticas Recomendadas e SEO),
 * harmonia estética com o design arquitetônico do site e alta conversão.
 *
 * ----------------------------------------------------------------------------
 * PARTE 0: QUESTIONÁRIO PRÉ-ARTIGO (PERGUNTAS OBRIGATÓRIAS ANTES DE ESCREVER)
 * ----------------------------------------------------------------------------
 * Quando o usuário pedir: "olhe no GuiaPadraoArtigo.tsx e me faça as perguntas"
 * (ou ao iniciar um novo artigo comercial), o assistente DEVE perguntar e aguardar:
 *
 * ❓ 1. CATEGORIA, PASTA DO COMPONENTE .TSX E ROTA DA PÁGINA .ASTRO:
 *    - Em qual das 4 categorias oficiais do portal este artigo entra?
 *      • `ferramentas-para-casa`   ➔ `src/components/ferramentas-para-casa/[Nome].tsx` ("Ferramentas para Casa")
 *      • `jardim`                  ➔ `src/components/jardim/[Nome].tsx` ("Jardim")
 *      • `decoracao-de-interiores` ➔ `src/components/decoracao-de-interiores/[Nome].tsx` ("Decoração de Interiores")
 *      • `reforma`                 ➔ `src/components/reforma/[Nome].tsx` ("Reforma")
 *    - Qual será a rota `.astro` do artigo?
 *      • Artigos já existentes no blog: `src/pages/blog/[slug].astro` (URL: `/blog/[slug]` — manter para não alterar URLs indexadas)
 *      • Novos artigos copiados/migrados de casa, jardim e roçadeiras: `src/pages/[slug].astro` (URL raiz `/[slug]`, sem `/blog/`)
 *    - Confirmar registro do card em `src/data/articles.ts` ou `src/data/articlesrocadeiras.ts`, e das ofertas em `src/data/products.ts` ou `src/data/productsrocadeira.ts`.
 *
 * ❓ 2. COMPONENTES DE CONVERSÃO DO ARTIGO:
 *    - Qual Banner do Meio e Exit Intent Popup importar?
 *      • Portal Geral: `src/components/BunnerDoMeio.tsx` (`categoria="..."`) + `src/components/ExitIntentPopup.tsx`
 *      • Nicho Roçadeiras (`src/components/rocadeiras/`, mantidos inativos `IS_ACTIVE = false`):
 *        - `BunnerDoMeiorocadeira.tsx` / `ExitIntentPopuprocadeira.tsx`
 *        - `BunnerDoMeiofiodenylonpararocadeira.tsx` / `ExitIntentPopupfiodenylonpararocadeira.tsx`
 *        - `BunnerDoMeiooleo2tempos.tsx` / `ExitIntentPopupoleo2tempos.tsx`
 *        - `BunnerDoMeiolaminadeorocadeira.tsx` / `ExitIntentPopuplaminadeorocadeira.tsx`
 *
 * ❓ 3. PALAVRA-CHAVE PRINCIPAL, TÍTULO H1 E META DESCRIPTION:
 *    - Qual a palavra-chave foco de SEO? (ex.: "melhor parafusadeira para casa", "melhor roçadeira para jardim")
 *    - Qual o título H1 original e persuasivo?
 *
 * ❓ 4. AUTORIA DO ARTIGO:
 *    - Quem assina o artigo?
 *      • `carolina`    — Carolina Mendes (Arquiteta e Designer de Interiores — `/author/carolina-mendes`, `/images/autora.webp`)
 *      • `jose-ailton` — José Ailton da Silva (Especialista em Jardinagem, Gramados, Pastagens e Ferramentas — `/author/jose-ailton`, `/images/autores/jose-ailton-thumb.webp`)
 *      • `redacao`     — Redação — Equipe Editorial (`/favicon.svg`)
 *
 * ❓ 5. PRODUTOS ANALISADOS, IMAGENS E CROSS-SELL:
 *    - Quais modelos principais serão avaliados e cadastrados em `src/data/products.ts`?
 *    - Haverá vitrine complementar (Cross-Sell de 2 a 3 itens úteis) após os modelos principais?
 *
 * ----------------------------------------------------------------------------
 * PARTE 1: DIRETRIZES DE DESIGN EDITORIAL & PAGESPEED 100 (OBRIGATÓRIO SEGUIR)
 * ----------------------------------------------------------------------------
 *
 * 1. PALETA DE CORES E TIPOGRAFIA OFICIAL DO PORTAL (WCAG AAA):
 *    - Fonte Oficial: `'Jost', Futura, 'Century Gothic', sans-serif`.
 *    - Verde-Musgo Arquitetônico (Cor Primária): `#364D3E` (hover: `#293c30`).
 *      • Contraste > 8.8:1 tanto com texto branco (`bg-[#364D3E] text-white`) quanto sobre fundos claros (`text-[#364D3E]`).
 *    - Terracota Natural (Cor de Destaque Editorial): `#B86B4B` (escuro `#8c4a30` em fundos claros, `#e6a98e` em fundos escuros).
 *    - Superfícies Neutras Quentes (Areia / Linho / Sálvia Suave):
 *      • Fundo da página: `#ffffff`
 *      • Cards e quadros editoriais: `#faf8f5` e `#f6f4f0` com bordas `#e7e1d8`
 *      • Tags e selos suaves: `bg-[#eef2ef] text-[#364D3E] border border-[#cfdcd3]`
 *      • Blocos escuros nobres (Simulador e Conclusão): `#333533` com texto `#f6f4f0`
 *
 * 2. ESTRUTURA DE ARQUIVOS E HIDRATAÇÃO INTELIGENTE (`client:idle`):
 *    - O arquivo `.tsx` fica dentro da pasta da categoria em `src/components/<categoria>/NomeDoArtigo.tsx`.
 *    - A página `.astro` importa `Layout`, `Header`, `<NomeDoArtigo client:idle />` e `<ExitIntentPopup client:idle />`.
 *
 * 3. CADASTRO OBRIGATÓRIO EM `src/data/articles.ts` (ou `articlesrocadeiras.ts`):
 *    - Os 6 primeiros itens de `src/data/articles.ts` alimentam a Home (`/`).
 *    - Todos os itens alimentam `/blog`, as 4 páginas de categoria, `/search` e `/sitemap.xml`.
 *
 * 4. VITRINE RESUMO RESPONSIVA (ZERO SCROLL LATERAL NO CELULAR):
 *    - No mobile (`< 640px`), apenas 3 colunas visíveis: `Foto`, `Modelo / Opção` (com perfil e nota empilhados) e `Ação` (`Ver Preço`).
 *    - Colunas extras (`Perfil Indicado` e `Nota`) DEVEM usar `hidden md:table-cell` e `hidden sm:table-cell`.
 *
 * 5. TEXTO CORRIDO LIMPO, QUEBRA A CADA PONTO FINAL E ESPAÇAMENTO OBRIGATÓRIO:
 *    - QUEBRA DE PARÁGRAFO: A cada ponto final (`.`), DEVE haver uma quebra de parágrafo (`<p>...</p>`).
 *    - TAMANHO CURTO: Cada parágrafo deve ter no mínimo 1 linha e no máximo 3 linhas para leitura confortável no celular.
 *    - ZERO NEGRITO NO TEXTO CORRIDO: NÃO use palavras, termos técnicos ou nomes de produtos em negrito (`<strong>` ou `<b>`) no meio dos parágrafos. O negrito fica restrito a títulos (`h1`–`h4`), cabeçalhos de tabela (`th`), botões, badges e rótulos de Prós/Contras.
 *    - ESPAÇAMENTO VISÍVEL: Use `mb-4` / `mb-5` ou `space-y-4` / `space-y-5` com `leading-relaxed`. NUNCA use `m-0` em parágrafos de texto corrido.
 *
 * 6. REDAÇÃO HUMANA, ANTI-REDUNDÂNCIA, H1 ÚNICO E INFORMATION GAIN:
 *    - INTRODUÇÃO DIRETA DE OFICINA / CAMPO: Proibido clichês de IA ("gerar frustração", "no mundo atual", "este guia definitivo"). Vá direto ao critério técnico ou dor real na primeira frase.
 *    - REESCRITA SEM REDUNDÂNCIA: Ao trabalhar sobre um rascunho, reescreva o texto de forma limpa e objetiva para eliminar frases repetitivas ou genéricas, mantendo integralmente as informações técnicas e a ideia original.
 *    - H1 E TITLE 100% ÚNICOS: Sempre crie `<h1>`, `<title>` e `title` do card originais e diferentes do H1 do rascunho (mantendo a palavra-chave principal de SEO).
 *    - REGRA DO ANO: O ano atual (ex.: `2026`) pode aparecer apenas no `<h1>` / `<title>` quando necessário; NUNCA espalhe o ano no corpo do texto, subtítulos H2/H3 ou `excerpt` do card.
 *    - ANTI-CANIBALIZAÇÃO: Não repita o mesmo bloco mudando só a marca (use uma tabela comparativa) e não reescreva tutoriais que já têm página própria (faça resumo curto + link interno).
 *    - ELEMENTOS OBRIGATÓRIOS DE VALOR: Inclua simulador rápido, `<AffiliateCard id="..." />` em cada modelo, ficha técnica, Prós/Contras, Tabela de Notas por Critério, seção `Melhores Marcas` (em comparativos de marcas), Dica do Especialista, Cross-Sell, FAQ em acordeão, Conclusão e `<AuthorBoxReact />`.
 *
 * 7. IMAGENS `.WEBP`, LCP/CLS, ACESSIBILIDADE E LINKAGEM INTERNA (ZERO 404):
 *    - Imagens exclusivamente `.webp` (`npm run optimize-images`): Hero com `fetchPriority="high"` (sem `loading="lazy"`), imagens do corpo com `loading="lazy"` e `width={800} height={533}`, miniaturas `-thumb.webp` `60x60`, avatar do topo `32x32` com `alt="" aria-hidden="true"` quando ao lado do nome em texto. Fotos com fundo branco: `object-contain mix-blend-multiply`.
 *    - NUNCA incorpore `<video>` nem iframes do YouTube no corpo do artigo.
 *    - LINKAGEM INTERNA (PASSO A + PASSO B): Consulte antes `articles.ts` / `articlesrocadeiras.ts` e `src/pages/` (zero link inventado/404). Insira 2 a 5 links naturais saindo do novo artigo (Passo A) e adicione links contextuais em 1 a 2 artigos já existentes apontando para o novo artigo (Passo B, sem alterar a Home).
 *
 * 8. VITRINE CROSS-SELL COMPLEMENTAR (SEMPRE COM IMAGEM):
 *    - Exiba 2 a 3 cards (`grid md:grid-cols-2` ou `grid md:grid-cols-3`) logo após os produtos principais.
 *    - Cada card DEVE exibir: tag de benefício (`#eef2ef` / `#364D3E`), foto do produto em caixa clara com `object-contain mix-blend-multiply` (`loading="lazy"`), título, descrição curta e botão `"VER PREÇO"` (`target="_blank" rel="noopener noreferrer sponsored nofollow"`).
 *    - Pode usar `<AffiliateCard id={...} compact badgeLabel="..." description="..." />` (que já renderiza imagem automática) ou os cards dedicados do modelo Cross-Sell abaixo.
 * ============================================================================
 */

import React, { useState } from 'react';
import { AffiliateCard } from './AffiliateCard';
import { products, type ProductId } from '../data/products';
import { BunnerDoMeio } from './BunnerDoMeio';
import { AuthorBoxReact } from './AuthorBoxReact';

const CheckIcon = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseIcon = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArrowRightIcon = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ChevronDownIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUpIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const SparklesIcon = ({ size = 20, className = '' }) => (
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

export const GuiaPadraoArtigo: React.FC = () => {
  const [quizChoice, setQuizChoice] = useState<'montagem' | 'instalacao' | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const showcaseItems: ShowcaseItem[] = [
    {
      productId: 'parafusadeira-compacta-bateria-12v',
      anchorId: 'item-1-parafusadeira-12v',
      shortName: 'Parafusadeira Compacta 12V (Melhor Equilíbrio)',
      profile: 'Montagem de móveis em MDF e reparos',
      score: '9.6 / 10',
      thumbSrc: '/images/blog/montagem_parafusadeira.webp',
    },
    {
      productId: 'nivel-a-laser-autonivelante',
      anchorId: 'item-2-nivel-laser',
      shortName: 'Nível a Laser Autonivelante (Precisão Visual)',
      profile: 'Quadros, prateleiras e jardins verticais',
      score: '9.4 / 10',
      thumbSrc: '/images/blog/montagem_nivel.webp',
    },
  ];

  const crossSellItems = [
    {
      id: 'jogo-de-bits-parafusadeira' as ProductId,
      badge: 'Complemento Essencial',
      description: 'Pontas magnéticas em aço resistente que evitam espanar parafusos durante montagens.',
    },
    {
      id: 'fita-metrica-5m-trava' as ProductId,
      badge: 'Medição Precisa',
      description: 'Trena com trava firme para conferir vãos, alturas de prateleiras e espaçamento de quadros.',
    },
    {
      id: 'nivel-de-bolha-aluminio' as ProductId,
      badge: 'Alinhamento',
      description: 'Nível compacto em alumínio para instalar nichos, suportes e jardins verticais sem desnível.',
    },
  ];

  const faqData = [
    {
      question: 'Qual voltagem de parafusadeira faz mais sentido para apartamento?',
      answer: [
        'Para montar móveis em MDF, instalar dobradiças, cortinas e prateleiras leves, os modelos de 12V com embreagem de torque regulável entregam força de sobra com peso reduzido.',
        'Equipamentos de 18V ou 20V só se tornam necessários quando a rotina inclui furar concreto estrutural ou alvenaria maciça com frequência.',
      ],
    },
    {
      question: 'Por que a regulagem de torque evita estragar móveis novos?',
      answer: [
        'Chapas de MDF e MDP possuem miolo fibroso que espana caso o parafuso gire além do ponto de encosto.',
        'Ao selecionar os níveis baixos do anel de torque (entre 3 e 6), o mandril trava automaticamente assim que a cabeça do parafuso nivela na madeira.',
      ],
    },
    {
      question: 'Vale a pena investir em jogo de bits separado?',
      answer: [
        'Sim. Pontas de aço S2 ou cromo-vanádio com adaptador magnético seguram o parafuso firme com uma só mão dentro de nichos estreitos e duram muito mais que pontas genéricas.',
      ],
    },
  ];

  return (
    <article className="max-w-[860px] mx-auto px-4 sm:px-6 py-10 text-[#4a4642]" itemScope itemType="https://schema.org/Article">
      <header className="text-center mb-10 pb-8 border-b border-[#e7e1d8]">
        <a
          href="/ferramentas-para-casa"
          className="inline-block text-xs font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-3.5 py-1.5 rounded-[3px] mb-4 hover:bg-[#364D3E] hover:text-white transition-colors"
        >
          Ferramentas para Casa
        </a>

        <h1 className="text-3xl sm:text-[40px] font-normal text-[#333533] leading-[1.22] mb-4" itemProp="headline">
          Melhores Ferramentas para Montagem e Ajustes em Casa:{' '}
          <span className="text-[#364D3E] font-medium">Guia de Escolha Consciente</span>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#7a746c]">
          <span>Por</span>
          <a href="/sobre" className="text-[#364D3E] underline underline-offset-4 font-medium hover:text-[#B86B4B]">
            Redação — Equipe Editorial
          </a>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-12-07">07 Dez 2026</time>
        </div>
      </header>

      <figure className="mb-10">
        <img
          fetchPriority="high"
          src="/images/blog/montagem_ferramentas_capa.webp"
          alt="Bancada residencial organizada com parafusadeira compacta, trena, nível e jogo de bits para casa"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      <div className="text-[17.5px] leading-[1.8] space-y-5 mb-10">
        <p>
          Montar uma estante nova, alinhar quadros na sala ou ajustar a dobradiça de um armário deixa de ser uma tarefa cansativa quando você utiliza a ferramenta dimensionada para uso residencial.
        </p>
        <p>
          Comprar o equipamento mais pesado da prateleira nem sempre traz vantagem dentro de casa: ferramentas compactas, ergonômicas e com controle fino de torque protegem os móveis de MDF e facilitam o acesso a cantos estreitos.
        </p>
        <p>
          Neste guia padrão, reunimos os critérios técnicos essenciais e comparamos as opções mais equilibradas para montar um kit doméstico durável.
        </p>
      </div>

      {/* SIMULADOR RÁPIDO */}
      <section className="my-10 p-6 sm:p-8 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#B86B4B] shadow-md">
        <span className="inline-block text-[11px] uppercase tracking-[1.6px] text-[#e6a98e] mb-2">
          Diagnóstico Rápido
        </span>
        <h2 className="text-xl sm:text-2xl font-normal text-white m-0 mb-2">
          Qual é a sua prioridade de uso em casa hoje?
        </h2>
        <p className="text-sm text-[#dedad3] mb-5">
          Selecione o cenário principal para ir direto à recomendação mais indicada:
        </p>

        <div className="grid sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setQuizChoice('montagem')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'montagem'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Montar móveis, armários e puxadores</span>
            <ArrowRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={() => setQuizChoice('instalacao')}
            className={`py-3.5 px-4 rounded-[4px] text-sm font-medium border transition-colors text-left flex justify-between items-center cursor-pointer ${
              quizChoice === 'instalacao'
                ? 'bg-[#364D3E] text-white border-[#52735d]'
                : 'bg-[#3f423f] text-[#f6f4f0] border-[#555855] hover:border-[#B86B4B]'
            }`}
          >
            <span>Alinhar quadros, nichos e jardim vertical</span>
            <ArrowRightIcon size={16} />
          </button>
        </div>

        {quizChoice && (
          <div className="mt-5 p-4 bg-[#2a2c2a] border-l-[3px] border-l-[#e6a98e] rounded-[3px] text-sm text-[#efebe4] leading-relaxed">
            {quizChoice === 'montagem' ? (
              <p className="m-0">
                Recomendação direta: priorize a{' '}
                <a href="#item-1-parafusadeira-12v" className="text-[#e6a98e] underline font-medium">
                  Parafusadeira Compacta 12V com Regulagem de Torque
                </a>
                , que evita espanar chapas de MDF e cabe dentro de nichos e gaveteiros.
              </p>
            ) : (
              <p className="m-0">
                Recomendação direta: conheça o{' '}
                <a href="#item-2-nivel-laser" className="text-[#e6a98e] underline font-medium">
                  Nível a Laser Autonivelante
                </a>
                , ideal para marcar galerias de quadros, prateleiras e treliças sem erro visual.
              </p>
            )}
          </div>
        )}
      </section>

      {/* VITRINE / TABELA RESUMO RESPONSIVA */}
      <section className="my-12 p-4 sm:p-6 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px]">
        <h2 className="text-xl sm:text-2xl font-normal text-[#333533] text-center m-0 mb-5">
          Resumo Rápido: Melhores Opções Analisadas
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
                          className="w-full h-full object-cover rounded-[2px]"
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

      {/* ANÁLISE DETALHADA */}
      <section className="space-y-14 mt-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3">
          Análise Técnica dos Equipamentos Selecionados
        </h2>

        <div id="item-1-parafusadeira-12v" className="scroll-mt-24">
          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 mb-5">
            1. Parafusadeira Compacta a Bateria 12V com Regulagem de Torque
          </h3>

          <figure className="mb-6">
            <img
              src="/images/blog/montagem_parafusadeira.webp"
              alt="Detalhe do mandril e anel de torque de uma parafusadeira compacta 12V"
              width={800}
              height={533}
              loading="lazy"
              className="w-full h-auto rounded-[6px] border border-[#e7e1d8]"
            />
          </figure>

          <div className="text-[17px] leading-[1.8] space-y-4">
            <p>
              Para quem mora em casa ou apartamento e deseja autonomia na montagem de móveis prontos, instalação de cortinas e pequenos reparos, o formato compacto de 12V oferece a melhor ergonomia.
            </p>
            <p>
              O controle gradual de torque protege painéis de MDF e dobradiças delicadas, interrompendo o giro no momento exato do aperto.
            </p>
          </div>

          <AffiliateCard id="parafusadeira-compacta-bateria-12v" />

          <div className="grid md:grid-cols-2 gap-5 mt-6">
            <div className="bg-[#eef2ef] p-5 rounded-[4px] border border-[#cfdcd3]">
              <h4 className="font-medium text-[#364D3E] m-0 mb-3 flex items-center gap-2 text-base">
                <CheckIcon size={18} /> Pontos Positivos
              </h4>
              <ul className="space-y-2 text-[#333533] text-sm list-disc pl-5 m-0">
                <li>Leve e fácil de manobrar dentro de armários e nichos estreitos.</li>
                <li>Embreagem de torque precisa que evita espanar parafusos no MDF.</li>
                <li>Bateria de lítio sem efeito memória, pronta para uso após semanas guardada.</li>
              </ul>
            </div>

            <div className="bg-[#fdf6f3] p-5 rounded-[4px] border border-[#ead4c9]">
              <h4 className="font-medium text-[#8c4a30] m-0 mb-3 flex items-center gap-2 text-base">
                <CloseIcon size={18} /> Pontos de Atenção
              </h4>
              <ul className="space-y-2 text-[#5a463e] text-sm list-disc pl-5 m-0">
                <li>Não substitui martelete ou furadeira de impacto pesada em vigas de concreto denso.</li>
              </ul>
            </div>
          </div>
        </div>

        <BunnerDoMeio categoria="ferramentas-para-casa" />

        <div id="item-2-nivel-laser" className="scroll-mt-24 pt-6 border-t border-[#e7e1d8]">
          <h3 className="text-xl sm:text-2xl font-medium text-[#333533] border-l-4 border-l-[#364D3E] pl-4 mb-5">
            2. Nível a Laser Autonivelante para Instalações e Decoração
          </h3>

          <figure className="mb-6">
            <img
              src="/images/blog/montagem_nivel.webp"
              alt="Nivelamento preciso de superfície durante instalação residencial"
              width={800}
              height={533}
              loading="lazy"
              className="w-full h-auto rounded-[6px] border border-[#e7e1d8]"
            />
          </figure>

          <div className="text-[17px] leading-[1.8] space-y-4">
            <p>
              Para quem planeja montar uma{' '}
              <a href="/blog/como-montar-uma-galeria-de-quadros" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4">
                galeria de quadros alinhada
              </a>{' '}
              ou instalar um{' '}
              <a href="/blog/como-montar-jardim-vertical" className="text-[#364D3E] underline decoration-[#B86B4B] underline-offset-4">
                jardim vertical na varanda
              </a>
              , o nível a laser projeta linhas ortogonais contínuas na parede e libera as duas mãos para marcar os furos.
            </p>
          </div>

          <AffiliateCard id="nivel-a-laser-autonivelante" />
        </div>
      </section>

      {/* CROSS-SELL (SEMPRE COM FOTO + TAG + TÍTULO + DESCRIÇÃO + BOTÃO VER PREÇO) */}
      <section className="my-14 p-6 sm:p-8 bg-[#f6f4f0] border border-[#e5dfd6] rounded-[6px]">
        <h3 className="text-xl sm:text-2xl font-normal text-[#333533] m-0 mb-2">
          Itens Complementares para Completar Sua Caixa de Ferramentas
        </h3>
        <p className="text-sm text-[#66615b] mb-6 leading-relaxed">
          Acessórios simples que evitam retrabalho e garantem acabamento limpo nas instalações:
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {crossSellItems.map((item) => (
            <AffiliateCard
              key={item.id}
              id={item.id}
              compact
              badgeLabel={item.badge}
              description={item.description}
            />
          ))}
        </div>
      </section>

      {/* DICA DO ESPECIALISTA */}
      <aside className="my-10 p-6 bg-[#eef2ef] border-l-4 border-l-[#364D3E] rounded-r-[4px]">
        <div className="flex items-center gap-2 mb-2">
          <SparklesIcon className="text-[#364D3E]" size={20} />
          <h3 className="text-lg font-medium text-[#364D3E] m-0">Dica Prática da Redação</h3>
        </div>
        <p className="m-0 text-[15.5px] leading-relaxed text-[#333533]">
          Antes de furar qualquer parede em reforma ou instalação de prateleiras, consulte a planta hidráulica do imóvel e evite alinhamentos verticais e horizontais diretos com registros, torneiras e quadros de luz.
        </p>
      </aside>

      {/* FAQ */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Perguntas Frequentes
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
                  <div className="px-5 pb-5 pt-3 text-[#5a5550] text-[15px] leading-relaxed border-t border-[#e7e1d8] bg-white space-y-2.5">
                    {faq.answer.map((p, i) => (
                      <p key={i} className="m-0">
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

      {/* CONCLUSÃO */}
      <section className="mt-14 p-7 sm:p-10 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#364D3E]">
        <h2 className="text-2xl font-normal text-white m-0 mb-4">
          Conclusão: Como Escolher sem Desperdício
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed m-0 mb-3">
          Começar com poucos equipamentos bem construídos — uma parafusadeira 12V com ajuste de torque, trena confiável, nível e jogo de bits — resolve mais de 90% das demandas domésticas de montagem e decoração.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed m-0">
          Priorize ergonomia, segurança de manuseio e adequação ao tipo de parede e mobiliário do seu imóvel.
        </p>
      </section>

      <AuthorBoxReact tipo="redacao" />
    </article>
  );
};

export default GuiaPadraoArtigo;
