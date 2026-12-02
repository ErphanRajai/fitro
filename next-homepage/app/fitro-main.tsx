import type { ReactNode } from "react";

export function FitroMain({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <main id="main" className={className ? `fitro-page-background ${className}` : "fitro-page-background"}>
      <div className="fitro-ambient-glow" aria-hidden="true">
        <span className="fitro-glow-arc fitro-glow-arc-top"><span className="fitro-glow-spark" /></span>
        <span className="fitro-glow-arc fitro-glow-arc-middle"><span className="fitro-glow-spark" /></span>
        <span className="fitro-glow-arc fitro-glow-arc-bottom"><span className="fitro-glow-spark" /></span>
      </div>
      {children}
    </main>
  );
}
