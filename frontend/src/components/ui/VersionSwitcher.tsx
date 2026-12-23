"use client";

import Link from "next/link";
import { Sparkles, Terminal } from "lucide-react";

const VERSION_SWITCHER_ENABLED = false;

interface VersionSwitcherProps {
  currentVersion: "main" | "v1";
}

export function VersionSwitcher({ currentVersion }: VersionSwitcherProps) {
  if (!VERSION_SWITCHER_ENABLED) return null;

  return (
    <aside
      aria-label="Portfolio version switcher"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-1 p-1.5 rounded-full border shadow-2xl backdrop-blur-xl transition-all duration-300"
      style={{
        background: "rgba(10, 15, 29, 0.85)",
        borderColor: "rgba(255, 255, 255, 0.12)",
        boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 0 20px rgba(99, 102, 241, 0.15)",
      }}
    >
      <Link
        href="/"
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans transition-all duration-200 ${
          currentVersion === "main"
            ? "bg-lime-400/15 text-lime-200 border border-lime-400/40 shadow-[0_0_12px_rgba(163,230,53,0.18)] font-semibold"
            : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
        }`}
        title="View Editorial Paper Portfolio"
      >
        <Sparkles className="w-3.5 h-3.5 text-lime-300" />
        <span>Home</span>
      </Link>

      <Link
        href="/v1"
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
          currentVersion === "v1"
            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)] font-medium"
            : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
        }`}
        title="View Classic Cyberpunk Terminal Portfolio"
      >
        <Terminal className="w-3.5 h-3.5 text-emerald-400" />
        <span>v1 // Matrix</span>
      </Link>
    </aside>
  );
}
