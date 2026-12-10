import React, { useState } from 'react';
import { BunnerDoMeiorocadeira as BannerDoMeio } from './BunnerDoMeiorocadeira';
import { AuthorBoxReact } from '../AuthorBoxReact';

const CheckIcon = ({ size = 18, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SearchCheckIcon = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
    <path d="m8 11 2 2 4-4" />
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

export const ComoSaberRocadeiraStihlEOriginal: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqData: { question: string; answer: React.ReactNode[] }[] = [
    {
      question: 'Onde fica gravado o número de série de uma roçadeira STIHL original?',
      answer: [
        'O número de série de nove dígitos fica gravado diretamente no bloco metálico do cárter ou na placa de identificação rebitada perto do escapamento e do arranque.',
        'Esse código gravado na máquina deve coincidir exatamente com a etiqueta da caixa original e com o registro da nota fiscal emitida na venda.',
      ],
    },
    {
      question: 'Por que réplicas da STIHL costumam custar pouco abaixo da tabela oficial?',
      answer: [
        'Falsificadores raramente cobram um décimo do preço real para não levantar suspeita imediata do comprador.',
        'A armadilha mais comum é anunciar uma cópia com desconto de 20% a 35% abaixo da concessionária autorizada, aproveitando a pressa de quem busca economizar na compra.',
      ],
    },
    {
      question: 'Toda roçadeira laranja e branca de outra marca é falsificação?',
      answer: [
        'Não, algumas fabricantes legítimas usam combinações parecidas de laranja, branco ou cinza vendendo sob marca própria devidamente registrada.',
        'O crime de falsificação acontece quando a máquina copia o logotipo STIHL, imita códigos de modelo como FS 161 ou FS 221 e tenta se passar pelo produto alemão sem autorização.',
      ],
    },
    {
      question: 'Como garantir assistência técnica e garantia de fábrica após a compra?',
      answer: [
        'Compre exclusivamente em concessionárias autorizadas ou distribuidores oficiais com emissão de nota fiscal detalhada e Entrega Técnica registrada.',
        'Sem nota fiscal válida e número de série legítimo no sistema da fabricante, oficinas autorizadas recusam atendimento em garantia e peças originais muitas vezes nem encaixam em cópias.',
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
          Jardim & Compra Segura
        </a>

        <h1 className="text-3xl sm:text-[40px] font-normal text-[#333533] leading-[1.22] mb-4" itemProp="headline">
          Como Saber se a Roçadeira STIHL é Original Antes de Pagar:{' '}
          <span className="text-[#364D3E] font-medium">5 Verificações de Bancada</span>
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
          src="/images/rocadeiras/como-saber-se-a-rocadeira-stihl-e-original.webp"
          alt="Técnico inspecionando a carcaça metálica, plaqueta de identificação e parafusos de uma roçadeira STIHL original na bancada"
          width={800}
          height={533}
          className="w-full h-auto rounded-[6px] border border-[#e7e1d8] shadow-sm object-cover"
        />
      </figure>

      {/* 3. INTRODUÇÃO DIRETA DE OFICINA */}
      <section className="space-y-4 mb-12 text-[17.5px] leading-relaxed">
        <p className="mb-5 text-lg sm:text-xl text-[#333533] border-l-4 border-[#364D3E] pl-5 py-1">
          Toda semana chegam na oficina máquinas laranja e brancas com adesivos STIHL colados tortos, motor batendo pino com poucas horas de uso e peças que não casam com nenhum catálogo oficial.
        </p>
        <p className="mb-4">
          A maioria dos compradores cai nessa armadilha porque a réplica imita a cor e os ângulos gerais da carenagem, sendo anunciada logo abaixo do preço de concessionária para parecer promoção.
        </p>
        <p className="mb-4">
          Além do prejuízo financeiro imediato e da perda total de suporte, operar um equipamento falsificado sem trava de segurança nem balanceamento de eixo coloca o operador em risco real de acidente.
        </p>
        <p className="mb-4">
          A seguir, mostramos exatamente como saber se a roçadeira STIHL é original conferindo sinais construtivos que a pirataria não consegue reproduzir.
        </p>
      </section>

      {/* 4. DIAGNÓSTICO DE RISCOS + TABELA COMPARATIVA ORIGINAL VS RÉPLICA */}
      <section className="mb-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          Diferenças Reais Entre uma STIHL Original e uma Falsificação
        </h2>

        <div className="space-y-4 text-[17px] leading-relaxed mb-8">
          <p className="mb-4">
            A engenharia alemã da marca trabalha com tolerâncias rígidas de fundição, plásticos de alta densidade resistentes a impacto e dispositivos de segurança obrigatórios em toda a linha.
          </p>
          <p className="mb-4">
            Já as cópias clandestinas montam blocos genéricos de baixa liga dentro de carcaças frágeis, omitindo o sistema antivibração calibrado e usando parafusos comuns fáceis de identificar a olho nu.
          </p>
          <p className="mb-4">
            Compare na tabela abaixo os cinco pontos mecânicos e documentais que separam um equipamento legítimo de uma imitação perigosa.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[6px] border border-[#e7e1d8] bg-white">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-[#f6f4f0] text-[#364D3E] text-xs uppercase tracking-[0.8px] border-b border-[#e2dcd3]">
              <tr>
                <th className="p-3.5 text-left font-medium">Ponto de Inspeção</th>
                <th className="p-3.5 text-left font-medium">STIHL Original</th>
                <th className="p-3.5 text-left font-medium">Réplica / Falsificação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1] text-[#4a4642]">
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">Número de Série</td>
                <td className="p-3.5">Gravado em baixo relevo no cárter metálico e idêntico ao da caixa e nota fiscal</td>
                <td className="p-3.5">Apenas adesivo impresso fácil de raspar, ausente no metal ou repetido em várias unidades</td>
              </tr>
              <tr className="bg-[#faf8f5]">
                <td className="p-3.5 font-medium text-[#333533]">Parafusos de Fixação</td>
                <td className="p-3.5">Padrão estriado Torx T27 de alta resistência em praticamente toda a carcaça</td>
                <td className="p-3.5">Mistura de parafusos Phillips comuns, fenda simples ou sextavados de aço mole</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">Logotipo e Acabamento</td>
                <td className="p-3.5">Marca STIHL moldada na peça, plástico uniforme sem rebarbas e tom laranja firme</td>
                <td className="p-3.5">Adesivos desalinhados que descolam fácil, rebarbas nas emendas e plástico quebradiço</td>
              </tr>
              <tr className="bg-[#faf8f5]">
                <td className="p-3.5 font-medium text-[#333533]">Motor e Peças Internas</td>
                <td className="p-3.5">Carburador original, eixo cardã balanceado e compatibilidade total com catálogo STIHL</td>
                <td className="p-3.5">Superaquecimento rápido, vibração excessiva e peças originais que não encaixam</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-[#333533]">Canal de Venda e Suporte</td>
                <td className="p-3.5">Rede de concessionárias autorizadas, Entrega Técnica e garantia oficial de fábrica</td>
                <td className="p-3.5">Vendedores informais, feiras ou anúncios suspeitos sem nota fiscal nem pós-venda</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. CHECKLIST DE INSPEÇÃO PRÉ-COMPRA */}
      <section className="mb-12 bg-[#faf8f5] border border-[#e7e1d8] rounded-[6px] p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#364D3E] text-white p-2.5 rounded-[4px] shrink-0">
            <SearchCheckIcon size={22} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-normal text-[#333533] m-0">
              Checklist de Verificação Antes de Fechar a Compra
            </h2>
            <p className="text-sm text-[#66615b] m-0 mt-1">
              Confira estes quatro itens na loja ou logo ao abrir a caixa:
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Código do Bloco vs. Caixa</span>
              <span className="text-xs text-[#66615b]">Os nove dígitos gravados no metal precisam bater com a etiqueta da embalagem.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Manual e Etiquetas em Português</span>
              <span className="text-xs text-[#66615b]">Equipamentos oficiais no Brasil trazem manual impresso completo e selos técnicos claros.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Chave Combinada Torx no Kit</span>
              <span className="text-xs text-[#66615b]">A ferramenta de série acompanham o padrão Torx da carcaça e chave de vela.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white p-4 rounded-[4px] border border-[#e7e1d8]">
            <span className="text-[#364D3E] mt-0.5 shrink-0">
              <CheckIcon size={18} />
            </span>
            <div>
              <span className="font-medium text-[#333533] block text-sm">Nota Fiscal e Revendedor Oficial</span>
              <span className="text-xs text-[#66615b]">Confirme o nome comercial da loja na lista de autorizadas antes da transferência.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANNER DO MEIO (MANTIDO INATIVO CONFORME CONFIGURAÇÃO ATUAL) */}
      <BannerDoMeio />

      {/* 7. PASSO A PASSO PRÁTICO NUMERADO (5 VERIFICAÇÕES) */}
      <div className="space-y-10 mt-10">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-4">
            Passo a Passo para Identificar uma Roçadeira STIHL Verdadeira
          </h2>
          <p className="text-[17px] leading-relaxed mb-4">
            Seguindo esta sequência de inspeção física e documental, você elimina qualquer dúvida antes mesmo de colocar combustível no tanque.
          </p>
        </div>

        {/* PASSO 1 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              1
            </span>
            Confira o Número de Série Gravado no Bloco
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Toda roçadeira STIHL legítima recebe gravação única de nove dígitos diretamente no metal da carcaça do motor ou em plaqueta metálica rebitada de difícil remoção.
            </p>
            <p className="mb-4">
              Observe se os números têm profundidade uniforme e compare o código do equipamento com a etiqueta colada na caixa de papelão e no termo de garantia.
            </p>
            <p className="mb-4">
              Em réplicas baratas, esse número costuma aparecer apenas em um adesivo plástico fino ou simplesmente não existe no bloco metálico.
            </p>
          </div>
        </section>

        {/* PASSO 2 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              2
            </span>
            Inspecione Parafusos Torx, Plásticos e Logotipo em Relevo
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Na linha original, quase toda a fixação da carenagem, do motor e do guidão utiliza parafusos Torx estriados com excelente acabamento metálico.
            </p>
            <p className="mb-4">
              Se você encontrar parafusos Phillips comuns misturados com porcas sextavadas brilhantes fora de padrão, desconfie imediatamente da procedência do conjunto.
            </p>
            <p className="mb-4">
              Verifique também o alinhamento das tampas plásticas e o relevo moldado da marca, pois cópias apresentam rebarbas de injeção e adesivos que soltam na unha.
            </p>
          </div>

          <figure className="my-6 pl-0 sm:pl-11 bg-white p-5 rounded-[6px] border border-[#e7e1d8] flex justify-center">
            <img
              src="/images/rocadeiras/Roçadeira Stihl FS 221 Gasolina Profissional Motor 2T Original na Caixa.webp"
              alt="Roçadeira STIHL original na caixa acompanhada de acessórios de fábrica, manual técnico e conjunto de corte"
              width={800}
              height={533}
              loading="lazy"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
            />
          </figure>
        </section>

        {/* PASSO 3 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              3
            </span>
            Valide o Modelo Exato, Peso e Ficha Técnica da Linha
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              Falsificadores frequentemente estampam nomes de modelos conhecidos em carcaças genéricas de 43 cc ou 52 cc que não batem com a ficha real da fabricante.
            </p>
            <p className="mb-4">
              Antes de comprar, confira as medidas reais de cilindrada, tanque e encaixe no guia completo sobre{' '}
              <a href="/qual-a-melhor-rocadeira-da-stihl" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
                qual a melhor roçadeira da STIHL
              </a>{' '}
              ou nas análises específicas da{' '}
              <a href="/rocadeira-stihl-fs-120-e-boa" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
                STIHL FS 120
              </a>{' '}
              e da{' '}
              <a href="/rocadeira-stihl-fs-161-e-boa" className="text-[#364D3E] font-medium underline decoration-[#B86B4B] underline-offset-4">
                STIHL FS 161
              </a>
              .
            </p>
            <p className="mb-4">
              Qualquer divergência evidente no formato do tanque, do escapamento ou do cabo multifuncional denuncia na hora uma carcaça copiada.
            </p>
          </div>
        </section>

        {/* PASSO 4 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              4
            </span>
            Exija Canal Oficial, Nota Fiscal e Entrega Técnica
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              A STIHL mantém distribuição controlada por meio de concessionárias autorizadas e lojas oficiais credenciadas em todo o país.
            </p>
            <p className="mb-4">
              Ao adquirir sua máquina em uma revenda autorizada, você recebe nota fiscal com o modelo exato discriminado e tem direito à Entrega Técnica que estende a garantia de fábrica.
            </p>
            <p className="mb-4">
              Descarte ofertas em feiras livres, vendas de porta em porta, caçambas de caminhonete ou anúncios suspeitos em redes sociais sem CNPJ e sem suporte pós-venda.
            </p>
          </div>
        </section>

        {/* PASSO 5 */}
        <section className="space-y-3">
          <h3 className="text-xl font-medium text-[#333533] flex items-center gap-3">
            <span className="bg-[#364D3E] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0">
              5
            </span>
            Saiba Diferenciar Réplicas Piratas de Marcas Paralelas Legais
          </h3>
          <div className="text-[17px] leading-relaxed pl-0 sm:pl-11">
            <p className="mb-4">
              No mercado de equipamentos para jardim existem marcas paralelas legalizadas que usam cores parecidas com o laranja e cinza, mas estampam seu próprio nome e registro no bloco.
            </p>
            <p className="mb-4">
              Essas marcas econômicas têm proposta de custo mais baixo e devem ser avaliadas pelos seus próprios méritos, sem jamais se passarem por tecnologia alemã.
            </p>
            <p className="mb-4">
              O alerta vermelho acende quando um equipamento barato ostenta o logotipo STIHL falsificado, escondendo montagem precária por trás de um nome consagrado.
            </p>
          </div>
        </section>
      </div>

      {/* 8. ALERTA TÉCNICO DE SEGURANÇA EM TERRACOTA */}
      <aside className="mt-12 bg-[#fdf6f3] border-l-4 border-[#B86B4B] p-6 sm:p-8 rounded-r-[4px]">
        <div className="flex items-start gap-4">
          <div className="text-[#8c4a30] shrink-0 mt-0.5">
            <AlertIcon size={26} />
          </div>
          <div>
            <h3 className="text-lg font-medium text-[#8c4a30] m-0 mb-2">
              Risco Físico em Equipamentos Falsificados
            </h3>
            <p className="text-[15px] leading-relaxed text-[#5a463e] mb-3">
              Cópias clandestinas frequentemente economizam justamente nas travas de segurança do acelerador, na resistência do eixo e na qualidade da saia defletora de proteção.
            </p>
            <p className="text-[15px] leading-relaxed text-[#5a463e] mb-0">
              Com vibração alta e lâmina sem balanceamento, o risco de quebra em alta rotação aumenta — revise também os cuidados essenciais de{' '}
              <a href="/como-evitar-acidentes-com-rocadeira" className="text-[#8c4a30] font-medium underline underline-offset-4">
                como evitar acidentes com roçadeira
              </a>
              .
            </p>
          </div>
        </div>
      </aside>

      {/* 9. QUADRO COMPARATIVO: O QUE EVITAR VS. BOAS PRÁTICAS */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-[28px] font-medium text-[#333533] border-b border-[#e7e1d8] pb-3 mb-6">
          O Que Evitar vs. Boas Práticas na Compra
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#fdf6f3] p-6 rounded-[4px] border border-[#ead4c9]">
            <h3 className="font-medium text-[#8c4a30] m-0 mb-3 flex items-center gap-2 text-base">
              <CloseIcon size={18} /> Sinais de Risco (Evite)
            </h3>
            <ul className="space-y-2 text-[#5a463e] text-sm list-disc pl-5 m-0">
              <li>Preço 30% a 50% abaixo das concessionárias sem justificativa clara.</li>
              <li>Vendedor informal oferecendo máquina nova na rua sem nota fiscal.</li>
              <li>Parafusos Phillips comuns, adesivos soltando e número de série ausente no metal.</li>
              <li>Falta de registro para Entrega Técnica e assistência autorizada.</li>
            </ul>
          </div>

          <div className="bg-[#eef2ef] p-6 rounded-[4px] border border-[#cfdcd3]">
            <h3 className="font-medium text-[#364D3E] m-0 mb-3 flex items-center gap-2 text-base">
              <CheckIcon size={18} /> Compra Segura (Recomendado)
            </h3>
            <ul className="space-y-2 text-[#333533] text-sm list-disc pl-5 m-0">
              <li>Conferir se a loja consta na rede oficial de revendedores autorizados STIHL.</li>
              <li>Validar o código de 9 dígitos gravado no motor contra a caixa e nota fiscal.</li>
              <li>Realizar a Entrega Técnica para ativar a cobertura completa de fábrica.</li>
              <li>Usar sempre peças de reposição e óleo 2T originais na manutenção.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. FAQ EM ACORDEÃO EXPANSÍVEL */}
      <section className="mt-14 pt-8 border-t border-[#e7e1d8]">
        <h2 className="text-2xl sm:text-[28px] font-normal text-[#333533] mb-6">
          Perguntas Frequentes sobre Autenticidade STIHL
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

      {/* 11. CONCLUSÃO EDITORIAL */}
      <section className="mt-14 p-7 sm:p-10 bg-[#333533] text-[#f6f4f0] rounded-[6px] border-t-4 border-t-[#364D3E]">
        <h2 className="text-2xl font-normal text-white m-0 mb-4">
          Conclusão: Segurança e Patrimônio Começam na Procedência
        </h2>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Saber se uma roçadeira STIHL é original antes de fechar o pagamento protege você de gastar duas vezes em um equipamento sem garantia nem peças.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-3">
          Conferir o número de série no metal, os parafusos padrão Torx, a qualidade de moldagem e o credenciamento da loja leva menos de cinco minutos.
        </p>
        <p className="text-[#dedad3] text-base leading-relaxed mb-0">
          Ao optar por canais oficiais com nota fiscal e Entrega Técnica, você garante um motor equilibrado, seguro para operar e amparado pela rede autorizada em todo o país.
        </p>
      </section>

      {/* 12. BOX "DICA DE OURO DA OFICINA" */}
      <aside className="mt-10 p-6 sm:p-7 bg-[#eef2ef] border-l-4 border-l-[#364D3E] rounded-r-[4px] flex flex-col sm:flex-row gap-4 items-start">
        <div className="bg-white p-2.5 rounded-full text-[#364D3E] border border-[#cfdcd3] shrink-0">
          <LightbulbIcon size={24} />
        </div>
        <div>
          <h3 className="text-lg font-medium text-[#364D3E] m-0 mb-2">
            Dica de Ouro da Oficina
          </h3>
          <p className="text-[15.5px] leading-relaxed text-[#333533] mb-2">
            Antes de comprar uma STIHL usada ou de revenda não credenciada, ligue para a concessionária autorizada da sua cidade informando o número de série de nove dígitos gravado no motor.
          </p>
          <p className="text-[15.5px] leading-relaxed text-[#333533] mb-0">
            Pelo sistema da marca é possível confirmar na hora o modelo exato correspondente àquele chassi e evitar surpresas com carcaças adulteradas.
          </p>
        </div>
      </aside>

      <AuthorBoxReact tipo="carlos-henrique" />
    </article>
  );
};

export default ComoSaberRocadeiraStihlEOriginal;
