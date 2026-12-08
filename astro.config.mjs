import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Domínio principal usado para gerar as URLs absolutas do sitemap e canonicals.
  site: 'https://mariahelenatorres.com',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/search'),
    }),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'ensure-react-dev-runtime',
        apply: 'serve',
        config() {
          return {
            define: {
              'process.env.NODE_ENV': '"development"',
            },
            optimizeDeps: {
              esbuildOptions: {
                define: {
                  'process.env.NODE_ENV': '"development"',
                },
              },
            },
          };
        },
      },
    ],
  },
  redirects: {
    '/proj-residenciais': { status: 301, destination: '/' },
    '/proj-comerciais': { status: 301, destination: '/' },
    '/design': { status: 301, destination: '/' },
    '/clipping': { status: 301, destination: '/' },
    '/mostras-e-concursos': { status: 301, destination: '/' },
    '/videos': { status: 301, destination: '/' },
    '/copia-apartamentos-4': { status: 301, destination: '/' },
    '/copia-apartamentos-8': { status: 301, destination: '/' },
    '/copia-escritorios-1': { status: 301, destination: '/' },
  },
});
