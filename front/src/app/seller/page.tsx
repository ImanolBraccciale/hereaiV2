"use client";

import { useState } from "react";
import Header from "@/components/shared/Header";
import { mockSellerMetrics, mockSellerProducts, mockOpportunities, mockTrends } from "@/data/mock";

function MetricCard({ label, value, subtitle, color = "text-foreground" }: { label: string; value: string | number; subtitle?: string; color?: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${color}`}>{value}</p>
      {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
    </div>
  );
}

function ScoreBar({ value, max = 10, color }: { value: number; max?: number; color: string }) {
  const pct = (value / max) * 100;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-hover">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function saturationColor(sat: string) {
  if (sat === "Alta") return "text-danger";
  if (sat === "Media") return "text-warning";
  return "text-success";
}

export default function SellerDashboard() {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);

  const handleSellerChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setChatInput("");

    setTimeout(() => {
      let response = "";
      const q = userMsg.toLowerCase();

      if (q.includes("oportunidad") || q.includes("categoría") || q.includes("lanzar")) {
        response = `Trail Running tiene Demand Score 8.7 pero Saturation Score 2.1 — hay alta demanda y poca oferta optimizada. 340 compradores buscaron trail este mes. Tu competidor más cercano solo tiene 2 modelos. Si lanzás un producto en gama media ($60K-$90K) cubrís el gap más grande. También Running Indoor está creciendo por trabajo remoto (Demand 6.2, Saturation 1.8).`;
      } else if (q.includes("margen") || q.includes("precio")) {
        response = `Tu Vomero 18 tiene el mejor Margin Score (8.1) pero Demand Score bajo (4.2). Podrías subirle el precio un 10% sin perder ventas. En cambio, tu Pegasus 41 tiene margen ajustado (6.8) pero es el más demandado — no tocaría su precio. Donde más margen podés ganar es en la categoría Trail si lanzás producto nuevo.`;
      } else if (q.includes("perdiendo") || q.includes("competitividad") || q.includes("competencia")) {
        response = `Estás perdiendo en "zapatillas casual" — tu Air Max 90 pierde comparativas por reviews (tu 4.2 vs competencia 4.6). En "running gama media" perdés por precio contra un competidor que está $3.500 más barato. Recomendación: enfocate en conseguir más reviews para Air Max 90, tendría más impacto que bajar el precio.`;
      } else {
        response = `Tu Pegasus 41 sigue dominando running urbano con win rate del 68%. Tenés 3 oportunidades de categorías sin cubrir (Trail Running, Running Indoor, Trekking Urbano). Tu Demand Score promedio es 8.2 — muy por encima del mercado. ¿Sobre qué querés profundizar?`;
      }

      setChatMessages((prev) => [...prev, { role: "assistant", content: response }]);
    }, 1200);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-4 pt-20 pb-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard — Nike Argentina</h1>
            <p className="text-sm text-muted">Motor de decisión estratégica</p>
          </div>
          <div className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-muted">
            Marzo 2026
          </div>
        </div>

        {/* Metrics grid */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <MetricCard label="Comparativas" value={mockSellerMetrics.totalComparisons.toLocaleString()} />
          <MetricCard label="Win Rate" value={`${mockSellerMetrics.winRate}%`} color="text-success" />
          <MetricCard label="Top Producto" value={mockSellerMetrics.topProduct} subtitle={`${mockSellerMetrics.topProductWins} wins`} />
          <MetricCard label="Demand Score" value={mockSellerMetrics.demandScoreAvg} color="text-primary" />
          <MetricCard label="Oportunidades" value={mockSellerMetrics.opportunitiesDetected} color="text-warning" />
          <MetricCard label="Productos" value={mockSellerProducts.length} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left column */}
          <div className="flex flex-col gap-6">
            {/* Products table */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <h2 className="mb-4 text-sm font-semibold">Scores de tus productos</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted">
                      <th className="pb-2 font-medium">Producto</th>
                      <th className="pb-2 font-medium">Demand</th>
                      <th className="pb-2 font-medium">Margin</th>
                      <th className="pb-2 font-medium">Saturación</th>
                      <th className="pb-2 font-medium">Win Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockSellerProducts.map((p) => (
                      <tr key={p.name} className="border-b border-border/50 last:border-0">
                        <td className="py-3 font-medium">{p.name}</td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <span className="w-8 text-xs">{p.demand}</span>
                            <ScoreBar value={p.demand} color="bg-primary" />
                          </div>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <span className="w-8 text-xs">{p.margin}</span>
                            <ScoreBar value={p.margin} color="bg-success" />
                          </div>
                        </td>
                        <td className={`py-3 text-xs font-semibold ${saturationColor(p.saturation)}`}>
                          {p.saturation}
                        </td>
                        <td className="py-3 text-xs">
                          {Math.round((p.wins / p.comparisons) * 100)}%
                          <span className="ml-1 text-muted">({p.wins}/{p.comparisons})</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Opportunities */}
            <div className="rounded-xl border border-border bg-surface p-4">
              <h2 className="mb-4 text-sm font-semibold">Oportunidades detectadas</h2>
              <div className="flex flex-col gap-3">
                {mockOpportunities.map((opp) => (
                  <div key={opp.category} className="rounded-lg border border-warning/20 bg-warning/5 p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{opp.category}</span>
                      <div className="flex gap-2">
                        <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                          Demand {opp.demandScore}
                        </span>
                        <span className="rounded bg-success/10 px-2 py-0.5 text-[10px] text-success">
                          Sat. {opp.saturationScore}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 text-xs text-muted">{opp.insight}</p>
                    <p className="mt-1 text-[10px] text-muted">{opp.searches} búsquedas este mes</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — Strategic chat */}
          <div className="flex flex-col rounded-xl border border-border bg-surface">
            <div className="border-b border-border p-4">
              <h2 className="text-sm font-semibold">Chat estratégico</h2>
              <p className="text-xs text-muted">Preguntale a HereAI sobre tu negocio</p>
            </div>

            <div className="flex flex-1 flex-col">
              <div className="flex-1 overflow-y-auto p-4" style={{ minHeight: "300px", maxHeight: "500px" }}>
                {chatMessages.length === 0 && (
                  <div className="flex flex-col gap-2">
                    <p className="mb-3 text-xs text-muted">Sugerencias:</p>
                    {[
                      "¿Qué categoría tiene más oportunidad?",
                      "¿Dónde estoy perdiendo competitividad?",
                      "¿Qué margen puedo mejorar?",
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => {
                          setChatInput(suggestion);
                          setChatMessages([{ role: "user", content: suggestion }]);
                          setChatInput("");
                          setTimeout(() => {
                            const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
                            // trigger response
                            const q = suggestion.toLowerCase();
                            let response = "";
                            if (q.includes("oportunidad")) {
                              response = `Trail Running tiene Demand Score 8.7 pero Saturation Score 2.1 — hay alta demanda y poca oferta optimizada. 340 compradores buscaron trail este mes. Si lanzás un producto en gama media ($60K-$90K) cubrís el gap más grande.`;
                            } else if (q.includes("perdiendo")) {
                              response = `Estás perdiendo en "zapatillas casual" — tu Air Max 90 pierde por reviews (4.2 vs 4.6). Recomendación: conseguir más reviews tendría más impacto que bajar el precio.`;
                            } else {
                              response = `Tu Vomero 18 tiene el mejor Margin Score (8.1) pero Demand bajo (4.2). Podrías subir el precio un 10% sin perder ventas.`;
                            }
                            setChatMessages((prev) => [...prev, { role: "assistant", content: response }]);
                          }, 1200);
                        }}
                        className="rounded-lg border border-border bg-surface-hover px-3 py-2 text-left text-xs text-muted transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                {chatMessages.map((msg, i) => (
                  <div key={i} className={`mb-3 ${msg.role === "user" ? "flex justify-end" : ""}`}>
                    {msg.role === "user" ? (
                      <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-3 py-2 text-xs text-white">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-[10px] font-bold text-primary">H</span>
                        </div>
                        <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-surface-hover px-3 py-2 text-xs leading-relaxed">
                          {msg.content}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSellerChat} className="border-t border-border p-3">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Preguntá sobre tu negocio..."
                    className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted"
                  />
                  <button
                    type="submit"
                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-primary-hover"
                  >
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Trends */}
        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-4 text-sm font-semibold">Tendencias del mercado</h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {mockTrends.map((t) => {
              const arrow = t.trend === "up" ? "\u2191" : t.trend === "down" ? "\u2193" : "\u2192";
              const color = t.trend === "up" ? "text-success" : t.trend === "down" ? "text-danger" : "text-muted";
              return (
                <div key={t.query} className="flex items-center justify-between rounded-lg border border-border/50 bg-background px-3 py-2">
                  <span className="text-xs">{t.query}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted">{t.searches.toLocaleString()}</span>
                    <span className={`text-xs font-semibold ${color}`}>{arrow} {t.percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
