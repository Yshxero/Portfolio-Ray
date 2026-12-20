"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { ArrowUpRight, Check, Copy, Cpu, FileDown, Layers, Sparkles, Terminal, Zap } from "lucide-react";

const ROLES = [
  "Multimodal AI & RAG Engineer",
  "Full-Stack Web & Mobile Developer",
  "IoT & Embedded Systems Engineer",
  "Computer Engineer",
];

export function AuroraHero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [roleDir, setRoleDir] = useState<"typing" | "deleting">("typing");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const role = ROLES[roleIdx];
    if (roleDir === "typing") {
      if (roleText.length < role.length) {
        const t = setTimeout(() => setRoleText(role.slice(0, roleText.length + 1)), 45);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setRoleDir("deleting"), 2400);
        return () => clearTimeout(t);
      }
    } else {
      if (roleText.length > 0) {
        const t = setTimeout(() => setRoleText(role.slice(0, roleText.length - 1)), 25);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setRoleDir("typing");
      }
    }
  }, [roleText, roleDir, roleIdx]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="overview"
      className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-6 sm:px-10 text-center"
      style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
    >
      {/* ─── AUTHOR IDENTITY PILL WITH AVATAR ─── */}
      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.14] backdrop-blur-xl shadow-lg mb-8 hover:border-cyan-400/40 transition-all">
        <div className="relative w-7 h-7 rounded-full overflow-hidden border border-cyan-400/40">
          <Image
            src="/profile.svg"
            alt="Ray Simon Bantaculo"
            fill
            className="object-cover object-top"
          />
        </div>
        <span className="text-xs font-mono text-cyan-300 font-semibold tracking-wider uppercase">
          Ray Simon Bantaculo · Systems Architect
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      {/* ─── MAIN HEADLINE (CENTERED & IMPACTFUL) ─── */}
      <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto">
        Architecting{" "}
        <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
          Full-Stack,
        </span>
        <br />
        <span className="text-white">AI & Embedded Systems.</span>
      </h1>

      {/* ─── DYNAMIC ROLE TYPEWRITER ─── */}
      <div className="flex items-center justify-center gap-2 font-mono text-base sm:text-xl text-slate-300 mt-4 min-h-[32px]">
        <span className="text-cyan-400 font-bold">&gt;</span>
        <span className="text-white font-medium">{roleText}</span>
        <span className="w-2 h-5 bg-cyan-400 animate-pulse inline-block" />
      </div>

      {/* ─── BIO STATEMENT (SPACIOUS & CENTERED) ─── */}
      <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mt-6 leading-relaxed">
        Computer Engineer specializing in{" "}
        <span className="text-white font-medium">Full-Stack web & mobile applications</span>,
        enterprise{" "}
        <span className="text-white font-medium">multimodal RAG systems</span>, and connected{" "}
        <span className="text-white font-medium">IoT hardware telemetry</span> built for reliability and scale.
      </p>

      {/* ─── DISCIPLINE CHIPS (CENTERED) ─── */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-violet-400/50 transition-all">
          <Zap className="w-3.5 h-3.5 text-violet-400" />
          Multimodal RAG & AI
        </span>
        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-cyan-400/50 transition-all">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          Full-Stack Microservices
        </span>
        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-emerald-400/50 transition-all">
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          ESP32 & IoT Telemetry
        </span>
        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-amber-400/50 transition-all">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          React Native & Mobile
        </span>
      </div>

      {/* ─── HIGH-IMPACT ACTION BUTTONS ─── */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
        <a
          href="#deployments"
          className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition-all shadow-[0_12px_28px_rgba(6,182,212,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:-translate-y-0.5"
        >
          <span>Explore Deployments</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <a
          href={site.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-medium text-sm inline-flex items-center gap-2 backdrop-blur-md transition-all hover:-translate-y-0.5"
        >
          <FileDown className="w-4 h-4 text-cyan-300" />
          <span>Resume [PDF]</span>
        </a>

        <button
          onClick={handleCopyEmail}
          className="px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 font-mono text-xs inline-flex items-center gap-2 backdrop-blur-md transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-300 font-semibold">Email Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-400" />
              <span>{site.email}</span>
            </>
          )}
        </button>
      </div>

      {/* ─── METRICS ROW (CENTERED WITH DIVIDERS) ─── */}
      <div className="grid grid-cols-3 gap-8 sm:gap-16 mt-14 pt-10 border-t border-white/[0.1] max-w-xl mx-auto w-full">
        <div className="flex flex-col items-center">
          <div className="text-3xl sm:text-4xl font-bold font-mono text-white">10+</div>
          <div className="text-xs font-mono text-slate-400 mt-1">Systems Shipped</div>
        </div>
        <div className="flex flex-col items-center border-x border-white/[0.1] px-4">
          <div className="text-3xl sm:text-4xl font-bold font-mono text-cyan-400">4</div>
          <div className="text-xs font-mono text-slate-400 mt-1">Core Domains</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-3xl sm:text-4xl font-bold font-mono text-violet-400">BSc</div>
          <div className="text-xs font-mono text-slate-400 mt-1">Computer Eng.</div>
        </div>
      </div>
    </section>
  );
}
