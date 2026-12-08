import React from 'react';

export type AuthorType = 'carolina' | 'jose-ailton' | 'carlos-henrique' | 'redacao';

interface Props {
  tipo?: AuthorType;
}

export const AuthorBoxReact: React.FC<Props> = ({ tipo = 'carolina' }) => {
  if (tipo === 'carolina') {
    return (
      <aside
        className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-14 p-6 bg-[#faf8f5] border border-[#e7e1d8] border-l-4 border-l-[#364D3E] rounded-[4px]"
        itemProp="author"
        itemScope
        itemType="https://schema.org/Person"
        aria-label="Sobre a autora"
      >
        <img
          src="/images/autora.webp"
          alt="Carolina Mendes — Redatora Especialista"
          width={68}
          height={68}
          loading="lazy"
          className="w-[68px] h-[68px] min-w-[68px] rounded-full object-cover bg-[#eae5dc]"
          itemProp="image"
        />
        <div>
          <p className="m-0 mb-1.5 text-base text-[#333533] leading-snug">
            Por{' '}
            <a
              href="/author/carolina-mendes"
              itemProp="url"
              className="text-[#364D3E] hover:text-[#B86B4B] underline underline-offset-4 transition-colors"
            >
              <strong itemProp="name" className="font-medium">
                Carolina Mendes
              </strong>
            </a>{' '}
            — <span itemProp="jobTitle">Arquiteta e Redatora Especialista</span>
          </p>
          <p className="m-0 text-[14.5px] leading-relaxed text-[#66615b]" itemProp="description">
            Arquiteta e designer de interiores com mais de 20 anos de experiência em projetos residenciais, comerciais e mostras de decoração. Colabora como redatora especialista nas pautas de arquitetura, interiores e reformas.
          </p>
        </div>
      </aside>
    );
  }

  if (tipo === 'jose-ailton') {
    return (
      <aside
        className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-14 p-6 bg-[#faf8f5] border border-[#e7e1d8] border-l-4 border-l-[#364D3E] rounded-[4px]"
        itemProp="author"
        itemScope
        itemType="https://schema.org/Person"
        aria-label="Sobre o autor"
      >
        <img
          src="/images/autores/jose-ailton-thumb.webp"
          alt="José Ailton da Silva — Especialista em Jardinagem, Gramados e Áreas Externas"
          width={68}
          height={68}
          loading="lazy"
          className="w-[68px] h-[68px] min-w-[68px] rounded-full object-cover bg-[#eae5dc]"
          itemProp="image"
        />
        <div>
          <p className="m-0 mb-1.5 text-base text-[#333533] leading-snug">
            Por{' '}
            <a
              href="/author/jose-ailton"
              itemProp="url"
              className="text-[#364D3E] hover:text-[#B86B4B] underline underline-offset-4 transition-colors"
            >
              <strong itemProp="name" className="font-medium">
                José Ailton da Silva
              </strong>
            </a>{' '}
            — <span itemProp="jobTitle">Especialista em Jardinagem, Gramados e Áreas Externas</span>
          </p>
          <p className="m-0 text-[14.5px] leading-relaxed text-[#66615b]" itemProp="description">
            Profissional de campo com mais de 10 anos de experiência prática em cuidados com jardins residenciais, manutenção de gramados, manejo de pastagens, limpeza de terrenos e operação segura de ferramentas e equipamentos de poda e corte.
          </p>
        </div>
      </aside>
    );
  }

  if (tipo === 'carlos-henrique') {
    return (
      <aside
        className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-14 p-6 bg-[#faf8f5] border border-[#e7e1d8] border-l-4 border-l-[#364D3E] rounded-[4px]"
        itemProp="author"
        itemScope
        itemType="https://schema.org/Person"
        aria-label="Sobre o autor"
      >
        <img
          src="/images/autores/Carlos Henrique Menezes-thumb.webp"
          alt="Carlos Henrique Menezes — Técnico Especialista em Mecânica de Roçadeiras"
          width={68}
          height={68}
          loading="lazy"
          className="w-[68px] h-[68px] min-w-[68px] rounded-full object-cover bg-[#eae5dc]"
          itemProp="image"
        />
        <div>
          <p className="m-0 mb-1.5 text-base text-[#333533] leading-snug">
            Por{' '}
            <a
              href="/author/carlos-henrique"
              itemProp="url"
              className="text-[#364D3E] hover:text-[#B86B4B] underline underline-offset-4 transition-colors"
            >
              <strong itemProp="name" className="font-medium">
                Carlos Henrique Menezes
              </strong>
            </a>{' '}
            — <span itemProp="jobTitle">Técnico Especialista em Mecânica de Roçadeiras</span>
          </p>
          <p className="m-0 text-[14.5px] leading-relaxed text-[#66615b]" itemProp="description">
            Técnico em mecânica com mais de 15 anos de experiência na manutenção, diagnóstico e análise de motores 2T/4T, elétricos e a bateria, transmissões e equipamentos de corte para área externa.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-14 p-6 bg-[#faf8f5] border border-[#e7e1d8] border-l-4 border-l-[#364D3E] rounded-[4px]"
      itemProp="author"
      itemScope
      itemType="https://schema.org/Organization"
      aria-label="Sobre a redação"
    >
      <img
        src="/favicon.svg"
        alt="Equipe Editorial"
        width={68}
        height={68}
        loading="lazy"
        className="w-[68px] h-[68px] min-w-[68px] rounded-[8px] object-contain p-1.5 bg-white border border-[#e7e1d8]"
        itemProp="logo"
      />
      <div>
        <p className="m-0 mb-1.5 text-base text-[#333533] leading-snug">
          Por{' '}
          <a
            href="/sobre"
            itemProp="url"
            className="text-[#364D3E] hover:text-[#B86B4B] underline underline-offset-4 transition-colors"
          >
            <strong itemProp="name" className="font-medium">
              Redação — Equipe Editorial
            </strong>
          </a>
        </p>
        <p className="m-0 text-[14.5px] leading-relaxed text-[#66615b]" itemProp="description">
          Conteúdo técnico produzido e revisado pela equipe editorial do portal Arquitetura, Interiores, Reformas e Jardim, com foco em praticidade, ferramentas, bricolagem e manutenção residencial.
        </p>
      </div>
    </aside>
  );
};

export default AuthorBoxReact;
