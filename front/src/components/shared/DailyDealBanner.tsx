"use client";

import { DailyDeal, formatPrice } from "@/data/mock";
import { useCountdown } from "@/hooks/useCountdown";

interface DailyDealBannerProps {
  deal: DailyDeal;
  onClickDeal: () => void;
}

export default function DailyDealBanner({ deal, onClickDeal }: DailyDealBannerProps) {
  const countdown = useCountdown(deal.endsAt);
  const product = deal.product;

  return (
    <button
      onClick={onClickDeal}
      className="group w-full animate-fadeInUp overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-4 text-left text-white shadow-lg transition-shadow hover:shadow-xl sm:p-5"
    >
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Image */}
        <div className="flex-shrink-0">
          <img
            src={product.image}
            alt={product.name}
            className="h-20 w-20 rounded-xl object-cover shadow-md ring-2 ring-white/20 sm:h-24 sm:w-24"
          />
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              Oferta del dia
            </span>
            <span className="flex items-center gap-1.5 text-sm font-mono font-bold tabular-nums">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {countdown}
            </span>
          </div>

          <p className="mt-1.5 text-base font-bold leading-tight sm:text-lg line-clamp-1">{product.name}</p>

          <div className="mt-1 flex items-center gap-2.5">
            <span className="text-xl font-bold sm:text-2xl">{formatPrice(deal.dealPrice)}</span>
            <span className="text-sm text-white/60 line-through">{formatPrice(deal.originalDealPrice)}</span>
            <span className="rounded-lg bg-white/20 px-2 py-0.5 text-sm font-bold backdrop-blur-sm">
              -{deal.discountPercent}%
            </span>
          </div>

          {product.installmentsShort && (
            <p className="mt-0.5 text-sm text-white/80">{product.installmentsShort}</p>
          )}

          <div className="mt-1.5 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-semibold">{product.rating}</span>
              <span className="text-xs text-white/60">({product.reviewCount.toLocaleString()})</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 group-hover:underline">
              Ver oferta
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
