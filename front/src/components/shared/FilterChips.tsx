"use client";

import { useState } from "react";

interface FilterChipsProps {
  onFilterChange: (filters: ActiveFilters) => void;
}

export interface ActiveFilters {
  priceRange: string | null;
  brand: string | null;
  use: string | null;
}

const priceRanges = [
  { label: "Sub-$100K", value: "0-100000" },
  { label: "$100K-$300K", value: "100000-300000" },
  { label: "$300K-$1M", value: "300000-1000000" },
  { label: "$1M+", value: "1000000-999999999" },
];

const brands = ["Samsung", "Apple", "Nike", "Sony", "Xiaomi", "Motorola"];

const uses = ["Para correr", "Para trabajar", "Gaming", "Fotografia"];

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
        active
          ? "border-primary bg-primary text-white shadow-sm"
          : "border-border bg-white text-muted hover:border-primary/40 hover:text-primary"
      }`}
    >
      {label}
    </button>
  );
}

export default function FilterChips({ onFilterChange }: FilterChipsProps) {
  const [filters, setFilters] = useState<ActiveFilters>({ priceRange: null, brand: null, use: null });

  const hasFilters = filters.priceRange || filters.brand || filters.use;

  function update(next: ActiveFilters) {
    setFilters(next);
    onFilterChange(next);
  }

  function toggleFilter(key: keyof ActiveFilters, value: string) {
    const next = { ...filters, [key]: filters[key] === value ? null : value };
    update(next);
  }

  function clearAll() {
    update({ priceRange: null, brand: null, use: null });
  }

  return (
    <div className="space-y-2">
      {/* Price range */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        <span className="flex-shrink-0 text-[10px] font-semibold uppercase tracking-wider text-muted">Precio</span>
        {priceRanges.map((r) => (
          <Chip key={r.value} label={r.label} active={filters.priceRange === r.value} onClick={() => toggleFilter("priceRange", r.value)} />
        ))}
      </div>

      {/* Brands */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        <span className="flex-shrink-0 text-[10px] font-semibold uppercase tracking-wider text-muted">Marca</span>
        {brands.map((b) => (
          <Chip key={b} label={b} active={filters.brand === b} onClick={() => toggleFilter("brand", b)} />
        ))}
      </div>

      {/* Use cases */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        <span className="flex-shrink-0 text-[10px] font-semibold uppercase tracking-wider text-muted">Uso</span>
        {uses.map((u) => (
          <Chip key={u} label={u} active={filters.use === u} onClick={() => toggleFilter("use", u)} />
        ))}
      </div>

      {hasFilters && (
        <button onClick={clearAll} className="text-xs font-medium text-primary hover:underline">
          Limpiar filtros
        </button>
      )}
    </div>
  );
}

// Helper to filter products by active filters
export function applyFilters(products: import("@/data/mock").Product[], filters: ActiveFilters) {
  let result = products;

  if (filters.priceRange) {
    const [min, max] = filters.priceRange.split("-").map(Number);
    result = result.filter((p) => p.bestPrice >= min && p.bestPrice <= max);
  }

  if (filters.brand) {
    result = result.filter((p) => p.brand === filters.brand);
  }

  if (filters.use) {
    const useMap: Record<string, string[]> = {
      "Para correr": ["running", "correr", "zapatilla", "Zapatillas"],
      "Para trabajar": ["notebook", "laptop", "Notebooks", "trabajo"],
      Gaming: ["gaming", "gamer", "rog", "Gaming"],
      Fotografia: ["camara", "foto", "200mp", "leica", "Celulares"],
    };
    const keywords = useMap[filters.use] || [];
    result = result.filter((p) =>
      keywords.some(
        (kw) =>
          p.tags.some((t) => t.toLowerCase().includes(kw.toLowerCase())) ||
          p.category === kw ||
          p.subcategory.toLowerCase().includes(kw.toLowerCase())
      )
    );
  }

  return result;
}
