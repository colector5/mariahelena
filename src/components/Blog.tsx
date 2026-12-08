import React, { useState, useEffect, useMemo } from 'react';
import {
  articles,
  categories,
  categoryList,
  type CategorySlug,
} from '../data/articles';
import { articles as rocadeiraArticles } from '../data/articlesrocadeiras';

interface BlogItem {
  title: string;
  url: string;
  image: string;
  excerpt: string;
  category: string;
  categorySlug: CategorySlug;
  secondaryCategories?: CategorySlug[];
  date?: string;
}

type CategoryFilter = 'todos' | CategorySlug;

const VALID_SLUGS = new Set<string>(categoryList.map((c) => c.slug));

const allArticles: BlogItem[] = [
  ...articles,
  ...rocadeiraArticles.map((item) => ({
    ...item,
    category: 'Jardim',
    categorySlug: 'jardim' as CategorySlug,
    secondaryCategories: ['ferramentas-para-casa'] as CategorySlug[],
  })),
];

function matchesCategory(item: BlogItem, filter: CategoryFilter): boolean {
  if (filter === 'todos') return true;
  return (
    item.categorySlug === filter ||
    Boolean(item.secondaryCategories?.includes(filter))
  );
}

const ChevronLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [inputPage, setInputPage] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      todos: allArticles.length,
      'decoracao-de-interiores': 0,
      reforma: 0,
      jardim: 0,
      'ferramentas-para-casa': 0,
    };

    for (const cat of categoryList) {
      counts[cat.slug] = allArticles.filter((item) =>
        matchesCategory(item, cat.slug)
      ).length;
    }

    return counts;
  }, []);

  const filteredArticles = useMemo(
    () => allArticles.filter((item) => matchesCategory(item, activeCategory)),
    [activeCategory]
  );

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const indexOfLastItem = safePage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentArticles = filteredArticles.slice(indexOfFirstItem, indexOfLastItem);

  // Sincroniza ?categoria= e ?page= com a URL do navegador
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const rawCat = params.get('categoria') || 'todos';
      const nextCat: CategoryFilter = VALID_SLUGS.has(rawCat)
        ? (rawCat as CategorySlug)
        : 'todos';

      const catTotal = Math.max(
        1,
        Math.ceil(
          allArticles.filter((item) => matchesCategory(item, nextCat)).length /
            itemsPerPage
        )
      );

      const rawPage = parseInt(params.get('page') || '1', 10);
      const nextPage =
        !isNaN(rawPage) && rawPage >= 1 && rawPage <= catTotal ? rawPage : 1;

      setActiveCategory(nextCat);
      setCurrentPage(nextPage);
    };

    window.addEventListener('popstate', syncFromUrl);
    syncFromUrl();

    return () => {
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const syncUrl = (cat: CategoryFilter, pageNum: number) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);

    if (cat === 'todos') {
      url.searchParams.delete('categoria');
    } else {
      url.searchParams.set('categoria', cat);
    }

    if (pageNum <= 1) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', pageNum.toString());
    }

    window.history.pushState({}, '', url.toString());
  };

  const selectCategory = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setCurrentPage(1);
    setInputPage('');
    syncUrl(cat, 1);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const updatePage = (pageNum: number) => {
    setCurrentPage(pageNum);
    syncUrl(activeCategory, pageNum);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevPage = () => {
    updatePage(Math.max(safePage - 1, 1));
  };

  const nextPage = () => {
    updatePage(Math.min(safePage + 1, totalPages));
  };

  const handlePageJump = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(inputPage, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      updatePage(pageNum);
      setInputPage('');
    }
  };

  const activeCategoryInfo =
    activeCategory === 'todos' ? null : categories[activeCategory];

  return (
    <main className="mt-7">
      {/* Cabeçalho Editorial do Blog */}
      <section className="mb-10 pb-7 border-b border-[#e7e1d8]">
        <div className="mb-5">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-normal text-[#364D3E] hover:text-[#B86B4B] transition-colors"
          >
            <ChevronLeftIcon />
            <span>Voltar para o início</span>
          </a>
        </div>

        <span className="inline-block text-xs font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] px-3 py-1 rounded-[3px] mb-3">
          {activeCategoryInfo
            ? activeCategoryInfo.eyebrow
            : `Acervo Completo • ${allArticles.length} Artigos & Guias`}
        </span>

        <h1 className="text-3xl sm:text-[36px] font-normal text-[#333533] tracking-wide m-0 mb-2">
          {activeCategoryInfo ? activeCategoryInfo.name : 'Blog & Guias Práticos'}
        </h1>
        <p className="text-[16px] text-[#6f6a64] max-w-3xl leading-relaxed m-0 mb-6">
          {activeCategoryInfo
            ? activeCategoryInfo.description
            : 'Guias práticos, análises técnicas e inspirações sobre decoração de interiores, planejamento de reformas, jardim e ferramentas para casa.'}
        </p>

        {/* Categorias dentro da página Blog (filtram na própria página) */}
        <nav className="flex flex-wrap gap-2.5" aria-label="Categorias do Blog">
          <button
            type="button"
            onClick={() => selectCategory('todos')}
            aria-pressed={activeCategory === 'todos'}
            className={`px-4 py-2 text-[13.5px] font-normal rounded-[3px] border transition-colors cursor-pointer ${
              activeCategory === 'todos'
                ? 'bg-[#364D3E] text-white border-[#364D3E]'
                : 'text-[#4f4a45] bg-[#faf8f5] border-[#dfd8ce] hover:bg-[#364D3E] hover:text-white hover:border-[#364D3E]'
            }`}
          >
            Todos ({categoryCounts.todos})
          </button>

          {categoryList.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => selectCategory(cat.slug)}
                aria-pressed={isActive}
                className={`px-4 py-2 text-[13.5px] font-normal rounded-[3px] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#364D3E] text-white border-[#364D3E]'
                    : 'text-[#4f4a45] bg-[#faf8f5] border-[#dfd8ce] hover:bg-[#364D3E] hover:text-white hover:border-[#364D3E]'
                }`}
              >
                {cat.name} ({categoryCounts[cat.slug]})
              </button>
            );
          })}
        </nav>
      </section>

      {/* Grade de Artigos (9 cards por página dentro da categoria selecionada) */}
      <section aria-label="Lista de artigos">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-7">
          <h2 className="text-2xl font-normal text-[#333533] border-l-4 border-[#364D3E] pl-3.5 m-0">
            {activeCategoryInfo
              ? `${activeCategoryInfo.name} (${filteredArticles.length})`
              : `Nossos Artigos (${filteredArticles.length})`}
          </h2>
          <span className="text-xs uppercase tracking-[1.2px] text-[#8a8278]">
            Página {safePage} de {totalPages}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {currentArticles.map((item) => {
            const badgeSlug =
              activeCategory !== 'todos' ? activeCategory : item.categorySlug;
            const badgeLabel =
              activeCategory !== 'todos'
                ? categories[activeCategory].name
                : item.category;

            return (
              <article
                key={item.url}
                className="bg-white rounded-[4px] border border-[#e8e4de] overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col h-full group"
              >
                <a
                  href={item.url}
                  className="relative aspect-[16/10] overflow-hidden bg-[#f3f0eb] block"
                  aria-label={item.title}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={533}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      if (!el.dataset.fallbackApplied) {
                        el.dataset.fallbackApplied = '1';
                        el.src = '/images/home.webp';
                      }
                    }}
                  />
                </a>

                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <button
                    type="button"
                    onClick={() => selectCategory(badgeSlug)}
                    className="self-start inline-block text-[11px] font-medium tracking-[1.4px] uppercase text-[#364D3E] bg-[#eef2ef] px-2.5 py-1 rounded-[3px] mb-3 hover:bg-[#364D3E] hover:text-white transition-colors cursor-pointer"
                  >
                    {badgeLabel}
                  </button>

                  <h3 className="text-[18.5px] font-normal text-[#333533] mb-2.5 leading-snug group-hover:text-[#364D3E] transition-colors mt-0">
                    <a href={item.url}>{item.title}</a>
                  </h3>

                  <p className="text-[14.5px] text-[#6f6a64] leading-relaxed mb-4 flex-grow">
                    {item.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#f1ede6] mt-auto">
                    {item.date ? (
                      <span className="text-xs text-[#9c958b]">{item.date}</span>
                    ) : (
                      <span className="text-xs text-[#9c958b]">Guia Técnico</span>
                    )}
                    <a
                      href={item.url}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#364D3E] hover:text-[#B86B4B] transition-colors"
                    >
                      <span>Ler artigo</span>
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Paginação (Anterior / Página X de Y / Próxima + Ir para) */}
        {totalPages > 1 && (
          <div className="mt-14 flex flex-col items-center space-y-5">
            <div className="flex justify-center items-center gap-3 sm:gap-4 flex-wrap">
              <button
                type="button"
                onClick={prevPage}
                disabled={safePage === 1}
                className={`px-5 py-2.5 rounded-[3px] text-sm font-medium tracking-[0.5px] transition-all cursor-pointer ${
                  safePage === 1
                    ? 'bg-[#efebe4] text-[#9c958b] cursor-not-allowed'
                    : 'bg-[#364D3E] text-white hover:bg-[#293c30] shadow-sm'
                }`}
              >
                Anterior
              </button>

              <div className="flex items-center bg-[#faf8f5] px-4 py-2 rounded-[3px] border border-[#e7e1d8]">
                <span className="text-sm text-[#5a5550]">
                  Página <strong className="text-[#333533] font-medium">{safePage}</strong> de{' '}
                  <strong className="text-[#333533] font-medium">{totalPages}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={nextPage}
                disabled={safePage === totalPages}
                className={`px-5 py-2.5 rounded-[3px] text-sm font-medium tracking-[0.5px] transition-all cursor-pointer ${
                  safePage === totalPages
                    ? 'bg-[#efebe4] text-[#9c958b] cursor-not-allowed'
                    : 'bg-[#364D3E] text-white hover:bg-[#293c30] shadow-sm'
                }`}
              >
                Próxima
              </button>
            </div>

            <form
              onSubmit={handlePageJump}
              className="flex items-center gap-2 bg-[#faf8f5] p-2 rounded-[4px] border border-[#e7e1d8]"
            >
              <label
                htmlFor="page-jump"
                className="text-[#66615b] text-xs font-medium uppercase tracking-[1px] ml-2"
              >
                Ir para:
              </label>
              <input
                id="page-jump"
                type="number"
                min="1"
                max={totalPages}
                value={inputPage}
                onChange={(e) => setInputPage(e.target.value)}
                placeholder="Ex: 2"
                className="w-16 bg-white text-[#333533] border border-[#d5cec3] rounded-[3px] px-2 py-1 text-center text-sm font-medium focus:border-[#364D3E] outline-none"
              />
              <button
                type="submit"
                className="bg-[#364D3E] hover:bg-[#B86B4B] text-white px-4 py-1 rounded-[3px] font-medium text-xs uppercase tracking-[0.8px] transition-colors cursor-pointer"
              >
                OK
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
};

export default Blog;
