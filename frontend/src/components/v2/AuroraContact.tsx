"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Check, Copy, ExternalLink, FileDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export function AuroraContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      className="relative py-32 sm:py-48 px-6 sm:px-10"
      style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
    >
      <div className="aurora-glass-card p-10 sm:p-16 lg:p-20 relative overflow-hidden border border-white/20 shadow-2xl text-center">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-cyan-500/25 via-violet-500/20 to-transparent blur-3xl pointer-events-none" />

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>CURRENT STATUS: AVAILABLE FOR HIGH-IMPACT ROLES</span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-2xl mx-auto leading-[1.15]">
          Let’s Build Something Exceptional Together.
        </h2>

        {/* Subhead */}
        <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-xl mx-auto mt-6 leading-relaxed">
          Open for full-stack engineering, multimodal AI & RAG system architecture, and connected IoT telemetry projects worldwide.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-10">
          {/* Copy Email Button */}
          <button
            onClick={handleCopyEmail}
            className="px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm inline-flex items-center gap-2.5 transition-all shadow-[0_12px_28px_rgba(6,182,212,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:-translate-y-0.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-200" />
                <span>Email Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy {site.email}</span>
              </>
            )}
          </button>

          {/* Direct Email Link */}
          <a
            href={`mailto:${site.email}`}
            className="px-6 py-4 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-medium text-sm inline-flex items-center gap-2 backdrop-blur-md transition-all hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 text-cyan-300" />
            <span>Open Email Client</span>
          </a>

          {/* Download CV */}
          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-medium text-sm inline-flex items-center gap-2 backdrop-blur-md transition-all hover:-translate-y-0.5"
          >
            <FileDown className="w-4 h-4 text-violet-300" />
            <span>Download Resume [PDF]</span>
          </a>
        </div>

        {/* Social Links & Location */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-14 pt-10 border-t border-white/[0.1] text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Philippines · Global Remote & Relocation Ready</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <footer className="mt-24 mb-12 text-center text-xs font-mono text-slate-500">
        <p>© 2026 Ray Simon Bantaculo · Computer Engineer</p>
        <p className="mt-1 text-slate-600">Architected with Next.js, React & Tailwind CSS</p>
      </footer>
    </section>
  );
}
