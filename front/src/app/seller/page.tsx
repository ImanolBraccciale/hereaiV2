"use client";

import { useState } from "react";
import Header from "@/components/shared/Header";
import { useSellerAuth } from "@/hooks/useSellerAuth";
import SellerAuthModal from "@/components/shared/SellerAuthModal";
import SellerProfileModal from "@/components/shared/SellerProfileModal";
import { mockSellerMetrics, mockSellerProducts, mockOpportunities, mockTrends } from "@/data/mock";

/* ── Helpers ── */

function MetricCard({ label, value, subtitle, color = "text-foreground", trend }: { label: string; value: string | number; subtitle?: string; color?: string; trend?: { value: string; up: boolean } }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-xs text-muted">{label}</p>
      <div className="mt-1 flex items-end gap-2">
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
        {trend && (
          <span className={`mb-0.5 text-[11px] font-semibold ${trend.up ? "text-success" : "text-danger"}`}>
            {trend.up ? "↑" : "↓"} {trend.value}
          </span>
        )}
      </div>
      {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
    </div>
  );
}

function ScoreBar({ value, max = 10, color }: { value: number; max?: number; color: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-hover">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${(value / max) * 100}%` }} />
    </div>
  );
}

function satColor(sat: string) {
  return sat === "Alta" ? "text-danger" : sat === "Media" ? "text-warning" : "text-success";
}

