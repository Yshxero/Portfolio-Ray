"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { FileDown, Github, Linkedin } from "lucide-react";

export function AuroraDock() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dockLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Deployments", href: "#deployments" },
    { label: "Capabilities", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-5 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto px-4 sm:px-6 py-2.5 rounded-full flex items-center gap-3 sm:gap-6 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b1021]/80 backdrop-blur-2xl border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.7),0_0_20px_rgba(139,92,246,0.15)]"
            : "bg-[#0c1224]/70 backdrop-blur-xl border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
        }`}
        style={{
          boxShadow:
            "0 20px 40px -10px rgba(0, 0, 0, 0.6), inset 0 1px 1px 0 rgba(255, 255, 255, 0.25)",
        }}
      >
        {/* Monogram / Brand */}
        <Link href="#overview" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-violet-500 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f24] rounded-full flex items-center justify-center font-mono font-bold text-xs text-white">
              RS
            </div>
          </div>
          <span className="font-heading font-semibold text-sm text-white hidden sm:inline tracking-tight">
            Ray Simon
          </span>
        </Link>

        {/* Divider */}
        <div className="w-px h-4 bg-white/15 hidden sm:block" />

        {/* Navigation items */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {dockLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="w-px h-4 bg-white/15" />

        {/* Action icons & status */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>AVAILABLE</span>
          </div>

          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 hover:from-cyan-500/30 hover:to-violet-500/30 border border-white/25 text-xs font-medium text-white transition-all shadow-sm"
            title="Download CV [PDF]"
          >
            <FileDown className="w-3.5 h-3.5 text-cyan-300" />
            <span className="hidden sm:inline">CV</span>
          </a>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
