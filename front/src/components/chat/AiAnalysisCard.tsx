"use client";

export interface QuickTake {
  icon: "trophy" | "camera" | "wallet" | "warning" | "bolt" | "check" | "star";
  text: string;
  highlight?: boolean;
}

export interface AiAnalysis {
  winner: string;
  winnerReason: string;
  confidence: "alta" | "media";
  detailLines: string[];
}

const iconPaths: Record<QuickTake["icon"], string> = {
  trophy: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
  camera: "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316zM16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z",
  wallet: "M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z",
  warning: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z",
  bolt: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  check: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  star: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z",
};

export default function AiAnalysisCard({
  quickTakes,
  analysis,
}: {
  quickTakes: QuickTake[];
  analysis: AiAnalysis;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white shadow-sm animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-primary/10 bg-gradient-to-r from-primary/[0.06] to-transparent px-4 py-2.5">
        <div className="flex items-center gap-2">
          <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths.star} />
          </svg>
          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
            Analisis HereAI
          </span>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
          analysis.confidence === "alta"
            ? "bg-success/10 text-success"
            : "bg-secondary/10 text-secondary"
        }`}>
          Confianza: {analysis.confidence === "alta" ? "Alta" : "Media"}
        </span>
      </div>

      {/* Winner */}
      <div className="border-b border-primary/10 px-4 py-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted mb-1">Ganador</p>
        <p className="text-base font-bold text-foreground leading-tight">{analysis.winner}</p>
        <p className="mt-0.5 text-[13px] text-muted italic">&ldquo;{analysis.winnerReason}&rdquo;</p>
      </div>

      {/* Quick Takes */}
      <div className="px-4 py-3 space-y-2">
        {quickTakes.map((qt, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 rounded-lg px-3 py-2 transition-colors ${
              qt.highlight
                ? "bg-primary/[0.06] border border-primary/15"
                : "bg-surface/60"
            }`}
          >
            <svg
              className={`mt-0.5 h-4 w-4 flex-shrink-0 ${qt.highlight ? "text-primary" : "text-muted"}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d={iconPaths[qt.icon]} />
            </svg>
            <p className={`text-[13px] leading-snug ${qt.highlight ? "font-semibold text-foreground" : "text-foreground/80"}`}>
              {qt.text}
            </p>
          </div>
        ))}
      </div>

      {/* Detailed conclusion */}
      {analysis.detailLines.length > 0 && (
        <div className="border-t border-primary/10 px-4 py-3 bg-gradient-to-r from-primary/[0.02] to-transparent">
          {analysis.detailLines.map((line, i) => (
            <p key={i} className="text-[13px] leading-relaxed text-foreground/80">
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
