"use client";

import { useEffect, useState } from "react";

type Tab = "login" | "register";

export default function AuthModal({
  onClose,
  onLogin,
}: {
  onClose: () => void;
  onLogin: () => void;
}) {
  const [tab, setTab] = useState<Tab>("login");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 mx-4 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeInUp">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-surface-hover"
        >
          <svg className="h-4 w-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6">
          {/* Logo */}
          <div className="mb-5 flex items-center justify-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
              H
            </div>
            <span className="text-xl font-semibold text-foreground">HereAI</span>
          </div>

          {/* Tabs */}
          <div className="mb-5 flex rounded-lg bg-surface p-1">
            <button
              onClick={() => setTab("login")}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                tab === "login"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => setTab("register")}
              className={`flex-1 rounded-md py-2 text-sm font-medium transition-colors ${
                tab === "register"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              Crear cuenta
            </button>
          </div>

          {/* Forms */}
          {tab === "login" ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted">Usuario</label>
                <input
                  type="text"
                  defaultValue="imanol"
                  placeholder="imanol"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted">Contraseña</label>
                <input
                  type="password"
                  defaultValue="1234"
                  placeholder="1234"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Entrar
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted">Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted">Email</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted">Contraseña</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Crear cuenta
              </button>
            </form>
          )}

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted">o importá tu perfil desde</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Marketplace import buttons */}
          <div className="flex flex-col gap-2.5">
            {/* MercadoLibre */}
            <button
              onClick={() => { onLogin(); onClose(); }}
              className="flex items-center justify-center gap-2.5 rounded-lg border border-border bg-store-ml/10 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-store-ml/20"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#FFE600" />
                <path d="M6.5 14.5c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" stroke="#2D3277" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M8 11c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#2D3277" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </svg>
              Continuar con MercadoLibre
            </button>

            {/* Tienda Nube */}
            <button
              onClick={() => { onLogin(); onClose(); }}
              className="flex items-center justify-center gap-2.5 rounded-lg border border-border bg-store-tn/10 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-store-tn/20"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#5B2FCC" />
                <path d="M7 14c1-2 2.5-3 5-3s4 1 5 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <path d="M8.5 12c.8-1.5 1.8-2.5 3.5-2.5s2.7 1 3.5 2.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
              </svg>
              Continuar con Tienda Nube
            </button>

            {/* Shopify */}
            <button
              onClick={() => { onLogin(); onClose(); }}
              className="flex items-center justify-center gap-2.5 rounded-lg border border-border bg-store-sh/10 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-store-sh/20"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path d="M15.5 3.5L14 4l-.5 1.5-2-.5S10 5 9.5 7L7 7.5l5.5 13L18 7.5l-2.5-.5V3.5z" fill="#96BF48" stroke="#6B8E23" strokeWidth="0.5" />
                <path d="M13.5 8.5l-1 4 3-1" fill="white" opacity="0.4" />
              </svg>
              Continuar con Shopify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
