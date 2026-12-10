/**
 * ============================================================================
 * GUIA MESTRE E PADRÃO DE CRIAÇÃO DE ARTIGOS INFORMATIVOS E TUTORIAIS
 * (NOTA 100 NO PAGESPEED INSIGHTS — DECORAÇÃO, REFORMA, JARDIM & CASA)
 * Portal: Arquitetura, Interiores, Reformas e Jardim (mariahelenatorres.com)
 * Caminho: src/components/GuiaPadraoArtigoInformativo.tsx
 * ============================================================================
 *
 * OBJETIVO DESTE ARQUIVO:
 * Servir como documentação definitiva, molde de código (.tsx / .astro) e
 * template de prompt para criar QUALQUER artigo INFORMATIVO, TUTORIAL PASSO A
 * PASSO ou GUIA DE PLANEJAMENTO (ex.: "Como Planejar", "Como Montar", "Cuidados
 * com...", "Erros que...") mantendo 100 pontos no Google PageSpeed, profundidade
 * editorial acima de 1.200 palavras (ideal para Google AdSense e SEO orgânico)
 * e 100% alinhado ao design do portal Arquitetura, Interiores, Reformas e Jardim.
 *
 * ----------------------------------------------------------------------------
 * PARTE 0: QUESTIONÁRIO PRÉ-ARTIGO (PERGUNTAS OBRIGATÓRIAS ANTES DE ESCREVER)
 * ----------------------------------------------------------------------------
 * Quando o usuário pedir: "olhe no GuiaPadraoArtigoInformativo.tsx e me faça as perguntas"
 * (ou ao iniciar um novo tutorial/guia informativo), pergunte e aguarde:
 *
 * ❓ 1. CATEGORIA, PASTA DO COMPONENTE .TSX E URL:
 *    - Em qual das 4 categorias oficiais este guia informativo será publicado?
 *      • `decoracao-de-interiores` ➔ `src/components/decoracao-de-interiores/[Nome].tsx` ("Decoração de Interiores")
 *      • `reforma`                 ➔ `src/components/reforma/[Nome].tsx` ("Reforma")
 *      • `jardim`                  ➔ `src/components/jardim/[Nome].tsx` ("Jardim")
 *      • `ferramentas-para-casa`   ➔ `src/components/ferramentas-para-casa/[Nome].tsx` ("Ferramentas para Casa")
 *    - Qual será o slug da página `.astro`?
 *      • Artigos existentes: `src/pages/blog/[slug].astro` ➔ `/blog/[slug]`
 *      • Novos artigos copiados/migrados de casa, jardim e roçadeiras: `src/pages/[slug].astro` ➔ `/[slug]` (sem `/blog/`)
 *    - Confirmar inclusão em `src/data/articles.ts` ou `src/data/articlesrocadeiras.ts`.
 *
 * ❓ 2. PALAVRA-CHAVE PRINCIPAL, TÍTULO H1 E META DESCRIPTION:
 *    - Qual a palavra-chave foco de SEO? (ex.: "como montar jardim vertical", "plantas ideais para apartamento")
 *    - Qual o título H1 didático e convidativo?
 *
 * ❓ 3. AUTORIA DO GUIA:
 *    - Quem assina o conteúdo?
 *      • `carolina`    — Carolina Mendes (Arquiteta e Designer de Interiores — `/author/carolina-mendes`)
 *      • `jose-ailton` — José Ailton da Silva (Especialista em Jardinagem, Gramados, Pastagens e Áreas Externas — `/author/jose-ailton`)
 *      • `redacao`     — Redação — Equipe Editorial (Tutoriais técnicos de ferramentas e manutenção residencial)
 *
 * ❓ 4. DIAGNÓSTICO, MATERIAIS E ETAPAS PRÁTICAS:
 *    - Qual desafio residencial, de decoração, obra ou cultivo o leitor precisa resolver?
 *    - Quais materiais, medidas ou ferramentas entram no checklist preparatório?
 *    - Quantos passos ou critérios estruturam o guia? (Mínimo de 1.200 palavras totais com tabelas práticas!)
 *
 * ----------------------------------------------------------------------------
 * PARTE 1: REGRAS EDITORIAIS, DESIGN E PAGESPEED 100 (OBRIGATÓRIO SEGUIR)
 * ----------------------------------------------------------------------------
 *
 * 1. IDENTIDADE VISUAL DO PORTAL (CORES E TIPOGRAFIA):
 *    - Fonte Oficial: `'Jost', Futura, 'Century Gothic', sans-serif`.
 *    - Verde-Musgo Primário (`#364D3E`, hover `#293c30`, fundo suave `#eef2ef` com borda `#cfdcd3`):
 *      usado em badges de categoria, numeração de etapas, quadros de dicas, títulos H3 e links internos.
 *    - Terracota Arquitetônico (`#B86B4B`, fundo suave `#fdf6f3` com borda `#ead4c9` e texto `#8c4a30`):
 *      usado em filetes decorativos, alertas técnicos (umidade, infiltração, segurança elétrica/estrutural)
 *      e sublinhados de links.
 *    - Fundos Neutros Quentes: `#ffffff` (página), `#faf8f5` e `#f6f4f0` (cards, tabelas e checklists),
 *      bordas `#e7e1d8` e texto principal `#4a4642` / títulos `#333533`.
 *
 * 2. TEXTO CORRIDO LIMPO, QUEBRA A CADA PONTO FINAL E ZERO APELO COMERCIAL:
 *    - QUEBRA DE PARÁGRAFO: A cada ponto final (`.`), DEVE haver uma quebra de parágrafo (`<p>...</p>`) com 1 a 3 linhas no máximo.
 *    - ZERO NEGRITO NO TEXTO CORRIDO: NUNCA use `<strong>` ou `<b>` no meio dos parágrafos de texto corrido (negrito apenas em títulos, cabeçalhos de tabela, botões e rótulos).
 *    - ESPAÇAMENTO VISÍVEL: Use `mb-4` / `mb-5` ou `space-y-4` / `space-y-5` com `leading-relaxed`; NUNCA use `m-0` em parágrafos corridos.
 *    - PROFUNDIDADE (1.200+ PALAVRAS) E ZERO AFILIADOS: Artigos informativos/tutoriais NÃO devem usar links externos de afiliado — foque em autoridade editorial, tabelas práticas, passo a passo, boas práticas e links internos.
 *
 * 3. REDAÇÃO HUMANA, ANTI-REDUNDÂNCIA, H1 ÚNICO E LINKAGEM INTERNA (ZERO 404):
 *    - INTRODUÇÃO DIRETA: Sem clichês de IA ("pode gerar frustração", "no mundo atual", "preparamos este guia"). Vá direto à causa ou solução na primeira frase.
 *    - REESCRITA SEM REDUNDÂNCIA: Ao adaptar rascunhos, elimine repetições e redundâncias mantendo todas as informações técnicas úteis.
 *    - H1 E TITLE ÚNICOS: Reescreva o H1 do rascunho mantendo a palavra-chave principal; ano atual apenas no `<h1>`/`<title>` quando necessário (nunca no `excerpt` ou corpo do texto).
 *    - ZERO DUPLICAÇÃO DE PASSOS: Faça UM passo a passo claro e use tabela enxuta para diferenças por marca/modelo; nunca incorpore `<video>` ou iframes do YouTube.
 *    - IMAGENS `.WEBP` E ACESSIBILIDADE: Hero com `fetchPriority="high"`, imagens abaixo com `loading="lazy"` e `width={800} height={533}` explícitos; avatar no topo `32x32` com `alt="" aria-hidden="true"` ao lado do nome textual.
 *    - LINKAGEM INTERNA (PASSO A + PASSO B): Valide URLs reais em `articles.ts` / `articlesrocadeiras.ts` e `src/pages/` (zero 404). Adicione 2 a 5 links saindo do novo tutorial e 1 a 2 links em artigos existentes apontando para ele (sem alterar a Home).
 *
 * 4. ANATOMIA RECOMENDADA DO ARTIGO INFORMATIVO:
 *    1) Header editorial limpo com link da Categoria, H1, Autor e Data.
 *    2) Imagem principal `.webp` (`width={800} height={533}`, `fetchPriority="high"`).
 *    3) Introdução direta com parágrafo de abertura destacado (`border-l-4 border-[#364D3E]`).
 *    4) Diagnóstico técnico / critérios de avaliação + Tabela Prática de Referência Rápida.
 *    5) Checklist de Materiais ou Preparação do Espaço (`bg-[#faf8f5]`).
 *    6) `<BunnerDoMeio categoria="..." />` posicionado na transição para a prática.
 *    7) Passo a Passo numerado com badges circulares em `#364D3E` e imagens `.webp` (`loading="lazy"`).
 *    8) Alerta Técnico / Segurança em Terracota (`bg-[#fdf6f3] border-l-4 border-[#B86B4B]`).
 *    9) Quadro comparativo: Erros Comuns vs. Boas Práticas.
 *    10) FAQ em acordeão expansível (3 a 5 dúvidas reais).
 *    11) Conclusão editorial em `#333533` + `<AuthorBoxReact />`.
 * ============================================================================
 */

