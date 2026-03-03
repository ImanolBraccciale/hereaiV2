"use client";

import { mockFlashDeals, formatPrice, type FlashDeal } from "@/data/mock";
import StoreBadge from "./StoreBadge";

const aiInsights: Record<string, string> = {
  "fd-1": "Precio minimo historico",
  "fd-2": "Mejor relacion km/precio",
  "fd-3": "Bajo 15% esta semana",
  "fd-4": "Minimo historico en 2 tiendas",
  "fd-5": "Mejor camara calidad-precio",
  "fd-6": "Ideal si tenes iPhone",
  "fd-7": "Top running sub-$100K",
  "fd-8": "Mejor para home office",
};

function DiscoveryCard({ deal }: { deal: FlashDeal }) {
  const insight = aiInsights[deal.id] || "Recomendado por HereAI";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md cursor-pointer">
      <div className="p-3">
        {/* Product info */}
        <div className="mb-2 flex items-start gap-2.5">
          <img
            src={deal.image}
            alt={deal.product}
            className="h-12 w-12 flex-shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold leading-tight line-clamp-2">{deal.product}</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <StoreBadge store={deal.platform} size="sm" />
              <span className="text-[10px] text-muted">{deal.brand}</span>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm font-bold text-foreground">{formatPrice(deal.dealPrice)}</span>
          <span className="text-[10px] text-muted line-through">{formatPrice(deal.originalPrice)}</span>
          <span className="rounded bg-foreground/10 px-1.5 py-0.5 text-[10px] font-bold text-foreground/80">
            -{deal.discountPercent}%
          </span>
        </div>

        {/* AI Insight */}
        <div className="flex items-center gap-1.5 rounded-lg bg-primary/[0.06] px-2.5 py-1.5">
          <svg className="h-3 w-3 flex-shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
          <span className="text-[11px] font-medium text-primary">{insight}</span>
        </div>
      </div>
    </div>
  );
}

export default function AiInsightsSidebar() {
  return (
    <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col border-l border-border bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
        </svg>
        <h2 className="text-sm font-bold">Descubrimientos HereAI</h2>
      </div>

      {/* Product discovery list */}
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex flex-col gap-3">
          {mockFlashDeals.map((deal) => (
            <DiscoveryCard key={deal.id} deal={deal} />
          ))}
        </div>
      </div>
    </div>
  );
}
