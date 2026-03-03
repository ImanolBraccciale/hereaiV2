"use client";

import { DailyDeal, formatPrice } from "@/data/mock";

interface DailyDealBannerProps {
  deal: DailyDeal;
  onClickDeal: () => void;
}

export default function DailyDealBanner({ deal, onClickDeal }: DailyDealBannerProps) {
  const product = deal.product;

  return (
    <button
      onClick={onClickDeal}
      className="group w-full animate-fadeInUp overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/[0.04] to-transparent p-4 text-left transition-shadow hover:shadow-md sm:p-5"
    >
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-16 w-16 rounded-xl object-cover"
          />
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
            HereAI recomienda hoy
          </span>

          <p className="mt-1.5 text-base font-bold leading-tight text-foreground sm:text-lg line-clamp-1">{product.name}</p>

          <div className="mt-1 flex items-center gap-2.5">
            <span className="text-xl font-bold text-foreground sm:text-2xl">{formatPrice(deal.dealPrice)}</span>
            <span className="text-sm text-muted line-through">{formatPrice(deal.originalDealPrice)}</span>
            <span className="rounded-lg bg-foreground/10 px-2 py-0.5 text-sm font-bold text-foreground">
              -{deal.discountPercent}%
            </span>
          </div>

          {product.installmentsShort && (
            <p className="mt-0.5 text-sm text-muted">{product.installmentsShort}</p>
          )}

          <div className="mt-1.5 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 text-secondary" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-semibold text-foreground">{product.rating}</span>
              <span className="text-xs text-muted">({product.reviewCount.toLocaleString()})</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
              Ver analisis
              <svg className="h-3 w-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