import React, { useState } from 'react';
import { BunnerDoMeio } from './BunnerDoMeio';
import { AuthorBoxReact } from './AuthorBoxReact';

const CheckIcon = ({ size = 18, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AlertIcon = ({ size = 22, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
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

export const GuiaPadraoArtigoInformativo: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqData = [
    {
      question: 'Posso usar cachepô sem furo no fundo para plantas dentro da sala?',
      answer: [
        'Sim, desde que a planta permaneça plantada no vaso plástico interno furado e você escorra toda a água acumulada no fundo do cachepô 15 minutos após cada rega.',
        'Deixar as raízes mergulhadas em água parada impede a oxigenação do substrato e provoca apodrecimento radicular em poucas semanas.',
      ],
    },
    {
      question: 'Qual substrato evita compactação em vasos de apartamento?',
      answer: [
        'Misture substrato vegetal leve para plantas ornamentais com cerca de 20% a 30% de perlita, casca de pinus fina ou fibra de coco.',
        'Evite terra vermelha pura de barranco, que endurece com as regas e impede a infiltração uniforme da água.',
      ],
    },
    {
      question: 'Com que frequência devo limpar as folhas das plantas internas?',
      answer: [
        'A cada 15 ou 20 dias, passe um pano macio levemente umedecido em água limpa sobre as folhas largas para remover a poeira doméstica e facilitar a fotossíntese.',
      ],
    },
  ];

  return (
    <article className="max-w-[840px] mx-auto px-4 sm:px-6 py-10 text-[#4a4642]" itemScope itemType="https://schema.org/BlogPosting">
      {/* 1. CABEÇALHO EDITORIAL */}
      <header className="text-center mb-10 pb-8 border-b border-[#e7e1d8]">
        <a
          href="/jardim"
          className="inline-block text-xs font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-3.5 py-1.5 rounded-[3px] mb-4 hover:bg-[#364D3E] hover:text-white transition-colors"
        >
          Jardim
        </a>

        <h1 className="text-3xl sm:text-[40px] font-normal text-[#333533] leading-[1.22] mb-4" itemProp="headline">
          Como Montar a Drenagem Correta de Vasos em Apartamento:{' '}
          <span className="text-[#364D3E] font-medium">Passo a Passo Técnico</span>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#7a746c]">
          <span>Por</span>
          <a href="/sobre" className="text-[#364D3E] underline underline-offset-4 font-medium hover:text-[#B86B4B]">
            Carolina Mendes — Redatora Especialista
          </a>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-12-07">07 Dez 2026</time>
        </div>
      </header>

      {/* 2. IMAGEM PRINCIPAL LCP */}
      <figure className="mb-10">
        <img
          fetchPriority="high"
          src="/images/blog/biofilia_sala_1790716561272.webp"
          alt="Sala de estar iluminada com vasos de plantas naturais bem drenados integrados à decoração"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      {/* 3. INTRODUÇÃO DIDÁTICA COM DESTAQUE */}
      <section className="text-[17.5px] leading-[1.82] space-y-5 mb-10">
        <p className="text-lg sm:text-xl text-[#333533] font-normal border-l-4 border-l-[#364D3E] pl-5 py-1">
          Em ambientes internos, o excesso de umidade retida no fundo do vaso mata muito mais plantas ornamentais do que o esquecimento eventual de uma rega.
        </p>
        <p>
          Quando o vaso é preenchido apenas com terra comum sem camadas de escoamento, a água se acumula na base, expulsa o oxigênio dos poros do solo e asfixia as raízes finas.
        </p>
        <p>
          Montar o sistema de camadas na ordem correta leva menos de dez minutos e garante que suas espécies cresçam vigorosas e sem sujar pisos de madeira ou tapetes da sala.
        </p>
      </section>

      {/* 4. CHECKLIST DE MATERIAIS */}
      <section className="my-10 p-6 sm:p-8 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px]">
        <h2 className="text-xl sm:text-2xl font-medium text-[#333533] m-0 mb-2">
          Materiais Necessários para a Montagem
        </h2>
        <p className="text-sm text-[#66615b] mb-5">
          Separe os itens abaixo sobre uma lona ou jornal antes de iniciar o transplante:
        </p>

        <div className="grid sm:grid-cols-2 gap-3.5">
          {[
            { title: 'Vaso com furos inferiores', desc: 'Cerâmica, plástico ou cimento com escoamento livre.' },
            { title: 'Argila expandida ou brita lavada', desc: 'Camada de 3 a 5 cm para reservar espaço livre na base.' },
            { title: 'Manta geotêxtil (bidim)', desc: 'Impede que a terra desça e entupa os furos de drenagem.' },
            { title: 'Substrato aerado', desc: 'Mistura leve com fibra de coco, casca de pinus ou perlita.' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 p-4 bg-white border border-[#e7e1d8] rounded-[4px]">
              <span className="text-[#364D3E] mt-0.5 shrink-0">
                <CheckIcon size={18} />
              </span>
              <div>
                <span className="block text-sm font-medium text-[#333533]">{item.title}</span>
                <span className="block text-xs text-[#66615b] mt-0.5">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BANNER DO MEIO */}
      <BunnerDoMeio categoria="jardim" />

      {/* 6. PASSO A PASSO NUMERADO */}
      <section className="space-y-9 mt-10">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3">
          Passo a Passo das Camadas de Drenagem
        </h2>

        {[
          {
            step: 1,
            title: 'Confira a furação e forme a base drenante',
            paragraphs: [
              'Verifique se todos os furos originais do vaso estão abertos e desobstruídos.',
              'Distribua de 3 a 5 centímetros de argila expandida (mais leve para prateleiras e varandas) ou brita lavada no fundo.',
            ],
          },
          {
            step: 2,
            title: 'Posicione o filtro de manta geotêxtil',
            paragraphs: [
              'Recorte um círculo de manta de drenagem ligeiramente maior que o diâmetro interno do vaso, fazendo uma pequena dobra nas laterais.',
              'Essa barreira física deixa apenas a água limpa atravessar, mantendo a argila livre de lama por anos.',
            ],
          },
          {
            step: 3,
            title: 'Acomode o torrão com substrato poroso',
            paragraphs: [
              'Adicione uma base de substrato novo sobre a manta, centralize o torrão da planta a cerca de 2 centímetros abaixo da borda do vaso e preencha as laterais sem socar a terra com força excessiva.',
            ],
          },
        ].map((s) => (
          <div key={s.step} className="space-y-3">
            <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3 m-0">
              <span className="w-8 h-8 rounded-full bg-[#364D3E] text-white text-sm font-medium flex items-center justify-center shrink-0">
                {s.step}
              </span>
              <span>{s.title}</span>
            </h3>
            <div className="text-[17px] leading-[1.8] space-y-3 pl-0 sm:pl-11">
              {s.paragraphs.map((p, idx) => (
                <p key={idx} className="m-0">
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 7. ALERTA TÉCNICO EM TERRACOTA */}
      <aside className="my-11 p-6 bg-[#fdf6f3] border border-[#ead4c9] border-l-4 border-l-[#B86B4B] rounded-r-[4px]">
        <div className="flex items-start gap-3.5">
          <AlertIcon className="text-[#B86B4B] shrink-0 mt-0.5" size={22} />
          <div>
            <h3 className="text-base font-medium text-[#8c4a30] uppercase tracking-[0.8px] m-0 mb-1.5">
              Cuidado com Pisos de Madeira e Marcenaria
            </h3>
            <p className="m-0 text-[15px] leading-relaxed text-[#5a463e]">
              Ao apoiar vasos sobre aparadores de marcenaria ou tacos de madeira, utilize sempre pratos coletores impermeáveis ou rodízios de silicone com respiro inferior para evitar manchas de condensação no verniz.
            </p>
          </div>
        </div>
      </aside>

      {/* 8. ERROS COMUNS VS BOAS PRÁTICAS */}
      <section className="my-12">
        <h2 className="text-2xl font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          O Que Evitar vs. Boas Práticas de Cultivo
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-[#fdf6f3] p-5 rounded-[4px] border border-[#ead4c9]">
            <h4 className="font-medium text-[#8c4a30] m-0 mb-3 text-base">Evite Fazer</h4>
            <ul className="space-y-2 text-[#5a463e] text-sm list-disc pl-5 m-0">
              <li>Plantar diretamente em cachepô fechado sem furo de escoamento.</li>
              <li>Colocar areia fina no fundo acreditando que ela substitui a argila expandida.</li>
              <li>Regar por calendário fixo sem tocar o substrato antes.</li>
            </ul>
          </div>

          <div className="bg-[#eef2ef] p-5 rounded-[4px] border border-[#cfdcd3]">
            <h4 className="font-medium text-[#364D3E] m-0 mb-3 text-base">Prática Recomendada</h4>
            <ul className="space-y-2 text-[#333533] text-sm list-disc pl-5 m-0">
              <li>Fazer o teste do dedo a 3 cm de profundidade antes de cada rega.</li>
              <li>Escolher espécies compatíveis com a luz real do cômodo.</li>
              <li>Esvaziar o pratinho coletor 15 minutos após regar para evitar umidade parada e mosquitos.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. FAQ EM ACORDEÃO */}
      <section className="mt-12 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl font-normal text-[#333533] mb-6">
          Dúvidas Frequentes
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

      {/* 10. CONCLUSÃO */}
      <section className="mt-14 p-7 sm:p-10 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#364D3E]">
        <h2 className="text-2xl font-normal text-white m-0 mb-3">
          Conclusão
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed m-0">
          Com drenagem bem estruturada e escolha adequada de espécies, qualquer sala ou varanda compacta pode ganhar vegetação saudável, baixa manutenção e integração natural com o projeto de interiores.
        </p>
      </section>

      <AuthorBoxReact tipo="carolina" />
    </article>
  );
};

export default GuiaPadraoArtigoInformativo;
