"use client";

import { useEffect } from "react";
import { Product, formatPrice, getPriceDiff } from "@/data/mock";
import DealScoreBadge from "@/components/shared/DealScoreBadge";
import PriceSparkline from "@/components/shared/PriceSparkline";
import PriceAlertButton from "@/components/shared/PriceAlertButton";
import { usePriceAlerts } from "@/hooks/usePriceAlerts";

/* ── Star display ── */
function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.3;
  const empty = 5 - full - (half ? 1 : 0);
  const cls = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} className={`${cls} text-secondary`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {half && (
        <svg className={`${cls} text-secondary`} viewBox="0 0 20 20" fill="currentColor">
          <defs><clipPath id="halfClip"><rect x="0" y="0" width="10" height="20" /></clipPath></defs>
          <path clipPath="url(#halfClip)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} className={`${cls} text-border`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Rating bar ── */
function RatingBar({ stars, percentage }: { stars: number; percentage: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-6 text-right text-xs text-muted">{stars}</span>
      <svg className="h-3 w-3 text-secondary" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-hover">
        <div
          className="h-full rounded-full bg-secondary transition-all duration-700"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="w-8 text-right text-xs text-muted">{percentage}%</span>
    </div>
  );
}

/* ── Review card ── */
function ReviewCard({ review }: { review: NonNullable<Product["reviews"]>[number] }) {
  return (
    <div className="border-b border-border/40 py-4 last:border-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Stars rating={review.rating} />
          <span className="text-sm font-bold text-foreground">{review.title}</span>
        </div>
        <span className="text-[10px] text-muted">{review.date}</span>
      </div>
      <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/80">{review.text}</p>
      <div className="mt-2 flex items-center gap-3">
        <span className="flex items-center gap-1 text-[11px] text-muted">
          <span className="font-medium text-foreground/70">{review.author}</span>
          {review.verified && (
            <span className="rounded bg-success/10 px-1.5 py-0.5 text-[9px] font-semibold text-success">Compra verificada</span>
          )}
        </span>
        {review.photos && review.photos > 0 && (
          <span className="text-[10px] text-muted">
            {review.photos} foto{review.photos > 1 ? "s" : ""}
          </span>
        )}
        <span className="ml-auto text-[10px] text-muted">
          {review.helpful} personas encontraron esto útil
        </span>
      </div>
    </div>
  );
}

/* ── Spec table row ── */
function SpecTableRow({ label, value, even }: { label: string; value: string; even: boolean }) {
  return (
    <div className={`flex py-2.5 px-3 text-[13px] ${even ? "bg-surface/60" : ""} rounded`}>
      <span className="w-[40%] font-medium text-muted">{label}</span>
      <span className="w-[60%] font-semibold text-foreground/80">{value}</span>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ── ProductModal (MercadoLibre style) ──
   ══════════════════════════════════════════════════════ */
export default function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const priceAlerts = usePriceAlerts();

  const priceDiff = getPriceDiff(product.platforms);
  const cheapest = [...product.platforms].sort((a, b) => a.price - b.price)[0];
  const ps = product.phoneSpecs;

  // Social proof data
  const viewingNow = Math.floor(10 + Math.random() * 40);
  const soldText = product.soldCount ? `${product.soldCount.toLocaleString()} vendidos` : null;
  const stockText = product.stockLevel !== undefined && product.stockLevel < 10 ? `Quedan ${product.stockLevel} unidades` : null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 mx-4 mt-8 mb-8 flex max-h-[calc(100dvh-64px)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeInUp">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-surface-hover"
        >
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* ── Header: image + info ── */}
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:gap-6 sm:p-6">
            {/* Product image */}
            <div className="flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-56 rounded-xl object-cover shadow-sm sm:h-64 sm:w-64"
              />
            </div>

            {/* Product info */}
            <div className="min-w-0 flex-1">
              {/* Badges */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">{product.brand}</span>
                <span className="text-xs text-muted">&middot;</span>
                <span className="text-xs text-muted">{product.subcategory}</span>
                {product.durability === "Alta" && (
                  <span className="rounded bg-success/10 px-1.5 py-0.5 text-[9px] font-semibold text-success">Durabilidad alta</span>
                )}
              </div>

              {/* Title */}
              <h2 className="mt-1 text-xl font-bold leading-tight text-foreground sm:text-2xl">
                {product.name}
              </h2>

              {/* Rating inline */}
              <div className="mt-2 flex items-center gap-2">
                <Stars rating={product.rating} size="sm" />
                <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                <span className="text-xs text-muted">({product.reviewCount.toLocaleString()} opiniones)</span>
              </div>

              {/* Social proof strip */}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="flex items-center gap-1 text-primary">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-gentlePulse" />
                  {viewingNow} viendo ahora
                </span>
                {soldText && <span className="text-muted">| {soldText}</span>}
                {stockText && <span className="font-bold text-danger">| {stockText}</span>}
              </div>

              {/* Price + Deal Score */}
              <div className="mt-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(product.bestPrice)}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-base text-muted line-through">{formatPrice(product.originalPrice)}</span>
                      <span className="rounded-full bg-danger/10 px-2 py-0.5 text-xs font-bold text-danger">
                        -{Math.round((1 - product.bestPrice / product.originalPrice) * 100)}%
                      </span>
                    </>
                  )}
                  {product.dealScore && <DealScoreBadge score={product.dealScore} size="md" />}
                </div>
                {cheapest && (
                  <p className="mt-1 text-sm text-muted">
                    Mejor precio en <span className="font-semibold text-success">{cheapest.name}</span>
                    {cheapest.installments && (
                      <span className="ml-1">· {cheapest.installments} sin interés</span>
                    )}
                  </p>
                )}
                {/* Installments prominent */}
                {product.installmentsShort && (
                  <p className="mt-1 text-sm font-semibold text-success">{product.installmentsShort}</p>
                )}
              </div>

              {/* Price sparkline */}
              {product.priceHistory30 && (
                <div className="mt-3">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted">Historial de precio (30 dias)</p>
                  <PriceSparkline data={product.priceHistory30} currentPrice={product.bestPrice} width={240} height={48} showLabels />
                </div>
              )}

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{product.description}</p>

              {/* Pros / Cons */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div>
                  {product.pros.slice(0, 3).map((pro, i) => (
                    <p key={i} className="flex items-start gap-1.5 py-0.5 text-xs text-foreground/80">
                      <span className="mt-0.5 text-success">+</span>
                      {pro}
                    </p>
                  ))}
                </div>
                <div>
                  {product.cons.slice(0, 3).map((con, i) => (
                    <p key={i} className="flex items-start gap-1.5 py-0.5 text-xs text-foreground/80">
                      <span className="mt-0.5 text-danger">-</span>
                      {con}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── AI Analysis (prominent, right after header) ── */}
          {product.aiReviewSummary && (
            <div className="border-t border-primary/10 bg-gradient-to-r from-primary/[0.05] via-primary/[0.02] to-transparent px-5 py-5 sm:px-6">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-sm font-bold text-primary">H</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">HereAI analizó {product.reviewCount.toLocaleString()} opiniones</p>
                  <p className="text-[10px] text-muted">Resumen generado con inteligencia artificial</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-foreground/85">{product.aiReviewSummary}</p>
            </div>
          )}

          {/* ── Dónde comprar ── */}
          <div className="border-t border-border px-5 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground">Dónde comprar</h3>
              {priceDiff && (
                <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success">
                  Ahorrás {formatPrice(priceDiff.diff)} ({priceDiff.diffPercent}%)
                </span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              {[...product.platforms].sort((a, b) => a.price - b.price).map((p, i) => {
                const isCheapest = i === 0 && product.platforms.length > 1;
                return (
                  <a
                    key={p.name}
                    href={p.url}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all hover:shadow-sm ${
                      isCheapest
                        ? "border-success/30 bg-success/[0.04] hover:border-success/50"
                        : "border-border hover:border-primary/20"
                    } ${!p.stock ? "opacity-40" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-semibold ${isCheapest ? "text-success" : ""}`}>{p.name}</span>
                      {isCheapest && (
                        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold text-success">MEJOR PRECIO</span>
                      )}
                      {!p.stock && (
                        <span className="rounded-full bg-danger/10 px-2 py-0.5 text-[10px] font-bold text-danger">SIN STOCK</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted">{p.shipping === "Gratis" ? "Envío gratis" : `Envío ${p.shipping}`}</span>
                      {p.installments && <span className="text-xs text-muted">{p.installments}</span>}
                      <span className={`text-base font-bold ${isCheapest ? "text-success" : ""}`}>{formatPrice(p.price)}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Price Alert ── */}
          <div className="border-t border-border px-5 py-3 sm:px-6">
            <PriceAlertButton
              productId={product.id}
              currentPrice={product.bestPrice}
              hasAlert={priceAlerts.hasAlert(product.id)}
              alertPrice={priceAlerts.getAlert(product.id)?.targetPrice}
              onToggle={priceAlerts.toggle}
            />
          </div>

          {/* ── Ficha técnica (phones only) ── */}
          {ps && (
            <div className="border-t border-border px-5 py-4 sm:px-6">
              <h3 className="mb-3 text-sm font-bold text-foreground">Ficha técnica</h3>
              <div className="grid gap-x-6 sm:grid-cols-2">
                <div>
                  <p className="mb-1 mt-2 text-[10px] font-bold uppercase tracking-widest text-muted/60">General</p>
                  <SpecTableRow label="Procesador" value={ps.procesador} even={false} />
                  <SpecTableRow label="RAM" value={`${ps.ram}GB`} even={true} />
                  <SpecTableRow label="Almacenamiento" value={`${ps.almacenamiento}GB`} even={false} />
                  <SpecTableRow label="AnTuTu" value={ps.antutu.toLocaleString()} even={true} />
                  <SpecTableRow label="Peso" value={`${ps.peso}g`} even={false} />
                  <SpecTableRow label="Resistencia" value={ps.ip} even={true} />
                </div>
                <div>
                  <p className="mb-1 mt-2 text-[10px] font-bold uppercase tracking-widest text-muted/60">Pantalla y Cámara</p>
                  <SpecTableRow label="Pantalla" value={`${ps.pantallaSize}" ${ps.pantallaType}`} even={false} />
                  <SpecTableRow label="Resolución" value={ps.resolucion} even={true} />
                  <SpecTableRow label="Refresh" value={`${ps.refreshRate}Hz`} even={false} />
                  <SpecTableRow label="Cámara" value={`${ps.camaraPrincipal}MP + ${ps.camaraUltrawide}MP`} even={true} />
                  <SpecTableRow label="Batería" value={`${ps.bateriaMah}mAh`} even={false} />
                  <SpecTableRow label="Carga" value={`${ps.cargaW}W${ps.cargaInalambrica ? " + inalámbrica" : ""}`} even={true} />
                </div>
              </div>
            </div>
          )}

          {/* ── Opiniones ── */}
          <div className="border-t border-border px-5 py-4 sm:px-6">
            <h3 className="mb-4 text-sm font-bold text-foreground">
              Opiniones del producto
              <span className="ml-2 text-xs font-normal text-muted">({product.reviewCount.toLocaleString()})</span>
            </h3>

            {/* Rating breakdown */}
            <div className="flex gap-6 sm:gap-8">
              {/* Big rating number */}
              <div className="flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{product.rating}</span>
                <Stars rating={product.rating} size="sm" />
                <span className="mt-1 text-[10px] text-muted">{product.reviewCount.toLocaleString()}</span>
              </div>

              {/* Bars */}
              {product.ratingBreakdown && (
                <div className="flex-1 space-y-1">
                  {product.ratingBreakdown.map((pct, i) => (
                    <RatingBar key={5 - i} stars={5 - i} percentage={pct} />
                  ))}
                </div>
              )}
            </div>

            {/* Individual reviews */}
            {product.reviews && product.reviews.length > 0 && (
              <div className="mt-5">
                {product.reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}

            {!product.reviews && (
              <p className="mt-4 text-center text-sm text-muted">Sin opiniones disponibles todavía.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
