/**
 * ============================================================================
 * GUIA PADRÃO DE ATUALIZAÇÃO E CADASTRO DE PRODUTOS
 * Arquivo de Referência e Regras Obrigatórias — Arquitetura, Interiores, Reformas e Jardim
 * Caminho: src/components/PadraoAtualizarProduto.tsx
 * ============================================================================
 *
 * OBJETIVO DESTE ARQUIVO:
 * Servir como guia definitivo e checklist obrigatório sempre que for atualizar,
 * cadastrar ou substituir produtos, links de afiliados e imagens em `src/data/products.ts`.
 *
 * ----------------------------------------------------------------------------
 * AS 8 REGRAS DE OURO PARA ATUALIZAÇÃO DE PRODUTOS NO PORTAL
 * ----------------------------------------------------------------------------
 *
 * 1. PRESERVAÇÃO TOTAL DE IDs EXISTENTES:
 *    - NUNCA altere as chaves/IDs já existentes em `src/data/products.ts`.
 *    - Artigos, vitrines e `<AffiliateCard id="..." />` dependem dessas chaves exatas.
 *
 * 2. GERENCIAMENTO E PIPELINE DE IMAGENS (.WEBP):
 *    - Localização Oficial: `public/images/blog/[nome-da-imagem].webp`
 *    - Sempre rode `npm run optimize-images` ao adicionar novas imagens `.jpg`/`.png`.
 *
 * 3. LIMPEZA DO CAMPO "NAME":
 *    - O campo `name:` exibido ao leitor NUNCA deve conter extensões `.webp` ou `.jpg`.
 *
 * 4. ORGANIZAÇÃO POR CATEGORIA:
 *    - Agrupe os itens por `ferramentas-para-casa`, `jardim`, `decoracao-de-interiores` e `reforma`
 *      sem duplicar chaves no objeto TypeScript.
 *
 * 5. IDENTIDADE VISUAL E CONTRASTE WCAG AAA:
 *    - Verde-Musgo Primário: `#364D3E` (hover `#293c30`, contraste > 8.8:1 com `#ffffff` e `#faf8f5`).
 *    - Terracota Arquitetônico: `#B86B4B`.
 *    - Superfícies Neutras Quentes: `#faf8f5`, `#f6f4f0`, `#eef2ef` e bordas `#e7e1d8`.
 *    - Links externos de afiliado SEMPRE com `target="_blank" rel="noopener noreferrer sponsored nofollow"`.
 *
 * 6. DIMENSÕES EXPLÍCITAS (CLS = 0):
 *    - Defina `width` e `height` explícitos em imagens e miniaturas.
 *
 * 7. VALIDAÇÃO DE INTEGRIDADE E BUILD:
 *    - Verifique se as imagens existem em `public/` e rode `npm run build`.
 *
 * 8. DISCIPLINA GIT:
 *    - Nunca execute `git push` sem pedido expresso do usuário.
 * ============================================================================
 */

import React from 'react';

export const PadraoAtualizarProduto: React.FC = () => {
  const rules = [
    {
      num: 1,
      title: 'Preservação de IDs em products.ts',
      desc: 'Nunca altere chaves já cadastradas para não quebrar componentes AffiliateCard e vitrines publicadas.',
    },
    {
      num: 2,
      title: 'Pipeline WebP Obrigatório',
      desc: 'Salve imagens em public/images/blog/ e rode npm run optimize-images para converter tudo em .webp.',
    },
    {
      num: 3,
      title: 'Nome Editorial Limpo',
      desc: 'O campo name nunca deve terminar com extensão de arquivo (.webp/.jpg) e deve ser claro para o leitor.',
    },
    {
      num: 4,
      title: 'Organização pelas 4 Categorias',
      desc: 'Agrupe entre Ferramentas para Casa, Jardim, Decoração de Interiores e Reforma sem duplicar chaves.',
    },
    {
      num: 5,
      title: 'Paleta Verde-Musgo & Terracota (WCAG AAA)',
      desc: 'Botões sempre em bg-[#364D3E] hover:bg-[#293c30] text-white com rel="noopener noreferrer sponsored nofollow".',
    },
    {
      num: 6,
      title: 'Validação com npm run build',
      desc: 'Confirme que todas as imagens existem no disco e que o build Astro + TypeScript passa sem erros.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-7 bg-[#faf8f5] rounded-[6px] border border-[#e7e1d8] border-t-[3px] border-t-[#364D3E] my-8">
      <div className="border-b border-[#e7e1d8] pb-4 mb-6">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[1.6px] bg-[#eef2ef] text-[#364D3E] px-3 py-1 rounded-[3px]">
          Documentação Interna do Portal
        </span>
        <h2 className="text-2xl font-normal text-[#333533] mt-3 mb-1">
          Padrão Oficial de Cadastro e Atualização de Produtos
        </h2>
        <p className="text-sm text-[#66615b] m-0">
          Arquitetura, Interiores, Reformas e Jardim — Diretrizes para <code>src/data/products.ts</code>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {rules.map((r) => (
          <div key={r.num} className="p-4 rounded-[4px] border border-[#e7e1d8] bg-white">
            <h3 className="font-medium text-[#364D3E] text-sm m-0 mb-1.5">
              {r.num}. {r.title}
            </h3>
            <p className="text-xs text-[#5a5550] m-0 leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PadraoAtualizarProduto;
