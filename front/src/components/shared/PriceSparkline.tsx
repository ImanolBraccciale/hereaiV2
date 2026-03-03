"use client";

import { formatPrice } from "@/data/mock";

interface PriceSparklineProps {
  data: number[];
  currentPrice: number;
  width?: number;
  height?: number;
  showLabels?: boolean;
}

export default function PriceSparkline({
  data,
  currentPrice,
  width = 200,
  height = 50,
  showLabels = false,
}: PriceSparklineProps) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const avg = data.reduce((a, b) => a + b, 0) / data.length;
  const range = max - min || 1;

  const padY = 4;
  const effectiveH = height - padY * 2;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = padY + effectiveH - ((val - min) / range) * effectiveH;
    return { x, y };
  });

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaD = `${pathD} L ${width} ${height} L 0 ${height} Z`;

  const isBelow = currentPrice <= avg;
  const lineColor = isBelow ? "#16a34a" : "#dc2626";
  const gradientId = `sparkGrad-${Math.random().toString(36).slice(2, 6)}`;

  const lastPoint = points[points.length - 1];

  return (
    <div className="flex flex-col gap-1">
      <svg width={width} height={height} className="overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity={0.2} />
            <stop offset="100%" stopColor={lineColor} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {/* Area fill */}
        <path d={areaD} fill={`url(#${gradientId})`} />

        {/* Line */}
        <path d={pathD} fill="none" stroke={lineColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />

        {/* Current price dot */}
        <circle cx={lastPoint.x} cy={lastPoint.y} r={3} fill={lineColor} stroke="white" strokeWidth={1.5}>
          <animate attributeName="r" values="3;4;3" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>

      {showLabels && (
        <div className="flex justify-between text-[9px] text-muted">
          <span>Min: {formatPrice(min)}</span>
          <span>Max: {formatPrice(max)}</span>
        </div>
      )}
    </div>
  );
}
