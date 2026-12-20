"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { ArrowUpRight, Check, Copy, Cpu, FileDown, Layers, Terminal, Zap } from "lucide-react";

const ROLES = [
  "Full-Stack Web & Mobile Developer",
  "Multimodal AI & RAG Engineer",
  "IoT & Embedded Systems Engineer",
  "Computer Engineer",
];

export function LinearHero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [roleDir, setRoleDir] = useState<"typing" | "deleting">("typing");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const role = ROLES[roleIdx];
    if (roleDir === "typing") {
      if (roleText.length < role.length) {
        const t = setTimeout(() => setRoleText(role.slice(0, roleText.length + 1)), 50);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setRoleDir("deleting"), 2200);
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
    <section id="overview" className="relative min-h-[85vh] flex items-center justify-center pt-32 pb-20 px-6 sm:px-10 max-w-6xl mx-auto w-full">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Headlines & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>Ray Simon Bantaculo · Computer Engineer</span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.8rem] font-bold tracking-tight text-white leading-[1.08]">
              Architecting <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Full-Stack,</span> <br />
              <span className="text-slate-200">AI & Embedded Systems.</span>
            </h1>

            {/* Dynamic Role */}
            <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-slate-400 mt-1 min-h-[26px]">
              <span className="text-cyan-400">&gt;</span>
              <span className="text-white">{roleText}</span>
              <span className="w-1.5 h-4 bg-cyan-400 animate-pulse" />
            </div>
          </div>

          {/* Bio */}
          <p className="font-body-v2 text-base text-slate-400 max-w-xl leading-relaxed">
            Computer Engineer specializing in <span className="text-slate-200">Full-Stack web & mobile applications</span>,
            enterprise <span className="text-slate-200">multimodal RAG systems</span>, and
            connected <span className="text-slate-200">IoT hardware telemetry</span> built for reliability and scale.
          </p>

          {/* Discipline Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300">
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              Multimodal RAG & AI
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Full-Stack Microservices
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              ESP32 & IoT Telemetry
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              React Native & Mobile
            </span>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-slate-950 font-medium text-xs shadow-lg hover:bg-slate-200 transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-950" />
            </a>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Resume PDF</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>{site.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 pt-5 border-t border-white/[0.08] w-full max-w-md">
            <div>
              <div className="text-2xl font-bold font-mono text-white">10+</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">Systems Shipped</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-cyan-400">4</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">Engineering Domains</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono text-violet-400">BSc</div>
              <div className="text-xs text-slate-500 font-mono mt-0.5">Computer Eng.</div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Executive Profile Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm rounded-2xl bg-white/[0.02] border border-white/[0.08] p-6 shadow-2xl relative">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <span className="text-[11px] font-mono text-slate-500">ENGINEER PROFILE</span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center gap-4 py-5">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex-shrink-0">
                <Image
                  src="/profile.svg"
                  alt="Ray Simon Bantaculo"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-base text-white">Ray Simon Bantaculo</h3>
                <p className="text-xs font-mono text-cyan-400 mt-0.5">Full-Stack & Systems</p>
                <p className="text-[11px] text-slate-500 mt-1">Philippines · Available Worldwide</p>
              </div>
            </div>

            {/* Technical Specs Rows */}
            <div className="flex flex-col gap-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-500">Degree</span>
                <span className="text-slate-200">BS Computer Engineering</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-500">Core Stack</span>
                <span className="text-cyan-300">Next.js · FastAPI · Node.js</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-500">Specialty</span>
                <span className="text-violet-300">Multimodal RAG & IoT</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-500">Database</span>
                <span className="text-slate-200">PostgreSQL · Qdrant · Redis</span>
              </div>
            </div>

            {/* Terminal snippet */}
            <div className="mt-4 py-2 px-3 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="text-slate-300">$ status --check</span>
              <span className="text-emerald-400 font-medium">all nodes operational</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
