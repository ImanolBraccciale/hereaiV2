"use client";

import { useState, useMemo } from "react";
import Header from "@/components/shared/Header";
import ChatInput from "@/components/chat/ChatInput";
import VsComparison from "@/components/chat/VsComparison";
import ProductModal from "@/components/chat/ProductModal";
import UserProfileCard from "@/components/chat/UserProfileCard";
import TypingIndicator from "@/components/chat/TypingIndicator";
import DailyDealBanner from "@/components/shared/DailyDealBanner";
import FilterChips, { ActiveFilters, applyFilters } from "@/components/shared/FilterChips";
import CategoryTile from "@/components/shared/CategoryTile";
import ProductCardEnhanced from "@/components/shared/ProductCardEnhanced";
import MobileBottomNav from "@/components/shared/MobileBottomNav";
import TrendingSidebar from "@/components/shared/TrendingSidebar";
import FlashDealsSidebar from "@/components/shared/FlashDealsSidebar";
import { useWishlist } from "@/hooks/useWishlist";
import { useCompareList } from "@/hooks/useCompareList";
import {
  mockProducts,
  mockTrends,
  mockComparisons,
  mockDailyDeal,
  mockUsers,
  suggestedQueries,
  categories,
  formatPrice,
  type Product,
  type Comparison,
  type UserProfile,
} from "@/data/mock";

interface VsData {
  productA: Product;
  productB: Product;
  verdict: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendation?: { product: Product; alternatives: Product[]; verdict: string };
  vs?: VsData;
  otherPhones?: Product[];
  userProfile?: UserProfile;
  followUps?: string[];
}

/* ── Home components ── */

function TrendBadge({ query, searches, percentage, trend, onClick }: { query: string; searches: number; percentage: number; trend: string; onClick: () => void }) {
  const arrow = trend === "up" ? "\u2191" : trend === "down" ? "\u2193" : "\u2192";
  const color = trend === "up" ? "text-success" : trend === "down" ? "text-danger" : "text-muted";
  return (
    <button onClick={onClick} className="flex w-full items-center justify-between rounded-lg border border-border bg-surface px-3 py-2.5 text-left transition-colors hover:border-primary/30">
      <span className="text-sm">{query}</span>
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted">{searches.toLocaleString()}</span>
        <span className={`text-xs font-semibold ${color}`}>{arrow} {percentage}%</span>
      </div>
    </button>
  );
}

