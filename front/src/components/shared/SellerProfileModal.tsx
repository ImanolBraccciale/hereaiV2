"use client";

import { useEffect, useState } from "react";
import { mockSellerMetrics, mockSellerProducts, mockOpportunities } from "@/data/mock";

type Tab = "resumen" | "plataformas" | "productos";

/* Mock data de cuentas de plataforma de la empresa */
const sellerAccounts = [
  {
    platform: "MercadoLibre" as const,
    storeName: "Nike Argentina Oficial",
    reputation: "MercadoLíder Platinum",
    sales: 12480,
    rating: 4.8,
    followers: 34200,
    products: 86,
    revenue: "$48.2M",
    topProduct: "Pegasus 41",
    color: "border-store-ml/30 bg-store-ml/5",
    badge: "bg-store-ml text-foreground",
  },
  {
    platform: "Tienda Nube" as const,
    storeName: "nikeargentina.mitiendanube.com",
    reputation: "Tienda Verificada",
    sales: 4320,
    rating: 4.7,
    followers: 8900,
    products: 62,
    revenue: "$18.6M",
    topProduct: "Air Max 90",
    color: "border-store-tn/30 bg-store-tn/5",
    badge: "bg-store-tn text-white",
  },
  {
    platform: "Shopify" as const,
    storeName: "nike-ar.myshopify.com",
    reputation: "Shopify Plus",
    sales: 2150,
    rating: 4.9,
    followers: 5400,
    products: 48,
    revenue: "$9.8M",
    topProduct: "Vomero 18",
    color: "border-store-sh/30 bg-store-sh/5",
    badge: "bg-store-sh text-white",
  },
];

function PlatformIcon({ name }: { name: string }) {
  if (name === "MercadoLibre")
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#FFE600" />
        <path d="M6.5 14.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" stroke="#2D3277" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M8 11c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#2D3277" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </svg>
    );
  if (name === "Tienda Nube")
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#5B2FCC" />
        <path d="M7 14c1-2 2.5-3 5-3s4 1 5 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M8.5 12c.8-1.5 1.8-2.5 3.5-2.5s2.7 1 3.5 2.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
      </svg>
    );
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path d="M15.5 3.5L14 4l-.5 1.5-2-.5S10 5 9.5 7L7 7.5l5.5 13L18 7.5l-2.5-.5V3.5z" fill="#96BF48" stroke="#6B8E23" strokeWidth="0.5" />
      <path d="M13.5 8.5l-1 4 3-1" fill="white" opacity="0.4" />
    </svg>
  );
}