function MiniChart({ data, color, height = 48 }: { data: number[]; color: string; height?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 200, h = height, pad = 2;
  const pts = data.map((v, i) => `${pad + (i / (data.length - 1)) * (w - pad * 2)},${h - pad - ((v - min) / range) * (h - pad * 2)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="overflow-visible" style={{ width: "100%", height }} preserveAspectRatio="none">
      <polygon points={`${pad},${h - pad} ${pts} ${w - pad},${h - pad}`} fill={color} opacity="0.1" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="price-line" />
    </svg>
  );
}

/* ── Mock data ── */

const winRateHistory = [52, 55, 58, 54, 60, 63, 59, 62, 65, 61, 64, 67];
const demandHistory = [6.8, 7.1, 7.0, 7.4, 7.2, 7.8, 7.5, 8.0, 7.9, 8.1, 8.0, 8.2];
const comparativasHistory = [1200, 1350, 1280, 1420, 1510, 1680, 1750, 1890, 1920, 2050, 2180, 2340];
const revenueHistory = [12.4, 14.1, 13.8, 15.2, 16.8, 18.1, 19.5, 21.2, 23.0, 24.8, 26.1, 28.4];

const competitorAlerts = [
  { id: 1, type: "price" as const, severity: "high" as const, time: "Hace 2 horas", title: "Adidas bajó Ultraboost Light un 15%", detail: "Nuevo precio: $67.915 (antes $79.900). Ahora está $7K debajo de tu Pegasus 41. Esto podría impactar tu win rate en running urbano.", competitor: "Adidas Argentina" },
  { id: 2, type: "product" as const, severity: "medium" as const, time: "Hace 5 horas", title: "New Balance lanzó Fresh Foam X 1080 v14", detail: "Precio: $89.990. Apunta a gama media-alta running. Compite directamente con tu Vomero 18. Demand Score estimado: 6.5.", competitor: "New Balance AR" },
  { id: 3, type: "review" as const, severity: "low" as const, time: "Hace 1 día", title: "Saucony Ride 17 alcanzó 4.8 de rating", detail: "Subió de 4.6 a 4.8 con 120 reviews nuevas. Es el rating más alto de la categoría running. Tu Pegasus 41 tiene 4.7.", competitor: "Saucony AR" },
  { id: 4, type: "price" as const, severity: "high" as const, time: "Hace 1 día", title: "Asics Gel-Kayano 31 en promo 3x2 en ML", detail: "Promo agresiva de Asics en MercadoLibre. Podría captar compradores de estabilidad. Tu Invincible 3 compite en ese segmento.", competitor: "Asics Argentina" },
  { id: 5, type: "product" as const, severity: "medium" as const, time: "Hace 2 días", title: "Under Armour expandió catálogo running a TN", detail: "Under Armour agregó 12 productos de running a su Tienda Nube. Antes solo vendían en ML. Ampliaron su alcance.", competitor: "Under Armour AR" },
];

const competitors = [
  { name: "Adidas Argentina", winRateVsUs: 32, products: 24, strongIn: "Casual (Samba, Gazelle)", weakIn: "Trail Running", trend: "up" as const, threat: "alta" as const },
  { name: "New Balance AR", winRateVsUs: 28, products: 18, strongIn: "Gama media running", weakIn: "Durabilidad percibida", trend: "up" as const, threat: "media" as const },
  { name: "Saucony AR", winRateVsUs: 22, products: 12, strongIn: "Reviews y rating", weakIn: "Distribución (solo TN)", trend: "stable" as const, threat: "media" as const },
  { name: "Asics Argentina", winRateVsUs: 18, products: 20, strongIn: "Estabilidad / pronación", weakIn: "Precio elevado", trend: "down" as const, threat: "baja" as const },
  { name: "Under Armour AR", winRateVsUs: 15, products: 14, strongIn: "Ropa deportiva (cross-sell)", weakIn: "Running serio", trend: "up" as const, threat: "baja" as const },
];

const competitiveReports = [
  { id: 1, date: "14 Feb 2026", title: "Adidas vs Nike — Comparativa Q1 2026", type: "Análisis competitivo" as const, summary: "Adidas ganó terreno en running con Ultraboost Light (win rate 45% vs nuestro 68% con Pegasus). Sin embargo, su margen es menor — están sacrificando rentabilidad por volumen. En zapatillas casual, Adidas domina con Samba y Gazelle (nosotros no competimos). Oportunidad: Air Max 90 podría captar share casual si se reposiciona.", metrics: { winRate: "62%", demand: "7.9", comparativas: "2.050" } },
  { id: 2, date: "1 Feb 2026", title: "Mapa competitivo — Running Argentina Feb 2026", type: "Análisis competitivo" as const, summary: "Nike lidera running urbano (68% win rate). Adidas lidera casual (no competimos). Saucony tiene el mejor rating (4.8). New Balance crece en gama media. Gap sin cubrir: trail running (solo 2 players menores). Amenaza: Adidas podría entrar en trail con Terrex.", metrics: { winRate: "64%", demand: "8.0", comparativas: "2.180" } },
  { id: 3, date: "15 Jan 2026", title: "Análisis de precios — Competencia Q4 2025", type: "Análisis de precios" as const, summary: "En Q4 2025, el precio promedio de running gama alta bajó un 8%. Adidas lideró la baja con promos agresivas en ML. Nike mantuvo precios estables y aun así mejoró win rate — la propuesta de valor (durabilidad + reviews) supera al factor precio en este segmento.", metrics: { winRate: "59%", demand: "7.5", comparativas: "1.750" } },
];

const myReports = [
  { id: 1, date: "28 Feb 2026", title: "Semana 9 — Resumen ejecutivo", type: "Informe semanal" as const, summary: "Win rate subió de 64% a 67% (+3pp). Pegasus 41 sigue como líder indiscutido con 604 elecciones. Se detectó caída de Demand Score en Air Max 90 (de 7.8 a 7.3) — posiblemente por entrada de New Balance al segmento casual. Recomendación: reforzar posicionamiento de Air Max 90 con campaña de reviews.", metrics: { winRate: "67%", demand: "8.2", comparativas: "2.340" } },
  { id: 2, date: "21 Feb 2026", title: "Semana 8 — Oportunidad Trail Running", type: "Informe semanal" as const, summary: "Se identificó gap significativo en Trail Running: Demand Score 8.7 con Saturation Score 2.1. Solo 2 competidores cubren esta categoría y ninguno en gama media ($60K-$90K). 340 búsquedas mensuales y creciendo 45% MoM. Recomendación urgente: lanzar producto trail.", metrics: { winRate: "64%", demand: "8.0", comparativas: "2.180" } },
  { id: 3, date: "7 Feb 2026", title: "Semana 6 — Alerta de precios", type: "Informe semanal" as const, summary: "3 competidores bajaron precios. Saucony Ride 17 a $71.500 (-8%), Asics Gel-Nimbus a $94.000 (-5%), New Balance 880 a $68.000 (-12%). El Pegasus 41 sigue competitivo a $74.990. No bajar precio — reforzar propuesta de valor.", metrics: { winRate: "61%", demand: "7.9", comparativas: "1.920" } },
  { id: 4, date: "1 Feb 2026", title: "Forecast Marzo 2026", type: "Predicción" as const, summary: "Se espera aumento de 18% en búsquedas de running por inicio de temporada otoño. Trail Running va a ser la categoría con mayor crecimiento (+45% estimado). Recomendación: preparar stock de Pegasus 41, evaluar lanzamiento trail.", metrics: { winRate: "65% est.", demand: "8.5 est.", comparativas: "2.500 est." } },
];

const myInsights = [
  { id: 1, icon: "💡", title: "Pegasus 41 tiene 23% más reviews que el competidor más cercano", detail: "Esto es tu principal ventaja competitiva. El 34% de los compradores mencionan 'reviews' como factor decisivo.", type: "ventaja" as const },
  { id: 2, icon: "⚠️", title: "Air Max 90 perdió 4pp de win rate en 2 semanas", detail: "Causa: New Balance 574 gana en casual por precio ($8K menos). Considerar ajuste o campaña de reviews.", type: "alerta" as const },
  { id: 3, icon: "🎯", title: "72% de tus compradores también buscan accesorios running", detail: "Medias, plantillas y mochilas de hidratación. Cross-sell sin competencia directa.", type: "oportunidad" as const },
  { id: 4, icon: "📊", title: "Demand Score subió 5% este mes", detail: "Crecimiento orgánico por temporada + buenas reviews. Proyección: 8.5 para abril.", type: "tendencia" as const },
  { id: 5, icon: "🏆", title: "Pegasus 41 fue #1 en 'running sub-$80K' 14 días seguidos", detail: "890 compradores lo vieron como primera opción en HereAI.", type: "ventaja" as const },
  { id: 6, icon: "⚠️", title: "Vomero 18 tiene el Demand Score más bajo", detail: "Solo 3.8 de Buyer Intent. Considerar reposicionar a nicho (pronadores, +90kg).", type: "alerta" as const },
];

type DashTab = "mi-negocio" | "competencia";

/* ══════════════════════════════════════════════════════════ */

export default function SellerDashboard() {
  const { loggedIn: sellerLoggedIn, login: sellerLogin, logout: sellerLogout } = useSellerAuth();
  const [showSellerAuth, setShowSellerAuth] = useState(false);
  const [showSellerProfile, setShowSellerProfile] = useState(false);
  const [dashTab, setDashTab] = useState<DashTab>("mi-negocio");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [expandedReport, setExpandedReport] = useState<number | null>(null);

  const handleSellerChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setChatInput("");
    setTimeout(() => {
      const q = userMsg.toLowerCase();
      let response: string;
      if (q.includes("oportunidad") || q.includes("categoría") || q.includes("lanzar")) {
        response = `Trail Running tiene Demand Score 8.7 pero Saturation Score 2.1 — alta demanda y poca oferta. 340 compradores buscaron trail este mes. Si lanzás un producto en gama media ($60K-$90K) cubrís el gap más grande. También Running Indoor crece por trabajo remoto (Demand 6.2, Saturation 1.8).`;
      } else if (q.includes("margen") || q.includes("precio")) {
        response = `Tu Vomero 18 tiene el mejor Margin Score (8.1) pero Demand bajo (4.2). Podrías subirle el precio un 10% sin perder ventas. El Pegasus 41 tiene margen ajustado (6.8) pero es el más demandado — no tocaría su precio. Donde más margen podés ganar es en Trail.`;
      } else if (q.includes("perdiendo") || q.includes("competitividad") || q.includes("competencia")) {
        response = `Estás perdiendo en "zapatillas casual" — tu Air Max 90 pierde por reviews (4.2 vs competencia 4.6). En "running gama media" perdés por precio contra un competidor $3.500 más barato. Recomendación: más reviews para Air Max 90, tendría más impacto que bajar precio.`;
      } else if (q.includes("adidas") || q.includes("competidor")) {
        response = `Adidas es tu principal competidor (32% win rate vs vos). Están fuertes en casual con Samba/Gazelle donde no competimos. En running, su Ultraboost bajó 15% esta semana — están sacrificando margen por volumen. Tu ventaja: reviews y durabilidad percibida. New Balance está creciendo en gama media, ojo con ellos.`;
      } else {
        response = `Tu Pegasus 41 domina running urbano con 68% win rate. Tenés 3 oportunidades sin cubrir (Trail, Indoor, Trekking Urbano). Demand Score promedio 8.2 — muy por encima del mercado. 2 alertas urgentes de competidores. ¿Querés profundizar en tu negocio o en la competencia?`;
      }
      setChatMessages((prev) => [...prev, { role: "assistant", content: response }]);
    }, 1200);
  };

  const triggerChat = (text: string) => {
    setChatMessages((prev) => [...prev, { role: "user", content: text }]);
    setTimeout(() => {
      const q = text.toLowerCase();
      let response: string;
      if (q.includes("oportunidad")) response = `Trail Running: Demand 8.7, Saturation 2.1. 340 búsquedas/mes. Gap en gama media ($60K-$90K). Si lanzás producto ahí, cubrís el mayor gap del mercado.`;
      else if (q.includes("perdiendo")) response = `Air Max 90 pierde en casual por reviews (4.2 vs 4.6). En gama media, perdés por precio contra NB ($3.500 menos). Recomendación: campaña de reviews > bajar precio.`;
      else if (q.includes("margen")) response = `Vomero 18: mejor margen (8.1) pero poco demand (4.2). Podrías subir 10% sin perder ventas. Pegasus 41: no tocar precio. Mayor oportunidad de margen: Trail Running.`;
      else response = `Pegasus 41 domina con 68% win rate. 3 oportunidades, 2 alertas urgentes, Demand Score 8.2. ¿Sobre qué querés profundizar?`;
      setChatMessages((prev) => [...prev, { role: "assistant", content: response }]);
    }, 1200);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />

      <main className="mx-auto w-full max-w-7xl px-4 pt-20 pb-8">
        {/* Page header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard — Nike Argentina</h1>
            <p className="text-sm text-muted">Motor de decisión estratégica</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted">Marzo 2026</div>
            {sellerLoggedIn ? (
              <button onClick={() => setShowSellerProfile(true)} className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-hover">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-[9px] font-bold text-white">NK</div>
                Nike AR
              </button>
            ) : (
              <button onClick={() => setShowSellerAuth(true)} className="flex items-center gap-2 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-foreground/90">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                Ingresar
              </button>
            )}
          </div>
        </div>

        {/* Chat estratégico — siempre visible */}
        <div className="mb-6 flex flex-col rounded-xl border border-border bg-surface">
          <div className="border-b border-border p-4">
            <h2 className="text-sm font-semibold">Chat estratégico</h2>
            <p className="text-xs text-muted">Preguntale a HereAI sobre tu negocio o la competencia</p>
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex-1 overflow-y-auto p-4" style={{ minHeight: "120px", maxHeight: "350px" }}>
              {chatMessages.length === 0 ? (
                <div className="flex flex-wrap gap-2">
                  {["¿Qué categoría tiene más oportunidad?", "¿Dónde estoy perdiendo competitividad?", "¿Qué margen puedo mejorar?", "Resumen de mi negocio", "Analizá a Adidas"].map((s) => (
                    <button key={s} onClick={() => triggerChat(s)} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted transition-colors hover:border-primary/50 hover:text-primary">{s}</button>
                  ))}
                </div>
              ) : (
                chatMessages.map((msg, i) => (
                  <div key={i} className={`mb-3 ${msg.role === "user" ? "flex justify-end" : ""}`}>
                    {msg.role === "user" ? (
                      <div className="max-w-[70%] rounded-2xl rounded-tr-md bg-primary px-3 py-2 text-xs text-white">{msg.content}</div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10"><span className="text-[10px] font-bold text-primary">H</span></div>
                        <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-surface-hover px-3 py-2 text-xs leading-relaxed">{msg.content}</div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            <form onSubmit={handleSellerChat} className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Preguntá sobre tu negocio o la competencia..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
                <button type="submit" className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-primary-hover">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ═══ Tab switcher ═══ */}
        <div className="mb-6 flex rounded-xl bg-surface p-1.5 border border-border">
          <button
            onClick={() => setDashTab("mi-negocio")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors ${
              dashTab === "mi-negocio" ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Mi negocio
          </button>
          <button
            onClick={() => setDashTab("competencia")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors ${
              dashTab === "competencia" ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"
            }`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
            Competencia
            {competitorAlerts.filter(a => a.severity === "high").length > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
                {competitorAlerts.filter(a => a.severity === "high").length}
              </span>
            )}
          </button>
        </div>

        {/* ═══════════════════════════════════════════════ */}
        {/* TAB: MI NEGOCIO                                */}
        {/* ═══════════════════════════════════════════════ */}
        {dashTab === "mi-negocio" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              <MetricCard label="Comparativas" value={mockSellerMetrics.totalComparisons.toLocaleString()} trend={{ value: "12%", up: true }} />
              <MetricCard label="Win Rate" value={`${mockSellerMetrics.winRate}%`} color="text-success" trend={{ value: "3pp", up: true }} />
              <MetricCard label="Top Producto" value={mockSellerMetrics.topProduct} subtitle={`${mockSellerMetrics.topProductWins} wins`} />
              <MetricCard label="Demand Score" value={mockSellerMetrics.demandScoreAvg} color="text-primary" trend={{ value: "5%", up: true }} />
              <MetricCard label="Oportunidades" value={mockSellerMetrics.opportunitiesDetected} color="text-warning" />
            </div>

            {/* Charts */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-1 flex items-center justify-between"><h3 className="text-xs font-semibold">Win Rate</h3><span className="text-lg font-bold text-success">67%</span></div>
                <p className="mb-3 text-[10px] text-muted">12 meses</p>
                <MiniChart data={winRateHistory} color="#16a34a" height={48} />
                <div className="mt-1 flex justify-between text-[9px] text-muted"><span>Abr 25</span><span>Mar 26</span></div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-1 flex items-center justify-between"><h3 className="text-xs font-semibold">Demand Score</h3><span className="text-lg font-bold text-primary">8.2</span></div>
                <p className="mb-3 text-[10px] text-muted">12 meses</p>
                <MiniChart data={demandHistory} color="#2563eb" height={48} />
                <div className="mt-1 flex justify-between text-[9px] text-muted"><span>Abr 25</span><span>Mar 26</span></div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-1 flex items-center justify-between"><h3 className="text-xs font-semibold">Comparativas</h3><span className="text-lg font-bold text-foreground">2.340</span></div>
                <p className="mb-3 text-[10px] text-muted">12 meses</p>
                <MiniChart data={comparativasHistory} color="#f59e0b" height={48} />
                <div className="mt-1 flex justify-between text-[9px] text-muted"><span>Abr 25</span><span>Mar 26</span></div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-1 flex items-center justify-between"><h3 className="text-xs font-semibold">Facturación (M)</h3><span className="text-lg font-bold text-success">$28.4M</span></div>
                <p className="mb-3 text-[10px] text-muted">12 meses</p>
                <MiniChart data={revenueHistory} color="#16a34a" height={48} />
                <div className="mt-1 flex justify-between text-[9px] text-muted"><span>Abr 25</span><span>Mar 26</span></div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="rounded-xl border border-primary/10 bg-primary/[0.02] p-4">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10"><span className="text-sm font-bold text-primary">H</span></div>
                <div>
                  <h2 className="text-sm font-semibold">Insights sobre tu negocio</h2>
                  <p className="text-[10px] text-muted">Análisis automáticos de HereAI sobre tu rendimiento</p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {myInsights.map((ins) => (
                  <div key={ins.id} className={`rounded-lg border p-3 ${ins.type === "ventaja" ? "border-success/20 bg-success/[0.03]" : ins.type === "alerta" ? "border-danger/20 bg-danger/[0.03]" : ins.type === "oportunidad" ? "border-secondary/20 bg-secondary/[0.03]" : "border-primary/20 bg-primary/[0.03]"}`}>
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className="text-sm">{ins.icon}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${ins.type === "ventaja" ? "bg-success/10 text-success" : ins.type === "alerta" ? "bg-danger/10 text-danger" : ins.type === "oportunidad" ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>{ins.type.toUpperCase()}</span>
                    </div>
                    <p className="text-xs font-semibold text-foreground leading-snug">{ins.title}</p>
                    <p className="mt-1 text-[11px] text-muted leading-relaxed">{ins.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Products + Opportunities */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-4">
                <h2 className="mb-4 text-sm font-semibold">Scores de tus productos</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-border text-left text-xs text-muted"><th className="pb-2 font-medium">Producto</th><th className="pb-2 font-medium">Demand</th><th className="pb-2 font-medium">Margin</th><th className="pb-2 font-medium">Saturación</th><th className="pb-2 font-medium">Win Rate</th></tr></thead>
                    <tbody>
                      {mockSellerProducts.map((p) => (
                        <tr key={p.name} className="border-b border-border/50 last:border-0">
                          <td className="py-3 font-medium">{p.name}</td>
                          <td className="py-3"><div className="flex items-center gap-2"><span className="w-8 text-xs">{p.demand}</span><ScoreBar value={p.demand} color="bg-primary" /></div></td>
                          <td className="py-3"><div className="flex items-center gap-2"><span className="w-8 text-xs">{p.margin}</span><ScoreBar value={p.margin} color="bg-success" /></div></td>
                          <td className={`py-3 text-xs font-semibold ${satColor(p.saturation)}`}>{p.saturation}</td>
                          <td className="py-3 text-xs">{Math.round((p.wins / p.comparisons) * 100)}% <span className="text-muted">({p.wins}/{p.comparisons})</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <h2 className="mb-4 text-sm font-semibold">Oportunidades detectadas</h2>
                <div className="flex flex-col gap-3">
                  {mockOpportunities.map((opp) => (
                    <div key={opp.category} className="rounded-lg border border-warning/20 bg-warning/5 p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">{opp.category}</span>
                        <div className="flex gap-2">
                          <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] text-primary">Demand {opp.demandScore}</span>
                          <span className="rounded bg-success/10 px-2 py-0.5 text-[10px] text-success">Sat. {opp.saturationScore}</span>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-muted">{opp.insight}</p>
                      <p className="mt-1 text-[10px] text-muted">{opp.searches} búsquedas este mes</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* My AI Reports */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <div className="mb-4 flex items-center justify-between">
                <div><h2 className="text-sm font-semibold">Informes de mi negocio</h2><p className="text-[10px] text-muted">Reportes semanales y predicciones generados por HereAI</p></div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">{myReports.length} informes</span>
              </div>
              <div className="space-y-2">
                {myReports.map((r) => (
                  <div key={r.id} className="rounded-lg border border-border bg-background transition-colors hover:bg-surface/60">
                    <button onClick={() => setExpandedReport(expandedReport === r.id ? null : r.id)} className="flex w-full items-center gap-3 p-3 text-left">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${r.type === "Predicción" ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          {r.type === "Predicción" ? <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />}
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2"><p className="text-sm font-semibold text-foreground">{r.title}</p><span className={`rounded px-1.5 py-0.5 text-[9px] font-medium ${r.type === "Predicción" ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>{r.type}</span></div>
                        <p className="text-[11px] text-muted">{r.date}</p>
                      </div>
                      <svg className={`h-4 w-4 shrink-0 text-muted transition-transform ${expandedReport === r.id ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {expandedReport === r.id && (
                      <div className="border-t border-border/50 px-3 pb-3 pt-2 animate-fadeIn">
                        <p className="text-xs leading-relaxed text-foreground/80">{r.summary}</p>
                        <div className="mt-3 flex gap-3">
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-success">{r.metrics.winRate}</p><p className="text-[9px] text-muted">Win Rate</p></div>
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-primary">{r.metrics.demand}</p><p className="text-[9px] text-muted">Demand</p></div>
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-foreground">{r.metrics.comparativas}</p><p className="text-[9px] text-muted">Comparativas</p></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════════ */}
        {/* TAB: COMPETENCIA                               */}
        {/* ═══════════════════════════════════════════════ */}
        {dashTab === "competencia" && (
          <div className="space-y-6 animate-fadeIn">
            {/* Alert metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <MetricCard label="Alertas urgentes" value={competitorAlerts.filter(a => a.severity === "high").length} color="text-danger" subtitle="requieren acción" />
              <MetricCard label="Competidores activos" value={competitors.length} subtitle="en tu categoría" />
              <MetricCard label="Cambios de precio" value={competitorAlerts.filter(a => a.type === "price").length} color="text-warning" subtitle="esta semana" />
              <MetricCard label="Lanzamientos" value={competitorAlerts.filter(a => a.type === "product").length} color="text-primary" subtitle="nuevos productos" />
            </div>

            {/* Alerts */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <div className="mb-4 flex items-center justify-between">
                <div><h2 className="text-sm font-semibold">Alertas de competidores</h2><p className="text-[10px] text-muted">Movimientos recientes que pueden impactar tu negocio</p></div>
                <span className="flex items-center gap-1.5 rounded-full bg-danger/10 px-2.5 py-1 text-[10px] font-bold text-danger">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-danger animate-gentlePulse" />
                  {competitorAlerts.filter(a => a.severity === "high").length} urgentes
                </span>
              </div>
              <div className="space-y-2">
                {competitorAlerts.map((a) => (
                  <div key={a.id} className={`rounded-lg border p-3 ${a.severity === "high" ? "border-danger/20 bg-danger/[0.03]" : a.severity === "medium" ? "border-warning/20 bg-warning/[0.03]" : "border-border bg-background"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] ${a.type === "price" ? "bg-danger/10 text-danger" : a.type === "product" ? "bg-primary/10 text-primary" : "bg-warning/10 text-warning"}`}>
                          {a.type === "price" ? "$" : a.type === "product" ? "+" : "★"}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">{a.title}</p>
                          <p className="mt-0.5 text-xs text-muted leading-relaxed">{a.detail}</p>
                          <div className="mt-1.5 flex items-center gap-2 text-[10px] text-muted"><span>{a.competitor}</span><span>·</span><span>{a.time}</span></div>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${a.severity === "high" ? "bg-danger/10 text-danger" : a.severity === "medium" ? "bg-warning/10 text-warning" : "bg-surface-hover text-muted"}`}>
                        {a.severity === "high" ? "URGENTE" : a.severity === "medium" ? "MEDIO" : "INFO"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitor map */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <h2 className="mb-1 text-sm font-semibold">Mapa de competidores</h2>
              <p className="mb-4 text-[10px] text-muted">Cómo se posiciona cada competidor vs Nike Argentina</p>
              <div className="space-y-2.5">
                {competitors.map((c) => (
                  <div key={c.name} className="rounded-lg border border-border bg-background p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground/5 text-xs font-bold text-foreground">{c.name.split(" ")[0].slice(0, 2).toUpperCase()}</div>
                        <div>
                          <p className="text-sm font-bold text-foreground">{c.name}</p>
                          <p className="text-[11px] text-muted">{c.products} productos en running</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${c.threat === "alta" ? "bg-danger/10 text-danger" : c.threat === "media" ? "bg-warning/10 text-warning" : "bg-surface-hover text-muted"}`}>
                          Amenaza {c.threat}
                        </span>
                        <span className={`text-xs font-semibold ${c.trend === "up" ? "text-danger" : c.trend === "down" ? "text-success" : "text-muted"}`}>
                          {c.trend === "up" ? "↑ creciendo" : c.trend === "down" ? "↓ cayendo" : "→ estable"}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <p className="text-[10px] text-muted mb-1">Win rate vs nosotros</p>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                            <div className="h-full rounded-full bg-danger/60" style={{ width: `${c.winRateVsUs}%` }} />
                          </div>
                          <span className="text-xs font-bold text-foreground">{c.winRateVsUs}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted mb-1">Fuerte en</p>
                        <p className="text-xs font-medium text-foreground">{c.strongIn}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted mb-1">Débil en</p>
                        <p className="text-xs font-medium text-foreground">{c.weakIn}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitive reports */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <div className="mb-4 flex items-center justify-between">
                <div><h2 className="text-sm font-semibold">Informes competitivos</h2><p className="text-[10px] text-muted">Análisis de mercado y competencia por HereAI</p></div>
                <span className="rounded-full bg-danger/10 px-2.5 py-1 text-[10px] font-semibold text-danger">{competitiveReports.length} análisis</span>
              </div>
              <div className="space-y-2">
                {competitiveReports.map((r) => (
                  <div key={r.id} className="rounded-lg border border-border bg-background transition-colors hover:bg-surface/60">
                    <button onClick={() => setExpandedReport(expandedReport === r.id + 100 ? null : r.id + 100)} className="flex w-full items-center gap-3 p-3 text-left">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-danger/10 text-danger">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2"><p className="text-sm font-semibold text-foreground">{r.title}</p><span className="rounded bg-danger/10 px-1.5 py-0.5 text-[9px] font-medium text-danger">{r.type}</span></div>
                        <p className="text-[11px] text-muted">{r.date}</p>
                      </div>
                      <svg className={`h-4 w-4 shrink-0 text-muted transition-transform ${expandedReport === r.id + 100 ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {expandedReport === r.id + 100 && (
                      <div className="border-t border-border/50 px-3 pb-3 pt-2 animate-fadeIn">
                        <p className="text-xs leading-relaxed text-foreground/80">{r.summary}</p>
                        <div className="mt-3 flex gap-3">
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-success">{r.metrics.winRate}</p><p className="text-[9px] text-muted">Win Rate</p></div>
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-primary">{r.metrics.demand}</p><p className="text-[9px] text-muted">Demand</p></div>
                          <div className="rounded-lg bg-surface px-3 py-1.5 text-center"><p className="text-xs font-bold text-foreground">{r.metrics.comparativas}</p><p className="text-[9px] text-muted">Comparativas</p></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Trends */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <h2 className="mb-4 text-sm font-semibold">Tendencias del mercado</h2>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {mockTrends.map((t) => (
                  <div key={t.query} className="flex items-center justify-between rounded-lg border border-border/50 bg-background px-3 py-2">
                    <span className="text-xs">{t.query}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted">{t.searches.toLocaleString()}</span>
                      <span className={`text-xs font-semibold ${t.trend === "up" ? "text-success" : t.trend === "down" ? "text-danger" : "text-muted"}`}>
                        {t.trend === "up" ? "↑" : t.trend === "down" ? "↓" : "→"} {t.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {showSellerAuth && <SellerAuthModal onClose={() => setShowSellerAuth(false)} onLogin={sellerLogin} />}
      {showSellerProfile && <SellerProfileModal onClose={() => setShowSellerProfile(false)} onLogout={sellerLogout} />}
    </div>
  );
}
