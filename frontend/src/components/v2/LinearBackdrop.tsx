"use client";

export function LinearBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top ambient radial illumination (Linear / Vercel style) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] opacity-40 blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(56, 189, 248, 0.3) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 80%)",
        }}
      />

      {/* Subtle fine grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
