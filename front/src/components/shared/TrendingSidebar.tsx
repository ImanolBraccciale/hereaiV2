"use client";

import { useState } from "react";
import { useRealTimeTrends } from "@/hooks/useRealTimeTrends";
import { formatPrice } from "@/data/mock";
import StoreBadge from "./StoreBadge";

interface TrendingSidebarProps {
  onSearchClick: (query: string) => void;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "ahora";
  const minutes = Math.floor(seconds / 60);
  return `hace ${minutes}m`;
}

export default function TrendingSidebar({ onSearchClick }: TrendingSidebarProps) {
  const { trends, trendingProducts, lastUpdated } = useRealTimeTrends();
  const [tab, setTab] = useState<"searches" | "products">("searches");

  return (
    <div className="sticky top-14 flex h-[calc(100dvh-3.5rem)] flex-col border-r border-border bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold">Lo que la gente pregunta</h2>
          <span className="live-pulse-dot h-2 w-2 rounded-full bg-success" />
        </div>
        <span className="text-[10px] text-muted">
          {timeAgo(lastUpdated)}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setTab("searches")}
          className={`flex-1 py-2 text-xs font-medium transition-colors ${
            tab === "searches" ? "border-b-2 border-primary text-primary" : "text-muted hover:text-foreground"
          }`}
        >
          Preguntas
        </button>
        <button
          onClick={() => setTab("products")}
          className={`flex-1 py-2 text-xs font-medium transition-colors ${
            tab === "products" ? "border-b-2 border-primary text-primary" : "text-muted hover:text-foreground"
          }`}
        >
          Productos
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {tab === "searches" ? (
          <div className="flex flex-col gap-1.5">
            {trends.map((t) => {
              const arrow = t.trend === "up" ? "\u2191" : t.trend === "down" ? "\u2193" : "\u2192";
              const color = t.trend === "up" ? "text-success" : t.trend === "down" ? "text-danger" : "text-muted";
              return (
                <button
                  key={t.query}
                  onClick={() => onSearchClick(t.query)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-left transition-colors hover:bg-surface"
                >
                  <StoreBadge store={t.platform} />
                  <span className="min-w-0 flex-1 truncate text-xs">{t.query}</span>
                  <div className="flex flex-shrink-0 items-center gap-1.5">
                    <span className="text-[10px] text-muted">{t.searches.toLocaleString()}</span>
                    <span className={`text-[10px] font-semibold ${color}`}>
                      {arrow} {t.percentage}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {trendingProducts.map((tp) => {
              const deltaColor = tp.demandDelta >= 0 ? "text-success" : "text-danger";
              const deltaSign = tp.demandDelta >= 0 ? "+" : "";
              return (
                <div
                  key={tp.id}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-surface"
                >
                  <img
                    src={tp.image}
                    alt={tp.name}
                    className="h-8 w-8 flex-shrink-0 rounded object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">{tp.name}</p>
                    <div className="flex items-center gap-1.5">
                      <StoreBadge store={tp.platform} />
                      <span className="text-[10px] text-muted">{formatPrice(tp.price)}</span>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 flex-col items-end">
                    <span className={`text-[10px] font-bold ${deltaColor}`}>
                      {deltaSign}{tp.demandDelta}%
                    </span>
                    <span className="text-[9px] text-muted">{tp.viewsToday.toLocaleString()} views</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
