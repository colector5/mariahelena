import React from 'react';
import { products, type ProductId as PortalProductId, type Product } from '../data/products';
import {
  products as rocadeiraProducts,
  type ProductId as RocadeiraProductId,
} from '../data/productsrocadeira';

export type ProductId = PortalProductId | RocadeiraProductId;

const ShoppingBagIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const ExternalArrowIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

interface Props {
  id?: ProductId;
  productId?: ProductId;
  compact?: boolean;
  description?: string;
  badgeLabel?: string;
}

export const AffiliateCard: React.FC<Props> = ({
  id,
  productId,
  compact = false,
  description,
  badgeLabel,
}) => {
  const targetId = id || productId;
  const portalProduct: Product | undefined = targetId
    ? (products as Record<string, Product>)[targetId]
    : undefined;
  const rocadeiraProduct: Product | undefined = !portalProduct && targetId
    ? (rocadeiraProducts as Record<string, Product>)[targetId]
    : undefined;
  const product: Product | undefined = portalProduct || rocadeiraProduct;

  if (!product) return <></>;

  const imageDir = rocadeiraProduct ? '/images/rocadeiras' : '/images/blog';
  const imgSrc = product.image
    ? product.image.startsWith('/')
      ? rocadeiraProduct
        ? product.image.replace(/^\/images\/blog\//, '/images/rocadeiras/')
        : product.image
      : `${imageDir}/${product.image}`
    : undefined;

  // Versão Compacta (para grades complementares Cross-Sell e barras laterais)
  if (compact) {
    const badgeText = badgeLabel || product.badge || 'Complemento';
    return (
      <div className="flex flex-col justify-between p-5 bg-white border border-[#e7e1d8] border-t-[3px] border-t-[#364D3E] rounded-[4px] transition-shadow hover:shadow-md h-full">
        <div>
          <span className="inline-block text-[11px] font-medium uppercase tracking-[1.4px] text-[#364D3E] bg-[#eef2ef] border border-[#cfdcd3] px-2.5 py-0.5 rounded-[3px] mb-3">
            {badgeText}
          </span>
          {imgSrc && (
            <div className="h-40 w-full flex items-center justify-center p-3 mb-4 bg-[#faf8f5] rounded-[4px] border border-[#e7e1d8] overflow-hidden">
              <img
                src={imgSrc}
                alt={product.name}
                width={160}
                height={160}
                loading="lazy"
                className="max-h-full max-w-full object-contain mix-blend-multiply"
              />
            </div>
          )}
          <h4 className="text-[15.5px] font-medium text-[#333533] leading-snug mb-2">
            {product.name}
          </h4>
          {description && (
            <p className="text-sm text-[#66615b] leading-relaxed mb-4">
              {description}
            </p>
          )}
        </div>
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer sponsored nofollow"
          className="no-editorial-link w-full bg-[#364D3E] hover:bg-[#293c30] text-white text-xs font-medium tracking-[1px] py-2.5 px-4 rounded-[3px] transition-colors text-center flex items-center justify-center gap-2 uppercase mt-2"
        >
          <span>VER PREÇO</span>
          <ExternalArrowIcon size={14} />
        </a>
      </div>
    );
  }

  // Versão Editorial Principal (usada no meio das análises de produtos)
  return (
    <div className="my-9 p-6 sm:p-8 bg-[#faf8f5] border border-[#e7e1d8] border-l-4 border-l-[#364D3E] rounded-[4px] shadow-sm">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {imgSrc && (
          <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 bg-white border border-[#e7e1d8] rounded-[4px] p-2 flex items-center justify-center overflow-hidden">
            <img
              src={imgSrc}
              alt={product.name}
              width={128}
              height={128}
              loading="lazy"
              className="max-w-full max-h-full object-cover rounded-[2px]"
            />
          </div>
        )}

        <div className="flex-1 text-center sm:text-left">
          <span className="inline-block text-[11px] font-medium uppercase tracking-[1.5px] text-[#364D3E] bg-[#eef2ef] px-3 py-1 rounded-[3px] mb-2.5">
            {product.badge || 'Indicação Editorial'}
          </span>
          <div className="text-lg sm:text-xl font-medium text-[#333533] leading-snug mb-4">
            {product.name}
          </div>

          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className="no-editorial-link inline-flex items-center justify-center gap-2.5 bg-[#364D3E] hover:bg-[#293c30] text-white px-7 py-3.5 rounded-[3px] font-medium text-sm tracking-[1px] uppercase transition-colors w-full sm:w-auto shadow-sm"
          >
            <ShoppingBagIcon size={18} />
            <span>CONFERIR PREÇO E DISPONIBILIDADE</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AffiliateCard;
