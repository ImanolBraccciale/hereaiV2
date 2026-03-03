export interface PlatformPrice {
  name: "MercadoLibre" | "Tienda Nube" | "Shopify";
  price: number;
  url: string;
  shipping: "Gratis" | string;
  stock: boolean;
  installments?: string;
}

export interface PriceHistoryPoint {
  date: string;
  prices: { platform: "MercadoLibre" | "Tienda Nube" | "Shopify"; price: number }[];
}

export interface PriceHistoryData {
  productId: string;
  history: PriceHistoryPoint[];
  stats: {
    allTimeLow: number;
    allTimeHigh: number;
    allTimeLowDate: string;
    allTimeLowPlatform: string;
    averagePrice: number;
    trend: "up" | "down" | "stable";
    trendPercent: number;
  };
}

export interface ProductSpecs {
  [key: string]: { score: number; label: string; insight?: string };
}

// Specs técnicos reales para comparativa estilo versus.com
export interface PhoneSpecs {
  // Diseño
  peso: number;        // gramos
  grosor: number;      // mm
  ip: string;          // IP68, IP67, etc.
  // Pantalla
  pantallaSize: number;   // pulgadas
  pantallaType: string;   // AMOLED, OLED, etc.
  resolucion: string;     // "1440x3120"
  refreshRate: number;    // Hz
  brillo: number;         // nits
  // Rendimiento
  procesador: string;
  ram: number;          // GB
  almacenamiento: number; // GB
  antutu: number;         // benchmark score
  // Cámara
  camaraPrincipal: number;  // MP
  camaraUltrawide: number;  // MP
  camaraFrontal: number;    // MP
  grabacionVideo: string;   // "8K@30fps"
  zoomOptico: number;       // x
  // Batería
  bateriaMah: number;
  cargaW: number;         // watts
  cargaInalambrica: boolean;
  // Conectividad
  fiveG: boolean;
  nfc: boolean;
  bluetooth: string;      // "5.3"
  wifi: string;           // "Wi-Fi 7"
  // Scores por categoría (0-100) para radar chart
  scores: {
    diseno: number;
    pantalla: number;
    rendimiento: number;
    camaras: number;
    bateria: number;
    conectividad: number;
  };
  // Puntaje general (estilo versus.com)
  puntuacion: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  helpful: number;
  verified: boolean;
  photos?: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  image: string;
  rating: number;
  reviewCount: number;
  description: string;
  tags: string[];
  platforms: PlatformPrice[];
  bestPrice: number;
  originalPrice?: number;
  demandScore: number;
  marginScore: number;
  saturationScore: "Baja" | "Media" | "Alta";
  intentScore: number;
  durability: "Alta" | "Media" | "Baja";
  overpayRisk: "Bajo" | "Medio" | "Alto";
  pros: string[];
  cons: string[];
  specs: ProductSpecs;
  phoneSpecs?: PhoneSpecs;
  reviews?: Review[];
  aiReviewSummary?: string;
  ratingBreakdown?: [number, number, number, number, number]; // [5★%, 4★%, 3★%, 2★%, 1★%]
  priceHistory?: PriceHistoryData;
  // ── Nuevos campos de conversion ──
  priceHistory30?: number[];                    // 30 puntos de precio (ultimos 30 dias)
  dealScore?: "bueno" | "promedio" | "caro";
  soldCount?: number;
  viewCount?: number;
  stockLevel?: number;
  installmentsShort?: string;                   // "12x $108.333 s/int"
}

export interface FavoriteItem {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
  brand: string;
  rating: number;
}

export interface GiftSuggestion {
  name: string;
  reason: string;
  priceRange: string;
  image: string;
  category: string;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  memberSince: string;
  interests: string[];
  favoriteCategories: string[];
  favorites: FavoriteItem[];
  aiProfileSummary: string;
  giftSuggestions: GiftSuggestion[];
  stats: { reviews: number; favorites: number; comparisons: number };
}

export interface Comparison {
  id: string;
  title: string;
  description: string;
  category: string;
  products: string[]; // product ids
  winner: string; // product id
  reason: string;
  views: number;
}

export interface TrendItem {
  query: string;
  searches: number;
  trend: "up" | "down" | "stable";
  percentage: number;
}

export interface CategoryInfo {
  name: string;
  icon: string;
  productCount: number;
  color: string;
}

// ─── CATEGORIES ───

export const categories: CategoryInfo[] = [
  { name: "Celulares", icon: "📱", productCount: 8, color: "from-indigo-500/20 to-indigo-600/5" },
  { name: "Notebooks", icon: "💻", productCount: 6, color: "from-amber-500/20 to-amber-600/5" },
  { name: "Zapatillas", icon: "👟", productCount: 6, color: "from-emerald-500/20 to-emerald-600/5" },
  { name: "Auriculares", icon: "🎧", productCount: 5, color: "from-purple-500/20 to-purple-600/5" },
  { name: "Tablets", icon: "📟", productCount: 4, color: "from-cyan-500/20 to-cyan-600/5" },
  { name: "Monitores", icon: "🖥️", productCount: 4, color: "from-rose-500/20 to-rose-600/5" },
];

// ─── PRODUCTS ───

