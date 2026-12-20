"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { FileDown, Github, Linkedin, Menu, X } from "lucide-react";

export function NavbarV2() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Overview", href: "#overview" },
    { label: "Systems & Deployments", href: "#systems" },
    { label: "Tech Matrix", href: "#matrix" },
    { label: "Transmission", href: "#transmission" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3.5 bg-[#030712]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Brand Monogram */}
        <Link href="#overview" className="flex items-center gap-3.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/25 via-violet-500/25 to-emerald-500/25 border border-white/20 flex items-center justify-center font-mono font-bold text-sm tracking-wider text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] group-hover:border-cyan-400/70 transition-all">
            RS
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              Ray Simon Bantaculo
            </span>
            <span className="text-[11px] font-mono-v2 text-slate-400">
              Computer Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-1.5 text-xs font-mono-v2 text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side CTAs & Status */}
        <div className="hidden lg:flex items-center gap-3.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono-v2 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>AVAILABLE</span>
          </div>

          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono-v2 text-white bg-white/5 border border-white/15 hover:bg-white/10 hover:border-cyan-400/50 transition-all shadow-sm"
          >
            <FileDown className="w-3.5 h-3.5 text-cyan-400" />
            <span>CV</span>
          </a>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/15 hover:border-white/30 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/15 hover:border-white/30 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg bg-white/5 border border-white/10"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden px-6 py-4 bg-slate-950/95 border-b border-white/10 backdrop-blur-2xl flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-mono-v2 text-slate-300 hover:text-cyan-400 border-b border-white/5"
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 pt-3">
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-xs font-mono-v2 text-cyan-300"
            >
              <FileDown className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
