"use client";

import { useState } from "react";
import { PriceHistoryData, formatPrice, getPriceInsight } from "@/data/mock";

const PLATFORM_COLORS: Record<string, string> = {
  MercadoLibre: "#f59e0b",
  "Tienda Nube": "#2563eb",
  Shopify: "#16a34a",
};

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function formatDateLabel(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function formatCompactPrice(price: number): string {
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(1)}M`;
  if (price >= 1_000) return `$${(price / 1_000).toFixed(0)}K`;
  return `$${price}`;
}

export default function PriceHistoryChart({
  priceHistory,
  productName,
  currentBestPrice,
}: {
  priceHistory: PriceHistoryData;
  productName: string;
  currentBestPrice: number;
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const { history, stats } = priceHistory;
  const insight = getPriceInsight(stats, currentBestPrice);

  // Collect all platforms present in the data
  const platformSet = new Set<string>();
  history.forEach(point => point.prices.forEach(p => platformSet.add(p.platform)));
  const platforms = Array.from(platformSet);

  // Chart dimensions
  const W = 520, H = 220;
  const padL = 55, padR = 15, padT = 15, padB = 35;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  // Price range across all data
  let minPrice = Infinity, maxPrice = -Infinity;
  history.forEach(point => point.prices.forEach(p => {
    if (p.price < minPrice) minPrice = p.price;
    if (p.price > maxPrice) maxPrice = p.price;
  }));
  const priceRange = maxPrice - minPrice || 1;
  const pricePad = priceRange * 0.1;
  const yMin = minPrice - pricePad;
  const yMax = maxPrice + pricePad;

  const toX = (i: number) => padL + (i / (history.length - 1)) * chartW;
  const toY = (price: number) => padT + chartH - ((price - yMin) / (yMax - yMin)) * chartH;

  // Build paths per platform
  const pathsData = platforms.map(platform => {
    const points = history.map((point, i) => {
      const pp = point.prices.find(p => p.platform === platform);
      return pp ? { x: toX(i), y: toY(pp.price), price: pp.price } : null;
    }).filter(Boolean) as { x: number; y: number; price: number }[];

    const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPath = linePath
      + ` L${points[points.length - 1].x.toFixed(1)},${(padT + chartH).toFixed(1)}`
      + ` L${points[0].x.toFixed(1)},${(padT + chartH).toFixed(1)} Z`;

    return { platform, points, linePath, areaPath, color: PLATFORM_COLORS[platform] || "#888" };
  });

  // Y axis ticks (5 ticks)
  const yTicks: number[] = [];
  const tickStep = (yMax - yMin) / 4;
  for (let i = 0; i < 5; i++) yTicks.push(yMin + tickStep * i);

  // X axis labels (~5 evenly spaced)
  const xLabelCount = Math.min(5, history.length);
  const xLabelStep = Math.max(1, Math.floor((history.length - 1) / (xLabelCount - 1)));
  const xLabels: { i: number; label: string; x: number }[] = [];
  for (let j = 0; j < xLabelCount; j++) {
    const i = Math.min(j * xLabelStep, history.length - 1);
    xLabels.push({ i, label: formatDateLabel(history[i].date), x: toX(i) });
  }

  // All-time low Y position
  const allTimeLowY = toY(stats.allTimeLow);

  // Hover tooltip
  const hoverPoint = hoverIndex !== null ? history[hoverIndex] : null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted/70">{productName}</p>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        onMouseLeave={() => setHoverIndex(null)}
      >
        <defs>
          {pathsData.map(({ platform, color }) => (
            <linearGradient key={platform} id={`grad-${platform.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.18} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>

        {/* Grid lines */}
        {yTicks.map((tick, i) => {
          const y = toY(tick);
          return (
            <g key={i}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="var(--border)" strokeWidth={0.5} opacity={0.5} />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="9" fill="var(--muted)" opacity={0.7}>
                {formatCompactPrice(Math.round(tick))}
              </text>
            </g>
          );
        })}

        {/* X axis labels */}
        {xLabels.map(({ i, label, x }) => (
          <text key={i} x={x} y={H - 8} textAnchor="middle" fontSize="9" fill="var(--muted)" opacity={0.7}>
            {label}
          </text>
        ))}

        {/* All-time low dashed line */}
        {allTimeLowY >= padT && allTimeLowY <= padT + chartH && (
          <line
            x1={padL} y1={allTimeLowY} x2={W - padR} y2={allTimeLowY}
            stroke="#16a34a" strokeWidth={1} strokeDasharray="4 3" opacity={0.5}
          />
        )}

        {/* Area fills */}
        {pathsData.map(({ platform, areaPath }) => (
          <path key={`area-${platform}`} d={areaPath} fill={`url(#grad-${platform.replace(/\s/g, "")})`} />
        ))}

        {/* Line paths */}
        {pathsData.map(({ platform, linePath, color }, idx) => (
          <path
            key={`line-${platform}`}
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            className={`price-line${idx === 1 ? " price-line-delayed" : idx === 2 ? " price-line-delayed-2" : ""}`}
          />
        ))}

        {/* Data dots */}
        {pathsData.map(({ platform, points, color }) =>
          points.map((p, i) => (
            <circle
              key={`dot-${platform}-${i}`}
              cx={p.x} cy={p.y} r="2.5"
              fill={color} stroke="white" strokeWidth="1.2"
              className="price-dot"
              opacity={hoverIndex === i ? 1 : 0.6}
            />
          ))
        )}

        {/* Hover zones (invisible rects) */}
        {history.map((_, i) => {
          const x = toX(i);
          const halfGap = i === 0 || i === history.length - 1
            ? chartW / (history.length - 1) / 2
            : chartW / (history.length - 1) / 2;
          return (
            <rect
              key={`hover-${i}`}
              x={x - halfGap} y={padT} width={halfGap * 2} height={chartH}
              fill="transparent"
              onMouseEnter={() => setHoverIndex(i)}
            />
          );
        })}

        {/* Hover indicator line */}
        {hoverIndex !== null && (
          <line
            x1={toX(hoverIndex)} y1={padT} x2={toX(hoverIndex)} y2={padT + chartH}
            stroke="var(--foreground)" strokeWidth={0.8} opacity={0.2} strokeDasharray="3 2"
          />
        )}

        {/* Tooltip */}
        {hoverPoint && hoverIndex !== null && (() => {
          const tx = toX(hoverIndex);
          const tooltipW = 130;
          const tooltipH = 16 + hoverPoint.prices.length * 16 + 4;
          const flipX = tx + tooltipW + 10 > W;
          const ttx = flipX ? tx - tooltipW - 8 : tx + 8;
          const tty = padT + 4;
          return (
            <g>
              <rect x={ttx} y={tty} width={tooltipW} height={tooltipH} rx={6} fill="var(--foreground)" fillOpacity={0.92} />
              <text x={ttx + 8} y={tty + 13} fontSize="9" fontWeight="600" fill="white">
                {formatDateLabel(hoverPoint.date)}
              </text>
              {hoverPoint.prices.map((p, i) => (
                <g key={p.platform}>
                  <circle cx={ttx + 12} cy={tty + 26 + i * 16} r="3" fill={PLATFORM_COLORS[p.platform] || "#888"} />
                  <text x={ttx + 20} y={tty + 29 + i * 16} fontSize="8.5" fill="white" opacity={0.8}>
                    {p.platform}
                  </text>
                  <text x={ttx + tooltipW - 8} y={tty + 29 + i * 16} fontSize="9" fontWeight="700" fill="white" textAnchor="end">
                    {formatCompactPrice(p.price)}
                  </text>
                </g>
              ))}
            </g>
          );
        })()}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium">
        {platforms.map(platform => (
          <span key={platform} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: PLATFORM_COLORS[platform] || "#888" }}
            />
            <span className="text-foreground/70">{platform}</span>
          </span>
        ))}
        <span className="flex items-center gap-1.5 text-success/70">
          <span className="inline-block h-0 w-3 border-t border-dashed border-success" />
          <span>Mínimo histórico</span>
        </span>
      </div>

      {/* Insight badge */}
      <div className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold ${
        insight.type === "good"
          ? "bg-success/[0.08] text-success"
          : insight.type === "bad"
            ? "bg-danger/[0.08] text-danger"
            : "bg-muted/[0.08] text-muted"
      }`}>
        <svg className="h-3 w-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          {insight.type === "good" ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          ) : insight.type === "bad" ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
          )}
        </svg>
        {insight.label}
      </div>
    </div>
  );
}