export default function SellerProfileModal({
  onClose,
  onLogout,
}: {
  onClose: () => void;
  onLogout: () => void;
}) {
  const [tab, setTab] = useState<Tab>("resumen");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const tabs: { key: Tab; label: string }[] = [
    { key: "resumen", label: "Resumen" },
    { key: "plataformas", label: "Plataformas" },
    { key: "productos", label: "Productos" },
  ];

  const totalSales = sellerAccounts.reduce((s, a) => s + a.sales, 0);
  const totalProducts = sellerAccounts.reduce((s, a) => s + a.products, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn" onClick={onClose} />

      <div className="relative z-10 mx-4 flex max-h-[calc(100dvh-80px)] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeInUp">
        {/* Close */}
        <button onClick={onClose} className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-surface-hover">
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="border-b border-border px-6 pb-4 pt-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-foreground text-lg font-bold text-white shadow-sm">
              NK
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-foreground">Nike Argentina</h2>
              <p className="text-xs text-muted">Seller verificado · 3 plataformas conectadas</p>
              <div className="mt-1.5 flex gap-3 text-xs">
                <span className="text-foreground"><b>{totalSales.toLocaleString()}</b> <span className="text-muted">ventas</span></span>
                <span className="text-foreground"><b>{totalProducts}</b> <span className="text-muted">productos</span></span>
                <span className="text-foreground"><b>{mockSellerMetrics.winRate}%</b> <span className="text-muted">win rate</span></span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-1 rounded-lg bg-surface p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                  tab === t.key ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {tab === "resumen" && <TabResumen />}
          {tab === "plataformas" && <TabPlataformas />}
          {tab === "productos" && <TabProductos />}
        </div>

        {/* Footer */}
        <div className="border-t border-border px-6 py-3">
          <button
            onClick={() => { onLogout(); onClose(); }}
            className="w-full rounded-lg border border-danger/30 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger/5"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Tab: Resumen ── */
function TabResumen() {
  return (
    <div className="space-y-5 p-6">
      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-surface p-3 text-center">
          <p className="text-xl font-bold text-primary">{mockSellerMetrics.totalComparisons.toLocaleString()}</p>
          <p className="text-[10px] text-muted">Comparativas</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-3 text-center">
          <p className="text-xl font-bold text-success">{mockSellerMetrics.winRate}%</p>
          <p className="text-[10px] text-muted">Win Rate</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-3 text-center">
          <p className="text-xl font-bold text-secondary">{mockSellerMetrics.demandScoreAvg}</p>
          <p className="text-[10px] text-muted">Demand Score</p>
        </div>
      </div>

      {/* AI insight */}
      <div className="rounded-xl border border-primary/10 bg-primary/[0.03] p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
            <span className="text-[10px] font-bold text-primary">H</span>
          </div>
          <span className="text-xs font-semibold text-primary">Resumen HereAI - Marzo 2026</span>
        </div>
        <p className="text-xs leading-relaxed text-foreground/75">
          Nike Argentina domina running urbano con el Pegasus 41 como producto estrella (604 elecciones, 68% win rate).
          Tenés 3 oportunidades de categorías sin cubrir: Trail Running (Demand 8.7), Running Indoor y Trekking Urbano.
          El Demand Score promedio de 8.2 está muy por encima del mercado. Recomendación: lanzar producto trail gama media ($60K-$90K) para cubrir el gap más grande.
        </p>
      </div>

      {/* Opportunities preview */}
      <div>
        <h3 className="mb-3 text-sm font-bold text-foreground">Oportunidades detectadas</h3>
        <div className="space-y-2">
          {mockOpportunities.map((opp) => (
            <div key={opp.category} className="flex items-center justify-between rounded-lg border border-warning/20 bg-warning/5 px-4 py-2.5">
              <div>
                <p className="text-sm font-semibold text-foreground">{opp.category}</p>
                <p className="text-[11px] text-muted">{opp.searches} búsquedas/mes</p>
              </div>
              <div className="flex gap-1.5">
                <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">D {opp.demandScore}</span>
                <span className="rounded bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">S {opp.saturationScore}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Tab: Plataformas ── */
function TabPlataformas() {
  return (
    <div className="space-y-3 p-6">
      {sellerAccounts.map((acc) => (
        <div key={acc.platform} className={`rounded-xl border p-4 ${acc.color}`}>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <PlatformIcon name={acc.platform} />
              <div>
                <p className="text-sm font-bold text-foreground">{acc.platform}</p>
                <p className="text-[11px] text-muted">{acc.storeName}</p>
              </div>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${acc.badge}`}>
              {acc.reputation}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/60 p-2 text-center">
              <p className="text-sm font-bold text-foreground">{acc.sales.toLocaleString()}</p>
              <p className="text-[9px] text-muted">Ventas</p>
            </div>
            <div className="rounded-lg bg-white/60 p-2 text-center">
              <p className="text-sm font-bold text-foreground">{acc.revenue}</p>
              <p className="text-[9px] text-muted">Facturación</p>
            </div>
            <div className="rounded-lg bg-white/60 p-2 text-center">
              <p className="text-sm font-bold text-foreground">{acc.products}</p>
              <p className="text-[9px] text-muted">Productos</p>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
            <span>{acc.followers.toLocaleString()} seguidores · {acc.rating} rating</span>
            <span>Top: <b className="text-foreground">{acc.topProduct}</b></span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Tab: Productos ── */
function TabProductos() {
  return (
    <div className="p-6">
      <p className="mb-3 text-xs text-muted">{mockSellerProducts.length} productos principales</p>
      <div className="space-y-2">
        {mockSellerProducts.map((p) => {
          const winRate = Math.round((p.wins / p.comparisons) * 100);
          return (
            <div key={p.name} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-foreground">{p.name}</h4>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  winRate >= 60 ? "bg-success/10 text-success" : winRate >= 40 ? "bg-warning/10 text-warning" : "bg-danger/10 text-danger"
                }`}>
                  {winRate}% win rate
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                <div>
                  <p className="text-[10px] text-muted">Demand</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${(p.demand / 10) * 100}%` }} />
                    </div>
                    <span className="text-[11px] font-semibold text-foreground">{p.demand}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted">Margin</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                      <div className="h-full rounded-full bg-success" style={{ width: `${(p.margin / 10) * 100}%` }} />
                    </div>
                    <span className="text-[11px] font-semibold text-foreground">{p.margin}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted">Intent</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                      <div className="h-full rounded-full bg-secondary" style={{ width: `${(p.intent / 10) * 100}%` }} />
                    </div>
                    <span className="text-[11px] font-semibold text-foreground">{p.intent}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted">Saturación</p>
                  <span className={`mt-1 inline-block text-xs font-bold ${
                    p.saturation === "Alta" ? "text-danger" : p.saturation === "Media" ? "text-warning" : "text-success"
                  }`}>{p.saturation}</span>
                </div>
              </div>

              <p className="mt-2 text-[11px] text-muted">
                {p.wins} elecciones de {p.comparisons} comparativas
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
