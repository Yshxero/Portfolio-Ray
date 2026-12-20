"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { FileDown, Github, Linkedin, Sparkles } from "lucide-react";

export function VisionDock() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dockLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Deployments", href: "#deployments" },
    { label: "Tech Stack", href: "#stack" },
    { label: "Transmission", href: "#contact" },
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto vp-glass-dock px-4 sm:px-6 py-2.5 flex items-center gap-3 sm:gap-6 shadow-2xl transition-all duration-300">
        {/* Monogram / Brand */}
        <Link href="#overview" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500/40 via-violet-500/40 to-emerald-500/40 border border-white/25 flex items-center justify-center font-mono font-bold text-xs text-white shadow-[0_0_12px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform">
            RS
          </div>
          <span className="font-heading font-semibold text-xs text-white hidden sm:inline tracking-tight">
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
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-all shadow-sm"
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
