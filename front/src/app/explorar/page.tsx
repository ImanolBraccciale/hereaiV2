"use client";

import { useState, useMemo } from "react";
import Header from "@/components/shared/Header";
import ProductModal from "@/components/chat/ProductModal";
import ProductGrid from "@/components/explore/ProductGrid";
import FilterSidebar, { ExploreFilters } from "@/components/explore/FilterSidebar";
import SortDropdown, { SortOption } from "@/components/explore/SortDropdown";
import SimilarButCheaper from "@/components/explore/SimilarButCheaper";
import MobileBottomNav from "@/components/shared/MobileBottomNav";
import { useWishlist } from "@/hooks/useWishlist";
import { useCompareList } from "@/hooks/useCompareList";
import { mockProducts, categories, type Product } from "@/data/mock";

const categoryTabs = ["Todos", ...categories.map((c) => c.name)];

export default function ExplorarPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState("Todos");
  const [sort, setSort] = useState<SortOption>("relevancia");
  const [filters, setFilters] = useState<ExploreFilters>({
    category: null,
    priceMin: null,
    priceMax: null,
    brands: [],
    minRating: null,
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const wishlist = useWishlist();
  const compareList = useCompareList();

  // Sync tab with category filter
  function handleTabChange(tab: string) {
    setActiveTab(tab);
    setFilters((prev) => ({ ...prev, category: tab === "Todos" ? null : tab }));
  }

  // Available brands for the current filtered set
  const availableBrands = useMemo(() => {
    const catProducts = activeTab === "Todos" ? mockProducts : mockProducts.filter((p) => p.category === activeTab);
    return [...new Set(catProducts.map((p) => p.brand))].sort();
  }, [activeTab]);

  // Filter + sort products
  const displayProducts = useMemo(() => {
    let result = [...mockProducts];

    // Category (from tab or sidebar)
    const cat = filters.category || (activeTab !== "Todos" ? activeTab : null);
    if (cat) result = result.filter((p) => p.category === cat);

    // Price
    if (filters.priceMin !== null) result = result.filter((p) => p.bestPrice >= filters.priceMin!);
    if (filters.priceMax !== null) result = result.filter((p) => p.bestPrice <= filters.priceMax!);

    // Brands
    if (filters.brands.length > 0) result = result.filter((p) => filters.brands.includes(p.brand));

    // Rating
    if (filters.minRating !== null) result = result.filter((p) => p.rating >= filters.minRating!);

    // Sort
    switch (sort) {
      case "precio-asc": result.sort((a, b) => a.bestPrice - b.bestPrice); break;
      case "precio-desc": result.sort((a, b) => b.bestPrice - a.bestPrice); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "ventas": result.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0)); break;
      default: result.sort((a, b) => b.demandScore - a.demandScore);
    }

    return result;
  }, [activeTab, filters, sort]);

  // "Similar but cheaper" - find products in same category but cheaper than median
  const cheaperAlternatives = useMemo(() => {
    if (displayProducts.length < 3) return [];
    const median = displayProducts[Math.floor(displayProducts.length / 2)]?.bestPrice || 0;
    return displayProducts
      .filter((p) => p.bestPrice < median * 0.7 && p.rating >= 4.0)
      .slice(0, 6);
  }, [displayProducts]);

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <Header />

      <main className="mx-auto w-full max-w-6xl pt-14">
        {/* Category tabs */}
        <div className="border-b border-border bg-white">
          <div className="flex gap-0 overflow-x-auto px-4" style={{ scrollbarWidth: "none" }}>
            {categoryTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`flex-shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-6 px-4 py-5">
          {/* Sidebar filters (desktop) */}
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            availableBrands={availableBrands}
          />

          {/* Main content */}
          <div className="min-w-0 flex-1">
            {/* Toolbar */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p className="text-sm text-muted">
                  {displayProducts.length} producto{displayProducts.length !== 1 ? "s" : ""}
                </p>
                {/* Mobile filter button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-foreground lg:hidden"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                  </svg>
                  Filtros
                </button>
              </div>
              <SortDropdown value={sort} onChange={setSort} />
            </div>

            {/* Product grid */}
            <ProductGrid
              products={displayProducts}
              onClickProduct={setSelectedProduct}
              isWishlisted={wishlist.isWishlisted}
              onToggleWishlist={wishlist.toggle}
              isComparing={compareList.isInList}
              onToggleCompare={compareList.toggle}
              compareFull={compareList.isFull}
            />

            {/* Similar but cheaper */}
            <SimilarButCheaper
              products={cheaperAlternatives}
              onClickProduct={setSelectedProduct}
            />
          </div>
        </div>
      </main>

      {/* Mobile filter sidebar */}
      {showMobileFilters && (
        <FilterSidebar
          filters={filters}
          onChange={setFilters}
          availableBrands={availableBrands}
          mobile
          onClose={() => setShowMobileFilters(false)}
        />
      )}

      {/* Mobile Bottom Nav */}
      <MobileBottomNav
        compareCount={compareList.count}
        wishlistCount={wishlist.count}
      />

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
