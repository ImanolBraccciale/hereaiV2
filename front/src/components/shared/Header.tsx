"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            H
          </div>
          <span className="text-lg font-semibold text-foreground">HereAI</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            Comprar
          </Link>
          <Link
            href="/explorar"
            className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            Explorar
          </Link>
          <Link
            href="/seller"
            className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            Sellers
          </Link>
          <button className="ml-2 rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-secondary-hover">
            Ingresar
          </button>
        </nav>
      </div>
    </header>
  );
}
