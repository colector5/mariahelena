import type { APIRoute } from 'astro';
import { articles, categoryList } from '../data/articles';

const SITE = 'https://mariahelenatorres.com';

export const GET: APIRoute = () => {
  const latestDate = articles[0]?.isoDate || '2026-12-07';

  const staticPages = [
    { loc: `${SITE}/`, lastmod: latestDate, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE}/blog`, lastmod: latestDate, changefreq: 'weekly', priority: '0.9' },
    ...categoryList.map((cat) => ({
      loc: `${SITE}${cat.url}`,
      lastmod: latestDate,
      changefreq: 'weekly',
      priority: '0.9',
    })),
    { loc: `${SITE}/sobre`, lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE}/author/carolina-mendes`, lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE}/author/jose-ailton`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE}/author/carlos-henrique`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.7' },
    { loc: `${SITE}/melhor-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-o-melhor-fio-de-nylon-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-husqvarna-131r-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-nakasaki-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/melhor-rocadeira-a-bateria`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/melhor-carretel-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-o-melhor-oleo-2-tempos-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-ligar-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-desafogar-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-montar-rocadeira-nakasaki`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-regular-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-colocar-fio-na-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-o-tamanho-do-fio-de-nylon-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/lamina-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-tirar-e-colocar-o-carretel-da-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-o-melhor-oleo-para-rocadeira-toyama`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-trocar-a-lamina-da-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-amolar-disco-de-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-o-furo-da-lamina-da-rocadeira-stihl-220`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/limpeza-de-terreno-com-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-eletrica-ou-a-gasolina`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/melhor-rocadeira-costal`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-rocadeira-costal-ou-lateral`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-cilindrada-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-graxa-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-toyama-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-toyama-tbc63-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-temperar-gasolina-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-toyama-rt52l-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-evitar-acidentes-com-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-vulcan-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-toyama-tbc43h-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-limpar-o-carburador-da-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-brudden-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-usar-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-toyama-tbc43x-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-gasolina-para-rocadeira`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-tekna-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-rocadeira-2-tempos-ou-4-tempos`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-branco-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-guardar-rocadeira-a-gasolina`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-garthen-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/qual-a-melhor-rocadeira-da-stihl`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-usar-rocadeira-com-fio-de-nylon`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-stihl-fs-120-e-boa`, lastmod: '2026-12-08', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/rocadeira-stihl-fs-161-e-boa`, lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-limpar-o-filtro-da-rocadeira-stihl`, lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/como-saber-se-a-rocadeira-stihl-e-original`, lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/contato`, lastmod: '2026-12-01', changefreq: 'monthly', priority: '0.6' },
    {
      loc: `${SITE}/politica-de-privacidade`,
      lastmod: '2026-12-01',
      changefreq: 'monthly',
      priority: '0.5',
    },
  ];

  const articleEntries = articles.map((article) => ({
    loc: `${SITE}${article.url}`,
    lastmod: article.isoDate,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const allEntries = [...staticPages, ...articleEntries];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
