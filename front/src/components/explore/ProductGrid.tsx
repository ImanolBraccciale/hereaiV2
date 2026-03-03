"use client";

import { useState } from "react";
import { Product } from "@/data/mock";
import ProductCardEnhanced from "@/components/shared/ProductCardEnhanced";

interface ProductGridProps {
  products: Product[];
  onClickProduct: (product: Product) => void;
  isWishlisted: (id: string) => boolean;
  onToggleWishlist: (id: string) => void;
  isComparing: (id: string) => boolean;
  onToggleCompare: (id: string) => void;
  compareFull: boolean;
}

const PAGE_SIZE = 12;

export default function ProductGrid({
  products,
  onClickProduct,
  isWishlisted,
  onToggleWishlist,
  isComparing,
  onToggleCompare,
  compareFull,
}: ProductGridProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visible = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  if (products.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-muted">No se encontraron productos con estos filtros.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((product) => (
          <ProductCardEnhanced
            key={product.id}
            product={product}
            onClickProduct={onClickProduct}
            isWishlisted={isWishlisted(product.id)}
            onToggleWishlist={onToggleWishlist}
            isComparing={isComparing(product.id)}
            onToggleCompare={onToggleCompare}
            compareFull={compareFull}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-xl border border-primary/30 bg-primary/5 px-6 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
          >
            Cargar más ({products.length - visibleCount} restantes)
          </button>
        </div>
      )}
    </div>
  );
}