export const mockProducts: Product[] = [
  // ── CELULARES ──
  {
    id: "cel-1",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Celulares",
    subcategory: "Flagship",
    image: "https://placehold.co/400x400/e8f0fe/6366f1?text=S24+Ultra",
    rating: 4.8,
    reviewCount: 2340,
    description: "Flagship con S Pen integrado, cámara de 200MP y Galaxy AI. Ideal para productividad y fotografía profesional.",
    tags: ["flagship", "s-pen", "200mp", "galaxy-ai", "titanio"],
    platforms: [
      { name: "MercadoLibre", price: 1299999, url: "#", shipping: "Gratis", stock: true, installments: "12x $108.333" },
      { name: "Tienda Nube", price: 1249999, url: "#", shipping: "Gratis", stock: true, installments: "6x $208.333" },
      { name: "Shopify", price: 1319999, url: "#", shipping: "$15.000", stock: true },
    ],
    bestPrice: 1249999,
    originalPrice: 1499999,
    demandScore: 9.2, marginScore: 6.5, saturationScore: "Alta", intentScore: 8.8,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["Mejor cámara del mercado", "S Pen incluido", "7 años de updates", "Galaxy AI integrado"],
    cons: ["Precio alto", "Pesado (232g)", "Carga lenta vs competencia china"],
    specs: {
      camara: { score: 9.5, label: "Cámara", insight: "200MP con IA. Mejor en fotos nocturnas que el iPhone" },
      rendimiento: { score: 9.2, label: "Rendimiento", insight: "Snapdragon 8 Gen 3. No se traba ni con 15 apps abiertas" },
      bateria: { score: 8.0, label: "Batería", insight: "5000mAh, dura un día completo. Carga lenta (45W)" },
      construccion: { score: 9.5, label: "Construcción", insight: "Titanio + Gorilla Armor. Resiste caídas de 1.5m" },
      vidaUtil: { score: 9.0, label: "Vida útil", insight: "7 años de updates. Va a funcionar bien hasta 2031" },
    },
    phoneSpecs: {
      peso: 232, grosor: 8.6, ip: "IP68",
      pantallaSize: 6.8, pantallaType: "Dynamic AMOLED 2X", resolucion: "1440x3120", refreshRate: 120, brillo: 2600,
      procesador: "Snapdragon 8 Gen 3", ram: 12, almacenamiento: 256, antutu: 2060000,
      camaraPrincipal: 200, camaraUltrawide: 12, camaraFrontal: 12, grabacionVideo: "8K@30fps", zoomOptico: 5,
      bateriaMah: 5000, cargaW: 45, cargaInalambrica: true,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 7",
      scores: { diseno: 82, pantalla: 95, rendimiento: 94, camaras: 96, bateria: 78, conectividad: 92 },
      puntuacion: 91,
    },
    ratingBreakdown: [76, 16, 5, 2, 1],
    aiReviewSummary: "De 2.340 opiniones, el 92% son positivas. Los usuarios destacan la cámara de 200MP como la mejor del mercado, especialmente en modo nocturno y zoom. El S Pen es valorado por profesionales. Las principales quejas son el peso (232g) y la carga lenta de 45W comparada con marcas chinas. El 89% lo recomendaría.",
    reviews: [
      { id: "r1", author: "Martín G.", rating: 5, title: "La mejor cámara que probé", text: "Vengo del S22 Ultra y el salto es enorme. Las fotos nocturnas son increíbles, el zoom 5x óptico nítido. Galaxy AI traduce en tiempo real y Circle to Search es adictivo. Batería dura todo el día con uso intenso.", date: "2026-02-15", helpful: 234, verified: true, photos: 3 },
      { id: "r2", author: "Carolina M.", rating: 5, title: "S Pen marca la diferencia", text: "Para trabajo es imbatible. Tomo notas en reuniones, firmo documentos, edito fotos con precisión. La pantalla de 6.8\" es perfecta para productividad. Solo le doy 5 porque la carga es lenta.", date: "2026-01-28", helpful: 156, verified: true },
      { id: "r3", author: "Diego R.", rating: 4, title: "Excelente pero pesado", text: "Todo increíble salvo que pesa 232g. Después de una hora de uso te cansa la mano. La cámara es bestial, el rendimiento no se traba nunca. Le doy 4 por el peso y porque carga más lento que mi Xiaomi anterior.", date: "2026-02-03", helpful: 89, verified: true, photos: 1 },
      { id: "r4", author: "Lucía P.", rating: 4, title: "Vale cada peso", text: "Pagué $1.250K en Tienda Nube y no me arrepiento. La diferencia con el iPhone es que acá tenés S Pen, más batería y 200MP por $300K menos. El titanio se siente premium.", date: "2025-12-20", helpful: 198, verified: true },
      { id: "r5", author: "Fernando S.", rating: 3, title: "Bueno pero sobrevalorado", text: "Viene del Pixel 8 Pro y la diferencia en fotos del día a día no es tanta. Los 200MP solo sirven si hacés zoom, sino usa 12MP por defecto. Galaxy AI es gimmick por ahora. Bueno pero no justifica el precio.", date: "2026-01-10", helpful: 67, verified: true },
    ],
  },
  {
    id: "cel-2",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Celulares",
    subcategory: "Flagship",
    image: "https://placehold.co/400x400/e8f0fe/818cf8?text=iPhone+16",
    rating: 4.7,
    reviewCount: 1890,
    description: "Apple Intelligence, cámara 48MP con zoom 5x, chip A18 Pro. El ecosistema Apple en su máxima expresión.",
    tags: ["ios", "apple-intelligence", "titanio", "a18-pro"],
    platforms: [
      { name: "MercadoLibre", price: 1599999, url: "#", shipping: "Gratis", stock: true, installments: "12x $133.333" },
      { name: "Shopify", price: 1549999, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 1549999,
    demandScore: 9.5, marginScore: 5.8, saturationScore: "Alta", intentScore: 9.1,
    durability: "Alta", overpayRisk: "Medio",
    pros: ["Ecosistema Apple", "Mejor video del mercado", "Chip más potente", "Valor de reventa alto"],
    cons: ["El más caro", "Sin USB-C full speed", "IA limitada en español"],
    specs: {
      camara: { score: 9.0, label: "Cámara", insight: "48MP, mejor video 4K que cualquier Android" },
      rendimiento: { score: 9.8, label: "Rendimiento", insight: "A18 Pro es el chip más potente del mercado móvil" },
      bateria: { score: 8.5, label: "Batería", insight: "Dura día y medio con uso normal" },
      construccion: { score: 9.3, label: "Construcción", insight: "Titanio grado 5. IP68 real testeado" },
      vidaUtil: { score: 9.5, label: "Vida útil", insight: "6+ años de iOS updates. Mejor valor de reventa" },
    },
    phoneSpecs: {
      peso: 227, grosor: 8.25, ip: "IP68",
      pantallaSize: 6.9, pantallaType: "Super Retina XDR OLED", resolucion: "1320x2868", refreshRate: 120, brillo: 2000,
      procesador: "Apple A18 Pro", ram: 8, almacenamiento: 256, antutu: 2350000,
      camaraPrincipal: 48, camaraUltrawide: 48, camaraFrontal: 12, grabacionVideo: "4K@120fps", zoomOptico: 5,
      bateriaMah: 4685, cargaW: 27, cargaInalambrica: true,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 7",
      scores: { diseno: 85, pantalla: 90, rendimiento: 98, camaras: 92, bateria: 72, conectividad: 90 },
      puntuacion: 89,
    },
    ratingBreakdown: [72, 18, 6, 3, 1],
    aiReviewSummary: "De 1.890 opiniones, el 90% son positivas. Lo más elogiado es el rendimiento del A18 Pro (el chip más potente) y la grabación de video en 4K@120fps. El ecosistema Apple es el factor decisivo para la mayoría. La queja #1 es el precio en Argentina y la carga lenta de 27W. El 85% lo recomendaría.",
    reviews: [
      { id: "r6", author: "Nicolás T.", rating: 5, title: "El mejor iPhone que existió", text: "Si ya estás en Apple, no hay duda. Action Button, Control Center nuevo, Apple Intelligence mejorando cada mes. La cámara graba video como una cámara profesional. 4K a 120fps es una locura.", date: "2026-02-20", helpful: 312, verified: true, photos: 2 },
      { id: "r7", author: "Valentina K.", rating: 5, title: "Ecosistema perfecto", text: "Con MacBook y AirPods, todo fluye. Airdrop, Handoff, Focus modes. La batería mejoró mucho vs el 15. La cámara es excelente aunque el Samsung tiene más zoom. Para video no tiene competencia.", date: "2026-01-15", helpful: 201, verified: true },
      { id: "r8", author: "Pablo L.", rating: 4, title: "Caro pero dura años", text: "Es carísimo en Argentina ($1.55M) pero mi iPhone 12 duró 4 años perfecto. La carga de 27W es vergonzosa en 2026, pero la batería dura bastante. Las fotos son top tier.", date: "2026-02-08", helpful: 145, verified: true },
      { id: "r9", author: "Sofía B.", rating: 3, title: "No justifica el upgrade del 15", text: "Vengo del 15 Pro Max. La diferencia es mínima: un poco más de batería, Action Button... Apple Intelligence no funciona bien en español. Si tenés el 15, NO cambies.", date: "2026-01-22", helpful: 278, verified: true },
    ],
  },
  {
    id: "cel-3",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    category: "Celulares",
    subcategory: "Flagship",
    image: "https://placehold.co/400x400/e8f0fe/f97316?text=Xiaomi+14U",
    rating: 4.6,
    reviewCount: 780,
    description: "Cámara Leica Summilux, Snapdragon 8 Gen 3, carga 90W. La mejor calidad-precio en gama alta.",
    tags: ["leica", "snapdragon", "carga-rapida", "calidad-precio"],
    platforms: [
      { name: "MercadoLibre", price: 899999, url: "#", shipping: "Gratis", stock: true, installments: "12x $75.000" },
      { name: "Tienda Nube", price: 879999, url: "#", shipping: "$8.000", stock: true },
    ],
    bestPrice: 879999,
    demandScore: 7.8, marginScore: 8.2, saturationScore: "Media", intentScore: 7.5,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["Cámara Leica excepcional", "Carga 90W (30 min al 100%)", "Mejor calidad-precio", "Pantalla AMOLED 120Hz"],
    cons: ["MIUI con ads", "Sin resistencia al agua IP68 real", "Garantía limitada en AR"],
    specs: {
      camara: { score: 9.3, label: "Cámara", insight: "Leica Summilux. Colores más naturales que Samsung" },
      rendimiento: { score: 9.0, label: "Rendimiento", insight: "Snapdragon 8 Gen 3. Fluido en todo" },
      bateria: { score: 9.0, label: "Batería", insight: "Carga 90W: 0 a 100% en 30 min. El más rápido" },
      construccion: { score: 7.5, label: "Construcción", insight: "IP68 en papel, pero casos de filtración reportados" },
      vidaUtil: { score: 6.5, label: "Vida útil", insight: "4 años de updates. MIUI envejece peor que stock Android" },
    },
    phoneSpecs: {
      peso: 224, grosor: 9.2, ip: "IP68",
      pantallaSize: 6.73, pantallaType: "LTPO AMOLED", resolucion: "1440x3200", refreshRate: 120, brillo: 3000,
      procesador: "Snapdragon 8 Gen 3", ram: 16, almacenamiento: 512, antutu: 2040000,
      camaraPrincipal: 50, camaraUltrawide: 50, camaraFrontal: 32, grabacionVideo: "8K@24fps", zoomOptico: 3.2,
      bateriaMah: 5300, cargaW: 90, cargaInalambrica: true,
      fiveG: true, nfc: true, bluetooth: "5.4", wifi: "Wi-Fi 7",
      scores: { diseno: 78, pantalla: 92, rendimiento: 92, camaras: 94, bateria: 90, conectividad: 88 },
      puntuacion: 88,
    },
    ratingBreakdown: [68, 20, 7, 3, 2],
    aiReviewSummary: "De 780 opiniones, el 88% son positivas. La cámara Leica es la estrella: colores naturales, modo retrato cinematográfico. La carga de 90W en 35 min es un diferencial enorme. Las quejas principales: MIUI tiene publicidad, soporte local limitado en Argentina, y las actualizaciones tardan.",
    reviews: [
      { id: "r10", author: "Tomás A.", rating: 5, title: "Cámara Leica increíble", text: "Los colores que saca esta cámara son de otro planeta. Modo retrato con bokeh cinematográfico. La carga de 90W en 35 min es una locura. Por el precio ($880K) destruye al Samsung.", date: "2026-02-10", helpful: 134, verified: true, photos: 4 },
      { id: "r11", author: "Ana R.", rating: 4, title: "Gran teléfono con un pero", text: "MIUI tiene publicidad en las apps del sistema. Podés desactivarla pero no debería existir en un flagship. Fuera de eso, el rendimiento es excelente y la cámara compite con Samsung.", date: "2026-01-30", helpful: 98, verified: true },
      { id: "r12", author: "Ramiro V.", rating: 4, title: "Mejor calidad-precio gama alta", text: "Por $400K menos que el Samsung tenés cámara Leica, 90W de carga y mismo procesador. Lo único que perdés es el S Pen y un poco de brillo de pantalla.", date: "2026-02-18", helpful: 76, verified: true },
    ],
  },
  {
    id: "cel-4",
    name: "Motorola Edge 50 Pro",
    brand: "Motorola",
    category: "Celulares",
    subcategory: "Gama Alta",
    image: "https://placehold.co/400x400/e8f0fe/06b6d4?text=Edge+50",
    rating: 4.4,
    reviewCount: 520,
    description: "Snapdragon 7 Gen 3, pantalla pOLED 144Hz, carga 125W. Diseño premium a precio accesible.",
    tags: ["motorola", "gama-alta", "carga-125w", "poled"],
    platforms: [
      { name: "MercadoLibre", price: 549999, url: "#", shipping: "Gratis", stock: true, installments: "12x $45.833" },
      { name: "Tienda Nube", price: 539999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 559999, url: "#", shipping: "$12.000", stock: false },
    ],
    bestPrice: 539999,
    demandScore: 6.8, marginScore: 7.5, saturationScore: "Media", intentScore: 6.2,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["Carga más rápida del segmento (125W)", "Pantalla 144Hz", "Android stock", "Precio competitivo"],
    cons: ["Cámara inferior a competencia", "Sin S Pen ni extras", "Plástico en los bordes"],
    specs: {
      camara: { score: 7.0, label: "Cámara", insight: "50MP decente de día, floja de noche" },
      rendimiento: { score: 7.8, label: "Rendimiento", insight: "SD 7 Gen 3. Bien para uso diario, justo para gaming" },
      bateria: { score: 8.5, label: "Batería", insight: "Carga 125W: el más rápido del segmento (15 min al 70%)" },
      construccion: { score: 7.0, label: "Construcción", insight: "Bordes plásticos. Pantalla pOLED es frágil" },
      vidaUtil: { score: 7.0, label: "Vida útil", insight: "3 años de updates. Android stock envejece bien" },
    },
    phoneSpecs: {
      peso: 186, grosor: 8.2, ip: "IP68",
      pantallaSize: 6.7, pantallaType: "pOLED", resolucion: "1220x2712", refreshRate: 144, brillo: 1600,
      procesador: "Snapdragon 7 Gen 3", ram: 12, almacenamiento: 256, antutu: 850000,
      camaraPrincipal: 50, camaraUltrawide: 13, camaraFrontal: 50, grabacionVideo: "4K@30fps", zoomOptico: 0,
      bateriaMah: 4500, cargaW: 125, cargaInalambrica: true,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 6E",
      scores: { diseno: 80, pantalla: 82, rendimiento: 68, camaras: 70, bateria: 85, conectividad: 78 },
      puntuacion: 74,
    },
    ratingBreakdown: [55, 25, 12, 5, 3],
    aiReviewSummary: "De 920 opiniones, el 80% son positivas. Destacan la pantalla curva, el diseño liviano y Motorola Ready For. Las quejas: actualizaciones lentas, cámara inferior al Samsung A55 en poca luz, y batería justa para uso intenso.",
    reviews: [
      { id: "r13", author: "Julián F.", rating: 4, title: "Buen gama media-alta", text: "Pantalla curva hermosa, liviano, buen rendimiento diario. La cámara de noche no es tan buena como esperaba. Ready For para conectar al monitor es un plus grande.", date: "2026-02-12", helpful: 67, verified: true },
      { id: "r14", author: "Camila D.", rating: 4, title: "Motorola mejoró mucho", text: "Me sorprendió. Viene de un Moto G y el salto es enorme. Pantalla OLED espectacular, carga rápida. Le falta un poco más de batería.", date: "2026-01-25", helpful: 45, verified: true },
    ],
  },
  {
    id: "cel-5",
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    category: "Celulares",
    subcategory: "Gama Media",
    image: "https://placehold.co/400x400/e8f0fe/22c55e?text=A55",
    rating: 4.3,
    reviewCount: 3100,
    description: "El gama media más vendido. AMOLED 120Hz, IP67, 4 años de updates. Sólido y confiable.",
    tags: ["gama-media", "amoled", "ip67", "popular"],
    platforms: [
      { name: "MercadoLibre", price: 349999, url: "#", shipping: "Gratis", stock: true, installments: "12x $29.167" },
      { name: "Tienda Nube", price: 339999, url: "#", shipping: "Gratis", stock: true, installments: "6x $56.667" },
      { name: "Shopify", price: 354999, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 339999,
    demandScore: 8.5, marginScore: 7.8, saturationScore: "Alta", intentScore: 8.0,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["Mejor pantalla del segmento", "IP67 real", "4 años de updates", "El más vendido en AR"],
    cons: ["Procesador Exynos (inferior a Snapdragon)", "Carga lenta (25W)", "Sin zoom óptico"],
    specs: {
      camara: { score: 7.5, label: "Cámara", insight: "50MP. Buena de día, aceptable de noche. Sin zoom óptico" },
      rendimiento: { score: 7.0, label: "Rendimiento", insight: "Exynos 1480. No se traba pero no es el más fluido" },
      bateria: { score: 7.5, label: "Batería", insight: "5000mAh dura todo el día. Carga MUY lenta (25W)" },
      construccion: { score: 9.0, label: "Construcción", insight: "IP67 real, vidrio + plástico premium. Resistente" },
      vidaUtil: { score: 8.5, label: "Vida útil", insight: "4 años de updates garantizados por Samsung" },
    },
    phoneSpecs: {
      peso: 213, grosor: 8.2, ip: "IP67",
      pantallaSize: 6.6, pantallaType: "Super AMOLED", resolucion: "1080x2340", refreshRate: 120, brillo: 1000,
      procesador: "Exynos 1480", ram: 8, almacenamiento: 128, antutu: 630000,
      camaraPrincipal: 50, camaraUltrawide: 12, camaraFrontal: 13, grabacionVideo: "4K@30fps", zoomOptico: 0,
      bateriaMah: 5000, cargaW: 25, cargaInalambrica: false,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 6",
      scores: { diseno: 75, pantalla: 78, rendimiento: 58, camaras: 65, bateria: 70, conectividad: 72 },
      puntuacion: 68,
    },
    ratingBreakdown: [62, 22, 10, 4, 2],
    aiReviewSummary: "De 1.560 opiniones, el 84% son positivas. El Samsung A55 es el gama media más confiable: IP67 real, 4 años de updates garantizados, y pantalla AMOLED superior. La cámara es buena de día, limitada de noche. El 91% lo recomendaría como compra segura.",
    reviews: [
      { id: "r15", author: "Marcos L.", rating: 5, title: "El mejor gama media", text: "IP67, 4 años de updates, pantalla AMOLED hermosa. No necesitás más. La cámara de día es excelente, de noche es aceptable. La mejor inversión en gama media.", date: "2026-02-05", helpful: 189, verified: true },
      { id: "r16", author: "Laura G.", rating: 4, title: "Confiable y seguro", text: "Se lo compré a mi mamá. Fácil de usar, no se traba, la batería dura 2 días con uso normal. Samsung pone updates rápido. Solo le falta un poco más de cámara.", date: "2026-01-18", helpful: 112, verified: true },
    ],
  },
  {
    id: "cel-6",
    name: "Xiaomi Redmi Note 13 Pro+",
    brand: "Xiaomi",
    category: "Celulares",
    subcategory: "Gama Media",
    image: "https://placehold.co/400x400/e8f0fe/f59e0b?text=Redmi+13P",
    rating: 4.4,
    reviewCount: 2800,
    description: "200MP, carga 120W, AMOLED 120Hz. La especificación más agresiva en gama media.",
    tags: ["gama-media", "200mp", "carga-120w", "calidad-precio"],
    platforms: [
      { name: "MercadoLibre", price: 299999, url: "#", shipping: "Gratis", stock: true, installments: "12x $25.000" },
      { name: "Tienda Nube", price: 309999, url: "#", shipping: "$5.000", stock: true },
    ],
    bestPrice: 299999,
    demandScore: 8.1, marginScore: 8.5, saturationScore: "Alta", intentScore: 7.8,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["200MP por menos de $300K", "Carga 120W", "Pantalla curva AMOLED", "Mejor specs/precio"],
    cons: ["MIUI con publicidad", "Cámara no tan buena como los MP sugieren", "Build quality inferior al A55"],
    specs: {
      camara: { score: 7.0, label: "Cámara", insight: "200MP en papel, pero sensor chico. El A55 saca mejores fotos de noche" },
      rendimiento: { score: 7.5, label: "Rendimiento", insight: "Dimensity 7200. Más potente que el Exynos del A55" },
      bateria: { score: 8.5, label: "Batería", insight: "5000mAh + carga 120W. De 0 a 100% en 19 min" },
      construccion: { score: 6.5, label: "Construcción", insight: "Sin IP67. Pantalla curva se raya más fácil" },
      vidaUtil: { score: 6.0, label: "Vida útil", insight: "3 años de updates. MIUI ralentiza con el tiempo" },
    },
    phoneSpecs: {
      peso: 204, grosor: 8.7, ip: "IP68",
      pantallaSize: 6.67, pantallaType: "AMOLED curvo", resolucion: "1220x2712", refreshRate: 120, brillo: 1800,
      procesador: "Dimensity 7200 Ultra", ram: 12, almacenamiento: 256, antutu: 720000,
      camaraPrincipal: 200, camaraUltrawide: 8, camaraFrontal: 16, grabacionVideo: "4K@30fps", zoomOptico: 0,
      bateriaMah: 5000, cargaW: 120, cargaInalambrica: false,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 6",
      scores: { diseno: 72, pantalla: 80, rendimiento: 62, camaras: 68, bateria: 82, conectividad: 70 },
      puntuacion: 70,
    },
    ratingBreakdown: [58, 24, 10, 5, 3],
    aiReviewSummary: "De 890 opiniones, el 82% son positivas. La carga de 120W (15 min) y los 12GB de RAM son los puntos fuertes. Los 200MP son marketing — en la práctica saca fotos de 12MP por defecto. MIUI sigue teniendo publicidad. Buena relación calidad-precio para quien prioriza velocidad.",
    reviews: [
      { id: "r17", author: "Ignacio P.", rating: 5, title: "Se carga en 15 minutos!", text: "La carga de 120W es real. De 0 a 100 en 15 min. 12GB de RAM, no se traba nunca. Los 200MP son marketing pero las fotos de día son buenas. MIUI hay que limpiarlo de publicidad.", date: "2026-02-14", helpful: 98, verified: true },
      { id: "r18", author: "Agustina M.", rating: 4, title: "Mucho teléfono por poca plata", text: "Por $180K tenés 12GB RAM, 120W, pantalla AMOLED 120Hz. Increíble. La cámara no es tan buena como dice pero para redes sociales sobra. MIUI tiene sus cosas.", date: "2026-01-20", helpful: 76, verified: true },
    ],
  },
  {
    id: "cel-7",
    name: "Motorola Moto G84",
    brand: "Motorola",
    category: "Celulares",
    subcategory: "Gama Media-Baja",
    image: "https://placehold.co/400x400/e8f0fe/a855f7?text=G84",
    rating: 4.1,
    reviewCount: 1900,
    description: "pOLED 120Hz, Snapdragon 695, 256GB. El mejor celular sub-$200K para uso diario.",
    tags: ["gama-media-baja", "poled", "256gb", "economico"],
    platforms: [
      { name: "MercadoLibre", price: 189999, url: "#", shipping: "Gratis", stock: true, installments: "12x $15.833" },
      { name: "Tienda Nube", price: 184999, url: "#", shipping: "$4.000", stock: true },
      { name: "Shopify", price: 194999, url: "#", shipping: "$8.000", stock: true },
    ],
    bestPrice: 184999,
    demandScore: 7.2, marginScore: 8.0, saturationScore: "Alta", intentScore: 6.5,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["pOLED a menos de $200K", "Android stock sin bloat", "256GB", "Buena batería"],
    cons: ["Procesador viejo", "Cámara básica", "Sin NFC en algunas versiones"],
    specs: {
      camara: { score: 5.5, label: "Cámara", insight: "50MP básica. Aceptable de día, mala de noche" },
      rendimiento: { score: 5.5, label: "Rendimiento", insight: "SD 695 ya viejo. Se nota lag en apps pesadas" },
      bateria: { score: 8.0, label: "Batería", insight: "5000mAh. Dura día y medio con uso moderado" },
      construccion: { score: 6.5, label: "Construcción", insight: "Plástico bien terminado pero sin IP" },
      vidaUtil: { score: 6.0, label: "Vida útil", insight: "2-3 años de updates. Android stock envejece decentemente" },
    },
    phoneSpecs: {
      peso: 168, grosor: 7.99, ip: "IP52",
      pantallaSize: 6.55, pantallaType: "pOLED", resolucion: "1080x2400", refreshRate: 120, brillo: 1300,
      procesador: "Snapdragon 695", ram: 8, almacenamiento: 256, antutu: 390000,
      camaraPrincipal: 50, camaraUltrawide: 8, camaraFrontal: 16, grabacionVideo: "1080p@60fps", zoomOptico: 0,
      bateriaMah: 5000, cargaW: 33, cargaInalambrica: false,
      fiveG: true, nfc: false, bluetooth: "5.1", wifi: "Wi-Fi 5",
      scores: { diseno: 68, pantalla: 72, rendimiento: 40, camaras: 48, bateria: 72, conectividad: 55 },
      puntuacion: 55,
    },
    ratingBreakdown: [45, 28, 15, 8, 4],
    aiReviewSummary: "De 340 opiniones, el 73% son positivas. Destacan el precio accesible y la batería de 5000mAh. Las quejas: pantalla LCD se nota inferior, rendimiento justo para juegos pesados, y cámara limitada de noche. Buen teléfono de entrada para quien no exige mucho.",
    reviews: [
      { id: "r19", author: "Santiago H.", rating: 4, title: "Perfecto para el precio", text: "Por $120K no podés pedir más. WhatsApp, redes, YouTube todo fluido. La pantalla LCD se nota vs AMOLED pero cumple. Batería de 2 días fácil.", date: "2026-02-01", helpful: 56, verified: true },
      { id: "r20", author: "María J.", rating: 3, title: "Básico pero cumple", text: "Para mi abuela es perfecto. No se traba para lo básico. La cámara es mala de noche pero de día safás. El plástico se nota. Para el precio está bien.", date: "2026-01-12", helpful: 34, verified: true },
    ],
  },
  {
    id: "cel-8",
    name: "Samsung Galaxy Z Flip 6",
    brand: "Samsung",
    category: "Celulares",
    subcategory: "Plegable",
    image: "https://placehold.co/400x400/e8f0fe/ec4899?text=Z+Flip+6",
    rating: 4.3,
    reviewCount: 430,
    description: "Plegable compacto con Galaxy AI, Snapdragon 8 Gen 3, FlexWindow mejorada.",
    tags: ["plegable", "compacto", "galaxy-ai", "innovador"],
    platforms: [
      { name: "MercadoLibre", price: 1149999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 1099999, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 1099999,
    demandScore: 5.5, marginScore: 6.0, saturationScore: "Baja", intentScore: 4.8,
    durability: "Baja", overpayRisk: "Alto",
    pros: ["Diseño único plegable", "Cabe en cualquier bolsillo", "FlexWindow útil", "Galaxy AI"],
    cons: ["Durabilidad cuestionable", "Batería chica (4000mAh)", "Caro para lo que ofrece", "Pantalla se marca"],
    specs: {
      camara: { score: 7.5, label: "Cámara", insight: "50MP. Buena pero no al nivel de un flagship tradicional" },
      rendimiento: { score: 8.5, label: "Rendimiento", insight: "SD 8 Gen 3. Rápido para todo" },
      bateria: { score: 5.5, label: "Batería", insight: "4000mAh. No llega al final del día con uso intenso" },
      construccion: { score: 5.0, label: "Construcción", insight: "La bisagra genera dudas a largo plazo. Pantalla frágil" },
      vidaUtil: { score: 6.0, label: "Vida útil", insight: "La bisagra es el punto débil. 200K plegados garantizados" },
    },
    phoneSpecs: {
      peso: 187, grosor: 6.9, ip: "IP48",
      pantallaSize: 6.7, pantallaType: "Dynamic AMOLED 2X", resolucion: "1080x2640", refreshRate: 120, brillo: 2600,
      procesador: "Snapdragon 8 Gen 3", ram: 12, almacenamiento: 256, antutu: 2020000,
      camaraPrincipal: 50, camaraUltrawide: 12, camaraFrontal: 10, grabacionVideo: "4K@60fps", zoomOptico: 2,
      bateriaMah: 4000, cargaW: 25, cargaInalambrica: true,
      fiveG: true, nfc: true, bluetooth: "5.3", wifi: "Wi-Fi 6E",
      scores: { diseno: 90, pantalla: 85, rendimiento: 92, camaras: 72, bateria: 52, conectividad: 82 },
      puntuacion: 78,
    },
    ratingBreakdown: [60, 22, 10, 5, 3],
    aiReviewSummary: "De 450 opiniones, el 82% son positivas. El diseño plegable y la pantalla externa son los grandes atractivos. La cámara FlexCam es innovadora. Quejas: la batería es justa (3700mAh), el pliegue se nota con el tiempo, y el precio es alto para las specs internas.",
    reviews: [
      { id: "r21", author: "Florencia C.", rating: 5, title: "Me encanta el formato", text: "Cabe en cualquier bolsillo, la pantalla externa es súper práctica para selfies y notificaciones. FlexCam es genial para fotos grupales. La batería podría ser mejor.", date: "2026-02-08", helpful: 87, verified: true, photos: 2 },
      { id: "r22", author: "Rodrigo N.", rating: 4, title: "Innovador pero con compromisos", text: "El plegable es wow pero pagás el precio: batería chica, cámara inferior a un S24 normal, y el pliegue se nota. Si te gusta el formato, vale. Si priorizás specs, no.", date: "2026-01-28", helpful: 65, verified: true },
    ],
  },

  // ── NOTEBOOKS ──
  {
    id: "note-1",
    name: 'MacBook Air 15" M4',
    brand: "Apple",
    category: "Notebooks",
    subcategory: "Ultrabook",
    image: "https://placehold.co/400x400/e8f0fe/f59e0b?text=MacBook+M4",
    rating: 4.9,
    reviewCount: 560,
    description: "Chip M4, 18hs batería, Liquid Retina 15\". La notebook más eficiente para trabajo creativo.",
    tags: ["apple", "m4", "ultrabook", "diseño", "bateria"],
    platforms: [
      { name: "MercadoLibre", price: 2199999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 2149999, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 2149999,
    demandScore: 8.6, marginScore: 5.1, saturationScore: "Media", intentScore: 7.9,
    durability: "Alta", overpayRisk: "Medio",
    pros: ["18hs de batería real", "Silenciosa (sin ventilador)", "Pantalla increíble", "Chip M4 potentísimo"],
    cons: ["Precio Apple", "Solo 2 puertos USB-C", "No gamer", "8GB RAM base insuficiente"],
    specs: {
      rendimiento: { score: 9.0, label: "Rendimiento", insight: "M4 vuela para edición de video, código y diseño" },
      pantalla: { score: 9.5, label: "Pantalla", insight: "Liquid Retina 15\". Colores precisos para diseño" },
      bateria: { score: 10, label: "Batería", insight: "18hs reales. La mejor batería de notebook del mercado" },
      construccion: { score: 9.5, label: "Construcción", insight: "Aluminio reciclado. 1.5kg para 15\"" },
      vidaUtil: { score: 9.0, label: "Vida útil", insight: "macOS se optimiza cada año. Dura 6-8 años fácil" },
    },
  },
  {
    id: "note-2",
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    brand: "Lenovo",
    category: "Notebooks",
    subcategory: "Business",
    image: "https://placehold.co/400x400/e8f0fe/ef4444?text=X1+Carbon",
    rating: 4.7,
    reviewCount: 890,
    description: "Intel Ultra 7, 14\" 2.8K OLED, 1.08kg. La notebook business por excelencia.",
    tags: ["business", "ultralight", "oled", "thinkpad"],
    platforms: [
      { name: "MercadoLibre", price: 1899999, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 1849999, url: "#", shipping: "$15.000", stock: true },
    ],
    bestPrice: 1849999,
    demandScore: 6.8, marginScore: 6.2, saturationScore: "Baja", intentScore: 6.5,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["1.08kg — la más liviana", "Teclado legendario", "OLED 2.8K", "MIL-STD-810H certificada"],
    cons: ["Gráficos integrados", "Sin puerto HDMI full-size", "Cara vs la MacBook Air"],
    specs: {
      rendimiento: { score: 8.0, label: "Rendimiento", insight: "Intel Ultra 7. Bien para Office y multitarea, no para edición pesada" },
      pantalla: { score: 9.5, label: "Pantalla", insight: "OLED 2.8K con negros perfectos. Superior a la MacBook en contraste" },
      bateria: { score: 7.5, label: "Batería", insight: "12hs con OLED. Buena pero lejos de la MacBook" },
      construccion: { score: 10, label: "Construcción", insight: "1.08kg. MIL-STD-810H: resiste golpes, arena, humedad" },
      vidaUtil: { score: 8.5, label: "Vida útil", insight: "ThinkPad es sinónimo de durabilidad. 5+ años sin problemas" },
    },
  },
  {
    id: "note-3",
    name: "ASUS ROG Strix G16",
    brand: "ASUS",
    category: "Notebooks",
    subcategory: "Gaming",
    image: "https://placehold.co/400x400/e8f0fe/ef4444?text=ROG+Strix",
    rating: 4.6,
    reviewCount: 1200,
    description: "RTX 4070, i7-14700H, 16\" 240Hz. La mejor notebook gaming calidad-precio en AR.",
    tags: ["gaming", "rtx4070", "240hz", "gamer"],
    platforms: [
      { name: "MercadoLibre", price: 1599999, url: "#", shipping: "Gratis", stock: true, installments: "12x $133.333" },
      { name: "Tienda Nube", price: 1549999, url: "#", shipping: "$20.000", stock: true },
      { name: "Shopify", price: 1629999, url: "#", shipping: "Gratis", stock: false },
    ],
    bestPrice: 1549999,
    demandScore: 7.9, marginScore: 6.8, saturationScore: "Media", intentScore: 7.2,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["RTX 4070 a buen precio", "240Hz para gaming competitivo", "Buen sistema de refrigeración", "16GB DDR5 expandible"],
    cons: ["Pesada (2.5kg)", "Batería corta (4hs)", "Ruidosa bajo carga", "Diseño gamer no apto para oficina"],
    specs: {
      rendimiento: { score: 9.5, label: "Rendimiento", insight: "RTX 4070 + i7-14700H. Corre todo en Ultra a 1080p" },
      pantalla: { score: 8.5, label: "Pantalla", insight: "16\" 240Hz. Ideal para gaming competitivo y edición" },
      bateria: { score: 4.0, label: "Batería", insight: "4hs máximo. Necesitás enchufe para gaming" },
      construccion: { score: 7.0, label: "Construcción", insight: "2.5kg, plástico reforzado. No es para llevar a todos lados" },
      vidaUtil: { score: 7.0, label: "Vida útil", insight: "Bien refrigerada. GPU debería aguantar 4-5 años" },
    },
  },
  {
    id: "note-4",
    name: "Acer Aspire 5 (2024)",
    brand: "Acer",
    category: "Notebooks",
    subcategory: "Uso General",
    image: "https://placehold.co/400x400/e8f0fe/22c55e?text=Aspire+5",
    rating: 4.2,
    reviewCount: 2100,
    description: "i5-1335U, 16GB, 512GB SSD, 15.6\" FHD. La notebook más vendida para trabajo y estudio.",
    tags: ["oficina", "estudio", "economica", "popular"],
    platforms: [
      { name: "MercadoLibre", price: 649999, url: "#", shipping: "Gratis", stock: true, installments: "12x $54.167" },
      { name: "Tienda Nube", price: 629999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 659999, url: "#", shipping: "$10.000", stock: true },
    ],
    bestPrice: 629999,
    demandScore: 8.8, marginScore: 7.5, saturationScore: "Alta", intentScore: 8.2,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["Mejor precio del segmento", "16GB RAM", "SSD rápido", "La más vendida en AR"],
    cons: ["Pantalla opaca", "Build quality plástico", "Sin retroiluminación en teclado", "Gráficos integrados"],
    specs: {
      rendimiento: { score: 6.5, label: "Rendimiento", insight: "i5-1335U + 16GB. Suficiente para Office, Chrome, Zoom" },
      pantalla: { score: 5.5, label: "Pantalla", insight: "15.6\" FHD pero opaca. No es para diseño ni exterior" },
      bateria: { score: 7.0, label: "Batería", insight: "8hs de uso real. Aceptable para trabajo y estudio" },
      construccion: { score: 5.0, label: "Construcción", insight: "Plástico. Se nota el precio, pero cumple" },
      vidaUtil: { score: 6.0, label: "Vida útil", insight: "3-4 años para tareas básicas. RAM no expandible" },
    },
  },

  // ── ZAPATILLAS ──
  {
    id: "zap-1",
    name: "Nike Pegasus 41",
    brand: "Nike",
    category: "Zapatillas",
    subcategory: "Running Asfalto",
    image: "https://placehold.co/400x400/e8f0fe/22c55e?text=Pegasus+41",
    rating: 4.7,
    reviewCount: 1200,
    description: "Air Zoom, ideal 5-15km diarios en asfalto. Talle fiel. La zapatilla running más vendida del mundo.",
    tags: ["running", "asfalto", "air-zoom", "diario"],
    platforms: [
      { name: "MercadoLibre", price: 74990, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 71990, url: "#", shipping: "$3.500", stock: true },
      { name: "Shopify", price: 76990, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 71990,
    demandScore: 9.1, marginScore: 6.8, saturationScore: "Alta", intentScore: 8.5,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["Amortiguación Air Zoom probada", "Talle fiel", "Dura 800+ km", "Versatilidad total"],
    cons: ["Diseño conservador", "No es para competición", "Precio alto para gama media"],
    specs: {
      amortiguacion: { score: 8.5, label: "Amortiguación", insight: "Air Zoom. Equilibrio perfecto entre reactividad y protección" },
      durabilidad: { score: 9.0, label: "Durabilidad", insight: "800+ km. La mejor relación km/precio del mercado" },
      comodidad: { score: 8.0, label: "Comodidad", insight: "Talle fiel. Lista para correr desde el día 1" },
      traccion: { score: 8.0, label: "Tracción", insight: "Suela Waffle funcional en asfalto seco y húmedo" },
      peso: { score: 7.5, label: "Peso", insight: "272g. Punto medio — ni pesada ni de competición" },
    },
  },
  {
    id: "zap-2",
    name: "Adidas Ultraboost Light",
    brand: "Adidas",
    category: "Zapatillas",
    subcategory: "Running Asfalto",
    image: "https://placehold.co/400x400/e8f0fe/6366f1?text=Ultraboost",
    rating: 4.5,
    reviewCount: 890,
    description: "Boost + Continental, mejor durabilidad en asfalto. Para runners que buscan quilometraje.",
    tags: ["running", "boost", "continental", "durabilidad"],
    platforms: [
      { name: "MercadoLibre", price: 79900, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 82900, url: "#", shipping: "$4.000", stock: true },
    ],
    bestPrice: 79900,
    demandScore: 7.3, marginScore: 7.2, saturationScore: "Media", intentScore: 6.1,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["Suela Continental (la más durable)", "Boost nunca pierde amortiguación", "Comodísima para todo el día"],
    cons: ["Más pesada que Pegasus", "Sin placa de carbono", "Precio elevado para daily trainer"],
    specs: {
      amortiguacion: { score: 9.0, label: "Amortiguación", insight: "Boost Light no pierde amortiguación con el uso" },
      durabilidad: { score: 9.5, label: "Durabilidad", insight: "Suela Continental. 1000+ km sin desgaste visible" },
      comodidad: { score: 8.5, label: "Comodidad", insight: "Primeknit+ se adapta al pie. Muy cómoda todo el día" },
      traccion: { score: 9.0, label: "Tracción", insight: "Continental: la mejor tracción en mojado del mercado" },
      peso: { score: 6.5, label: "Peso", insight: "310g. La más pesada de las tres. Se siente en km largos" },
    },
  },
  {
    id: "zap-3",
    name: "Saucony Ride 17",
    brand: "Saucony",
    category: "Zapatillas",
    subcategory: "Running Asfalto",
    image: "https://placehold.co/400x400/e8f0fe/f59e0b?text=Ride+17",
    rating: 4.8,
    reviewCount: 340,
    description: "PWRRUN+, 245g. La más liviana y cómoda para principiantes y runners de distancia.",
    tags: ["running", "liviana", "principiante", "comoda"],
    platforms: [
      { name: "MercadoLibre", price: 71500, url: "#", shipping: "$5.000", stock: true },
      { name: "Tienda Nube", price: 68900, url: "#", shipping: "$4.500", stock: true },
    ],
    bestPrice: 68900,
    demandScore: 5.5, marginScore: 7.8, saturationScore: "Baja", intentScore: 5.0,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["La más cómoda del test", "245g ultraliviana", "Mejor valorada en reviews", "Ideal principiantes"],
    cons: ["Marca menos conocida en AR", "Poca disponibilidad de talles", "Durabilidad inferior a Ultraboost"],
    specs: {
      amortiguacion: { score: 9.5, label: "Amortiguación", insight: "PWRRUN+ es la espuma más cómoda del mercado" },
      durabilidad: { score: 7.0, label: "Durabilidad", insight: "500-600km. Buena pero inferior a Pegasus y Ultraboost" },
      comodidad: { score: 10, label: "Comodidad", insight: "La más cómoda del test. Ideal para principiantes" },
      traccion: { score: 7.5, label: "Tracción", insight: "Bien en seco, regular en mojado" },
      peso: { score: 9.5, label: "Peso", insight: "245g. La más liviana. Se nota la diferencia corriendo" },
    },
  },
  {
    id: "zap-4",
    name: "Nike Air Max 90",
    brand: "Nike",
    category: "Zapatillas",
    subcategory: "Lifestyle",
    image: "https://placehold.co/400x400/e8f0fe/ec4899?text=Air+Max+90",
    rating: 4.4,
    reviewCount: 4500,
    description: "El ícono urbano. Air Max visible, diseño retro que nunca pasa de moda.",
    tags: ["lifestyle", "urbano", "retro", "icono"],
    platforms: [
      { name: "MercadoLibre", price: 89990, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 84990, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 92990, url: "#", shipping: "$5.000", stock: true },
    ],
    bestPrice: 84990,
    demandScore: 8.0, marginScore: 7.0, saturationScore: "Alta", intentScore: 7.5,
    durability: "Alta", overpayRisk: "Medio",
    pros: ["Diseño icónico atemporal", "Comodidad Air Max probada", "Miles de colorways", "Valor de reventa"],
    cons: ["No es para deporte", "Pesada", "Precio alto para zapatilla casual"],
    specs: {
      amortiguacion: { score: 7.0, label: "Amortiguación", insight: "Air Max visible. Cómoda pero no para correr" },
      durabilidad: { score: 8.5, label: "Durabilidad", insight: "Cuero + mesh resiste bien el uso urbano diario" },
      comodidad: { score: 7.5, label: "Comodidad", insight: "Cómoda para caminar. Se siente pesada vs running" },
      traccion: { score: 6.5, label: "Tracción", insight: "Suela plana, buena en ciudad. Mala en lluvia" },
      peso: { score: 5.0, label: "Peso", insight: "340g. Pesada. Solo para uso casual/urbano" },
    },
  },

  // ── AURICULARES ──
  {
    id: "auri-1",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Auriculares",
    subcategory: "Over-Ear ANC",
    image: "https://placehold.co/400x400/e8f0fe/a855f7?text=XM5",
    rating: 4.8,
    reviewCount: 3200,
    description: "El rey del ANC. 30hs batería, LDAC, Multipoint. El mejor auricular del mercado.",
    tags: ["anc", "over-ear", "premium", "bluetooth", "ldac"],
    platforms: [
      { name: "MercadoLibre", price: 389999, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 379999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 399999, url: "#", shipping: "$8.000", stock: true },
    ],
    bestPrice: 379999,
    demandScore: 8.5, marginScore: 6.5, saturationScore: "Media", intentScore: 8.0,
    durability: "Alta", overpayRisk: "Bajo",
    pros: ["Mejor ANC del mercado", "30hs de batería", "Sonido excepcional con LDAC", "Multipoint 2 dispositivos"],
    cons: ["No se pliegan", "Precio premium", "Sensibles al tacto accidental"],
    specs: {
      sonido: { score: 9.5, label: "Sonido", insight: "LDAC + drivers 30mm. Bajos profundos sin distorsión" },
      anc: { score: 10, label: "ANC", insight: "El mejor del mundo. Desaparece el ruido por completo" },
      bateria: { score: 9.5, label: "Batería", insight: "30hs con ANC. Carga rápida: 3 min = 3hs" },
      comodidad: { score: 8.5, label: "Comodidad", insight: "250g. Cómodos por horas pero se siente el peso" },
      microfono: { score: 8.0, label: "Micrófono", insight: "Bueno para llamadas. Filtra ruido ambiente" },
    },
  },
  {
    id: "auri-2",
    name: "Apple AirPods Pro 2",
    brand: "Apple",
    category: "Auriculares",
    subcategory: "In-Ear ANC",
    image: "https://placehold.co/400x400/e8f0fe/818cf8?text=AirPods+Pro",
    rating: 4.7,
    reviewCount: 5600,
    description: "ANC adaptativo, Audio Espacial, chip H2. Los mejores in-ear si tenés iPhone.",
    tags: ["anc", "in-ear", "apple", "espacial", "compactos"],
    platforms: [
      { name: "MercadoLibre", price: 329999, url: "#", shipping: "Gratis", stock: true },
      { name: "Shopify", price: 319999, url: "#", shipping: "Gratis", stock: true },
    ],
    bestPrice: 319999,
    demandScore: 9.0, marginScore: 5.5, saturationScore: "Alta", intentScore: 8.5,
    durability: "Media", overpayRisk: "Medio",
    pros: ["Integración perfecta con Apple", "ANC excelente para in-ear", "Audio Espacial inmersivo", "Compactos"],
    cons: ["Caros", "Mediocres con Android", "Batería 6hs (corta)", "Se pierden fácil"],
    specs: {
      sonido: { score: 8.5, label: "Sonido", insight: "Audio Espacial es impresionante. Bajos decentes para in-ear" },
      anc: { score: 9.0, label: "ANC", insight: "Adaptativo. Excelente para in-ear, inferior a over-ear" },
      bateria: { score: 6.0, label: "Batería", insight: "6hs con ANC. Case da 30hs total" },
      comodidad: { score: 9.0, label: "Comodidad", insight: "5.3g por auricular. Los más cómodos del mercado" },
      microfono: { score: 8.5, label: "Micrófono", insight: "Excelente para llamadas. Mejor mic que Sony XM5" },
    },
  },
  {
    id: "auri-3",
    name: "Samsung Galaxy Buds3 Pro",
    brand: "Samsung",
    category: "Auriculares",
    subcategory: "In-Ear ANC",
    image: "https://placehold.co/400x400/e8f0fe/06b6d4?text=Buds3+Pro",
    rating: 4.5,
    reviewCount: 890,
    description: "ANC inteligente, 360 Audio, Galaxy AI. La mejor alternativa a AirPods para Android.",
    tags: ["anc", "in-ear", "samsung", "android", "galaxy-ai"],
    platforms: [
      { name: "MercadoLibre", price: 249999, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 239999, url: "#", shipping: "$5.000", stock: true },
    ],
    bestPrice: 239999,
    demandScore: 6.8, marginScore: 7.2, saturationScore: "Media", intentScore: 6.0,
    durability: "Media", overpayRisk: "Bajo",
    pros: ["Mejor calidad-precio ANC in-ear", "Galaxy AI integrado", "360 Audio", "IP57"],
    cons: ["ANC inferior a AirPods Pro", "Diseño tipo AirPods (copia)", "Solo brilla con Samsung"],
    specs: {
      sonido: { score: 8.0, label: "Sonido", insight: "360 Audio con seguimiento de cabeza. Buenos bajos" },
      anc: { score: 7.5, label: "ANC", insight: "ANC inteligente. Inferior a AirPods Pro y Sony" },
      bateria: { score: 7.5, label: "Batería", insight: "7hs con ANC. Case da 29hs total" },
      comodidad: { score: 8.0, label: "Comodidad", insight: "5.5g. Cómodos pero diseño con tallo largo" },
      microfono: { score: 7.0, label: "Micrófono", insight: "Aceptable. Galaxy AI transcribe pero no traduce en tiempo real aún" },
    },
  },
  {
    id: "auri-4",
    name: "QCY MeloBuds ANC",
    brand: "QCY",
    category: "Auriculares",
    subcategory: "In-Ear Budget",
    image: "https://placehold.co/400x400/e8f0fe/22c55e?text=QCY+Melo",
    rating: 4.1,
    reviewCount: 6200,
    description: "ANC por menos de $30K. 30hs batería total. El auricular más vendido de Argentina.",
    tags: ["budget", "anc", "popular", "calidad-precio", "economico"],
    platforms: [
      { name: "MercadoLibre", price: 24999, url: "#", shipping: "Gratis", stock: true },
      { name: "Tienda Nube", price: 22999, url: "#", shipping: "$3.000", stock: true },
      { name: "Shopify", price: 26999, url: "#", shipping: "$4.000", stock: true },
    ],
    bestPrice: 22999,
    demandScore: 9.2, marginScore: 9.0, saturationScore: "Alta", intentScore: 8.8,
    durability: "Baja", overpayRisk: "Bajo",
    pros: ["ANC funcional por $25K", "30hs de batería total", "El más vendido en AR", "Calidad sorprendente"],
    cons: ["ANC básico", "Micrófono malo para llamadas", "Build quality plástico", "Sin códec de alta calidad"],
    specs: {
      sonido: { score: 6.0, label: "Sonido", insight: "Sorprendente para el precio. Bajos presentes pero no definidos" },
      anc: { score: 5.0, label: "ANC", insight: "Reduce ruido ambiental. No esperes silencio total" },
      bateria: { score: 9.0, label: "Batería", insight: "8hs + 22hs case. La mejor batería del rango" },
      comodidad: { score: 7.0, label: "Comodidad", insight: "Plástico pero livianos. Molestos después de 3hs" },
      microfono: { score: 4.0, label: "Micrófono", insight: "Malo para llamadas. Si hacés muchas calls, buscá otro" },
    },
  },
];

// ─── COMPARISONS ───

export const mockComparisons: Comparison[] = [
  {
    id: "comp-1",
    title: "Samsung Galaxy S24 Ultra vs iPhone 16 Pro Max",
    description: "Los dos mejores celulares del mercado frente a frente. ¿Cuál vale más la pena en Argentina?",
    category: "Celulares",
    products: ["cel-1", "cel-2"],
    winner: "cel-1",
    reason: "Mejor precio ($300K menos), S Pen incluido, y 7 años de updates. El iPhone gana en video y ecosistema, pero el S24 Ultra ofrece más por menos.",
    views: 12400,
  },
  {
    id: "comp-2",
    title: "Gama Media: Samsung A55 vs Xiaomi Redmi Note 13 Pro+",
    description: "Los dos reyes de la gama media en Argentina. Specs vs confiabilidad.",
    category: "Celulares",
    products: ["cel-5", "cel-6"],
    winner: "cel-5",
    reason: "Aunque el Redmi tiene mejores specs en papel (200MP, 120W), el A55 gana por durabilidad, IP67 real, y 4 años de updates garantizados. Para uso diario confiable, Samsung A55.",
    views: 8900,
  },
  {
    id: "comp-3",
    title: "Nike Pegasus 41 vs Adidas Ultraboost vs Saucony Ride 17",
    description: "Las 3 mejores zapatillas de running para asfalto comparadas en precio, comodidad y durabilidad.",
    category: "Zapatillas",
    products: ["zap-1", "zap-2", "zap-3"],
    winner: "zap-1",
    reason: "La Pegasus 41 es la más versátil: sirve para diario y para carreras, dura 800+ km, y el talle es fiel. La Saucony es más cómoda pero menos durable. La Ultraboost es la más durable pero la más pesada.",
    views: 6700,
  },
  {
    id: "comp-4",
    title: "MacBook Air M4 vs ThinkPad X1 Carbon vs ASUS ROG Strix",
    description: "Notebook para trabajo creativo vs business vs gaming. ¿Cuál necesitás?",
    category: "Notebooks",
    products: ["note-1", "note-2", "note-3"],
    winner: "note-1",
    reason: "Para la mayoría: MacBook Air M4. 18hs batería, silenciosa, potente. Si necesitás Windows corporativo: ThinkPad. Si sos gamer: ROG Strix es la única opción.",
    views: 5200,
  },
  {
    id: "comp-5",
    title: "Sony XM5 vs AirPods Pro 2 vs Galaxy Buds3 Pro",
    description: "Los mejores auriculares ANC del mercado. Over-ear premium vs in-ear de Apple vs alternativa Android.",
    category: "Auriculares",
    products: ["auri-1", "auri-2", "auri-3"],
    winner: "auri-1",
    reason: "Sony XM5 tiene el mejor sonido y ANC del mercado, punto. Si necesitás algo compacto y tenés iPhone: AirPods Pro 2. Si tenés Samsung: Galaxy Buds3 Pro. Si querés lo mejor: Sony.",
    views: 9100,
  },
  {
    id: "comp-6",
    title: "Auriculares ANC por menos de $30K: ¿vale la pena el QCY MeloBuds?",
    description: "El auricular más vendido de Argentina vs la alternativa premium. ¿Cuánto importa el precio?",
    category: "Auriculares",
    products: ["auri-4", "auri-3"],
    winner: "auri-4",
    reason: "A $25K, el QCY MeloBuds es imbatible. El ANC funciona, la batería dura 30hs, y suena sorprendentemente bien. Los Galaxy Buds3 Pro son mejores pero cuestan 10x más. Para el 90% de los usuarios, el QCY alcanza.",
    views: 15600,
  },
];

// ─── TRENDS ───

export const mockTrends: TrendItem[] = [
  { query: "celular calidad-precio 2026", searches: 4200, trend: "up", percentage: 67 },
  { query: "auriculares bluetooth ANC", searches: 2340, trend: "up", percentage: 45 },
  { query: "notebook para universidad", searches: 1890, trend: "up", percentage: 120 },
  { query: "zapatillas running asfalto", searches: 1800, trend: "stable", percentage: 5 },
  { query: "silla ergonómica home office", searches: 980, trend: "up", percentage: 210 },
  { query: "monitor 4K para diseño", searches: 870, trend: "up", percentage: 89 },
  { query: "tablet para dibujar", searches: 760, trend: "up", percentage: 34 },
  { query: "teclado mecánico", searches: 1450, trend: "stable", percentage: 12 },
];

export const suggestedQueries = [
  "Mejor celular sub-$500K",
  "Notebook para trabajar",
  "Auriculares calidad-precio",
  "Zapatillas running asfalto",
  "Celular gama media 2026",
  "Samsung vs iPhone",
];

// ─── SELLER DATA ───

export const mockSellerMetrics = {
  totalComparisons: 2340,
  winRate: 67,
  topProduct: "Pegasus 41",
  topProductWins: 604,
  opportunitiesDetected: 3,
  demandScoreAvg: 8.2,
};

export const mockSellerProducts = [
  { name: "Pegasus 41", demand: 9.1, margin: 6.8, saturation: "Alta", intent: 8.5, wins: 604, comparisons: 890 },
  { name: "Air Max 90", demand: 7.3, margin: 7.2, saturation: "Media", intent: 6.1, wins: 312, comparisons: 520 },
  { name: "Vomero 18", demand: 4.2, margin: 8.1, saturation: "Baja", intent: 3.8, wins: 89, comparisons: 230 },
  { name: "Invincible 3", demand: 6.5, margin: 5.9, saturation: "Media", intent: 5.2, wins: 178, comparisons: 340 },
];

export const mockOpportunities = [
  { category: "Trail Running", demandScore: 8.7, saturationScore: 2.1, searches: 340, insight: "Alta demanda, poca oferta. Gap en gama media ($60K-$90K)." },
  { category: "Running Indoor", demandScore: 6.2, saturationScore: 1.8, searches: 180, insight: "Creciente por trabajo remoto. Sin competencia directa." },
  { category: "Trekking Urbano", demandScore: 5.8, saturationScore: 2.5, searches: 220, insight: "Nicho emergente. Buscan estilo + funcionalidad." },
];

// ─── USER PROFILES ───

export const mockUsers: Record<string, UserProfile> = {
  imanol1234: {
    username: "imanol1234",
    displayName: "Imanol",
    avatar: "https://placehold.co/120x120/e8f0fe/2563eb?text=IM",
    bio: "Otaku, coleccionista de manga y amante de los juegos de mesa. Si no estoy leyendo One Piece, estoy jugando Catan.",
    memberSince: "2024-03",
    interests: ["Manga", "Anime", "Juegos de Mesa", "Figuras Coleccionables", "TCG"],
    favoriteCategories: ["Manga", "Anime", "Board Games"],
    stats: { reviews: 47, favorites: 23, comparisons: 86 },
    aiProfileSummary: "Imanol es un usuario muy activo con perfil otaku/gamer de mesa. El 65% de sus búsquedas son manga y figuras de anime, y el 30% juegos de mesa estilo eurogame (Catan, Terraforming Mars). Prefiere ediciones físicas sobre digitales. Compra mayormente en MercadoLibre y suele esperar ofertas. Su rango de precio habitual es $5.000-$45.000. Le interesan las ediciones especiales y coleccionables limitados. Tiene 47 reviews escritas con un promedio de 4.6 estrellas — es un reviewer detallista y confiable.",
    favorites: [
      { id: "fav-1", name: "One Piece Vol. 107 (Edición Panini)", image: "https://placehold.co/200x200/fff5e6/f97316?text=One+Piece+107", price: 12500, category: "Manga", brand: "Panini", rating: 4.9 },
      { id: "fav-2", name: "Chainsaw Man Vol. 16", image: "https://placehold.co/200x200/fff5e6/dc2626?text=Chainsaw+Man", price: 11800, category: "Manga", brand: "IVREA", rating: 4.8 },
      { id: "fav-3", name: "Jujutsu Kaisen Vol. 25", image: "https://placehold.co/200x200/e8f0fe/6366f1?text=JJK+25", price: 12200, category: "Manga", brand: "IVREA", rating: 4.7 },
      { id: "fav-4", name: "Figura Luffy Gear 5 - Banpresto", image: "https://placehold.co/200x200/fff5e6/eab308?text=Luffy+G5", price: 45000, category: "Figuras", brand: "Banpresto", rating: 4.9 },
      { id: "fav-5", name: "Catan - Edición Base", image: "https://placehold.co/200x200/e8f8e8/16a34a?text=Catan", price: 38000, category: "Juegos de Mesa", brand: "Devir", rating: 4.8 },
      { id: "fav-6", name: "Terraforming Mars", image: "https://placehold.co/200x200/fde8e8/dc2626?text=Terraform", price: 52000, category: "Juegos de Mesa", brand: "Maldito Games", rating: 4.9 },
      { id: "fav-7", name: "Dragon Ball Super Card Game - Booster", image: "https://placehold.co/200x200/fff5e6/f59e0b?text=DBS+TCG", price: 8500, category: "TCG", brand: "Bandai", rating: 4.5 },
      { id: "fav-8", name: "Spy x Family Vol. 12", image: "https://placehold.co/200x200/fde8e8/f472b6?text=SpyxFamily", price: 11500, category: "Manga", brand: "Panini", rating: 4.8 },
      { id: "fav-9", name: "Azul - Juego de Mesa", image: "https://placehold.co/200x200/e8f0fe/2563eb?text=Azul", price: 32000, category: "Juegos de Mesa", brand: "Plan B Games", rating: 4.7 },
      { id: "fav-10", name: "Demon Slayer Vol. 23 - Box Set", image: "https://placehold.co/200x200/e8f8e8/16a34a?text=KnY+Box", price: 89000, category: "Manga", brand: "Panini", rating: 4.9 },
    ],
    giftSuggestions: [
      { name: "One Piece Card Game - Starter Deck", reason: "Fan de One Piece con interés en TCG. Starter perfecto para entrar al juego de cartas.", priceRange: "$15.000 - $22.000", image: "https://placehold.co/200x200/fff5e6/f97316?text=OP+TCG", category: "TCG" },
      { name: "Wingspan - Juego de Mesa", reason: "Le gustan los eurogames (Catan, Terraforming Mars). Wingspan es el siguiente paso lógico.", priceRange: "$42.000 - $55.000", image: "https://placehold.co/200x200/e8f8e8/16a34a?text=Wingspan", category: "Juegos de Mesa" },
      { name: "Figura Gojo Satoru - Banpresto", reason: "Lee Jujutsu Kaisen y colecciona figuras. Gojo es el personaje más popular de la serie.", priceRange: "$35.000 - $48.000", image: "https://placehold.co/200x200/e8f0fe/6366f1?text=Gojo", category: "Figuras" },
      { name: "Berserk Deluxe Edition Vol. 1", reason: "Perfil de lector avanzado de manga. Berserk Deluxe es coleccionable premium que le encantaría.", priceRange: "$28.000 - $35.000", image: "https://placehold.co/200x200/1a1a2e/e2e8f0?text=Berserk", category: "Manga" },
      { name: "Codenames - Juego de Mesa", reason: "Juegos grupales tipo party game. Complementa su colección de eurogames con algo más casual.", priceRange: "$18.000 - $25.000", image: "https://placehold.co/200x200/fde8e8/dc2626?text=Codenames", category: "Juegos de Mesa" },
    ],
  },
};

// ─── HELPERS ───

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return mockProducts.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getPriceDiff(platforms: PlatformPrice[]): { cheapest: PlatformPrice; mostExpensive: PlatformPrice; diff: number; diffPercent: number } | null {
  if (platforms.length < 2) return null;
  const sorted = [...platforms].sort((a, b) => a.price - b.price);
  const cheapest = sorted[0];
  const mostExpensive = sorted[sorted.length - 1];
  const diff = mostExpensive.price - cheapest.price;
  const diffPercent = Math.round((diff / mostExpensive.price) * 100);
  return { cheapest, mostExpensive, diff, diffPercent };
}

export function getPriceInsight(
  stats: PriceHistoryData["stats"],
  currentBestPrice: number
): { label: string; type: "good" | "neutral" | "bad" } {
  const nearLow = currentBestPrice <= stats.allTimeLow * 1.05;
  const nearHigh = currentBestPrice >= stats.allTimeHigh * 0.95;

  if (nearLow && stats.trend === "down") {
    return { label: "Mínimo histórico — Buen momento para comprar", type: "good" };
  }
  if (nearLow) {
    return { label: "Cerca del mínimo histórico", type: "good" };
  }
  if (stats.trend === "down") {
    return { label: `Precio en baja (${stats.trendPercent}% últimos 60 días)`, type: "good" };
  }
  if (nearHigh) {
    return { label: "Cerca del máximo histórico — Esperá una baja", type: "bad" };
  }
  if (stats.trend === "up") {
    return { label: `Precio en suba (${stats.trendPercent}% últimos 60 días)`, type: "bad" };
  }
  return { label: "Precio estable", type: "neutral" };
}

// ─── PRICE HISTORY MOCK DATA (60 days, ~20 points each) ───

const _h = (d: string, ps: [string, number][]) => ({
  date: d,
  prices: ps.map(([platform, price]) => ({ platform: platform as PriceHistoryPoint["prices"][0]["platform"], price })),
});

const priceHistoryCel1: PriceHistoryData = {
  productId: "cel-1",
  history: [
    _h("2026-01-02", [["MercadoLibre", 1399999], ["Tienda Nube", 1349999], ["Shopify", 1419999]]),
    _h("2026-01-05", [["MercadoLibre", 1389999], ["Tienda Nube", 1339999], ["Shopify", 1409999]]),
    _h("2026-01-08", [["MercadoLibre", 1379999], ["Tienda Nube", 1329999], ["Shopify", 1409999]]),
    _h("2026-01-11", [["MercadoLibre", 1369999], ["Tienda Nube", 1319999], ["Shopify", 1399999]]),
    _h("2026-01-14", [["MercadoLibre", 1359999], ["Tienda Nube", 1299999], ["Shopify", 1389999]]),
    _h("2026-01-17", [["MercadoLibre", 1339999], ["Tienda Nube", 1219999], ["Shopify", 1379999]]),
    _h("2026-01-20", [["MercadoLibre", 1349999], ["Tienda Nube", 1289999], ["Shopify", 1379999]]),
    _h("2026-01-23", [["MercadoLibre", 1339999], ["Tienda Nube", 1279999], ["Shopify", 1369999]]),
    _h("2026-01-26", [["MercadoLibre", 1329999], ["Tienda Nube", 1269999], ["Shopify", 1359999]]),
    _h("2026-01-29", [["MercadoLibre", 1329999], ["Tienda Nube", 1269999], ["Shopify", 1349999]]),
    _h("2026-02-01", [["MercadoLibre", 1319999], ["Tienda Nube", 1259999], ["Shopify", 1349999]]),
    _h("2026-02-04", [["MercadoLibre", 1319999], ["Tienda Nube", 1259999], ["Shopify", 1339999]]),
    _h("2026-02-07", [["MercadoLibre", 1309999], ["Tienda Nube", 1249999], ["Shopify", 1339999]]),
    _h("2026-02-10", [["MercadoLibre", 1309999], ["Tienda Nube", 1249999], ["Shopify", 1329999]]),
    _h("2026-02-13", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1329999]]),
    _h("2026-02-16", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
    _h("2026-02-19", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
    _h("2026-02-22", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
    _h("2026-02-25", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
    _h("2026-02-28", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
    _h("2026-03-03", [["MercadoLibre", 1299999], ["Tienda Nube", 1249999], ["Shopify", 1319999]]),
  ],
  stats: {
    allTimeLow: 1219999, allTimeHigh: 1419999,
    allTimeLowDate: "2026-01-17", allTimeLowPlatform: "Tienda Nube",
    averagePrice: 1310000, trend: "down", trendPercent: 7,
  },
};

const priceHistoryCel2: PriceHistoryData = {
  productId: "cel-2",
  history: [
    _h("2026-01-02", [["MercadoLibre", 1629999], ["Shopify", 1579999]]),
    _h("2026-01-05", [["MercadoLibre", 1619999], ["Shopify", 1569999]]),
    _h("2026-01-08", [["MercadoLibre", 1619999], ["Shopify", 1569999]]),
    _h("2026-01-11", [["MercadoLibre", 1609999], ["Shopify", 1559999]]),
    _h("2026-01-14", [["MercadoLibre", 1609999], ["Shopify", 1559999]]),
    _h("2026-01-17", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-01-20", [["MercadoLibre", 1609999], ["Shopify", 1559999]]),
    _h("2026-01-23", [["MercadoLibre", 1609999], ["Shopify", 1559999]]),
    _h("2026-01-26", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-01-29", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-01", [["MercadoLibre", 1589999], ["Shopify", 1539999]]),
    _h("2026-02-04", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-07", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-10", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-14", [["MercadoLibre", 1589999], ["Shopify", 1539999]]),
    _h("2026-02-16", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-19", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-22", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-25", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-02-28", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
    _h("2026-03-03", [["MercadoLibre", 1599999], ["Shopify", 1549999]]),
  ],
  stats: {
    allTimeLow: 1539999, allTimeHigh: 1629999,
    allTimeLowDate: "2026-02-01", allTimeLowPlatform: "Shopify",
    averagePrice: 1575000, trend: "stable", trendPercent: 1,
  },
};

const priceHistoryCel3: PriceHistoryData = {
  productId: "cel-3",
  history: [
    _h("2026-01-02", [["MercadoLibre", 979999], ["Tienda Nube", 959999]]),
    _h("2026-01-05", [["MercadoLibre", 969999], ["Tienda Nube", 949999]]),
    _h("2026-01-08", [["MercadoLibre", 959999], ["Tienda Nube", 939999]]),
    _h("2026-01-11", [["MercadoLibre", 949999], ["Tienda Nube", 929999]]),
    _h("2026-01-14", [["MercadoLibre", 949999], ["Tienda Nube", 929999]]),
    _h("2026-01-17", [["MercadoLibre", 939999], ["Tienda Nube", 919999]]),
    _h("2026-01-20", [["MercadoLibre", 939999], ["Tienda Nube", 919999]]),
    _h("2026-01-23", [["MercadoLibre", 929999], ["Tienda Nube", 909999]]),
    _h("2026-01-26", [["MercadoLibre", 929999], ["Tienda Nube", 909999]]),
    _h("2026-01-29", [["MercadoLibre", 919999], ["Tienda Nube", 899999]]),
    _h("2026-02-01", [["MercadoLibre", 919999], ["Tienda Nube", 899999]]),
    _h("2026-02-04", [["MercadoLibre", 909999], ["Tienda Nube", 889999]]),
    _h("2026-02-07", [["MercadoLibre", 909999], ["Tienda Nube", 889999]]),
    _h("2026-02-10", [["MercadoLibre", 909999], ["Tienda Nube", 879999]]),
    _h("2026-02-13", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
    _h("2026-02-16", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
    _h("2026-02-19", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
    _h("2026-02-22", [["MercadoLibre", 899999], ["Tienda Nube", 859999]]),
    _h("2026-02-25", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
    _h("2026-02-28", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
    _h("2026-03-03", [["MercadoLibre", 899999], ["Tienda Nube", 879999]]),
  ],
  stats: {
    allTimeLow: 859999, allTimeHigh: 979999,
    allTimeLowDate: "2026-02-22", allTimeLowPlatform: "Tienda Nube",
    averagePrice: 915000, trend: "down", trendPercent: 8,
  },
};

const priceHistoryCel5: PriceHistoryData = {
  productId: "cel-5",
  history: [
    _h("2026-01-02", [["MercadoLibre", 319999], ["Tienda Nube", 309999], ["Shopify", 329999]]),
    _h("2026-01-05", [["MercadoLibre", 319999], ["Tienda Nube", 299999], ["Shopify", 329999]]),
    _h("2026-01-08", [["MercadoLibre", 319999], ["Tienda Nube", 309999], ["Shopify", 329999]]),
    _h("2026-01-11", [["MercadoLibre", 324999], ["Tienda Nube", 314999], ["Shopify", 334999]]),
    _h("2026-01-14", [["MercadoLibre", 324999], ["Tienda Nube", 314999], ["Shopify", 334999]]),
    _h("2026-01-17", [["MercadoLibre", 329999], ["Tienda Nube", 319999], ["Shopify", 339999]]),
    _h("2026-01-20", [["MercadoLibre", 329999], ["Tienda Nube", 319999], ["Shopify", 339999]]),
    _h("2026-01-23", [["MercadoLibre", 329999], ["Tienda Nube", 319999], ["Shopify", 339999]]),
    _h("2026-01-26", [["MercadoLibre", 334999], ["Tienda Nube", 324999], ["Shopify", 344999]]),
    _h("2026-01-29", [["MercadoLibre", 334999], ["Tienda Nube", 324999], ["Shopify", 344999]]),
    _h("2026-02-01", [["MercadoLibre", 339999], ["Tienda Nube", 329999], ["Shopify", 349999]]),
    _h("2026-02-04", [["MercadoLibre", 339999], ["Tienda Nube", 329999], ["Shopify", 349999]]),
    _h("2026-02-07", [["MercadoLibre", 339999], ["Tienda Nube", 329999], ["Shopify", 349999]]),
    _h("2026-02-10", [["MercadoLibre", 339999], ["Tienda Nube", 334999], ["Shopify", 349999]]),
    _h("2026-02-13", [["MercadoLibre", 344999], ["Tienda Nube", 334999], ["Shopify", 349999]]),
    _h("2026-02-16", [["MercadoLibre", 344999], ["Tienda Nube", 334999], ["Shopify", 354999]]),
    _h("2026-02-19", [["MercadoLibre", 349999], ["Tienda Nube", 339999], ["Shopify", 354999]]),
    _h("2026-02-22", [["MercadoLibre", 349999], ["Tienda Nube", 339999], ["Shopify", 354999]]),
    _h("2026-02-25", [["MercadoLibre", 349999], ["Tienda Nube", 339999], ["Shopify", 354999]]),
    _h("2026-02-28", [["MercadoLibre", 349999], ["Tienda Nube", 339999], ["Shopify", 354999]]),
    _h("2026-03-03", [["MercadoLibre", 349999], ["Tienda Nube", 339999], ["Shopify", 354999]]),
  ],
  stats: {
    allTimeLow: 299999, allTimeHigh: 354999,
    allTimeLowDate: "2026-01-05", allTimeLowPlatform: "Tienda Nube",
    averagePrice: 335000, trend: "up", trendPercent: 9,
  },
};

// Assign price history to products
mockProducts.find(p => p.id === "cel-1")!.priceHistory = priceHistoryCel1;
mockProducts.find(p => p.id === "cel-2")!.priceHistory = priceHistoryCel2;
mockProducts.find(p => p.id === "cel-3")!.priceHistory = priceHistoryCel3;
mockProducts.find(p => p.id === "cel-5")!.priceHistory = priceHistoryCel5;

// ─── GENERATE CONVERSION FIELDS FOR ALL PRODUCTS ───

function generatePriceHistory30(basePrice: number): number[] {
  const points: number[] = [];
  let price = basePrice * (1 + (Math.random() * 0.15));
  for (let i = 0; i < 30; i++) {
    const change = (Math.random() - 0.55) * basePrice * 0.02;
    price = Math.max(basePrice * 0.85, Math.min(basePrice * 1.2, price + change));
    points.push(Math.round(price));
  }
  return points;
}

function getDealScore(current: number, history: number[]): "bueno" | "promedio" | "caro" {
  const avg = history.reduce((a, b) => a + b, 0) / history.length;
  if (current <= avg * 0.95) return "bueno";
  if (current >= avg * 1.05) return "caro";
  return "promedio";
}

mockProducts.forEach((p) => {
  const h30 = generatePriceHistory30(p.bestPrice);
  p.priceHistory30 = h30;
  p.dealScore = getDealScore(p.bestPrice, h30);
  p.soldCount = Math.floor(100 + Math.random() * 3000);
  p.viewCount = Math.floor(500 + Math.random() * 15000);
  p.stockLevel = Math.floor(1 + Math.random() * 50);
  const cheapest = [...p.platforms].sort((a, b) => a.price - b.price)[0];
  p.installmentsShort = cheapest?.installments
    ? `${cheapest.installments} s/int`
    : `12x ${formatPrice(Math.round(p.bestPrice / 12))} s/int`;
});

// ─── DAILY DEAL ───

export interface DailyDeal {
  product: Product;
  discountPercent: number;
  dealPrice: number;
  originalDealPrice: number;
  endsAt: string; // ISO date for today end
}

export const mockDailyDeal: DailyDeal = {
  product: mockProducts.find(p => p.id === "cel-1")!,
  discountPercent: 20,
  dealPrice: 1199999,
  originalDealPrice: 1499999,
  endsAt: new Date(new Date().setHours(23, 59, 59, 999)).toISOString(),
};

// ─── STORE COLORS ───

export type StorePlatform = "MercadoLibre" | "Tienda Nube" | "Shopify";

export const STORE_COLORS: Record<StorePlatform, { bg: string; text: string; abbr: string }> = {
  MercadoLibre: { bg: "#FFE600", text: "#333333", abbr: "ML" },
  "Tienda Nube": { bg: "#5B2FCC", text: "#FFFFFF", abbr: "TN" },
  Shopify: { bg: "#96BF48", text: "#FFFFFF", abbr: "SH" },
};

// ─── FLASH DEALS ───

export interface FlashDeal {
  id: string;
  product: string;
  image: string;
  brand: string;
  discountPercent: number;
  dealPrice: number;
  originalPrice: number;
  platform: StorePlatform;
  endsAt: string;
  claimedPercent: number;
  totalUnits: number;
}

const hoursFromNow = (h: number) => new Date(Date.now() + h * 3600000).toISOString();

export const mockFlashDeals: FlashDeal[] = [
  { id: "fd-1", product: "Samsung Galaxy S24 Ultra 256GB", image: "https://http2.mlstatic.com/D_NQ_NP_2X_974712-MLA80929397053_112024-F.webp", brand: "Samsung", discountPercent: 25, dealPrice: 1124999, originalPrice: 1499999, platform: "MercadoLibre", endsAt: hoursFromNow(1.5), claimedPercent: 78, totalUnits: 50 },
  { id: "fd-2", product: "Nike Pegasus 41", image: "https://http2.mlstatic.com/D_NQ_NP_2X_854810-MLA78617498505_082024-F.webp", brand: "Nike", discountPercent: 35, dealPrice: 97499, originalPrice: 149999, platform: "Tienda Nube", endsAt: hoursFromNow(2), claimedPercent: 62, totalUnits: 80 },
  { id: "fd-3", product: "Sony WH-1000XM5", image: "https://http2.mlstatic.com/D_NQ_NP_2X_649580-MLA72542969498_112023-F.webp", brand: "Sony", discountPercent: 20, dealPrice: 319999, originalPrice: 399999, platform: "Shopify", endsAt: hoursFromNow(3), claimedPercent: 45, totalUnits: 30 },
  { id: "fd-4", product: "MacBook Air M4 15\"", image: "https://http2.mlstatic.com/D_NQ_NP_2X_616092-MLU78781482013_082024-F.webp", brand: "Apple", discountPercent: 15, dealPrice: 1614999, originalPrice: 1899999, platform: "MercadoLibre", endsAt: hoursFromNow(4), claimedPercent: 88, totalUnits: 20 },
  { id: "fd-5", product: "Xiaomi 14 Ultra 512GB", image: "https://http2.mlstatic.com/D_NQ_NP_2X_637685-MLA78357968453_082024-F.webp", brand: "Xiaomi", discountPercent: 30, dealPrice: 769999, originalPrice: 1099999, platform: "Tienda Nube", endsAt: hoursFromNow(1), claimedPercent: 91, totalUnits: 25 },
  { id: "fd-6", product: "AirPods Pro 2 USB-C", image: "https://http2.mlstatic.com/D_NQ_NP_2X_636014-MLA74862178498_032024-F.webp", brand: "Apple", discountPercent: 18, dealPrice: 327599, originalPrice: 399999, platform: "Shopify", endsAt: hoursFromNow(5), claimedPercent: 33, totalUnits: 60 },
  { id: "fd-7", product: "Adidas Ultraboost Light", image: "https://http2.mlstatic.com/D_NQ_NP_2X_637685-MLA78357968453_082024-F.webp", brand: "Adidas", discountPercent: 40, dealPrice: 89999, originalPrice: 149999, platform: "MercadoLibre", endsAt: hoursFromNow(2.5), claimedPercent: 55, totalUnits: 100 },
  { id: "fd-8", product: "ThinkPad X1 Carbon Gen 12", image: "https://http2.mlstatic.com/D_NQ_NP_2X_616092-MLU78781482013_082024-F.webp", brand: "Lenovo", discountPercent: 22, dealPrice: 1169999, originalPrice: 1499999, platform: "Tienda Nube", endsAt: hoursFromNow(6), claimedPercent: 20, totalUnits: 15 },
];

// ─── STORE TRENDS (with platform) ───

export interface StoreTrend extends TrendItem {
  platform: StorePlatform;
}

export const mockStoreTrends: StoreTrend[] = [
  { query: "celular calidad-precio 2026", searches: 4200, trend: "up", percentage: 67, platform: "MercadoLibre" },
  { query: "auriculares bluetooth ANC", searches: 2340, trend: "up", percentage: 45, platform: "Tienda Nube" },
  { query: "notebook para universidad", searches: 1890, trend: "up", percentage: 120, platform: "Shopify" },
  { query: "zapatillas running asfalto", searches: 1800, trend: "stable", percentage: 5, platform: "MercadoLibre" },
  { query: "silla ergonómica home office", searches: 980, trend: "up", percentage: 210, platform: "Tienda Nube" },
  { query: "monitor 4K para diseño", searches: 870, trend: "up", percentage: 89, platform: "Shopify" },
  { query: "tablet para dibujar", searches: 760, trend: "up", percentage: 34, platform: "MercadoLibre" },
  { query: "teclado mecánico", searches: 1450, trend: "stable", percentage: 12, platform: "Tienda Nube" },
];

// ─── TRENDING PRODUCTS ───

export interface TrendingProduct {
  id: string;
  name: string;
  image: string;
  platform: StorePlatform;
  demandDelta: number;
  viewsToday: number;
  price: number;
}

export const mockTrendingProducts: TrendingProduct[] = [
  { id: "tp-1", name: "Samsung Galaxy S24 Ultra", image: "https://http2.mlstatic.com/D_NQ_NP_2X_974712-MLA80929397053_112024-F.webp", platform: "MercadoLibre", demandDelta: 12.5, viewsToday: 8420, price: 1499999 },
  { id: "tp-2", name: "iPhone 16 Pro Max", image: "https://http2.mlstatic.com/D_NQ_NP_2X_616092-MLU78781482013_082024-F.webp", platform: "Tienda Nube", demandDelta: 8.3, viewsToday: 7150, price: 1799999 },
  { id: "tp-3", name: "Nike Pegasus 41", image: "https://http2.mlstatic.com/D_NQ_NP_2X_854810-MLA78617498505_082024-F.webp", platform: "Shopify", demandDelta: 15.2, viewsToday: 5200, price: 149999 },
  { id: "tp-4", name: "Sony WH-1000XM5", image: "https://http2.mlstatic.com/D_NQ_NP_2X_649580-MLA72542969498_112023-F.webp", platform: "MercadoLibre", demandDelta: -2.1, viewsToday: 3800, price: 399999 },
  { id: "tp-5", name: "MacBook Air M4", image: "https://http2.mlstatic.com/D_NQ_NP_2X_616092-MLU78781482013_082024-F.webp", platform: "Tienda Nube", demandDelta: 22.7, viewsToday: 6100, price: 1899999 },
  { id: "tp-6", name: "Xiaomi 14 Ultra", image: "https://http2.mlstatic.com/D_NQ_NP_2X_637685-MLA78357968453_082024-F.webp", platform: "Shopify", demandDelta: 5.8, viewsToday: 4300, price: 1099999 },
];
