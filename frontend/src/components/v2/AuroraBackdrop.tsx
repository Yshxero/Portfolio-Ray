"use client";

export function AuroraBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#060713]">
      {/* ─── AURORA GLOW ORB 1: Deep Violet / Indigo (Top Left) ─── */}
      <div
        className="absolute -top-[150px] left-[10%] w-[680px] h-[580px] rounded-full opacity-45 blur-[120px] animate-pulse"
        style={{
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.85) 0%, rgba(99, 102, 241, 0.5) 45%, transparent 75%)",
          animationDuration: "9s",
        }}
      />

      {/* ─── AURORA GLOW ORB 2: Vivid Cyan / Sky (Top Right) ─── */}
      <div
        className="absolute -top-[80px] right-[5%] w-[620px] h-[540px] rounded-full opacity-40 blur-[115px]"
        style={{
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.8) 0%, rgba(56, 189, 248, 0.45) 50%, transparent 75%)",
        }}
      />

      {/* ─── AURORA GLOW ORB 3: Electric Royal Blue (Center / Left) ─── */}
      <div
        className="absolute top-[35%] -left-[120px] w-[750px] h-[650px] rounded-full opacity-35 blur-[135px]"
        style={{
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.75) 0%, rgba(37, 99, 235, 0.4) 50%, transparent 75%)",
        }}
      />

      {/* ─── AURORA GLOW ORB 4: Fuchsia / Rose Accent (Mid Right) ─── */}
      <div
        className="absolute top-[48%] -right-[100px] w-[650px] h-[580px] rounded-full opacity-30 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.7) 0%, rgba(168, 85, 247, 0.35) 50%, transparent 75%)",
        }}
      />

      {/* ─── AURORA GLOW ORB 5: Emerald Accent (Bottom Center) ─── */}
      <div
        className="absolute bottom-[5%] left-[25%] w-[580px] h-[480px] rounded-full opacity-25 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.6) 0%, rgba(6, 182, 212, 0.3) 50%, transparent 80%)",
        }}
      />

      {/* ─── ELEGANT MESH DOT GRID OVERLAY ─── */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 90% 90% at 50% 30%, black 50%, transparent 95%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 90% at 50% 30%, black 50%, transparent 95%)",
        }}
      />

      {/* ─── TOP HORIZON SPECULAR LIGHT SWEEP ─── */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-30"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.8) 35%, rgba(168, 85, 247, 0.8) 65%, transparent)",
        }}
      />
    </div>
  );
}
