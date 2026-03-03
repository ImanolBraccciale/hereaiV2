"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "hereai-compare";
const MAX_ITEMS = 4;

function readStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function useCompareList() {
  const [ids, setIds] = useState<string[]>(readStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const add = useCallback((productId: string) => {
    setIds((prev) => {
      if (prev.includes(productId) || prev.length >= MAX_ITEMS) return prev;
      return [...prev, productId];
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const toggle = useCallback((productId: string) => {
    setIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : prev.length >= MAX_ITEMS
          ? prev
          : [...prev, productId]
    );
  }, []);

  const isInList = useCallback(
    (productId: string) => ids.includes(productId),
    [ids]
  );

  const isFull = ids.length >= MAX_ITEMS;

  return { ids, add, remove, toggle, isInList, isFull, count: ids.length };
}
