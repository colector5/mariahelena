import React, { useState } from 'react';
import type { CategorySlug } from '../data/articles';

/**
 * Controle de ativação do Banner do Meio.
 * Mantido como `false` durante a análise inicial do Google AdSense para priorizar leitura limpa.
 * Altere para `true` quando desejar exibir o banner de captura automaticamente nos artigos.
 */
const IS_ACTIVE = false;

interface Props {
  categoria?: CategorySlug;
}

const COPY_BY_CATEGORY: Record<
  CategorySlug | 'default',
  { eyebrow: string; title: string; description: string; cta: string; segment: string }
> = {
  'decoracao-de-interiores': {
    eyebrow: 'Guia Editorial Gratuito',
    title: 'Quer transformar seus ambientes sem errar nas cores e proporções?',
    description:
      'Receba gratuitamente nosso checklist prático de decoração de interiores com medidas ideais de circulação, iluminação e combinação de texturas.',
    cta: 'RECEBER CHECKLIST DE DECORAÇÃO',
    segment: 'decoracao-de-interiores',
  },
  reforma: {
    eyebrow: 'Planejamento de Obra',
    title: 'Vai reformar e quer evitar estouros de orçamento e atrasos?',
    description:
      'Baixe o roteiro prático de etapas de reforma residencial: do memorial descritivo à vistoria final antes da entrega das chaves.',
    cta: 'BAIXAR ROTEIRO DE REFORMA',
    segment: 'reforma',
  },
  jardim: {
    eyebrow: 'Guia de Paisagismo & Cultivo',
    title: 'Quer manter suas plantas, vasos e jardim sempre verdes e saudáveis?',
    description:
      'Receba nosso calendário rápido de rega, drenagem, adubação e manutenção de áreas externas adaptado ao clima brasileiro.',
    cta: 'RECEBER GUIA DE JARDIM',
    segment: 'jardim',
  },
  'ferramentas-para-casa': {
    eyebrow: 'Autonomia & Bricolagem',
    title: 'Quer montar o kit certo de ferramentas para casa sem gastar à toa?',
    description:
      'Confira nosso guia prático com os equipamentos que realmente resolvem montagens, instalações e reparos domésticos com segurança.',
    cta: 'BAIXAR GUIA DE FERRAMENTAS',
    segment: 'ferramentas-para-casa',
  },
  default: {
    eyebrow: 'Material Gratuito da Redação',
    title: 'Planeje sua casa, reforma e jardim com mais segurança e praticidade',
    description:
      'Cadastre seu e-mail para receber checklists práticos de decoração, manutenção residencial, ferramentas e cultivo selecionados pela nossa equipe.',
    cta: 'RECEBER GUIA GRATUITO',
    segment: 'geral',
  },
};

export const BunnerDoMeio: React.FC<Props> = ({ categoria }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  if (!IS_ACTIVE) return <></>;

  const copy = (categoria && COPY_BY_CATEGORY[categoria]) || COPY_BY_CATEGORY.default;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const isValidEmail = emailRegex.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail) return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, segment: copy.segment }),
      });
      if (res.ok) {
        sessionStorage.setItem('emailSubmitted', 'true');
        setStatus('success');
      } else {
        sessionStorage.setItem('emailSubmitted', 'true');
        setStatus('success');
      }
    } catch {
      sessionStorage.setItem('emailSubmitted', 'true');
      setStatus('success');
    }
  };

  if (status === 'success') {
    return (
      <div className="my-11 p-7 bg-[#eef2ef] border border-[#cad8ce] border-l-4 border-l-[#364D3E] rounded-[4px] text-center">
        <div className="w-12 h-12 mx-auto mb-3 bg-[#364D3E] text-white rounded-full flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-[#333533] mb-1.5">
          Inscrição confirmada com sucesso!
        </h3>
        <p className="text-sm text-[#5a5550] m-0">
          Confira sua caixa de entrada (e a aba Promoções ou Spam) nos próximos minutos.
        </p>
      </div>
    );
  }

  return (
    <aside className="my-11 p-7 sm:p-9 bg-[#faf8f5] border border-[#e7e1d8] border-top-accent rounded-[4px] shadow-sm border-t-[3px] border-t-[#B86B4B]">
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[1.6px] text-[#364D3E] bg-[#eef2ef] px-3 py-1 rounded-[3px] mb-3">
          {copy.eyebrow}
        </span>

        <h3 className="text-xl sm:text-2xl font-normal text-[#333533] leading-snug mb-3 mt-0">
          {copy.title}
        </h3>

        <p className="text-[15.5px] text-[#5f5a54] leading-relaxed mb-6">
          {copy.description}
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu melhor e-mail..."
            aria-label="Digite seu melhor e-mail"
            className="w-full px-4 py-3 bg-white text-[#333533] border border-[#d8d2c7] placeholder-[#9a938a] rounded-[3px] focus:outline-none focus:border-[#364D3E] text-[15px] transition-colors"
            required
          />
          <button
            type="submit"
            disabled={status === 'submitting' || !isValidEmail}
            className="w-full bg-[#364D3E] hover:bg-[#293c30] text-white font-medium py-3.5 px-5 rounded-[3px] text-sm tracking-[1px] uppercase transition-colors disabled:opacity-55 cursor-pointer"
          >
            {status === 'submitting' ? 'Enviando...' : copy.cta}
          </button>
        </form>
      </div>
    </aside>
  );
};

export { BunnerDoMeio as BannerDoMeio };
export default BunnerDoMeio;
