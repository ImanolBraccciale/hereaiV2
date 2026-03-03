"use client";

import { useState, useEffect, useCallback } from "react";
import { mockStoreTrends, mockTrendingProducts, type StoreTrend, type TrendingProduct } from "@/data/mock";

function jitter(value: number, percent: number): number {
  const delta = value * (percent / 100);
  return Math.round(value + (Math.random() * 2 - 1) * delta);
}

export function useRealTimeTrends() {
  const [trends, setTrends] = useState<StoreTrend[]>(mockStoreTrends);
  const [trendingProducts, setTrendingProducts] = useState<TrendingProduct[]>(mockTrendingProducts);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const refresh = useCallback(() => {
    setTrends((prev) =>
      prev.map((t) => ({
        ...t,
        searches: jitter(t.searches, 8),
        percentage: Math.max(0, jitter(t.percentage, 15)),
      }))
    );
    setTrendingProducts((prev) =>
      prev.map((tp) => ({
        ...tp,
        viewsToday: jitter(tp.viewsToday, 10),
        demandDelta: parseFloat((tp.demandDelta + (Math.random() * 2 - 1) * 1.5).toFixed(1)),
      }))
    );
    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    const id = setInterval(refresh, 60000);
    return () => clearInterval(id);
  }, [refresh]);

  return { trends, trendingProducts, lastUpdated, refresh };
}
