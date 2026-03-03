"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import AuthModal from "./AuthModal";
import ProfileModal from "./ProfileModal";
import QuickAccessFAB from "./QuickAccessFAB";

export default function Header() {
  const { loggedIn, login, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [profileTab, setProfileTab] = useState<"perfil" | "deseados" | "comparativas">("perfil");

  const openProfile = (tab: "perfil" | "deseados" | "comparativas") => {
    setProfileTab(tab);
    setShowProfile(true);
  };

  return (
    <>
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

            {loggedIn ? (
              <button
                onClick={() => openProfile("perfil")}
                className="ml-2 flex items-center gap-2 rounded-lg bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  IM
                </div>
                Imanol
              </button>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="ml-2 rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-secondary-hover"
              >
                Ingresar
              </button>
            )}
          </nav>
        </div>
      </header>

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onLogin={login}
        />
      )}

      {showProfile && (
        <ProfileModal
          onClose={() => setShowProfile(false)}
          onLogout={logout}
          initialTab={profileTab}
        />
      )}

      {loggedIn && <QuickAccessFAB onAction={openProfile} />}
    </>
  );
}
