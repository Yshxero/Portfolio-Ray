"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { FileDown, Github, Linkedin, Sparkles } from "lucide-react";

export function AuroraNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Pillars", href: "#pillars" },
    { label: "Deployments", href: "#deployments" },
    { label: "Capabilities", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060713]/90 backdrop-blur-xl border-b border-white/[0.1] shadow-[0_10px_30px_rgba(0,0,0,0.7)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div
        className="px-6 h-16 sm:h-20 flex items-center justify-between"
        style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
      >
        {/* Brand / Logo */}
        <Link href="#overview" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-violet-500 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f24] rounded-xl flex items-center justify-center font-mono font-bold text-xs text-white">
              RS
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm sm:text-base text-white tracking-tight">
              Ray Simon Bantaculo
            </span>
            <span className="text-[11px] font-mono text-cyan-400">
              Computer Engineer
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-3.5 py-1 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>AVAILABLE</span>
          </div>

          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-500/20 hover:from-cyan-500/30 hover:to-violet-500/30 border border-white/20 text-xs font-medium text-white transition-all shadow-sm"
            title="Download Resume [PDF]"
          >
            <FileDown className="w-3.5 h-3.5 text-cyan-300" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
