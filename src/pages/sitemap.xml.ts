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
    { loc: `${SITE}/author/jose-ailton`, lastmod: '2026-12-07', changefreq: 'monthly', priority: '0.7' },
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
