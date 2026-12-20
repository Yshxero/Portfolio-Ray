"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Check, Copy, FileDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export function ContactDockV2() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="transmission" className="relative py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto w-full">
      <div className="v2-glass-card rounded-3xl p-8 sm:p-14 lg:p-16 border border-white/15 relative overflow-hidden shadow-2xl">
        {/* Glow ambient background inside card */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-cyan-500/15 via-violet-500/15 to-transparent blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-3xl flex flex-col items-start gap-6 sm:gap-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono-v2 text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>03 // DIRECT TRANSMISSION</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Let&apos;s engineer the <span className="v2-gradient-accent">next breakthrough system</span> together.
          </h2>

          <p className="font-body-v2 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Whether you need high-throughput multimodal RAG pipelines, an offline-first Rust desktop application,
            or an end-to-end IoT sensor ecosystem, my frequency is open for collaboration and engineering roles.
          </p>

          {/* Action row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Send Direct Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 border border-white/15 text-slate-200 hover:text-white hover:border-white/30 text-sm font-mono-v2 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-cyan-400" />
                  <span>Copy: {site.email}</span>
                </>
              )}
            </button>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
            >
              <FileDown className="w-4 h-4 text-cyan-400" />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Social links row */}
          <div className="flex items-center gap-5 pt-6 border-t border-white/10 w-full mt-2">
            <span className="text-xs font-mono-v2 text-slate-500">FREQUENCIES:</span>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono-v2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono-v2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-v2 text-slate-400">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} Ray Simon Bantaculo. All systems operational.</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span>Engineered with Next.js 16 & Three.js</span>
        </div>
      </footer>
    </section>
  );
}
