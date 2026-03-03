"use client";

import { CategoryInfo, mockProducts } from "@/data/mock";

interface CategoryTileProps {
  category: CategoryInfo;
  onClick: () => void;
}

export default function CategoryTile({ category, onClick }: CategoryTileProps) {
  const firstProduct = mockProducts.find((p) => p.category === category.name);
  const image = firstProduct?.image;

  return (
    <button
      onClick={onClick}
      className="group relative flex h-28 flex-col justify-end overflow-hidden rounded-xl sm:h-32"
    >
      {/* Background image */}
      {image ? (
        <img
          src={image}
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform group-hover:scale-110"
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${category.color}`} />
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-3">
        <p className="text-sm font-bold text-white">{category.name}</p>
        <p className="text-[10px] text-white/70">{category.productCount} productos</p>
      </div>
    </button>
  );
}
