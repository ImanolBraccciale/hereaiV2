"use client";

import { formatPrice } from "@/data/mock";

interface PriceAlertButtonProps {
  productId: string;
  currentPrice: number;
  hasAlert: boolean;
  alertPrice?: number;
  onToggle: (productId: string, targetPrice: number) => void;
}

export default function PriceAlertButton({
  productId,
  currentPrice,
  hasAlert,
  alertPrice,
  onToggle,
}: PriceAlertButtonProps) {
  const targetPrice = Math.round(currentPrice * 0.9);

  return (
    <button
      onClick={() => onToggle(productId, targetPrice)}
      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
        hasAlert
          ? "border-primary/30 bg-primary/5 text-primary"
          : "border-border bg-white text-muted hover:border-primary/30 hover:text-primary"
      }`}
    >
      <svg
        className={`h-4 w-4 ${hasAlert ? "text-primary" : "text-muted"}`}
        fill={hasAlert ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
      {hasAlert ? (
        <span>Alerta activa: {formatPrice(alertPrice || targetPrice)}</span>
      ) : (
        <span>Avisame cuando baje</span>
      )}
    </button>
  );
}
