"use client";

import { useState, useEffect } from "react";
import { Product, PhoneSpecs, formatPrice, getPriceDiff } from "@/data/mock";
import PriceHistoryChart from "./PriceHistoryChart";

/* ── Score Ring (animated circular progress) ── */
function ScoreRing({ score, color, delay = 0 }: { score: number; color: string; delay?: number }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 100 + delay);
    return () => clearTimeout(t);
  }, [delay]);

  const r = 28, circ = 2 * Math.PI * r;
  const offset = active ? circ - (score / 100) * circ : circ;

  return (
    <svg width="72" height="72" viewBox="0 0 72 72" className="flex-shrink-0">
      <circle cx="36" cy="36" r={r} fill="none" stroke="var(--border)" strokeWidth="3" />
      <circle
        cx="36" cy="36" r={r} fill="none"
        stroke={color} strokeWidth="4" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        transform="rotate(-90 36 36)"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)" }}
      />
      <text x="36" y="33" textAnchor="middle" dominantBaseline="central" fontSize="19" fontWeight="800" fill={color}>
        {score}
      </text>
      <text x="36" y="50" textAnchor="middle" fontSize="7.5" fontWeight="500" fill="var(--muted)">
        puntos
      </text>
    </svg>
  );
}

/* ── Radar Chart (larger, gradients, dots, animated) ── */
function RadarChart({ specsA, specsB, nameA, nameB }: {
  specsA: PhoneSpecs["scores"];
  specsB: PhoneSpecs["scores"];
  nameA: string;
  nameB: string;
}) {
  const cats = [
    { key: "diseno" as const, label: "Diseño" },
    { key: "pantalla" as const, label: "Pantalla" },
    { key: "rendimiento" as const, label: "Rendimiento" },
    { key: "camaras" as const, label: "Cámaras" },
    { key: "bateria" as const, label: "Batería" },
    { key: "conectividad" as const, label: "Conectividad" },
  ];

  const cx = 160, cy = 150, R = 110;
  const n = cats.length;

  const toXY = (i: number, val: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (val / 100) * R;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const polyA = cats.map((c, i) => toXY(i, specsA[c.key])).map(p => `${p.x},${p.y}`).join(" ");
  const polyB = cats.map((c, i) => toXY(i, specsB[c.key])).map(p => `${p.x},${p.y}`).join(" ");

  const rings = [25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 320 300" className="w-full max-w-[340px]">
        <defs>
          <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="gradB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Background fill */}
        <polygon
          points={cats.map((_, i) => toXY(i, 100)).map(p => `${p.x},${p.y}`).join(" ")}
          fill="var(--surface)" stroke="none"
        />

        {/* Grid rings */}
        {rings.map(r => (
          <polygon
            key={r}
            points={cats.map((_, i) => toXY(i, r)).map(p => `${p.x},${p.y}`).join(" ")}
            fill="none" stroke="var(--border)"
            strokeWidth={r === 50 || r === 100 ? 0.8 : 0.4}
            opacity={r === 100 ? 0.7 : 0.4}
          />
        ))}

        {/* Axis lines */}
        {cats.map((_, i) => {
          const p = toXY(i, 100);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="var(--border)" strokeWidth={0.5} opacity={0.5} />;
        })}

        {/* Product B polygon (behind) */}
        <polygon
          points={polyB} fill="url(#gradB)" stroke="#f59e0b" strokeWidth={2.2}
          strokeLinejoin="round" className="radar-poly-b"
        />
        {/* Product A polygon (front) */}
        <polygon
          points={polyA} fill="url(#gradA)" stroke="#2563eb" strokeWidth={2.2}
          strokeLinejoin="round" className="radar-poly"
        />

        {/* Vertex dots B */}
        {cats.map((c, i) => {
          const p = toXY(i, specsB[c.key]);
          return <circle key={`b-${i}`} cx={p.x} cy={p.y} r="3" fill="#f59e0b" stroke="white" strokeWidth="1.5" className="radar-dot" />;
        })}
        {/* Vertex dots A */}
        {cats.map((c, i) => {
          const p = toXY(i, specsA[c.key]);
          return <circle key={`a-${i}`} cx={p.x} cy={p.y} r="3.5" fill="#2563eb" stroke="white" strokeWidth="1.5" className="radar-dot" />;
        })}

        {/* Labels with score values */}
        {cats.map((c, i) => {
          const p = toXY(i, 125);
          return (
            <text key={c.key} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
              fontSize="11" fontWeight="600" fill="var(--foreground)">
              {c.label}
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-6 text-xs font-medium">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="text-foreground/80">{nameA}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-secondary" />
          <span className="text-foreground/80">{nameB}</span>
        </span>
      </div>
    </div>
  );
}

/* ── Advantage item ── */
function Advantage({ text, valueA, valueB, color, delay }: {
  text: string;
  valueA: string;
  valueB: string;
  color: "primary" | "secondary";
  delay: number;
}) {
  return (
    <div
      className="flex items-start gap-2.5 rounded-lg border border-border/40 bg-white px-3 py-2.5 animate-fadeInUp"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
        color === "primary" ? "bg-primary/10" : "bg-secondary/10"
      }`}>
        <svg className={`h-3 w-3 ${color === "primary" ? "text-primary" : "text-secondary"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="min-w-0">
        <p className="text-[13px] font-medium leading-tight text-foreground">{text}</p>
        <p className="mt-0.5 text-[11px] text-muted">
          <span className="font-semibold text-foreground/80">{valueA}</span>
          <span className="mx-1 text-muted/50">vs</span>
          <span>{valueB}</span>
        </p>
      </div>
    </div>
  );
}

/* ── Spec row for detail table ── */
function SpecRow({ label, valA, valB, winner, even }: {
  label: string; valA: string; valB: string; winner: "a" | "b" | "tie"; even: boolean;
}) {
  return (
    <div className={`flex items-center py-2.5 text-[13px] ${even ? "bg-surface/60" : ""} rounded px-3`}>
      <span className="w-[38%] font-medium text-muted">{label}</span>
      <span className={`w-[31%] text-center font-semibold ${winner === "a" ? "text-primary" : "text-foreground/70"}`}>
        {valA}
        {winner === "a" && <span className="ml-1 text-[8px] text-primary/60">&#9679;</span>}
      </span>
      <span className={`w-[31%] text-center font-semibold ${winner === "b" ? "text-secondary" : "text-foreground/70"}`}>
        {valB}
        {winner === "b" && <span className="ml-1 text-[8px] text-secondary/60">&#9679;</span>}
      </span>
    </div>
  );
}

/* ── Section header for detail table ── */
function SectionHeader({ label }: { label: string }) {
  return (
    <div className="mt-4 mb-1 flex items-center gap-2 px-3">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted/70">{label}</span>
      <div className="h-px flex-1 bg-border/50" />
    </div>
  );
}

/* ── Main VsComparison ── */
export default function VsComparison({
  productA: initialA,
  productB: initialB,
  aiVerdict,
  otherPhones: initialOthers,
  onOpenProduct,
}: {
  productA: Product;
  productB: Product;
  aiVerdict: string;
  otherPhones?: Product[];
  onOpenProduct?: (product: Product) => void;
}) {
  const [productA] = useState(initialA);
  const [productB, setProductB] = useState(initialB);
  const [others, setOthers] = useState(initialOthers || []);
  const [activeTab, setActiveTab] = useState<"resumen" | "detalles" | "precios">("resumen");

  const handleSwap = (newProduct: Product) => {
    const oldB = productB;
    setProductB(newProduct);
    setOthers(prev => [...prev.filter(p => p.id !== newProduct.id), oldB]);
    setActiveTab("resumen");
  };

  const a = productA.phoneSpecs!;
  const b = productB.phoneSpecs!;

  const tabs = [
    { id: "resumen" as const, label: "Resumen" },
    { id: "detalles" as const, label: "Detalles" },
    { id: "precios" as const, label: "Precios" },
  ];
  const tabIndex = tabs.findIndex(t => t.id === activeTab);

  // Calculate advantages for each product
  const advantagesA: { text: string; valueA: string; valueB: string }[] = [];
  const advantagesB: { text: string; valueA: string; valueB: string }[] = [];

  if (a.antutu > b.antutu) {
    const pct = Math.round(((a.antutu - b.antutu) / b.antutu) * 100);
    advantagesA.push({ text: `Rendimiento ${pct}% mayor (AnTuTu)`, valueA: a.antutu.toLocaleString(), valueB: b.antutu.toLocaleString() });
  } else if (b.antutu > a.antutu) {
    const pct = Math.round(((b.antutu - a.antutu) / a.antutu) * 100);
    advantagesB.push({ text: `Rendimiento ${pct}% mayor (AnTuTu)`, valueA: b.antutu.toLocaleString(), valueB: a.antutu.toLocaleString() });
  }

  if (a.ram > b.ram) advantagesA.push({ text: `${a.ram - b.ram}GB más de RAM`, valueA: `${a.ram}GB`, valueB: `${b.ram}GB` });
  else if (b.ram > a.ram) advantagesB.push({ text: `${b.ram - a.ram}GB más de RAM`, valueA: `${b.ram}GB`, valueB: `${a.ram}GB` });

  if (a.camaraPrincipal > b.camaraPrincipal) {
    const mult = (a.camaraPrincipal / b.camaraPrincipal).toFixed(1);
    advantagesA.push({ text: `${mult}x más megapíxeles (cámara)`, valueA: `${a.camaraPrincipal}MP`, valueB: `${b.camaraPrincipal}MP` });
  } else if (b.camaraPrincipal > a.camaraPrincipal) {
    const mult = (b.camaraPrincipal / a.camaraPrincipal).toFixed(1);
    advantagesB.push({ text: `${mult}x más megapíxeles (cámara)`, valueA: `${b.camaraPrincipal}MP`, valueB: `${a.camaraPrincipal}MP` });
  }

  if (a.bateriaMah > b.bateriaMah) {
    const pct = Math.round(((a.bateriaMah - b.bateriaMah) / b.bateriaMah) * 100);
    advantagesA.push({ text: `Batería ${pct}% más grande`, valueA: `${a.bateriaMah}mAh`, valueB: `${b.bateriaMah}mAh` });
  } else if (b.bateriaMah > a.bateriaMah) {
    const pct = Math.round(((b.bateriaMah - a.bateriaMah) / a.bateriaMah) * 100);
    advantagesB.push({ text: `Batería ${pct}% más grande`, valueA: `${b.bateriaMah}mAh`, valueB: `${a.bateriaMah}mAh` });
  }

  if (a.cargaW > b.cargaW) advantagesA.push({ text: `Carga ${Math.round(((a.cargaW - b.cargaW) / b.cargaW) * 100)}% más rápida`, valueA: `${a.cargaW}W`, valueB: `${b.cargaW}W` });
  else if (b.cargaW > a.cargaW) advantagesB.push({ text: `Carga ${Math.round(((b.cargaW - a.cargaW) / a.cargaW) * 100)}% más rápida`, valueA: `${b.cargaW}W`, valueB: `${a.cargaW}W` });

  if (a.brillo > b.brillo) advantagesA.push({ text: `Pantalla ${Math.round(((a.brillo - b.brillo) / b.brillo) * 100)}% más brillante`, valueA: `${a.brillo} nits`, valueB: `${b.brillo} nits` });
  else if (b.brillo > a.brillo) advantagesB.push({ text: `Pantalla ${Math.round(((b.brillo - a.brillo) / a.brillo) * 100)}% más brillante`, valueA: `${b.brillo} nits`, valueB: `${a.brillo} nits` });

  if (a.almacenamiento > b.almacenamiento) advantagesA.push({ text: `${a.almacenamiento - b.almacenamiento}GB más almacenamiento`, valueA: `${a.almacenamiento}GB`, valueB: `${b.almacenamiento}GB` });
  else if (b.almacenamiento > a.almacenamiento) advantagesB.push({ text: `${b.almacenamiento - a.almacenamiento}GB más almacenamiento`, valueA: `${b.almacenamiento}GB`, valueB: `${a.almacenamiento}GB` });

  if (a.refreshRate > b.refreshRate) advantagesA.push({ text: `Pantalla a ${a.refreshRate}Hz vs ${b.refreshRate}Hz`, valueA: `${a.refreshRate}Hz`, valueB: `${b.refreshRate}Hz` });
  else if (b.refreshRate > a.refreshRate) advantagesB.push({ text: `Pantalla a ${b.refreshRate}Hz vs ${a.refreshRate}Hz`, valueA: `${b.refreshRate}Hz`, valueB: `${a.refreshRate}Hz` });

  if (a.zoomOptico > b.zoomOptico) advantagesA.push({ text: `Zoom óptico ${a.zoomOptico}x vs ${b.zoomOptico}x`, valueA: `${a.zoomOptico}x`, valueB: `${b.zoomOptico}x` });
  else if (b.zoomOptico > a.zoomOptico) advantagesB.push({ text: `Zoom óptico ${b.zoomOptico}x vs ${a.zoomOptico}x`, valueA: `${b.zoomOptico}x`, valueB: `${a.zoomOptico}x` });

  if (a.peso < b.peso) advantagesA.push({ text: `${b.peso - a.peso}g más liviano`, valueA: `${a.peso}g`, valueB: `${b.peso}g` });
  else if (b.peso < a.peso) advantagesB.push({ text: `${a.peso - b.peso}g más liviano`, valueA: `${b.peso}g`, valueB: `${a.peso}g` });

  const w = (key: string) => {
    const va = (a as unknown as Record<string, unknown>)[key];
    const vb = (b as unknown as Record<string, unknown>)[key];
    if (va === vb) return "tie" as const;
    if (typeof va === "number" && typeof vb === "number") return va > vb ? "a" as const : "b" as const;
    return "tie" as const;
  };

  let specIdx = 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm animate-fadeInUp">
      {/* ── Header: two products with score rings ── */}
      <div className="relative flex items-center border-b border-border bg-gradient-to-r from-primary/[0.03] via-white to-secondary/[0.03]">
        {/* Product A */}
        <button
          onClick={() => onOpenProduct?.(productA)}
          className="flex flex-1 flex-col items-center gap-2 px-4 py-5 transition-colors hover:bg-primary/[0.03]"
        >
          <img
            src={productA.image} alt={productA.name}
            className="h-20 w-20 rounded-xl object-cover shadow-sm ring-2 ring-primary/10"
          />
          <p className="text-center text-sm font-bold leading-tight text-foreground">{productA.name}</p>
          <ScoreRing score={a.puntuacion} color="var(--primary)" delay={0} />
        </button>

        {/* VS badge */}
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/[0.06] shadow-sm backdrop-blur-sm">
            <span className="text-xs font-black tracking-tight text-muted">VS</span>
          </div>
        </div>

        {/* Product B */}
        <button
          onClick={() => onOpenProduct?.(productB)}
          className="flex flex-1 flex-col items-center gap-2 px-4 py-5 transition-colors hover:bg-secondary/[0.03]"
        >
          <img
            src={productB.image} alt={productB.name}
            className="h-20 w-20 rounded-xl object-cover shadow-sm ring-2 ring-secondary/10"
          />
          <p className="text-center text-sm font-bold leading-tight text-foreground">{productB.name}</p>
          <ScoreRing score={b.puntuacion} color="var(--secondary)" delay={150} />
        </button>
      </div>

      {/* ── AI Verdict ── */}
      <div className="border-b border-border bg-gradient-to-r from-primary/[0.04] to-transparent px-5 py-3 animate-fadeInUp" style={{ animationDelay: "0.6s" }}>
        <p className="text-[13px] leading-relaxed">
          <span className="font-bold text-primary">Veredicto HereAI</span>
          <span className="mx-1.5 text-muted">—</span>
          <span className="text-foreground/80">{aiVerdict}</span>
        </p>
      </div>

      {/* ── Tabs with sliding indicator ── */}
      <div className="relative flex border-b border-border">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              activeTab === t.id ? "text-primary" : "text-muted hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
        <div
          className="absolute bottom-0 h-[2.5px] rounded-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${100 / 3}%`, transform: `translateX(${tabIndex * 100}%)` }}
        />
      </div>

      {/* ── Tab content ── */}
      <div key={activeTab} className="animate-fadeIn">
        {activeTab === "resumen" && (
          <div className="p-5">
            {/* Desktop: radar left + advantages right. Mobile: stacked */}
            <div className="grid gap-6 lg:grid-cols-[minmax(280px,1fr)_1.3fr]">
              {/* Radar */}
              <RadarChart
                specsA={a.scores} specsB={b.scores}
                nameA={productA.name.split(" ").slice(-2).join(" ")}
                nameB={productB.name.split(" ").slice(-2).join(" ")}
              />

              {/* Advantages columns */}
              <div className="grid grid-cols-2 gap-3 content-start">
                {/* Advantages A */}
                <div className="space-y-2">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                    Ventajas {productA.name.split(" ").slice(-2).join(" ")}
                  </p>
                  {advantagesA.slice(0, 5).map((adv, i) => (
                    <Advantage key={i} text={adv.text} valueA={adv.valueA} valueB={adv.valueB} color="primary" delay={0.3 + i * 0.08} />
                  ))}
                </div>

                {/* Advantages B */}
                <div className="space-y-2">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-secondary">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
                    Ventajas {productB.name.split(" ").slice(-2).join(" ")}
                  </p>
                  {advantagesB.slice(0, 5).map((adv, i) => (
                    <Advantage key={i} text={adv.text} valueA={adv.valueA} valueB={adv.valueB} color="secondary" delay={0.35 + i * 0.08} />
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === "detalles" && (
          <div className="px-3 py-4 sm:px-5">
            {/* Column headers */}
            <div className="mb-3 flex items-center px-3 text-[11px] font-bold uppercase tracking-wider text-muted">
              <span className="w-[38%]">Especificación</span>
              <span className="w-[31%] text-center text-primary">{productA.name.split(" ").slice(-2).join(" ")}</span>
              <span className="w-[31%] text-center text-secondary">{productB.name.split(" ").slice(-2).join(" ")}</span>
            </div>

            <SectionHeader label="Diseño" />
            <SpecRow label="Peso" valA={`${a.peso}g`} valB={`${b.peso}g`} winner={a.peso < b.peso ? "a" : b.peso < a.peso ? "b" : "tie"} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Grosor" valA={`${a.grosor}mm`} valB={`${b.grosor}mm`} winner={a.grosor < b.grosor ? "a" : b.grosor < a.grosor ? "b" : "tie"} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Resistencia" valA={a.ip} valB={b.ip} winner="tie" even={(specIdx++ % 2) === 0} />

            <SectionHeader label="Pantalla" />
            <SpecRow label="Tamaño" valA={`${a.pantallaSize}"`} valB={`${b.pantallaSize}"`} winner={w("pantallaSize")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Tipo" valA={a.pantallaType} valB={b.pantallaType} winner="tie" even={(specIdx++ % 2) === 0} />
            <SpecRow label="Resolución" valA={a.resolucion} valB={b.resolucion} winner="tie" even={(specIdx++ % 2) === 0} />
            <SpecRow label="Refresh rate" valA={`${a.refreshRate}Hz`} valB={`${b.refreshRate}Hz`} winner={w("refreshRate")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Brillo" valA={`${a.brillo} nits`} valB={`${b.brillo} nits`} winner={w("brillo")} even={(specIdx++ % 2) === 0} />

            <SectionHeader label="Rendimiento" />
            <SpecRow label="Procesador" valA={a.procesador} valB={b.procesador} winner="tie" even={(specIdx++ % 2) === 0} />
            <SpecRow label="RAM" valA={`${a.ram}GB`} valB={`${b.ram}GB`} winner={w("ram")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Almacenamiento" valA={`${a.almacenamiento}GB`} valB={`${b.almacenamiento}GB`} winner={w("almacenamiento")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="AnTuTu" valA={a.antutu.toLocaleString()} valB={b.antutu.toLocaleString()} winner={w("antutu")} even={(specIdx++ % 2) === 0} />

            <SectionHeader label="Cámaras" />
            <SpecRow label="Principal" valA={`${a.camaraPrincipal}MP`} valB={`${b.camaraPrincipal}MP`} winner={w("camaraPrincipal")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Ultra wide" valA={`${a.camaraUltrawide}MP`} valB={`${b.camaraUltrawide}MP`} winner={w("camaraUltrawide")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Frontal" valA={`${a.camaraFrontal}MP`} valB={`${b.camaraFrontal}MP`} winner={w("camaraFrontal")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Video" valA={a.grabacionVideo} valB={b.grabacionVideo} winner="tie" even={(specIdx++ % 2) === 0} />
            <SpecRow label="Zoom óptico" valA={a.zoomOptico ? `${a.zoomOptico}x` : "No"} valB={b.zoomOptico ? `${b.zoomOptico}x` : "No"} winner={w("zoomOptico")} even={(specIdx++ % 2) === 0} />

            <SectionHeader label="Batería" />
            <SpecRow label="Capacidad" valA={`${a.bateriaMah}mAh`} valB={`${b.bateriaMah}mAh`} winner={w("bateriaMah")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Carga" valA={`${a.cargaW}W`} valB={`${b.cargaW}W`} winner={w("cargaW")} even={(specIdx++ % 2) === 0} />
            <SpecRow label="Carga inalámbrica" valA={a.cargaInalambrica ? "Sí" : "No"} valB={b.cargaInalambrica ? "Sí" : "No"} winner="tie" even={(specIdx++ % 2) === 0} />
          </div>
        )}

        {activeTab === "precios" && (
          <div className="p-5">
            <div className="grid grid-cols-2 gap-5">
              {[productA, productB].map((product, idx) => {
                const diff = getPriceDiff(product.platforms);
                const colorClass = idx === 0 ? "primary" : "secondary";
                return (
                  <div key={product.id}>
                    <p className={`mb-3 flex items-center gap-2 text-sm font-bold text-${colorClass}`}>
                      <img src={product.image} alt="" className="h-8 w-8 rounded-lg object-cover" />
                      {product.name.split(" ").slice(-2).join(" ")}
                    </p>
                    <div className="flex flex-col gap-2">
                      {[...product.platforms].sort((x, y) => x.price - y.price).map((p, i) => {
                        const isCheapest = i === 0 && product.platforms.length > 1;
                        return (
                          <a
                            key={p.name}
                            href={p.url}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition-all hover:shadow-sm ${
                              isCheapest
                                ? "border-success/30 bg-success/[0.04] hover:border-success/50"
                                : "border-border hover:border-primary/20"
                            } ${!p.stock ? "opacity-40" : ""}`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`font-semibold ${isCheapest ? "text-success" : ""}`}>{p.name}</span>
                              {isCheapest && (
                                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[9px] font-bold text-success">
                                  MEJOR PRECIO
                                </span>
                              )}
                              {!p.stock && (
                                <span className="rounded-full bg-danger/10 px-2 py-0.5 text-[9px] font-bold text-danger">SIN STOCK</span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-muted">
                                {p.shipping === "Gratis" ? "Envío gratis" : `Envío ${p.shipping}`}
                              </span>
                              <span className={`text-sm font-bold ${isCheapest ? "text-success" : ""}`}>
                                {formatPrice(p.price)}
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                    {diff && (
                      <p className="mt-2 text-[11px] font-medium text-success">
                        Ahorrás {formatPrice(diff.diff)} en {diff.cheapest.name}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Price history charts */}
            {(productA.priceHistory || productB.priceHistory) && (
              <div className="mt-6 animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
                <p className="mb-4 text-[11px] font-bold uppercase tracking-wider text-muted/70">
                  Historial de precios (últimos 60 días)
                </p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {productA.priceHistory && (
                    <PriceHistoryChart
                      priceHistory={productA.priceHistory}
                      productName={productA.name.split(" ").slice(-2).join(" ")}
                      currentBestPrice={productA.bestPrice}
                    />
                  )}
                  {productB.priceHistory && (
                    <PriceHistoryChart
                      priceHistory={productB.priceHistory}
                      productName={productB.name.split(" ").slice(-2).join(" ")}
                      currentBestPrice={productB.bestPrice}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── También podés comparar ── */}
      {others.length > 0 && (
        <div className="border-t border-border px-5 py-4 animate-fadeInUp" style={{ animationDelay: "0.5s" }}>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-muted">
            También podés comparar
          </p>
          <div className="flex flex-col gap-2">
            {others.map((phone) => (
              <div
                key={phone.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-white px-3 py-2.5 transition-all hover:border-primary/20"
              >
                <img src={phone.image} alt={phone.name} className="h-11 w-11 flex-shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{phone.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary">{formatPrice(phone.bestPrice)}</span>
                    <span className="text-[10px] text-secondary">&#9733; {phone.rating}</span>
                    {phone.phoneSpecs && (
                      <span className="text-[10px] text-muted">{phone.phoneSpecs.puntuacion} pts</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSwap(phone)}
                    className="rounded-lg bg-primary px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-primary-hover"
                  >
                    Comparar
                  </button>
                  <button
                    onClick={() => onOpenProduct?.(phone)}
                    className="rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-muted transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    Detalle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
