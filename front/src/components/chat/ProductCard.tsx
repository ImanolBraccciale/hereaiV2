"use client";

import { useState } from "react";
import { Product, formatPrice, getPriceDiff } from "@/data/mock";

function ScoreBadge({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] ${color}`}>
      <span className="opacity-70">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export default function ProductCard({ product, rank }: { product: Product; rank: number }) {
  const [expanded, setExpanded] = useState(false);
  const riskColors = { Bajo: "text-success", Medio: "text-warning", Alto: "text-danger" };
  const durColors = { Alta: "text-success", Media: "text-warning", Baja: "text-danger" };
  const priceDiff = getPriceDiff(product.platforms);
  const cheapestPlatform = [...product.platforms].sort((a, b) => a.price - b.price)[0];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-primary/30">
      {/* ── COMPACT ROW (always visible) ── */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 p-3 text-left"
      >
        {/* Rank */}
        <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-surface-hover">
          {rank <= 3 && (
            <div className="absolute left-1 top-1 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">
              {rank}
            </div>
          )}
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        {/* Name + price row */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] text-muted">{product.brand}</p>
              <h3 className="truncate text-sm font-semibold">{product.name}</h3>
            </div>
            <div className="flex flex-shrink-0 flex-col items-end">
              <p className="text-sm font-bold text-primary">{formatPrice(product.bestPrice)}</p>
              {priceDiff && (
                <p className="text-[10px] font-medium text-success">-{priceDiff.diffPercent}% en {cheapestPlatform.name}</p>
              )}
            </div>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[10px] text-secondary">&#9733;</span>
            <span className="text-[10px] text-muted">{product.rating} ({product.reviewCount})</span>
            <span className="text-[10px] text-muted">&middot;</span>
            <span className="text-[10px] text-muted">{product.platforms.length} tiendas</span>
            {product.originalPrice && (
              <>
                <span className="text-[10px] text-muted">&middot;</span>
                <span className="text-[10px] text-danger line-through">{formatPrice(product.originalPrice)}</span>
              </>
            )}
          </div>
        </div>

        {/* Chevron */}
        <svg
          className={`h-4 w-4 flex-shrink-0 text-muted transition-transform ${expanded ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* ── EXPANDED DETAIL (on click) ── */}
      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-3">
          {/* Description */}
          <p className="text-xs leading-relaxed text-muted">{product.description}</p>

          {/* Scores */}
          <div className="mt-2 flex flex-wrap gap-1">
            <ScoreBadge label="&#9733;" value={`${product.rating} (${product.reviewCount})`} color="bg-primary/10 text-primary" />
            <ScoreBadge label="Durabilidad" value={product.durability} color={`bg-surface-hover ${durColors[product.durability]}`} />
            <ScoreBadge label="Sobrepago" value={product.overpayRisk} color={`bg-surface-hover ${riskColors[product.overpayRisk]}`} />
          </div>

          {/* Pros/Cons */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              {product.pros.slice(0, 2).map((pro, i) => (
                <p key={i} className="flex items-start gap-1 text-[10px] text-success">
                  <span className="mt-0.5">+</span>
                  <span className="text-foreground/80">{pro}</span>
                </p>
              ))}
            </div>
            <div>
              {product.cons.slice(0, 2).map((con, i) => (
                <p key={i} className="flex items-start gap-1 text-[10px] text-danger">
                  <span className="mt-0.5">-</span>
                  <span className="text-foreground/80">{con}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Store prices comparison */}
          <div className="mt-3 rounded-lg border border-border/50 bg-background p-2.5">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[10px] font-medium text-muted">Precios por tienda</span>
              {priceDiff && (
                <span className="rounded bg-success/10 px-1.5 py-0.5 text-[10px] font-semibold text-success">
                  Ahorrás {formatPrice(priceDiff.diff)} ({priceDiff.diffPercent}%) en {priceDiff.cheapest.name}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              {[...product.platforms]
                .sort((a, b) => a.price - b.price)
                .map((p, i) => {
                  const isCheapest = i === 0 && product.platforms.length > 1;
                  return (
                    <a
                      key={p.name}
                      href={p.url}
                      className={`flex items-center justify-between rounded-md border px-2.5 py-1.5 text-xs transition-colors ${
                        isCheapest
                          ? "border-success/30 bg-success/5 hover:border-success/50"
                          : "border-border/50 hover:border-primary/30"
                      } ${!p.stock ? "opacity-50" : ""}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${isCheapest ? "text-success" : ""}`}>{p.name}</span>
                        {isCheapest && <span className="rounded bg-success/20 px-1 py-0.5 text-[9px] font-bold text-success">MEJOR PRECIO</span>}
                        {!p.stock && <span className="rounded bg-danger/20 px-1 py-0.5 text-[9px] font-bold text-danger">SIN STOCK</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-muted">{p.shipping === "Gratis" ? "Envío gratis" : `Envío ${p.shipping}`}</span>
                        <span className={`font-bold ${isCheapest ? "text-success" : ""}`}>{formatPrice(p.price)}</span>
                      </div>
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
