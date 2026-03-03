"use client";

import { Comparison, getProductById, formatPrice } from "@/data/mock";

export default function ComparisonCard({ comparison, onClick }: { comparison: Comparison; onClick?: () => void }) {
  const products = comparison.products.map(getProductById).filter(Boolean);
  const winner = getProductById(comparison.winner);

  return (
    <button
      onClick={onClick}
      className="w-full overflow-hidden rounded-xl border border-border bg-surface text-left transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] font-medium text-primary">{comparison.category}</p>
            <h3 className="text-sm font-semibold leading-tight">{comparison.title}</h3>
            <p className="mt-0.5 text-xs text-muted">{comparison.description}</p>
          </div>
          <span className="flex-shrink-0 rounded-md bg-surface-hover px-2 py-1 text-[10px] text-muted">
            {comparison.views.toLocaleString()} vistas
          </span>
        </div>

        {/* Product thumbnails */}
        <div className="mt-3 flex gap-2">
          {products.map((product) => {
            if (!product) return null;
            const isWinner = product.id === comparison.winner;
            return (
              <div
                key={product.id}
                className={`flex flex-1 items-center gap-2 rounded-lg border p-2 ${
                  isWinner ? "border-success/40 bg-success/5" : "border-border/50"
                }`}
              >
                <img src={product.image} alt={product.name} className="h-10 w-10 rounded object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-medium">{product.name}</p>
                  <p className="text-xs font-bold text-primary">{formatPrice(product.bestPrice)}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] text-secondary">&#9733;</span>
                    <span className="text-[9px] text-muted">{product.rating}</span>
                  </div>
                </div>
                {isWinner && (
                  <span className="ml-auto rounded bg-success/20 px-1 py-0.5 text-[8px] font-bold text-success">
                    GANA
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Winner reason */}
        {winner && (
          <div className="mt-2 rounded-lg bg-surface-hover p-2">
            <p className="text-[10px] text-muted">
              <span className="font-semibold text-success">Ganador: {winner.name}</span> — {comparison.reason}
            </p>
          </div>
        )}
      </div>
    </button>
  );
}
