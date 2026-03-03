"use client";

import { STORE_COLORS, type StorePlatform } from "@/data/mock";

interface StoreBadgeProps {
  store: StorePlatform;
  size?: "xs" | "sm";
}

export default function StoreBadge({ store, size = "xs" }: StoreBadgeProps) {
  const { bg, text, abbr } = STORE_COLORS[store];
  const sizeClasses = size === "xs" ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[10px]";

  return (
    <span
      className={`inline-flex items-center rounded font-bold leading-none ${sizeClasses}`}
      style={{ backgroundColor: bg, color: text }}
    >
      {abbr}
    </span>
  );
}
