"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
        <span className="text-xs font-bold text-primary">H</span>
      </div>
      <div className="flex items-center gap-1">
        <div className="typing-dot h-2 w-2 rounded-full bg-muted" />
        <div className="typing-dot h-2 w-2 rounded-full bg-muted" />
        <div className="typing-dot h-2 w-2 rounded-full bg-muted" />
      </div>
      <span className="text-xs text-muted">Analizando productos...</span>
    </div>
  );
}
