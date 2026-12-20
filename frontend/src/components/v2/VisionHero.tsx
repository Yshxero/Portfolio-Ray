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

export function VisionHero() {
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
    <section id="overview" className="relative min-h-[92vh] flex items-center justify-center pt-36 pb-24 px-6 sm:px-10 max-w-7xl mx-auto w-full">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Headlines, Bio, Actions */}
        <div className="lg:col-span-7 flex flex-col items-start gap-7">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-xl shadow-lg">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[11px] font-mono text-cyan-300 font-semibold tracking-wider uppercase">
              Ray Simon Bantaculo · Systems Architect
            </span>
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2.5">
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-white leading-[1.08]">
              Architecting <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Full-Stack,</span> <br />
              <span className="text-white">AI & Embedded Systems.</span>
            </h1>

            {/* Dynamic Role Display */}
            <div className="flex items-center gap-2 font-mono text-base sm:text-lg text-slate-300 mt-1 min-h-[28px]">
              <span className="text-cyan-400 font-bold">&gt;</span>
              <span className="text-white font-medium">{roleText}</span>
              <span className="w-2 h-5 bg-cyan-400 animate-pulse inline-block" />
            </div>
          </div>

          {/* Bio statement */}
          <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            Computer Engineer specializing in <span className="text-white font-medium">Full-Stack web & mobile applications</span>,
            enterprise <span className="text-white font-medium">multimodal RAG & AI microservices</span>, and
            connected <span className="text-white font-medium">IoT hardware systems</span> built for high-throughput and reliability.
          </p>

          {/* Core Focus Badges */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-violet-400/40 transition-all">
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              Multimodal RAG & AI
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-cyan-400/40 transition-all">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Full-Stack & Microservices
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-emerald-400/40 transition-all">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              ESP32 & IoT Telemetry
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-md text-xs font-mono text-slate-200 hover:border-amber-400/40 transition-all">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              React Native & Mobile
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a href="#deployments" className="vp-btn-primary">
              <span>Explore Deployments</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="vp-btn-glass"
            >
              <FileDown className="w-4 h-4 text-cyan-300" />
              <span>Resume [PDF]</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="vp-btn-glass font-mono text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-300" />
                  <span>{site.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/[0.1] w-full max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white">10+</div>
              <div className="text-xs font-mono text-slate-400 mt-0.5">Systems Built</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">4</div>
              <div className="text-xs font-mono text-slate-400 mt-0.5">Engineering Domains</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-violet-400">BSc</div>
              <div className="text-xs font-mono text-slate-400 mt-0.5">Computer Eng.</div>
            </div>
          </div>
        </div>

        {/* Right Column: Vision Pro Holographic Glass Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-md vp-glass-panel p-7 sm:p-9 relative group">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <span className="text-[11px] font-mono text-slate-400 tracking-wider">
                SYS::COCKPIT_TELEMETRY
              </span>
              <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>OPEN_FOR_OPPORTUNITIES</span>
              </div>
            </div>

            {/* Profile Avatar with Refractive Glowing Portal */}
            <div className="relative my-7 flex flex-col items-center">
              <div className="relative">
                <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/40 via-violet-500/40 to-emerald-400/40 animate-spin blur-lg opacity-70" style={{ animationDuration: "14s" }} />
                <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-white/30 bg-[#070b18] shadow-2xl">
                  <Image
                    src="/profile.svg"
                    alt="Ray Simon Bantaculo"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
              </div>

              <div className="text-center mt-5">
                <h3 className="font-heading font-bold text-xl text-white tracking-tight">
                  Ray Simon Bantaculo
                </h3>
                <p className="text-xs font-mono text-cyan-400 mt-1">
                  Full-Stack & Systems Engineer
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Philippines · Available Worldwide
                </p>
              </div>
            </div>

            {/* Engineering Specs Rows */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-white/[0.08] text-xs font-mono">
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-400">DEGREE</span>
                <span className="text-white font-medium">BS Computer Engineering</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-400">CORE STACK</span>
                <span className="text-cyan-300 font-medium">Next.js · FastAPI · Node.js</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-400">SPECIALTY</span>
                <span className="text-violet-300 font-medium">Multimodal RAG & IoT</span>
              </div>
              <div className="flex justify-between py-1 text-slate-400">
                <span className="text-slate-400">DATABASE</span>
                <span className="text-white font-medium">PostgreSQL · Qdrant · Redis</span>
              </div>
            </div>

            {/* Terminal snippet */}
            <div className="mt-5 py-2.5 px-4 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">$</span>
                <span className="text-slate-200">npm run deploy</span>
              </div>
              <span className="text-emerald-400 font-medium">all nodes operational</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
