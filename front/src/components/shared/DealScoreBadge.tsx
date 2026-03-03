"use client";

interface DealScoreBadgeProps {
  score: "bueno" | "promedio" | "caro";
  size?: "sm" | "md";
}

const config = {
  bueno: { label: "Buen precio", bg: "bg-success/10", text: "text-success", border: "border-success/20" },
  promedio: { label: "Precio promedio", bg: "bg-warning/10", text: "text-warning", border: "border-warning/20" },
  caro: { label: "Caro", bg: "bg-danger/10", text: "text-danger", border: "border-danger/20" },
};

export default function DealScoreBadge({ score, size = "sm" }: DealScoreBadgeProps) {
  const c = config[score];
  const sizeClasses = size === "md" ? "px-2.5 py-1 text-xs" : "px-1.5 py-0.5 text-[10px]";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border font-semibold ${c.bg} ${c.text} ${c.border} ${sizeClasses}`}>
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${score === "bueno" ? "bg-success" : score === "promedio" ? "bg-warning" : "bg-danger"}`} />
      {c.label}
    </span>
  );
}
