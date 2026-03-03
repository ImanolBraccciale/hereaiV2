"use client";

import { type UserProfile, formatPrice } from "@/data/mock";

/* ── Interest tag ── */
function InterestTag({ label, delay }: { label: string; delay: number }) {
  return (
    <span
      className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary animate-fadeInUp"
      style={{ animationDelay: `${delay}s` }}
    >
      {label}
    </span>
  );
}

/* ── Favorite item ── */
function FavoriteRow({ item, index, onSelect }: {
  item: UserProfile["favorites"][number];
  index: number;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className="flex items-center gap-3 rounded-xl border border-border bg-white px-3 py-2.5 text-left transition-all hover:border-primary/30 hover:shadow-sm animate-fadeInUp"
      style={{ animationDelay: `${0.15 + index * 0.05}s` }}
    >
      <img src={item.image} alt={item.name} className="h-12 w-12 flex-shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium text-muted">{item.category} &middot; {item.brand}</p>
        <p className="truncate text-sm font-semibold leading-tight">{item.name}</p>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-sm font-bold text-primary">{formatPrice(item.price)}</span>
          <span className="text-[10px] text-secondary">&#9733; {item.rating}</span>
        </div>
      </div>
    </button>
  );
}

/* ── Gift suggestion card ── */
function GiftCard({ gift, index }: { gift: UserProfile["giftSuggestions"][number]; index: number }) {
  return (
    <div
      className="flex gap-3 rounded-xl border border-secondary/20 bg-secondary/[0.03] px-3 py-3 animate-fadeInUp"
      style={{ animationDelay: `${0.4 + index * 0.08}s` }}
    >
      <img src={gift.image} alt={gift.name} className="h-14 w-14 flex-shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium text-muted">{gift.category}</p>
        <p className="text-sm font-bold leading-tight">{gift.name}</p>
        <p className="mt-0.5 text-xs text-secondary font-semibold">{gift.priceRange}</p>
        <p className="mt-1 text-[11px] leading-snug text-foreground/70">{gift.reason}</p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   ── UserProfileCard ──
   ══════════════════════════════════════════════════════ */
export default function UserProfileCard({ user }: { user: UserProfile }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm animate-fadeInUp">
      {/* ── Profile header ── */}
      <div className="relative border-b border-border bg-gradient-to-r from-primary/[0.04] via-white to-secondary/[0.04] px-5 py-5">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.displayName}
            className="h-16 w-16 rounded-full object-cover ring-3 ring-primary/15 shadow-sm"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-foreground">{user.displayName}</h3>
              <span className="text-sm text-muted">@{user.username}</span>
            </div>
            <p className="mt-0.5 text-sm text-foreground/70">{user.bio}</p>
            <div className="mt-2 flex items-center gap-4 text-xs text-muted">
              <span>Miembro desde {user.memberSince}</span>
              <span className="flex items-center gap-1">
                <span className="font-semibold text-foreground">{user.stats.reviews}</span> reviews
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold text-foreground">{user.stats.favorites}</span> favoritos
              </span>
              <span className="flex items-center gap-1">
                <span className="font-semibold text-foreground">{user.stats.comparisons}</span> comparaciones
              </span>
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {user.interests.map((interest, i) => (
            <InterestTag key={interest} label={interest} delay={0.1 + i * 0.05} />
          ))}
        </div>
      </div>

      {/* ── AI Profile Summary ── */}
      <div className="border-b border-primary/10 bg-gradient-to-r from-primary/[0.05] via-primary/[0.02] to-transparent px-5 py-5">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <span className="text-sm font-bold text-primary">H</span>
          </div>
          <div>
            <p className="text-sm font-bold text-primary">HereAI analizó el perfil de @{user.username}</p>
            <p className="text-[10px] text-muted">Basado en {user.stats.comparisons} búsquedas y {user.stats.reviews} reviews</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-foreground/85">{user.aiProfileSummary}</p>
      </div>

      {/* ── Favorites catalog ── */}
      <div className="border-b border-border px-5 py-4">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
          <svg className="h-4 w-4 text-danger" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
          Favoritos de {user.displayName}
          <span className="text-xs font-normal text-muted">({user.favorites.length})</span>
        </h4>
        <div className="grid gap-2 sm:grid-cols-2">
          {user.favorites.map((item, i) => (
            <FavoriteRow key={item.id} item={item} index={i} onSelect={() => {}} />
          ))}
        </div>
      </div>

      {/* ── Gift suggestions ── */}
      <div className="px-5 py-4">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
          <span className="text-lg">🎁</span>
          Regalos sugeridos por HereAI
        </h4>
        <p className="mb-3 text-xs text-muted">
          Basado en los gustos e historial de @{user.username}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {user.giftSuggestions.map((gift, i) => (
            <GiftCard key={gift.name} gift={gift} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
