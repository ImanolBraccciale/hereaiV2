"use client";

import { useState, useEffect } from "react";
import { mockFlashDeals, type FlashDeal } from "@/data/mock";

export function useFlashDeals() {
  const [deals, setDeals] = useState<FlashDeal[]>(mockFlashDeals);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setDeals((prev) =>
        prev
          .filter((d) => new Date(d.endsAt).getTime() > Date.now())
          .map((d) => ({
            ...d,
            claimedPercent: Math.min(99, d.claimedPercent + Math.floor(Math.random() * 3)),
          }))
      );
      setLastUpdated(new Date());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  return { deals, lastUpdated };
}
