import React, { useState } from 'react';
import { BunnerDoMeiorocadeira as BannerDoMeio } from './BunnerDoMeiorocadeira';
import { AuthorBoxReact } from '../AuthorBoxReact';

const CheckIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const WrenchIcon = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const AlertIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const CloseIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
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

const LightbulbIcon = ({ size = 26, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

export const ComoLimparFiltroRocadeiraStihl: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: 'Por que fechar o afogador antes de abrir a tampa do filtro de ar?',
      answer: [
        'Quando a borboleta do afogador fica fechada, ela bloqueia mecanicamente a garganta de admissão do carburador.',
        'Esse fechamento simples impede que poeira seca ou restos de capim soltos caiam dentro do motor enquanto você remove o filtro.',
      ],
    },
    {
      question: 'Posso usar jato de ar comprimido para limpar o filtro da roçadeira STIHL?',
      answer: [
        'Não é recomendável aplicar ar comprimido de alta pressão diretamente sobre filtros de papel, tecido fino ou espuma.',
        'O jato forte abre microfissuras na trama filtrante e empurra micropartículas abrasivas para o lado limpo, facilitando riscos no cilindro e no pistão.',
      ],
    },
    {
      question: 'Filtro de papel da roçadeira STIHL pode ser lavado com água e sabão?',
      answer: [
        'Não, elementos de papel ou papelão sanfonado nunca devem ter contato com água, gasolina ou detergente.',
        'A umidade deforma e dilata as fibras de celulose, anulando a capacidade de retenção e exigindo troca imediata da peça quando estiver muito suja.',
      ],
    },
    {
      question: 'De quanto em quanto tempo devo limpar o filtro de ar?',
      answer: [
        'Em roçadas sobre terra seca, poeira fina ou pasto seco, o ideal é fazer uma inspeção rápida a cada um ou dois tanques consumidos.',
        'Já em gramados verdes limpos e úmidos, a revisão ao final de cada jornada ou antes de guardar a máquina costuma manter o fluxo de ar livre.',
      ],
    },
  ];

  return (
    <article className="max-w-[860px] mx-auto px-4 sm:px-6 py-10 text-[#4a4642]" itemScope itemType="https://schema.org/Article">
      {/* 1. CABEÇALHO EDITORIAL */}
      <header className="text-center mb-10 pb-8 border-b border-[#e7e1d8]">
        <a
          href="/jardim"
          className="inline-block text-xs font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-3.5 py-1.5 rounded-[3px] mb-4 hover:bg-[#364D3E] hover:text-white transition-colors"
        >
          Jardim & Manutenção
        </a>

        <h1 className="text-3xl sm:text-[40px] font-normal text-[#333533] leading-[1.22] mb-4" itemProp="headline">
          Como Limpar o Filtro da Roçadeira STIHL Sem Sujar o Motor:{' '}
          <span className="text-[#364D3E] font-medium">Passo a Passo de Bancada</span>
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

      {/* 2. IMAGEM PRINCIPAL HERO (LCP) */}
      <figure className="mb-10">
        <img
          fetchPriority="high"
          src="/images/rocadeiras/manutencao-preventiva-rocadeira-stihl-fs-120.webp"
          alt="Manutenção preventiva em roçadeira STIHL sobre bancada limpa com acesso à caixa do filtro de ar"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      {/* 3. INTRODUÇÃO DIRETA DE OFICINA */}
      <section className="space-y-4 mb-12 text-[17.5px] leading-relaxed">
        <p className="mb-5 text-lg sm:text-xl text-[#333533] border-l-4 border-[#364D3E] pl-5 py-1">
          Quando o filtro de ar entope com poeira seca e névoa de óleo, o motor da roçadeira STIHL passa a puxar menos oxigênio, enriquece a mistura e perde torque no meio da roçada.
        </p>
        <p className="mb-4">
          Se o operador ignora esse sintoma e continua acelerando fundo, a máquina esquenta além do normal e consome mais gasolina para entregar menos corte.
        </p>
        <p className="mb-4">
          Pior ainda: abrir a tampa sem método faz cair pó abrasivo direto na boca do carburador, acelerando o desgaste dos anéis e riscando o cilindro por dentro.
        </p>
        <p className="mb-4">
          Abaixo, mostramos exatamente como limpar o filtro da roçadeira STIHL em cinco etapas seguras de bancada e quais cuidados separam modelos de espuma, tecido e papel.
        </p>
      </section>

      {/* 4. DIAGNÓSTICO DO PROBLEMA + TABELA DE REFERÊNCIA POR TIPO DE FILTRO */}
      <section className="mb-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          Por Que o Tipo de Filtro Define o Método de Limpeza
        </h2>

        <div className="space-y-4 text-[17px] leading-relaxed mb-8">
          <p className="mb-4">
            Nem todo filtro instalado na caixa traseira das roçadeiras STIHL suporta água, sabão ou escovação intensa.
          </p>
          <p className="mb-4">
            Em modelos de entrada, intermediários e profissionais — como a FS 55, a FS 120 e a{' '}
            <a href="/rocadeira-stihl-fs-161-e-boa" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
              roçadeira STIHL FS 161
            </a>{' '}
            — você pode encontrar elementos de espuma, tecido sintético ou papel sanfonado.
          </p>
          <p className="mb-4">
            Antes de encostar qualquer produto no componente, confira na tabela abaixo o comportamento correto para cada material filtrante.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[6px] border border-[#e7e1d8] bg-white">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[0.8px] border-b border-[#e2dcd3]">
              <tr>
                <th className="p-3.5 text-left font-medium">Tipo de Filtro STIHL</th>
                <th className="p-3.5 text-left font-medium">Limpeza Permitida</th>
                <th className="p-3.5 text-left font-medium">O Que é Proibido</th>
                <th className="p-3.5 text-left font-medium">Quando Trocar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1] text-[#4a4642]">
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">Espuma ou Tecido</td>
                <td className="p-3.5">Batida leve, pincel macio, água morna e detergente neutro</td>
                <td className="p-3.5">Torcer com força, usar gasolina ou montar ainda úmido</td>
                <td className="p-3.5">Espuma esfarelando, rasgada ou deformada na borda</td>
              </tr>
              <tr className="bg-[#faf8f5]">
                <td className="p-3.5 font-medium text-[#333533]">Papel ou Papelão</td>
                <td className="p-3.5">Apenas batidinhas secas leves e pincel macio nas bordas</td>
                <td className="p-3.5">Água, solvente, sabão ou ar comprimido em alta pressão</td>
                <td className="p-3.5">Dobras muito escuras, oleosas ou colagem solta</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">Malha / Feltro</td>
                <td className="p-3.5">Escova macia e lavagem suave com detergente neutro</td>
                <td className="p-3.5">Escova de aço ou perfurar a tela com arame</td>
                <td className="p-3.5">Furos na trama ou perda de encaixe na carcaça</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. CHECKLIST DE MATERIAIS E FERRAMENTAS */}
      <section className="mb-12 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px] p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#364D3E] text-white p-2.5 rounded-[4px] shrink-0">
            <WrenchIcon size={22} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-normal text-[#333533] m-0">
              Materiais para Separar na Bancada
            </h2>
            <p className="text-sm text-[#66615b] m-0 mt-1">
              Itens simples que protegem o carburador durante toda a limpeza:
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Pano Limpo Sem Fiapos ou Papel Toalha</span>
              <span className="text-xs text-[#66615b]">Para limpar a tampa por fora e vedar a boca do carburador.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Pincel Seco de Cerdas Macias</span>
              <span className="text-xs text-[#66615b]">Remove pó fino das dobras e cantos das vedações sem rasgar.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Água Morna e Detergente Neutro</span>
              <span className="text-xs text-[#66615b]">Indicado somente quando o elemento for de espuma ou tecido lavável.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Bancada Plana e Bem Iluminada</span>
              <span className="text-xs text-[#66615b]">Evita queda de peças pequenas e garante visão clara da vedação.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANNER DO MEIO (MANTIDO INATIVO CONFORME CONFIGURAÇÃO ATUAL) */}
      <BannerDoMeio />

      {/* 7. PASSO A PASSO PRÁTICO NUMERADO (5 ETAPAS) */}
      <div className="space-y-10 mt-10">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-4">
            Passo a Passo para Limpar o Filtro de Ar da Roçadeira STIHL
          </h2>
          <p className="text-[17px] leading-relaxed mb-4">
            Seguir a sequência exata evita contaminação no duto de admissão e garante vedação firme na remontagem.
          </p>
        </div>

        {/* ETAPA 1 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              1
            </span>
            Desligue, Esfrie o Motor e Feche o Afogador
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Coloque a roçadeira sobre uma superfície plana e iluminada com o motor totalmente frio para evitar queimaduras ou empenamento das travas plásticas.
            </p>
            <p className="mb-4">
              Deixe a chave de ignição na posição desligada e puxe a alavanca do afogador para a posição fechada.
            </p>
            <p className="mb-4">
              Esse ajuste bloqueia a entrada do carburador e impede que sujeira solta caia dentro do motor na hora em que você abrir o compartimento.
            </p>
            <p className="mb-4">
              Antes de destravar qualquer parafuso, passe um pano seco ao redor da tampa externa para retirar capim picado e terra acumulada.
            </p>
          </div>
        </section>

        {/* ETAPA 2 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              2
            </span>
            Abra a Tampa do Filtro com Cuidado
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              A maioria das roçadeiras STIHL utiliza trava rápida ou manípulo manual que dispensa ferramentas pesadas e chaves forçadas.
            </p>
            <p className="mb-4">
              Gire o fixador apenas o necessário para soltar a tampa e puxe a peça devagar para não sacudir o pó acumulado sobre o bocal de ar.
            </p>
            <p className="mb-4">
              Retire o elemento filtrante de maneira estável e firme, mantendo o lado sujo virado para baixo longe da carcaça.
            </p>
          </div>
        </section>

        {/* ETAPA 3 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              3
            </span>
            Remova a Sujeira Grossa Sem Ar Comprimido Forte
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Dê batidinhas leves com o filtro contra uma superfície plana e limpa para soltar a terra seca e os fragmentos maiores de mato.
            </p>
            <p className="mb-4">
              Nunca aponte jato de ar comprimido de alta pressão diretamente na peça, pois a força do ar rompe a trama interna e abre passagem para poeira fina.
            </p>
            <p className="mb-4">
              Em seguida, passe um pincel de cerdas macias nas dobras e principalmente nas bordas de borracha ou feltro que fazem a vedação da caixa.
            </p>
          </div>

          <figure className="my-6 pl-0 sm:pl-11">
            <img
              src="/images/rocadeiras/manutencao-bancada-rocadeira-stihl.webp"
              alt="Limpeza cuidadosa dos componentes externos e do compartimento de ar da roçadeira STIHL na bancada"
              width={800}
              height={533}
              loading="lazy"
              className="w-full h-auto rounded-[6px] border border-[#e7e1d8] object-cover"
            />
          </figure>
        </section>

        {/* ETAPA 4 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              4
            </span>
            Proteja a Boca do Carburador Enquanto Limpa
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Enquanto o elemento estiver fora da máquina, a entrada de ar que leva direto ao conjunto fica parcialmente exposta.
            </p>
            <p className="mb-4">
              Qualquer partícula de terra que entrar por ali será puxada na próxima partida, podendo entupir passagens internas ou exigir o processo de{' '}
              <a href="/como-limpar-o-carburador-da-rocadeira" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
                como limpar o carburador da roçadeira
              </a>
              .
            </p>
            <p className="mb-4">
              Por isso, apoie um pano limpo sem fiapos ou papel toalha sobre a abertura logo após remover o filtro e limpe o interior da caixa plástica sempre puxando a sujeira para fora.
            </p>
          </div>
        </section>

        {/* ETAPA 5 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              5
            </span>
            Alinhe as Guias, Recoloque o Filtro e Trave a Tampa
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Retire o pano de proteção da boca do carburador e confira se não sobrou nenhum cisco nas canaletas da caixa.
            </p>
            <p className="mb-4">
              Encaixe o filtro completamente seco e limpo sobre as guias originais, verificando se toda a borda assentou reta e sem frestas.
            </p>
            <p className="mb-4">
              Feche a tampa pressionando de maneira firme até sentir o travamento ou clique do mecanismo, conferindo com os dedos se não ficou nenhuma folga lateral.
            </p>
            <p className="mb-4">
              Só depois de garantir a vedação volte o afogador para a posição normal de funcionamento e confira se a máquina responde limpa sem precisar{' '}
              <a href="/como-regular-rocadeira" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
                mexer na regulagem do carburador
              </a>
              .
            </p>
          </div>
        </section>
      </div>

      {/* 8. CUIDADOS ESPECÍFICOS POR TIPO DE FILTRO */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] mb-6">
          Cuidados Específicos para Cada Material Filtrante
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#faf8f5] p-6 rounded-[4px] border border-[#e7e1d8] border-t-[3px] border-t-[#364D3E]">
            <h3 className="text-lg font-medium text-[#333533] m-0 mb-4">
              Filtros de Tecido ou Espuma (Laváveis)
            </h3>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Elementos de espuma ou tela sintética permitem várias reutilizações quando lavados apenas com água morna e detergente neutro suave.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Aperte o material suavemente entre as palmas das mãos para soltar a mistura de óleo e poeira sem torcer nem rasgar as fibras.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Enxágue em água corrente até sair toda a espuma do sabão e deixe secar naturalmente à sombra em local arejado.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-0">
              Nunca instale a peça ainda úmida, pois a água bloqueia a passagem de ar e prejudica o funcionamento do motor.
            </p>
          </div>

          <div className="bg-[#faf8f5] p-6 rounded-[4px] border border-[#e7e1d8] border-t-[3px] border-t-[#B86B4B]">
            <h3 className="text-lg font-medium text-[#333533] m-0 mb-4">
              Filtros de Papel ou Papelão (Limpeza a Seco)
            </h3>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Cartuchos de papel sanfonado oferecem filtragem de partículas bem finas, porém não suportam contato com água, sabão ou solventes.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Molhar a celulose deforma os poros microscópicos e inutiliza a barreira de proteção, deixando poeira atingir o cilindro.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-3">
              Para manutenção intermediária, faça apenas batidinhas leves a seco contra uma superfície limpa e escove a moldura externa com pincel macio.
            </p>
            <p className="text-[15.5px] leading-relaxed mb-0">
              Se o papel estiver escuro, encharcado de óleo ou com a cola soltando nas pontas, substitua o filtro imediatamente por uma peça nova.
            </p>
          </div>
        </div>
      </section>

      {/* 9. ALERTA TÉCNICO EM TERRACOTA */}
      <aside className="mt-12 bg-[#fdf6f3] border-l-4 border-[#B86B4B] p-6 sm:p-8 rounded-r-[4px]">
        <div className="flex items-start gap-4">
          <div className="text-[#8c4a30] shrink-0 mt-0.5">
            <AlertIcon size={26} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-[#8c4a30] m-0 mb-2">
              Alerta de Segurança e Proteção do Cilindro
            </h3>
            <p className="text-[15px] leading-relaxed text-[#5a463e] mb-3">
              Nunca dê partida na roçadeira sem o filtro instalado, nem mesmo por poucos segundos na oficina para testar aceleração.
            </p>
            <p className="text-[15px] leading-relaxed text-[#5a463e] mb-0">
              Evite também lavar filtros com gasolina pura ou solventes agressivos, que ressecam a borracha de vedação e soltam a cola das bordas.
            </p>
          </div>
        </div>
      </aside>

      {/* 10. QUADRO COMPARATIVO: O QUE EVITAR VS. BOAS PRÁTICAS */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          O Que Evitar vs. Boas Práticas na Limpeza
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#fdf6f3] p-6 rounded-[4px] border border-[#ead4c9]">
            <h3 className="font-medium text-[#8c4a30] m-0 mb-3 flex items-center gap-2 text-base">
              <CloseIcon size={18} /> O Que Evitar
            </h3>
            <ul className="space-y-2 text-[#5a463e] text-sm list-disc pl-5 m-0">
              <li>Aplicar jato direto de compressor de ar perto da trama do filtro.</li>
              <li>Molhar filtro de papel sanfonado ou limpar peças com gasolina.</li>
              <li>Abrir a tampa sem fechar o afogador e sem limpar a carcaça por fora.</li>
              <li>Rodar com filtro rasgado, torto ou fora da guia de vedação.</li>
            </ul>
          </div>

          <div className="bg-[#eef2ef] p-6 rounded-[4px] border border-[#cfdcd3]">
            <h3 className="font-medium text-[#364D3E] m-0 mb-3 flex items-center gap-2 text-base">
              <CheckIcon size={18} /> Boas Práticas
            </h3>
            <ul className="space-y-2 text-[#333533] text-sm list-disc pl-5 m-0">
              <li>Tampar a entrada do carburador com pano limpo durante o serviço.</li>
              <li>Escovar dobras e encaixes suavemente com pincel seco de cerdas macias.</li>
              <li>Secar filtros laváveis completamente à sombra antes da reinstalação.</li>
              <li>Manter um filtro reserva seco na caixa de ferramentas para troca rápida.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. MANUTENÇÃO PREVENTIVA E ROTINA PÓS-USO */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          Quando Inspecionar e Como Guardar a Roçadeira
        </h2>

        <figure className="my-6">
          <img
            src="/images/rocadeiras/drenagem-combustivel-limpeza-aletas-rocadeira.webp"
            alt="Limpeza das aletas de refrigeração e cuidados pós-uso em roçadeira a gasolina"
            width={800}
            height={533}
            loading="lazy"
            className="w-full h-auto rounded-[6px] border border-[#e7e1d8] object-cover"
          />
        </figure>

        <div className="text-[17px] leading-relaxed space-y-4">
          <p className="mb-4">
            Em terrenos secos com muita terra solta, vale abrir e bater levemente o filtro a cada dois abastecimentos para o motor não perder giro.
          </p>
          <p className="mb-4">
            Ao encerrar o serviço do dia, aproveite a limpeza das aletas de refrigeração para revisar o elemento filtrante e seguir o passo a passo de{' '}
            <a href="/como-guardar-rocadeira-a-gasolina" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
              como guardar a roçadeira a gasolina corretamente
            </a>
            .
          </p>
          <p className="mb-4">
            Essa disciplina simples evita mistura encharcada na partida seguinte e garante resposta rápida desde a primeira puxada na corda.
          </p>
        </div>
      </section>

      {/* 12. FAQ EM ACORDEÃO EXPANSÍVEL */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Perguntas Frequentes sobre o Filtro de Ar STIHL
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
                    {faq.answer.map((p, pIndex) => (
                      <p key={pIndex} className="mb-2.5 last:mb-0 leading-relaxed">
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

      {/* 13. CONCLUSÃO EDITORIAL */}
      <section className="mt-14 p-7 sm:p-10 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#364D3E]">
        <h2 className="text-2xl font-normal text-white m-0 mb-4">
          Conclusão: Motor Respirando Limpo Dura Anos Sem Perder Força
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Limpar o filtro de ar da roçadeira STIHL leva poucos minutos na bancada e protege a câmara de combustão contra poeira abrasiva.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Respeitando o método certo para cada material — lavagem suave na espuma e limpeza exclusivamente a seco no cartucho de papel — você evita gastos altos com retífica e troca de cilindro.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-0">
          Mantenha a caixa traseira bem vedada e troque o elemento saturado na hora certa para trabalhar com potência cheia do primeiro ao último tanque.
        </p>
      </section>

      {/* 14. BOX "DICA DE OURO DA OFICINA" */}
      <aside className="mt-10 p-6 sm:p-7 bg-[#eef2ef] border-l-4 border-l-[#364D3E] rounded-r-[4px] flex flex-col sm:flex-row gap-4 items-start">
        <div className="bg-white p-2.5 rounded-full text-[#364D3E] border border-[#cfdcd3] shrink-0">
          <LightbulbIcon size={24} />
        </div>
        <div>
          <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-2">
            Dica de Ouro da Oficina
          </h3>
          <p className="text-[15.5px] leading-relaxed text-[#333533] mb-2">
            Leve sempre um filtro de ar reserva guardado em um saco plástico limpo junto à caixa de ferramentas quando for roçar sítios ou pastagens secas.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[#333533] mb-0">
            Se o filtro principal saturar no meio da tarde, basta trocar pela peça limpa no local e fazer a higienização completa em casa com calma, sem esperar horas pela secagem.
          </p>
        </div>
      </aside>

      <AuthorBoxReact tipo="carlos-henrique" />
    </article>
  );
};

export default ComoLimparFiltroRocadeiraStihl;
