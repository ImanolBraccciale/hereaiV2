"use client";

import { Product, formatPrice } from "@/data/mock";

interface SimilarButCheaperProps {
  products: Product[];
  onClickProduct: (product: Product) => void;
}

export default function SimilarButCheaper({ products, onClickProduct }: SimilarButCheaperProps) {
  if (products.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl border border-success/20 bg-success/[0.03] p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-success">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
        </svg>
        Similar pero más barato
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {products.map((p) => (
          <button
            key={p.id}
            onClick={() => onClickProduct(p)}
            className="flex w-44 flex-shrink-0 flex-col rounded-lg border border-border bg-white p-3 text-left transition-all hover:border-success/40 hover:shadow-sm"
          >
            <img src={p.image} alt={p.name} className="h-28 w-full rounded-md object-cover" />
            <p className="mt-2 text-[10px] text-muted">{p.brand}</p>
            <p className="text-xs font-semibold leading-tight line-clamp-2">{p.name}</p>
            <p className="mt-1 text-sm font-bold text-success">{formatPrice(p.bestPrice)}</p>
            {p.installmentsShort && (
              <p className="text-[10px] text-success">{p.installmentsShort}</p>
            )}
            <div className="mt-1 flex items-center gap-1">
              <svg className="h-3 w-3 text-secondary" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-[10px]">{p.rating}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
