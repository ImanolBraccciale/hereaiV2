"use client";

import { useEffect, useState } from "react";
import { mockUsers, mockComparisons, getProductById, formatPrice } from "@/data/mock";

type Tab = "perfil" | "deseados" | "comparativas";

const user = mockUsers.imanol1234;

/* Platform account mock data */
const platformAccounts = [
  {
    name: "MercadoLibre" as const,
    connected: true,
    username: "imanol_ok",
    purchases: 34,
    reputation: "Verde",
    color: "bg-store-ml/10 border-store-ml/30",
    iconBg: "#FFE600",
  },
  {
    name: "Tienda Nube" as const,
    connected: true,
    username: "imanol.store",
    purchases: 12,
    reputation: "Premium",
    color: "bg-store-tn/10 border-store-tn/30",
    iconBg: "#5B2FCC",
  },
  {
    name: "Shopify" as const,
    connected: false,
    username: null,
    purchases: 0,
    reputation: null,
    color: "bg-store-sh/10 border-store-sh/30",
    iconBg: "#96BF48",
  },
];

function PlatformIcon({ name }: { name: "MercadoLibre" | "Tienda Nube" | "Shopify" }) {
  if (name === "MercadoLibre")
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#FFE600" />
        <path d="M6.5 14.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" stroke="#2D3277" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M8 11c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#2D3277" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </svg>
    );
  if (name === "Tienda Nube")
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#5B2FCC" />
        <path d="M7 14c1-2 2.5-3 5-3s4 1 5 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M8.5 12c.8-1.5 1.8-2.5 3.5-2.5s2.7 1 3.5 2.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
      </svg>
    );
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
      <path d="M15.5 3.5L14 4l-.5 1.5-2-.5S10 5 9.5 7L7 7.5l5.5 13L18 7.5l-2.5-.5V3.5z" fill="#96BF48" stroke="#6B8E23" strokeWidth="0.5" />
      <path d="M13.5 8.5l-1 4 3-1" fill="white" opacity="0.4" />
    </svg>
  );
}

export default function ProfileModal({
  onClose,
  onLogout,
  initialTab = "perfil",
}: {
  onClose: () => void;
  onLogout: () => void;
  initialTab?: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);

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
    { key: "perfil", label: "Perfil" },
    { key: "deseados", label: "Deseados" },
    { key: "comparativas", label: "Comparativas" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 mx-4 flex max-h-[calc(100dvh-80px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeInUp">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-surface-hover"
        >
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header del perfil */}
        <div className="border-b border-border px-6 pb-4 pt-6">
          <div className="flex items-center gap-4">
            <img src={user.avatar} alt={user.displayName} className="h-14 w-14 rounded-full shadow-sm" />
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-foreground">{user.displayName}</h2>
              <p className="text-xs text-muted">@{user.username} · Miembro desde {user.memberSince}</p>
              <div className="mt-1.5 flex gap-3 text-xs">
                <span className="text-foreground"><b>{user.stats.reviews}</b> <span className="text-muted">reviews</span></span>
                <span className="text-foreground"><b>{user.stats.favorites}</b> <span className="text-muted">favoritos</span></span>
                <span className="text-foreground"><b>{user.stats.comparisons}</b> <span className="text-muted">comparativas</span></span>
              </div>
            </div>
          </div>

          {/* Tabs */}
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

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {tab === "perfil" && <TabPerfil />}
          {tab === "deseados" && <TabDeseados />}
          {tab === "comparativas" && <TabComparativas />}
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

/* ── Tab: Perfil ── */
function TabPerfil() {
  return (
    <div className="space-y-5 p-6">
      {/* Bio */}
      <div>
        <p className="text-sm leading-relaxed text-foreground/80">{user.bio}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {user.interests.map((i) => (
            <span key={i} className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              {i}
            </span>
          ))}
        </div>
      </div>

      {/* AI Summary */}
      <div className="rounded-xl border border-primary/10 bg-primary/[0.03] p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
            <span className="text-[10px] font-bold text-primary">H</span>
          </div>
          <span className="text-xs font-semibold text-primary">Análisis de perfil por HereAI</span>
        </div>
        <p className="text-xs leading-relaxed text-foreground/75">{user.aiProfileSummary}</p>
      </div>

      {/* Plataformas conectadas */}
      <div>
        <h3 className="mb-3 text-sm font-bold text-foreground">Plataformas conectadas</h3>
        <div className="space-y-2">
          {platformAccounts.map((p) => (
            <div key={p.name} className={`flex items-center justify-between rounded-xl border px-4 py-3 ${p.color}`}>
              <div className="flex items-center gap-3">
                <PlatformIcon name={p.name} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{p.name}</p>
                  {p.connected ? (
                    <p className="text-[11px] text-muted">@{p.username} · {p.purchases} compras · {p.reputation}</p>
                  ) : (
                    <p className="text-[11px] text-muted">No conectada</p>
                  )}
                </div>
              </div>
              {p.connected ? (
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold text-success">Conectada</span>
              ) : (
                <button className="rounded-lg bg-foreground/5 px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-foreground/10">
                  Conectar
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Tab: Deseados ── */
function TabDeseados() {
  return (
    <div className="p-6">
      <p className="mb-3 text-xs text-muted">{user.favorites.length} productos guardados</p>
      <div className="space-y-2">
        {user.favorites.map((fav) => (
          <div key={fav.id} className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-surface/60">
            <img src={fav.image} alt={fav.name} className="h-12 w-12 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{fav.name}</p>
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <span>{fav.brand}</span>
                <span>·</span>
                <span>{fav.category}</span>
                <span>·</span>
                <span className="text-secondary">{fav.rating}</span>
              </div>
            </div>
            <span className="text-sm font-bold text-foreground">{formatPrice(fav.price)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Tab: Comparativas ── */
function TabComparativas() {
  return (
    <div className="p-6">
      <p className="mb-3 text-xs text-muted">{mockComparisons.length} comparativas realizadas</p>
      <div className="space-y-2.5">
        {mockComparisons.map((comp) => {
          const products = comp.products.map(getProductById).filter(Boolean);
          const winner = getProductById(comp.winner);
          return (
            <div key={comp.id} className="rounded-xl border border-border p-4 transition-colors hover:bg-surface/60">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold text-foreground leading-tight">{comp.title}</h4>
                <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-[10px] text-muted">
                  {comp.views.toLocaleString()} vistas
                </span>
              </div>
              <p className="mt-1 text-xs text-muted leading-relaxed">{comp.description}</p>

              {/* Product thumbnails */}
              <div className="mt-3 flex items-center gap-2">
                {products.map((p) =>
                  p ? (
                    <div key={p.id} className="flex items-center gap-1.5">
                      <img src={p.image} alt={p.name} className="h-8 w-8 rounded-md object-cover" />
                      <span className="text-[11px] font-medium text-foreground/70">{formatPrice(p.bestPrice)}</span>
                    </div>
                  ) : null
                )}
              </div>

              {/* Winner */}
              {winner && (
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="rounded bg-success/10 px-1.5 py-0.5 text-[10px] font-bold text-success">GANADOR</span>
                  <span className="text-xs font-medium text-foreground">{winner.name}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
