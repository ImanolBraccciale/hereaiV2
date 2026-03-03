"use client";

import { useState, useMemo } from "react";
import Header from "@/components/shared/Header";
import ChatInput from "@/components/chat/ChatInput";
import VsComparison from "@/components/chat/VsComparison";
import AiAnalysisCard from "@/components/chat/AiAnalysisCard";
import type { QuickTake, AiAnalysis } from "@/components/chat/AiAnalysisCard";
import ProductModal from "@/components/chat/ProductModal";
import UserProfileCard from "@/components/chat/UserProfileCard";
import TypingIndicator from "@/components/chat/TypingIndicator";
import DailyDealBanner from "@/components/shared/DailyDealBanner";
import CategoryTile from "@/components/shared/CategoryTile";
import ProductCardEnhanced from "@/components/shared/ProductCardEnhanced";
import MobileBottomNav from "@/components/shared/MobileBottomNav";
import TrendingSidebar from "@/components/shared/TrendingSidebar";
import AiInsightsSidebar from "@/components/shared/AiInsightsSidebar";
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
  quickTakes?: QuickTake[];
  aiAnalysis?: AiAnalysis;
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
  const showHome = messages.length === 0;

  const wishlist = useWishlist();
  const compareList = useCompareList();

  const filteredProducts = useMemo(() => {
    return [...mockProducts].sort((a, b) => b.demandScore - a.demandScore).slice(0, 8);
  }, []);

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
      let quickTakesData: QuickTake[] | undefined;
      let aiAnalysisData: AiAnalysis | undefined;

      const phones = mockProducts.filter(p => p.category === "Celulares");

      // ── Samsung vs iPhone (VS comparison) ──
      if (q.includes("samsung vs iphone") || q.includes("s24 vs iphone") || q.includes("galaxy vs iphone")) {
        responseText = "La batalla de los dos titanes del mercado argentino. Comparé precios en 3 tiendas, specs técnicas y experiencia real de uso para darte una respuesta clara.";
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "El S24 Ultra gana por $300K menos, cámara de 200MP, S Pen, y Galaxy AI 100% en español. El iPhone gana en video, chip A18 Pro, y ecosistema Apple. Si ya tenés Mac/iPad, iPhone. Si no, el Samsung es mejor inversión en Argentina.",
        };
        quickTakesData = [
          { icon: "trophy", text: "Samsung gana 4 de 6 categorías técnicas en nuestra comparativa", highlight: true },
          { icon: "wallet", text: "$300K más barato que el iPhone 16 Pro Max en Argentina" },
          { icon: "camera", text: "200MP vs 48MP — mejor zoom óptico (5x vs 3x) y modo noche" },
          { icon: "bolt", text: "Galaxy AI funciona 100% en español, Apple Intelligence todavía no" },
          { icon: "warning", text: "Si ya tenés Mac o iPad, el ecosistema Apple puede justificar la diferencia" },
        ];
        aiAnalysisData = {
          winner: "Samsung Galaxy S24 Ultra",
          winnerReason: "Mejor relación precio-calidad en Argentina",
          confidence: "alta",
          detailLines: [
            "Para la mayoría de usuarios en Argentina que no están atados al ecosistema Apple, el S24 Ultra ofrece más tecnología por menos plata. La cámara de 200MP, el S Pen incluido y Galaxy AI en español lo hacen imbatible en su rango.",
          ],
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-4"].includes(p.id));
        followUps = ["Xiaomi 14 Ultra vs Samsung S24", "Celulares gama media", "Mejor cámara celular"];

      // ── Gama media (VS comparison) ──
      } else if (q.includes("a55 vs") || q.includes("gama media") || q.includes("celular gama media")) {
        responseText = "Analicé los 2 gama media más vendidos de Argentina. La diferencia de precio es chica, pero la experiencia a largo plazo cambia mucho según cuál elijas.";
        vs = {
          productA: phones.find(p => p.id === "cel-5")!,
          productB: phones.find(p => p.id === "cel-6")!,
          verdict: "El A55 gana en confiabilidad: IP67 real, 4 años de updates, y pantalla AMOLED superior. El Redmi tiene carga 120W y más RAM (12GB vs 8GB), pero los 200MP son marketing — el A55 saca mejores fotos de noche. Para uso diario, Samsung A55.",
        };
        quickTakesData = [
          { icon: "trophy", text: "Samsung A55 gana en durabilidad: IP67, 4 años de actualizaciones garantizadas", highlight: true },
          { icon: "bolt", text: "Redmi Note 13 Pro carga a 120W — de 0 a 100% en 19 minutos" },
          { icon: "camera", text: "Los 200MP de Redmi son marketing: el A55 saca mejores fotos de noche" },
          { icon: "check", text: "Pantalla AMOLED del A55 tiene mejor calibración de colores" },
        ];
        aiAnalysisData = {
          winner: "Samsung Galaxy A55",
          winnerReason: "Mejor inversión a largo plazo en gama media",
          confidence: "alta",
          detailLines: [
            "Si buscás un celular que dure 3+ años sin problemas, el A55 es la apuesta segura. Mejor soporte, resistencia al agua real y una pantalla que se ve increíble. El Redmi solo conviene si la carga ultra rápida es prioridad para vos.",
          ],
        };
        otherPhones = phones.filter(p => ["cel-7", "cel-4"].includes(p.id));
        followUps = ["Samsung A55 vs Motorola Edge 50", "Celulares sub-$200K", "Mejor celular para fotos"];

      // ── Celulares (genérico → VS del top 2) ──
      } else if (q.includes("celular") || q.includes("telefono") || q.includes("smartphone") || q.includes("500")) {
        responseText = `Analicé ${phones.length} celulares en 3 tiendas argentinas y los rankeé por rendimiento, cámara, batería y precio. Acá van los 2 que más se destacan, con datos reales.`;
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "El S24 Ultra domina en cámara (200MP), tiene S Pen, y cuesta $300K menos. El iPhone gana en chip y video. Para la mayoría en Argentina, Samsung es la mejor opción calidad-precio.",
        };
        quickTakesData = [
          { icon: "trophy", text: "Samsung S24 Ultra lidera nuestro ranking general con 92 puntos", highlight: true },
          { icon: "wallet", text: "Mejor precio encontrado: $1.100.000 en MercadoLibre (envío gratis)" },
          { icon: "camera", text: "Cámara de 200MP con zoom óptico 5x — la mejor del mercado" },
          { icon: "bolt", text: "Galaxy AI en español: traducción, resumen y edición de fotos con IA" },
          { icon: "warning", text: "Si tu presupuesto es menor a $500K, mirá la gama media" },
        ];
        aiAnalysisData = {
          winner: "Samsung Galaxy S24 Ultra",
          winnerReason: "Mejor celular overall en Argentina por precio y prestaciones",
          confidence: "alta",
          detailLines: [
            "De los " + phones.length + " celulares analizados, el S24 Ultra ofrece el mejor balance entre tecnología de punta y precio en el mercado argentino. Si buscás lo mejor sin importar marca, es la elección más inteligente hoy.",
          ],
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-5", "cel-4"].includes(p.id));
        followUps = ["Samsung vs iPhone", "Celular gama media", "Celulares sub-$200K", "Xiaomi 14 Ultra análisis"];

      // ── iPhone / Apple (VS comparison) ──
      } else if (q.includes("iphone") || (q.includes("apple") && !q.includes("macbook") && !q.includes("airpod"))) {
        responseText = "Analicé el iPhone 16 Pro Max a fondo y lo enfrenté contra su rival directo. En Argentina el precio importa mucho, así que tuve eso en cuenta.";
        vs = {
          productA: phones.find(p => p.id === "cel-2")!,
          productB: phones.find(p => p.id === "cel-1")!,
          verdict: "El iPhone 16 Pro Max tiene el chip más potente (A18 Pro) y el mejor video del mercado. Pero cuesta $300K más que el S24 Ultra en Argentina. Si ya tenés Mac/iPad, el ecosistema justifica el precio. Si no, Samsung te da más por menos.",
        };
        quickTakesData = [
          { icon: "bolt", text: "A18 Pro es el chip más potente del mercado — ideal para gaming y video 4K", highlight: true },
          { icon: "camera", text: "Mejor grabación de video del mercado con ProRes y Action Mode" },
          { icon: "wallet", text: "$300K más caro que el S24 Ultra — la mayor diferencia es el precio" },
          { icon: "check", text: "Ecosistema Apple: si tenés Mac/iPad/AirPods, todo se integra perfecto" },
          { icon: "warning", text: "Apple Intelligence aún no disponible en español en Argentina" },
        ];
        aiAnalysisData = {
          winner: "iPhone 16 Pro Max",
          winnerReason: "Solo si ya estás en el ecosistema Apple",
          confidence: "media",
          detailLines: [
            "El iPhone es un celular excepcional, pero en Argentina su precio es difícil de justificar salvo que ya tengas otros productos Apple. Si empezás de cero, el Samsung S24 Ultra te da más por menos.",
          ],
        };
        otherPhones = phones.filter(p => ["cel-3", "cel-8"].includes(p.id));
        followUps = ["MacBook Air M4 análisis", "AirPods Pro 2 review", "Samsung vs iPhone"];

      // ── Xiaomi (VS comparison) ──
      } else if (q.includes("xiaomi")) {
        responseText = "Xiaomi siempre genera debate: specs increíbles a buen precio, pero con ciertas tradeoffs. Lo enfrenté al Samsung S24 Ultra para que veas la diferencia real.";
        vs = {
          productA: phones.find(p => p.id === "cel-3")!,
          productB: phones.find(p => p.id === "cel-1")!,
          verdict: "El Xiaomi 14 Ultra tiene cámara Leica excepcional y carga de 90W (vs 45W del Samsung). Cuesta $370K menos. Pero tiene peor soporte local, MIUI con publicidad, y solo 4 años de updates vs 7 de Samsung. Mejor calidad-precio, pero más riesgoso a largo plazo.",
        };
        quickTakesData = [
          { icon: "camera", text: "Cámara Leica co-diseñada — fotos con colores más naturales y artísticos", highlight: true },
          { icon: "bolt", text: "Carga de 90W: 0 a 100% en 30 minutos vs 1h15 del Samsung" },
          { icon: "wallet", text: "$370K menos que el S24 Ultra — mejor precio por spec del mercado" },
          { icon: "warning", text: "MIUI tiene publicidad integrada y el soporte local es limitado" },
          { icon: "warning", text: "Solo 4 años de updates vs 7 de Samsung — mayor riesgo a largo plazo" },
        ];
        aiAnalysisData = {
          winner: "Xiaomi 14 Ultra",
          winnerReason: "Mejor calidad-precio si te bancás las tradeoffs de software",
          confidence: "media",
          detailLines: [
            "Si priorizás cámara y carga rápida y no te molesta MIUI, el Xiaomi es una compra inteligente. Pero si querés tranquilidad a largo plazo con updates y servicio técnico, el Samsung es más seguro.",
          ],
        };
        otherPhones = phones.filter(p => ["cel-6", "cel-4"].includes(p.id));
        followUps = ["Samsung vs iPhone", "Celular gama media Xiaomi", "Mejores cámaras celular"];

      // ── Contame sobre [celular] → VS con el #1 ──
      } else if (q.includes("contame") || q.includes("más sobre")) {
        const nameQ = q.replace(/contame (más )?sobre /i, "").trim();
        const found = phones.find(p => p.name.toLowerCase().includes(nameQ));
        if (found && found.phoneSpecs) {
          const rival = phones.filter(p => p.id !== found.id && p.phoneSpecs).sort((x, y) => y.phoneSpecs!.puntuacion - x.phoneSpecs!.puntuacion)[0];
          responseText = `Analicé el ${found.name} en detalle y lo comparé contra su principal competidor. Acá van los datos clave y mi opinión.`;
          vs = {
            productA: found,
            productB: rival,
            verdict: `${found.pros[0]}. ${found.description}`,
          };
          quickTakesData = [
            { icon: "trophy", text: `${found.name}: puntuación ${found.phoneSpecs.puntuacion}/100 en nuestro ranking`, highlight: true },
            { icon: "star", text: found.pros[0] },
            { icon: "check", text: found.pros[1] || `Rating de ${found.rating}/5 con ${found.reviewCount} reviews` },
            { icon: "wallet", text: `Mejor precio: ${formatPrice(found.bestPrice)} — disponible en ${found.platforms.length} tiendas` },
          ];
          aiAnalysisData = {
            winner: found.name,
            winnerReason: found.pros[0],
            confidence: found.phoneSpecs.puntuacion >= 85 ? "alta" : "media",
            detailLines: [found.description],
          };
          otherPhones = phones.filter(p => p.id !== found.id && p.id !== rival.id).slice(0, 2);
          followUps = [`${rival.name} análisis`, `Mejores celulares 2026`];
        } else {
          // Non-phone product: use recommendation card
          const foundAny = mockProducts.find(p => p.name.toLowerCase().includes(nameQ));
          if (foundAny) {
            recommended = foundAny;
            alternatives = mockProducts.filter(p => p.category === foundAny.category && p.id !== foundAny.id).slice(0, 3);
            responseText = `Busqué el ${foundAny.name} en varias tiendas y lo comparé con las alternativas de su categoría. Acá va lo que encontré.`;
            verdict = `${foundAny.pros[0]}. ${foundAny.description}`;
            quickTakesData = [
              { icon: "trophy", text: `${foundAny.name}: ${foundAny.rating}/5 con ${foundAny.reviewCount} reviews`, highlight: true },
              { icon: "star", text: foundAny.pros[0] },
              { icon: "wallet", text: `Mejor precio: ${formatPrice(foundAny.bestPrice)}` },
            ];
            aiAnalysisData = {
              winner: foundAny.name,
              winnerReason: foundAny.pros[0],
              confidence: foundAny.rating >= 4.5 ? "alta" : "media",
              detailLines: [foundAny.description],
            };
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
        responseText = "Comparé las 3 mejores zapatillas running para asfalto en Argentina. Tuve en cuenta durabilidad, comodidad, agarre y precio local con envío.";
        verdict = "La Pegasus 41 es la más versátil: 800+ km de vida, talle fiel, y sirve para todo. Saucony Ride 17 es más cómoda pero dura menos. Ultraboost es imbatible en lluvia.";
        quickTakesData = [
          { icon: "trophy", text: "Nike Pegasus 41 es la más versátil: sirve para entrenar y competir", highlight: true },
          { icon: "bolt", text: "800+ km de vida útil — la mejor durabilidad del segmento" },
          { icon: "check", text: "Saucony Ride 17 es más cómoda pero dura ~600 km" },
          { icon: "warning", text: "Adidas Ultraboost tiene mejor agarre mojado pero pesa más" },
        ];
        aiAnalysisData = {
          winner: "Nike Pegasus 41",
          winnerReason: "La zapatilla más completa para el runner promedio",
          confidence: "alta",
          detailLines: [
            "Si corrés 3-5 veces por semana en asfalto y buscás una sola zapatilla que sirva para todo, la Pegasus 41 es la respuesta. Talle fiel, amortiguación equilibrada y la mejor durabilidad del segmento.",
          ],
        };
        followUps = ["Zapatillas para trail", "Nike vs Adidas running", "Mejores zapatillas sub-$50K"];

      } else if (q.includes("notebook") || q.includes("laptop") || q.includes("trabajar")) {
        recommended = mockProducts.find(p => p.id === "note-1")!;
        alternatives = mockProducts.filter(p => ["note-2", "note-4", "note-3"].includes(p.id));
        responseText = "Analicé las mejores notebooks disponibles en Argentina según perfil de uso: productividad, portabilidad y presupuesto. Acá va mi recomendación.";
        verdict = "MacBook Air M4: 18hs batería, silenciosa, M4 vuela. Windows corporativo: ThinkPad X1. Presupuesto: Acer Aspire 5 por $630K.";
        quickTakesData = [
          { icon: "trophy", text: "MacBook Air M4: 18hs de batería real, fanless, rendimiento de otro planeta", highlight: true },
          { icon: "bolt", text: "Chip M4 rinde más que un i7-13700H consumiendo la mitad de energía" },
          { icon: "wallet", text: "Opción budget: Acer Aspire 5 por $630K cubre el 90% de necesidades" },
          { icon: "check", text: "ThinkPad X1 Carbon: la mejor para entorno corporativo Windows" },
        ];
        aiAnalysisData = {
          winner: "MacBook Air M4",
          winnerReason: "La mejor notebook para productividad general",
          confidence: "alta",
          detailLines: [
            "Si tu trabajo es navegador + Office + videollamadas, el MacBook Air M4 es imbatible. Sin ventilador, batería que dura todo el día, y el chip M4 vuela. Solo elegí Windows si necesitás software específico que no corre en Mac.",
          ],
        };
        followUps = ["Notebook para programar", "Notebook gaming", "Notebooks sub-$800K"];

      } else if (q.includes("auricular") || q.includes("bluetooth") || q.includes("anc") || q.includes("calidad-precio")) {
        recommended = mockProducts.find(p => p.id === "auri-1")!;
        alternatives = mockProducts.filter(p => ["auri-2", "auri-4", "auri-3"].includes(p.id));
        responseText = "Comparé auriculares de $25K hasta $400K probando calidad de sonido, ANC, micrófono y comodidad. La diferencia de precio no siempre se justifica.";
        verdict = "Sony XM5: mejor sonido y ANC del mercado. iPhone users: AirPods Pro 2. Budget: QCY MeloBuds por $25K sorprenden.";
        quickTakesData = [
          { icon: "trophy", text: "Sony WH-1000XM5: mejor cancelación de ruido y calidad de audio", highlight: true },
          { icon: "check", text: "AirPods Pro 2: integración perfecta si tenés iPhone" },
          { icon: "wallet", text: "QCY MeloBuds por $25K: sorprenden con ANC decente a precio imbatible" },
          { icon: "warning", text: "Los over-ear (Sony) cansan más en verano — considerá in-ear si vivís en zona calurosa" },
        ];
        aiAnalysisData = {
          winner: "Sony WH-1000XM5",
          winnerReason: "El mejor audio y ANC, sin importar tu ecosistema",
          confidence: "alta",
          detailLines: [
            "Si el sonido es prioridad, los Sony XM5 no tienen rival. Pero si tu presupuesto es ajustado, los QCY MeloBuds a $25K son un hallazgo. Para usuarios iPhone, los AirPods Pro 2 ofrecen la mejor integración.",
          ],
        };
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
        responseText = "No estoy 100% seguro de qué buscás, así que te muestro los 2 celulares más buscados en Argentina como punto de partida. Contame más para una recomendación personalizada.";
        vs = {
          productA: phones.find(p => p.id === "cel-1")!,
          productB: phones.find(p => p.id === "cel-2")!,
          verdict: "Si me contás qué buscás (categoría, presupuesto, para qué lo vas a usar), puedo armar una comparativa personalizada con datos de precios reales.",
        };
        quickTakesData = [
          { icon: "star", text: "Te muestro los 2 celulares más populares para que arranques", highlight: true },
          { icon: "check", text: "Podés preguntarme por cualquier categoría: notebooks, auriculares, zapatillas..." },
          { icon: "bolt", text: "Cuanto más me cuentes (presupuesto, uso, preferencias), mejor mi respuesta" },
        ];
        aiAnalysisData = {
          winner: "Samsung Galaxy S24 Ultra",
          winnerReason: "El más buscado en Argentina — pero contame qué necesitás para personalizar",
          confidence: "media",
          detailLines: [
            "Esta es una recomendación genérica. Decime tu presupuesto, para qué lo vas a usar, o qué categoría te interesa y te armo algo mucho más útil.",
          ],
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
        quickTakes: quickTakesData,
        aiAnalysis: aiAnalysisData,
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
          <div className="flex flex-1 flex-col px-4 pt-12 pb-24 md:pb-6">
            {/* Hero IA */}
            <div className="mb-8 text-center">
              {/* AI Avatar */}
              <div className="mb-4 flex justify-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 ring-2 ring-primary/20 ring-offset-2 ring-offset-white">
                  <span className="text-2xl font-bold text-primary">H</span>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary">
                    <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </span>
                </div>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Preguntale a <span className="text-primary">HereAI</span>
              </h1>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted leading-relaxed">
                Tu asistente de compras con IA. Compara precios, analiza productos y te dice cuando conviene comprar.
              </p>
            </div>

            {/* ChatInput hero */}
            <div className="mb-5">
              <ChatInput onSend={handleSend} hero />
            </div>

            {/* Suggested queries */}
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {suggestedQueries.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-sm text-muted transition-all hover:border-primary/50 hover:text-primary"
                >
                  <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                  {q}
                </button>
              ))}
            </div>

            {/* Daily Deal Banner (IA recommendation) */}
            <div className="mb-6">
              <DailyDealBanner
                deal={mockDailyDeal}
                onClickDeal={() => setSelectedProduct(mockDailyDeal.product)}
              />
            </div>

            {/* Categories (tiles with images) */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-muted">Categorias</h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {categories.map((cat) => (
                  <CategoryTile key={cat.name} category={cat} onClick={() => handleSend(`Mejores ${cat.name.toLowerCase()} 2026`)} />
                ))}
              </div>
            </div>

            {/* Enhanced Product Cards grid */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-muted">Productos destacados</h2>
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

                      {/* AI Analysis Card */}
                      {msg.quickTakes && msg.aiAnalysis && (
                        <div className="sm:ml-11 ml-3">
                          <AiAnalysisCard
                            quickTakes={msg.quickTakes}
                            analysis={msg.aiAnalysis}
                          />
                        </div>
                      )}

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
          <AiInsightsSidebar />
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
