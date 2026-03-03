"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "hereai-price-alerts";

interface PriceAlert {
  productId: string;
  targetPrice: number;
}

function readStorage(): PriceAlert[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function usePriceAlerts() {
  const [alerts, setAlerts] = useState<PriceAlert[]>(readStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  }, [alerts]);

  const toggle = useCallback((productId: string, targetPrice: number) => {
    setAlerts((prev) => {
      const exists = prev.find((a) => a.productId === productId);
      if (exists) return prev.filter((a) => a.productId !== productId);
      return [...prev, { productId, targetPrice }];
    });
  }, []);

  const getAlert = useCallback(
    (productId: string) => alerts.find((a) => a.productId === productId),
    [alerts]
  );

  const hasAlert = useCallback(
    (productId: string) => alerts.some((a) => a.productId === productId),
    [alerts]
  );

  return { alerts, toggle, getAlert, hasAlert, count: alerts.length };
}
