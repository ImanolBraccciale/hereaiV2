"use client";

import { Product, formatPrice } from "@/data/mock";
import DealScoreBadge from "./DealScoreBadge";

interface ProductCardEnhancedProps {
  product: Product;
  onClickProduct: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  isComparing: boolean;
  onToggleCompare: (id: string) => void;
  compareFull: boolean;
}

export default function ProductCardEnhanced({
  product,
  onClickProduct,
  isWishlisted,
  onToggleWishlist,
  isComparing,
  onToggleCompare,
  compareFull,
}: ProductCardEnhancedProps) {
  const discountPct = product.originalPrice
    ? Math.round((1 - product.bestPrice / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      {/* Heart button */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
        className="absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform hover:scale-110 active:scale-95"
      >
        <svg
          className={`h-4.5 w-4.5 transition-colors ${isWishlisted ? "fill-danger text-danger" : "fill-none text-muted"}`}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
        {isWishlisted && (
          <span className="absolute inset-0 animate-heartBounce rounded-full" />
        )}
      </button>

      {/* Discount badge */}
      {discountPct > 0 && (
        <span className="absolute right-2 top-2 z-10 rounded-lg bg-danger px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
          -{discountPct}% OFF
        </span>
      )}

      {/* Image */}
      <button onClick={() => onClickProduct(product)} className="relative h-40 bg-surface-hover sm:h-44">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
        {/* Deal score badge on image */}
        {product.dealScore && (
          <div className="absolute bottom-2 left-2">
            <DealScoreBadge score={product.dealScore} />
          </div>
        )}
      </button>

      {/* Content */}
      <button onClick={() => onClickProduct(product)} className="flex flex-1 flex-col p-3 text-left">
        <p className="text-[10px] font-medium text-muted">{product.brand}</p>
        <p className="mt-0.5 text-sm font-semibold leading-tight line-clamp-2">{product.name}</p>

        {/* Price */}
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="text-base font-bold text-foreground">{formatPrice(product.bestPrice)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Installments - GREEN prominent */}
        {product.installmentsShort && (
          <p className="mt-0.5 text-xs font-semibold text-success">{product.installmentsShort}</p>
        )}

        {/* Rating + sold */}
        <div className="mt-1.5 flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            <svg className="h-3.5 w-3.5 text-secondary" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-semibold">{product.rating}</span>
            <span className="text-[10px] text-muted">({product.reviewCount.toLocaleString()})</span>
          </div>
          {product.soldCount && product.soldCount > 0 && (
            <span className="text-[10px] text-muted">{product.soldCount.toLocaleString()} vendidos</span>
          )}
        </div>

        {/* Stores + stock scarcity */}
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] text-muted">{product.platforms.length} tiendas</span>
          {product.stockLevel !== undefined && product.stockLevel < 10 && (
            <span className="text-[10px] font-bold text-danger animate-gentlePulse">
              Quedan {product.stockLevel}!
            </span>
          )}
        </div>
      </button>

      {/* Compare checkbox */}
      <div className="border-t border-border/50 px-3 py-2">
        <label className={`flex cursor-pointer items-center gap-2 text-xs ${!isComparing && compareFull ? "opacity-40" : ""}`}>
          <input
            type="checkbox"
            checked={isComparing}
            onChange={() => onToggleCompare(product.id)}
            disabled={!isComparing && compareFull}
            className="h-3.5 w-3.5 rounded border-border text-primary accent-primary"
          />
          <span className="text-muted">Comparar</span>
        </label>
      </div>
    </div>
  );
}
