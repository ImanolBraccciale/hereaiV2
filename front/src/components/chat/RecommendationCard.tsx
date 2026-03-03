"use client";

import { Product, formatPrice, getPriceDiff } from "@/data/mock";

export default function RecommendationCard({
  recommended,
  alternatives,
  verdict,
}: {
  recommended: Product;
  alternatives: Product[];
  verdict: string;
}) {
  const priceDiff = getPriceDiff(recommended.platforms);
  const cheapest = [...recommended.platforms].sort((a, b) => a.price - b.price)[0];

  return (
    <div className="overflow-hidden rounded-xl border border-primary/30 bg-white shadow-sm">
      {/* Header: recommended product */}
      <div className="border-b border-border bg-primary/5 p-4">
        <div className="flex items-start gap-3">
          <img
            src={recommended.image}
            alt={recommended.name}
            className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white">RECOMENDADO</span>
              <span className="text-[10px] text-muted">{recommended.brand} &middot; {recommended.subcategory}</span>
            </div>
            <h3 className="mt-0.5 text-base font-bold leading-tight">{recommended.name}</h3>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-bold text-primary">{formatPrice(recommended.bestPrice)}</span>
              {recommended.originalPrice && (
                <span className="text-xs text-muted line-through">{formatPrice(recommended.originalPrice)}</span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-3 text-[10px] text-muted">
              <span className="text-secondary">&#9733; {recommended.rating} ({recommended.reviewCount} reviews)</span>
              {cheapest && <span>Mejor precio en {cheapest.name}</span>}
              {priceDiff && <span className="text-success">Ahorrás {formatPrice(priceDiff.diff)}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Store prices */}
      <div className="border-t border-border px-4 py-3">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
          Dónde comprar
        </p>
        <div className="flex gap-2">
          {[...recommended.platforms]
            .sort((a, b) => a.price - b.price)
            .map((p, i) => {
              const isCheapest = i === 0 && recommended.platforms.length > 1;
              return (
                <a
                  key={p.name}
                  href={p.url}
                  className={`flex flex-1 flex-col items-center rounded-lg border px-2 py-2 text-center transition-colors ${
                    isCheapest
                      ? "border-success/40 bg-success/5 hover:border-success/60"
                      : "border-border hover:border-primary/30"
                  } ${!p.stock ? "opacity-40" : ""}`}
                >
                  <span className={`text-[10px] font-medium ${isCheapest ? "text-success" : "text-muted"}`}>{p.name}</span>
                  <span className={`text-sm font-bold ${isCheapest ? "text-success" : ""}`}>{formatPrice(p.price)}</span>
                  <span className="text-[9px] text-muted">{p.shipping === "Gratis" ? "Envío gratis" : p.shipping}</span>
                  {!p.stock && <span className="text-[9px] text-danger">Sin stock</span>}
                </a>
              );
            })}
        </div>
      </div>

      {/* AI Verdict */}
      <div className="border-t border-border bg-surface px-4 py-3">
        <p className="text-xs leading-relaxed text-foreground/80">
          <span className="font-semibold text-primary">Veredicto HereAI:</span> {verdict}
        </p>
      </div>
    </div>
  );
}