function ComparisonPreview({ comp, onClick }: { comp: Comparison; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full rounded-lg border border-border bg-surface p-3 text-left transition-all hover:border-primary/30">
      <p className="text-[10px] font-medium text-primary">{comp.category}</p>
      <p className="text-sm font-semibold">{comp.title}</p>
      <p className="mt-0.5 text-xs text-muted line-clamp-1">{comp.description}</p>
    </button>
  );
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [homeFilters, setHomeFilters] = useState<ActiveFilters>({ priceRange: null, brand: null, use: null });
  const showHome = messages.length === 0;

  const wishlist = useWishlist();
  const compareList = useCompareList();

  const filteredProducts = useMemo(() => {
    const sorted = [...mockProducts].sort((a, b) => b.demandScore - a.demandScore);
    const hasAnyFilter = homeFilters.priceRange || homeFilters.brand || homeFilters.use;
    if (!hasAnyFilter) return sorted.slice(0, 12);
    return applyFilters(sorted, homeFilters);
  }, [homeFilters]);

  const simulateResponse = (query: string) => {
    setIsTyping(true);

    setTimeout(() => {
      const q = query.toLowerCase();
      let responseText = "";
      let vs: VsData | undefined;
      let otherPhones: Product[] | undefined;
      let recommended: Product | undefined;
      let alternatives: Product[] = [];
      let verdict = "";
      let followUps: string[] = [];
      let userProfile: UserProfile | undefined;

      const phones = mockProducts.filter(p => p.category === "Celulares");

      // ── Samsung vs iPhone (VS comparison) ──
      if (q.includes("samsung vs iphone") || q.includes("s24 vs iphone") || q.includes("galaxy vs iphone")) {
        responseText = "Armé la comparativa completa entre los 2 mejores celulares del mercado:";
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "El S24 Ultra gana por $300K menos, cámara de 200MP, S Pen, y Galaxy AI 100% en español. El iPhone gana en video, chip A18 Pro, y ecosistema Apple. Si ya tenés Mac/iPad, iPhone. Si no, el Samsung es mejor inversión en Argentina.",
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-4"].includes(p.id));
        followUps = ["Xiaomi 14 Ultra vs Samsung S24", "Celulares gama media", "Mejor cámara celular"];

      // ── Gama media (VS comparison) ──
      } else if (q.includes("a55 vs") || q.includes("gama media") || q.includes("celular gama media")) {
        responseText = "Los 2 gama media más vendidos de Argentina frente a frente:";
        vs = {
          productA: phones.find(p => p.id === "cel-5")!,
          productB: phones.find(p => p.id === "cel-6")!,
          verdict: "El A55 gana en confiabilidad: IP67 real, 4 años de updates, y pantalla AMOLED superior. El Redmi tiene carga 120W y más RAM (12GB vs 8GB), pero los 200MP son marketing — el A55 saca mejores fotos de noche. Para uso diario, Samsung A55.",
        };
        otherPhones = phones.filter(p => ["cel-7", "cel-4"].includes(p.id));
        followUps = ["Samsung A55 vs Motorola Edge 50", "Celulares sub-$200K", "Mejor celular para fotos"];

      // ── Celulares (genérico → VS del top 2) ──
      } else if (q.includes("celular") || q.includes("telefono") || q.includes("smartphone") || q.includes("500")) {
        responseText = `Analicé ${phones.length} celulares en 3 tiendas. Acá va la comparativa de los 2 mejores:`;
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "El S24 Ultra domina en cámara (200MP), tiene S Pen, y cuesta $300K menos. El iPhone gana en chip y video. Para la mayoría en Argentina, Samsung es la mejor opción.",
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-5", "cel-4"].includes(p.id));
        followUps = ["Samsung vs iPhone", "Celular gama media", "Celulares sub-$200K", "Xiaomi 14 Ultra análisis"];

      // ── iPhone / Apple (VS comparison) ──
      } else if (q.includes("iphone") || (q.includes("apple") && !q.includes("macbook") && !q.includes("airpod"))) {
        responseText = "Análisis del iPhone 16 Pro Max frente a su principal rival:";
        vs = {
          productA: phones.find(p => p.id === "cel-2")!,
          productB: phones.find(p => p.id === "cel-1")!,
          verdict: "El iPhone 16 Pro Max tiene el chip más potente (A18 Pro) y el mejor video del mercado. Pero cuesta $300K más que el S24 Ultra en Argentina. Si ya tenés Mac/iPad, el ecosistema Apple justifica el precio. Si no, Samsung te da más por menos.",
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-8"].includes(p.id));
        followUps = ["MacBook Air M4 análisis", "AirPods Pro 2 review", "Samsung vs iPhone"];

      // ── Xiaomi (VS comparison) ──
      } else if (q.includes("xiaomi")) {
        responseText = "El Xiaomi 14 Ultra frente al líder del mercado:";
        vs = {
          productA: phones.find(p => p.id === "cel-3")!,
          productB: phones.find(p => p.id === "cel-1")!,
          verdict: "El Xiaomi 14 Ultra tiene cámara Leica excepcional y carga de 90W (vs 45W del Samsung). Cuesta $370K menos. Pero tiene peor soporte local, MIUI con publicidad, y solo 4 años de updates vs 7 de Samsung. Mejor calidad-precio, pero más riesgoso a largo plazo.",
        };
        otherPhones = phones.filter(p => ["cel-6", "cel-4"].includes(p.id));
        followUps = ["Samsung vs iPhone", "Celular gama media Xiaomi", "Mejores cámaras celular"];

      // ── Contame sobre [celular] → VS con el #1 ──
      } else if (q.includes("contame") || q.includes("más sobre")) {
        const nameQ = q.replace(/contame (más )?sobre /i, "").trim();
        const found = phones.find(p => p.name.toLowerCase().includes(nameQ));
        if (found && found.phoneSpecs) {
          const rival = phones.filter(p => p.id !== found.id && p.phoneSpecs).sort((x, y) => y.phoneSpecs!.puntuacion - x.phoneSpecs!.puntuacion)[0];
          responseText = `Comparativa completa del ${found.name} vs su principal rival:`;
          vs = {
            productA: found,
            productB: rival,
            verdict: `${found.pros[0]}. ${found.description}`,
          };
          otherPhones = phones.filter(p => p.id !== found.id && p.id !== rival.id).slice(0, 2);
          followUps = [`${rival.name} análisis`, `Mejores celulares 2026`];
        } else {
          // Non-phone product: use recommendation card
          const foundAny = mockProducts.find(p => p.name.toLowerCase().includes(nameQ));
          if (foundAny) {
            recommended = foundAny;
            alternatives = mockProducts.filter(p => p.category === foundAny.category && p.id !== foundAny.id).slice(0, 3);
            responseText = `Acá va mi análisis del ${foundAny.name}:`;
            verdict = `${foundAny.pros[0]}. ${foundAny.description}`;
            followUps = alternatives.slice(0, 2).map(p => `Contame sobre ${p.name}`);
          } else {
            responseText = "No encontré ese producto. Probá con otra búsqueda:";
            followUps = ["Mejor celular 2026", "Notebook para trabajar", "Auriculares calidad-precio"];
          }
        }

      // ── Non-phone categories use RecommendationCard ──
      } else if (q.includes("zapatilla") || q.includes("running") || q.includes("correr")) {
        recommended = mockProducts.find(p => p.id === "zap-1")!;
        alternatives = mockProducts.filter(p => ["zap-2", "zap-3"].includes(p.id));
        responseText = "Comparé las 3 mejores zapatillas running para asfalto:";
        verdict = "La Pegasus 41 es la más versátil: 800+ km de vida, talle fiel, y sirve para todo. Saucony Ride 17 es más cómoda pero dura menos. Ultraboost es imbatible en lluvia.";
        followUps = ["Zapatillas para trail", "Nike vs Adidas running", "Mejores zapatillas sub-$50K"];

      } else if (q.includes("notebook") || q.includes("laptop") || q.includes("trabajar")) {
        recommended = mockProducts.find(p => p.id === "note-1")!;
        alternatives = mockProducts.filter(p => ["note-2", "note-4", "note-3"].includes(p.id));
        responseText = "Analicé las mejores notebooks por perfil de uso:";
        verdict = "MacBook Air M4: 18hs batería, silenciosa, M4 vuela. Windows corporativo: ThinkPad X1. Presupuesto: Acer Aspire 5 por $630K.";
        followUps = ["Notebook para programar", "Notebook gaming", "Notebooks sub-$800K"];

      } else if (q.includes("auricular") || q.includes("bluetooth") || q.includes("anc") || q.includes("calidad-precio")) {
        recommended = mockProducts.find(p => p.id === "auri-1")!;
        alternatives = mockProducts.filter(p => ["auri-2", "auri-4", "auri-3"].includes(p.id));
        responseText = "Comparé auriculares de $25K hasta $400K:";
        verdict = "Sony XM5: mejor sonido y ANC del mercado. iPhone users: AirPods Pro 2. Budget: QCY MeloBuds por $25K sorprenden.";
        followUps = ["QCY MeloBuds review", "Auriculares para llamadas", "Sony XM5 vs Bose"];

      } else if (q.includes("macbook") || q.includes("airpod")) {
        recommended = mockProducts.find(p => p.id === "note-1") || mockProducts.find(p => p.id === "auri-2")!;
        alternatives = mockProducts.filter(p => p.category === recommended!.category && p.id !== recommended!.id).slice(0, 3);
        responseText = `Análisis del ${recommended!.name}:`;
        verdict = `${recommended!.pros[0]}. ${recommended!.description}`;
        followUps = ["Samsung vs iPhone", "Notebook para trabajar"];

      // ── User profile search ──
      } else if (q.includes("@") || q.includes("imanol") || q.includes("usuario") || q.includes("perfil")) {
        const usernameMatch = q.match(/@?([a-z0-9_]+)/);
        const username = usernameMatch?.[1] || "";
        const foundUser = mockUsers[username] || mockUsers["imanol1234"];
        if (foundUser) {
          responseText = `Encontré el perfil de @${foundUser.username}. Acá va el análisis completo:`;
          userProfile = foundUser;
          followUps = ["Regalos para imanol1234", "Mejores manga 2026", "Juegos de mesa recomendados"];
        } else {
          responseText = "No encontré ese usuario. Probá con otro nombre:";
          followUps = ["@imanol1234", "Mejor celular 2026"];
        }

      // ── Default → VS del celular top 2 ──
      } else {
        responseText = "Te muestro la comparativa de los 2 celulares más buscados en Argentina:";
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "Si me contás qué buscás (categoría, presupuesto, para qué lo vas a usar), puedo armar una comparativa personalizada.",
        };
        otherPhones = phones.filter(p => ["cel-5", "cel-3"].includes(p.id));
        followUps = ["Mejor celular 2026", "Notebook para trabajar", "Auriculares calidad-precio", "Celular gama media"];
      }

      const newMessage: Message = {
        id: `${Date.now()}`,
        role: "assistant",
        content: responseText,
        vs,
        otherPhones,
        recommendation: recommended ? { product: recommended, alternatives, verdict } : undefined,
        userProfile,
        followUps,
      };

      setMessages((prev) => [...prev, newMessage]);
      setIsTyping(false);
    }, 1800);
  };

  const handleSend = (message: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: message },
    ]);
    simulateResponse(message);
  };

  const chatActive = messages.length > 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 pt-14">
        {/* Sidebar izquierdo - oculto en mobile */}
        <aside className="hidden lg:block w-[280px] flex-shrink-0">
          <TrendingSidebar onSearchClick={handleSend} />
        </aside>

      <main className="flex w-full min-w-0 max-w-4xl flex-1 flex-col mx-auto">
        {showHome ? (
          <div className="flex flex-1 flex-col px-4 py-6 pb-24 md:pb-6">
            {/* Hero */}
            <div className="mb-6 text-center">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Encontrá el <span className="text-primary">mejor producto</span>
              </h1>
              <p className="mt-2 text-sm text-muted">
                Comparamos precios entre MercadoLibre, Tienda Nube y Shopify. Recomendaciones reales, no publicidad.
              </p>
            </div>

            {/* Chat input */}
            <div className="mb-6">
              <ChatInput onSend={handleSend} />
            </div>

            {/* Daily Deal Banner */}
            <div className="mb-6">
              <DailyDealBanner
                deal={mockDailyDeal}
                onClickDeal={() => setSelectedProduct(mockDailyDeal.product)}
              />
            </div>

            {/* Filter Chips */}
            <div className="mb-6">
              <FilterChips onFilterChange={setHomeFilters} />
            </div>

            {/* Suggested queries */}
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {suggestedQueries.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted transition-all hover:border-primary/50 hover:text-primary"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Categories (tiles with images) */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-muted">Categorías</h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {categories.map((cat) => (
                  <CategoryTile key={cat.name} category={cat} onClick={() => handleSend(`Mejores ${cat.name.toLowerCase()} 2026`)} />
                ))}
              </div>
            </div>

            {/* Enhanced Product Cards grid */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-muted">
                Productos destacados
                {filteredProducts.length < mockProducts.length && (
                  <span className="ml-2 text-xs font-normal">({filteredProducts.length} resultados)</span>
                )}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {filteredProducts.map((p) => (
                  <ProductCardEnhanced
                    key={p.id}
                    product={p}
                    onClickProduct={setSelectedProduct}
                    isWishlisted={wishlist.isWishlisted(p.id)}
                    onToggleWishlist={wishlist.toggle}
                    isComparing={compareList.isInList(p.id)}
                    onToggleCompare={compareList.toggle}
                    compareFull={compareList.isFull}
                  />
                ))}
              </div>
            </div>

            {/* Popular comparisons */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-muted">Comparativas populares</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {mockComparisons.slice(0, 4).map((comp) => (
                  <ComparisonPreview key={comp.id} comp={comp} onClick={() => handleSend(comp.title)} />
                ))}
              </div>
            </div>

            {/* Trends */}
            <div>
              <h2 className="mb-3 text-sm font-semibold text-muted">Tendencias</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {mockTrends.map((t) => (
                  <TrendBadge key={t.query} {...t} onClick={() => handleSend(t.query)} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* CHAT STATE */
          <div className="flex flex-1 flex-col">
            {/* Back button */}
            <button
              onClick={() => setMessages([])}
              className="sticky top-14 z-10 flex items-center gap-1 border-b border-border bg-white/90 px-4 py-2 text-xs text-muted backdrop-blur-xl transition-colors hover:text-primary"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Nueva búsqueda
            </button>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div key={msg.id} className="mb-5 animate-fadeInUp">
                  {msg.role === "user" ? (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-4 py-2.5 text-sm text-white shadow-sm">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {/* AI intro text */}
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-xs font-bold text-primary">H</span>
                        </div>
                        <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-surface px-4 py-2.5 text-sm leading-relaxed">
                          {msg.content}
                        </div>
                      </div>

                      {/* VS Comparison (celulares) */}
                      {msg.vs && (
                        <VsComparison
                          productA={msg.vs.productA}
                          productB={msg.vs.productB}
                          aiVerdict={msg.vs.verdict}
                          otherPhones={msg.otherPhones}
                          onOpenProduct={(p) => setSelectedProduct(p)}
                        />
                      )}

                      {/* Recommendation (non-phone categories) */}
                      {msg.recommendation && (
                        <div>
                          {/* AI verdict */}
                          <div className="rounded-xl border border-primary/10 bg-gradient-to-r from-primary/[0.04] to-transparent px-4 py-3 mb-3">
                            <p className="text-[13px] leading-relaxed">
                              <span className="font-bold text-primary">Veredicto HereAI</span>
                              <span className="mx-1.5 text-muted">—</span>
                              <span className="text-foreground/80">{msg.recommendation.verdict}</span>
                            </p>
                          </div>

                          {/* Recommended + alternatives as clickable pills */}
                          <div className="flex flex-col gap-2">
                            {[msg.recommendation.product, ...msg.recommendation.alternatives].map((p, idx) => (
                              <button
                                key={p.id}
                                onClick={() => setSelectedProduct(p)}
                                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all hover:shadow-sm ${
                                  idx === 0
                                    ? "border-primary/30 bg-primary/[0.03] hover:border-primary/50"
                                    : "border-border bg-white hover:border-primary/30"
                                }`}
                              >
                                <img src={p.image} alt={p.name} className="h-14 w-14 flex-shrink-0 rounded-lg object-cover" />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    {idx === 0 && (
                                      <span className="rounded bg-primary px-1.5 py-0.5 text-[9px] font-bold text-white">RECOMENDADO</span>
                                    )}
                                    <span className="text-[10px] text-muted">{p.brand}</span>
                                  </div>
                                  <p className="mt-0.5 text-sm font-bold leading-tight">{p.name}</p>
                                  <div className="mt-1 flex items-center gap-3">
                                    <span className="text-sm font-bold text-primary">{formatPrice(p.bestPrice)}</span>
                                    <span className="text-[10px] text-secondary">&#9733; {p.rating} ({p.reviewCount})</span>
                                    <span className="text-[10px] text-muted">{p.platforms.length} tiendas</span>
                                  </div>
                                </div>
                                <span className="text-xs font-medium text-primary">Ver detalle</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* User profile */}
                      {msg.userProfile && (
                        <div>
                          <UserProfileCard user={msg.userProfile} />
                        </div>
                      )}

                      {/* Follow-up suggestions */}
                      {msg.followUps && msg.followUps.length > 0 && (
                        <div className="ml-11 flex flex-wrap gap-2 pt-1">
                          {msg.followUps.map((fu) => (
                            <button
                              key={fu}
                              onClick={() => handleSend(fu)}
                              className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary transition-all hover:bg-primary/10 hover:border-primary/40"
                            >
                              {fu}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && <TypingIndicator />}
            </div>

            <div className="sticky bottom-0 border-t border-border bg-white/90 px-4 py-3 backdrop-blur-xl">
              <ChatInput onSend={handleSend} disabled={isTyping} />
            </div>
          </div>
        )}
      </main>

        {/* Sidebar derecho - oculto en mobile */}
        <aside className="hidden lg:block w-[280px] flex-shrink-0">
          <FlashDealsSidebar onClickDeal={() => setSelectedProduct(null)} />
        </aside>
      </div>

      {/* Mobile Bottom Nav */}
      <MobileBottomNav
        compareCount={compareList.count}
        wishlistCount={wishlist.count}
        chatActive={chatActive}
      />

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
