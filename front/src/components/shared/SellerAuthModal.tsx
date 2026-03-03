"use client";

import { useEffect } from "react";

export default function SellerAuthModal({
  onClose,
  onLogin,
}: {
  onClose: () => void;
  onLogin: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn" onClick={onClose} />

      <div className="relative z-10 mx-4 w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeInUp">
        <button onClick={onClose} className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-surface-hover">
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6">
          {/* Logo */}
          <div className="mb-5 flex items-center justify-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-sm font-bold text-white">
              H
            </div>
            <div>
              <span className="text-xl font-semibold text-foreground">HereAI</span>
              <span className="ml-1.5 rounded bg-foreground/10 px-1.5 py-0.5 text-[10px] font-semibold text-muted">SELLERS</span>
            </div>
          </div>

          <p className="mb-5 text-center text-sm text-muted">Ingresá a tu cuenta de empresa</p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted">Usuario</label>
              <input
                type="text"
                defaultValue="ML"
                placeholder="ML"
                className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted">Contraseña</label>
              <input
                type="password"
                defaultValue="123"
                placeholder="123"
                className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-foreground py-2.5 text-sm font-semibold text-white transition-colors hover:bg-foreground/90"
            >
              Ingresar como Seller
            </button>
          </form>

          {/* Marketplace quick login */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted">o conectá tu tienda</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="flex gap-2">
            <button onClick={() => { onLogin(); onClose(); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-store-ml/10 py-2.5 text-xs font-medium transition-colors hover:bg-store-ml/20">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#FFE600" />
                <path d="M6.5 14.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" stroke="#2D3277" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
              ML
            </button>
            <button onClick={() => { onLogin(); onClose(); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-store-tn/10 py-2.5 text-xs font-medium transition-colors hover:bg-store-tn/20">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#5B2FCC" />
                <path d="M7 14c1-2 2.5-3 5-3s4 1 5 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
              TN
            </button>
            <button onClick={() => { onLogin(); onClose(); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-store-sh/10 py-2.5 text-xs font-medium transition-colors hover:bg-store-sh/20">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                <path d="M15.5 3.5L14 4l-.5 1.5-2-.5S10 5 9.5 7L7 7.5l5.5 13L18 7.5l-2.5-.5V3.5z" fill="#96BF48" stroke="#6B8E23" strokeWidth="0.5" />
              </svg>
              Shopify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
