"use client";

import { useFlashDeals } from "@/hooks/useFlashDeals";
import { useCountdown } from "@/hooks/useCountdown";
import { STORE_COLORS, formatPrice, type FlashDeal, type Product } from "@/data/mock";
import StoreBadge from "./StoreBadge";

interface FlashDealsSidebarProps {
  onClickDeal: (product: Product | null) => void;
}

function DealCard({ deal }: { deal: FlashDeal }) {
  const countdown = useCountdown(deal.endsAt);
  const store = STORE_COLORS[deal.platform];
  const hoursLeft = (new Date(deal.endsAt).getTime() - Date.now()) / 3600000;
  const isUrgent = hoursLeft < 1;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md">
      {/* Store color top bar */}
      <div className="h-1" style={{ backgroundColor: store.bg }} />

      <div className="p-3">
        {/* Badge + countdown */}
        <div className="mb-2 flex items-center justify-between">
          <StoreBadge store={deal.platform} size="sm" />
          <span
            className={`font-mono text-xs font-bold tabular-nums ${
              isUrgent ? "countdown-urgent text-danger" : "text-foreground"
            }`}
          >
            {countdown}
          </span>
        </div>

        {/* Product info */}
        <div className="mb-2 flex items-start gap-2.5">
          <img
            src={deal.image}
            alt={deal.product}
            className="h-12 w-12 flex-shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold leading-tight line-clamp-2">{deal.product}</p>
            <p className="text-[10px] text-muted">{deal.brand}</p>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm font-bold text-primary">{formatPrice(deal.dealPrice)}</span>
          <span className="text-[10px] text-muted line-through">{formatPrice(deal.originalPrice)}</span>
          <span className="rounded bg-danger/10 px-1.5 py-0.5 text-[10px] font-bold text-danger">
            -{deal.discountPercent}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="mb-2">
          <div className="mb-0.5 flex items-center justify-between">
            <span className="text-[9px] text-muted">Vendidos</span>
            <span className="text-[9px] font-semibold">{deal.claimedPercent}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="progress-fill h-full rounded-full transition-all duration-500"
              style={{ width: `${deal.claimedPercent}%`, backgroundColor: store.bg }}
            />
          </div>
        </div>

        {/* CTA */}
        <span className="flex items-center gap-1 text-[10px] font-semibold text-primary">
          Ver oferta
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function FlashDealsSidebar({ onClickDeal }: FlashDealsSidebarProps) {
  const { deals } = useFlashDeals();

  // Sort by urgency (ending soonest first)
  const sorted = [...deals].sort(
    (a, b) => new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime()
  );

  return (
    <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col border-l border-border bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <svg className="h-4 w-4 text-warning" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <h2 className="text-sm font-bold">Ofertas Relampago</h2>
        <span className="live-pulse-dot h-2 w-2 rounded-full bg-danger" />
      </div>

      {/* Deals list */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex flex-col gap-3">
          {sorted.map((deal) => (
            <div key={deal.id} className="cursor-pointer" onClick={() => onClickDeal(null)}>
              <DealCard deal={deal} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
