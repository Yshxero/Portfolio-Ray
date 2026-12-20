"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Check, Copy, FileDown, Github, Linkedin, Mail } from "lucide-react";

export function LinearContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="relative py-28 px-6 sm:px-10 max-w-6xl mx-auto w-full">
      <div className="rounded-2xl bg-[#0d0e12]/90 border border-white/[0.08] p-8 sm:p-12 relative overflow-hidden">
        <div className="max-w-2xl flex flex-col items-start gap-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>LET&apos;S CONNECT</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Available for Engineering Opportunities
          </h2>

          <p className="font-body-v2 text-slate-400 text-sm sm:text-base leading-relaxed">
            Interested in collaborating on a high-impact AI/RAG system, modern web application, or embedded IoT deployment? My inbox is always open.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-slate-950 font-medium text-xs shadow-md hover:bg-slate-200 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send Direct Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white hover:border-white/[0.2] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy: {site.email}</span>
                </>
              )}
            </button>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-400 hover:text-white text-xs font-medium transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-6 border-t border-white/[0.06] w-full mt-2 text-xs font-mono">
            <span className="text-slate-500">CHANNELS:</span>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>© {new Date().getFullYear()} Ray Simon Bantaculo. All rights reserved.</div>
        <div>Built with Next.js 16 & Tailwind CSS</div>
      </footer>
    </section>
  );
}
