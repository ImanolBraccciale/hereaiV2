"use client";

import { useState } from "react";
import { categories } from "@/data/mock";

export interface ExploreFilters {
  category: string | null;
  priceMin: number | null;
  priceMax: number | null;
  brands: string[];
  minRating: number | null;
}

interface FilterSidebarProps {
  filters: ExploreFilters;
  onChange: (filters: ExploreFilters) => void;
  availableBrands: string[];
  mobile?: boolean;
  onClose?: () => void;
}

const pricePresets = [
  { label: "Hasta $100K", min: 0, max: 100000 },
  { label: "$100K - $300K", min: 100000, max: 300000 },
  { label: "$300K - $1M", min: 300000, max: 1000000 },
  { label: "Más de $1M", min: 1000000, max: null },
];

export default function FilterSidebar({ filters, onChange, availableBrands, mobile, onClose }: FilterSidebarProps) {
  const [open, setOpen] = useState(!mobile);

  function update(partial: Partial<ExploreFilters>) {
    onChange({ ...filters, ...partial });
  }

  function toggleBrand(brand: string) {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    update({ brands: next });
  }

  function clearAll() {
    onChange({ category: null, priceMin: null, priceMax: null, brands: [], minRating: null });
  }

  const hasFilters = filters.category || filters.priceMin !== null || filters.brands.length > 0 || filters.minRating !== null;

  const content = (
    <div className="space-y-5">
      {/* Categories */}
      <div>
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Categoría</h4>
        <div className="space-y-1">
          <button
            onClick={() => update({ category: null })}
            className={`block w-full rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${!filters.category ? "bg-primary/10 font-semibold text-primary" : "text-foreground hover:bg-surface"}`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => update({ category: cat.name })}
              className={`block w-full rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${filters.category === cat.name ? "bg-primary/10 font-semibold text-primary" : "text-foreground hover:bg-surface"}`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Precio</h4>
        <div className="space-y-1">
          {pricePresets.map((p) => {
            const active = filters.priceMin === p.min && filters.priceMax === p.max;
            return (
              <button
                key={p.label}
                onClick={() => update(active ? { priceMin: null, priceMax: null } : { priceMin: p.min, priceMax: p.max })}
                className={`block w-full rounded-lg px-3 py-1.5 text-left text-xs transition-colors ${active ? "bg-primary/10 font-semibold text-primary" : "text-foreground hover:bg-surface"}`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Marca</h4>
        <div className="space-y-1">
          {availableBrands.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs transition-colors hover:bg-surface">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-3.5 w-3.5 rounded border-border accent-primary"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Puntuación mínima</h4>
        <div className="flex gap-1">
          {[4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => update({ minRating: filters.minRating === r ? null : r })}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${filters.minRating === r ? "bg-primary text-white" : "border border-border text-muted hover:border-primary/40"}`}
            >
              {r}+ ★
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button onClick={clearAll} className="text-xs font-medium text-primary hover:underline">
          Limpiar filtros
        </button>
      )}
    </div>
  );

  if (mobile) {
    return (
      <div className="fixed inset-0 z-50 flex items-end">
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />
        <div className="relative z-10 max-h-[80vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 animate-slideUp">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold">Filtros</h3>
            <button onClick={onClose} className="text-xs text-primary font-medium">Cerrar</button>
          </div>
          {content}
        </div>
      </div>
    );
  }

  return (
    <aside className="hidden w-56 flex-shrink-0 lg:block">
      <div className="sticky top-20 rounded-xl border border-border bg-white p-4">
        <h3 className="mb-3 text-sm font-bold">Filtros</h3>
        {content}
      </div>
    </aside>
  );
}
