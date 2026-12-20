"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { ArrowUpRight, Cpu, FileDown, Layers, Terminal, Zap } from "lucide-react";

const ROLES = [
  "Full-Stack Web & Mobile Developer",
  "Multimodal AI & RAG Engineer",
  "IoT & Embedded Systems Engineer",
  "Computer Engineer",
];

export function HeroV2() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [roleDir, setRoleDir] = useState<"typing" | "deleting">("typing");

  useEffect(() => {
    const role = ROLES[roleIdx];
    if (roleDir === "typing") {
      if (roleText.length < role.length) {
        const t = setTimeout(() => setRoleText(role.slice(0, roleText.length + 1)), 55);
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

  return (
    <section id="overview" className="relative min-h-[88vh] flex items-center justify-center pt-40 pb-24 px-6 sm:px-10 lg:px-16">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-cyan-600/10 via-violet-600/10 to-transparent blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Headline, Role Typing, Bio, Badges, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-7">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.18)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-mono-v2 text-cyan-300 font-semibold tracking-wider uppercase">
              Ray Simon Bantaculo // Computer Engineer
            </span>
          </div>

          {/* Main Title */}
          <div className="flex flex-col gap-2.5">
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-white leading-[1.08]">
              Architecting <span className="v2-gradient-accent">Full-Stack,</span> <br />
              <span className="v2-gradient-text">AI & Embedded Systems.</span>
            </h1>

            {/* Dynamic typing role display */}
            <div className="flex items-center gap-2 font-mono-v2 text-base sm:text-lg text-slate-300 mt-2 min-h-[30px]">
              <span className="text-cyan-400 font-bold">&gt;</span>
              <span className="text-white font-medium">{roleText}</span>
              <span className="w-2 h-5 bg-cyan-400 animate-pulse inline-block" />
            </div>
          </div>

          {/* Bio statement */}
          <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Computer Engineer specializing in <span className="text-white font-medium">Full-Stack applications</span>,
            enterprise <span className="text-white font-medium">multimodal RAG & AI microservices</span>, and
            connected <span className="text-white font-medium">IoT hardware systems</span> that deliver real-world impact.
          </p>

          {/* Core Focus Badges */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono-v2 text-slate-200 hover:border-violet-500/40 hover:bg-violet-950/20 transition-all">
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              Multimodal RAG & AI
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono-v2 text-slate-200 hover:border-cyan-500/40 hover:bg-cyan-950/20 transition-all">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Full-Stack & Microservices
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono-v2 text-slate-200 hover:border-emerald-500/40 hover:bg-emerald-950/20 transition-all">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              ESP32 & IoT Telemetry
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-mono-v2 text-slate-200 hover:border-amber-500/40 hover:bg-amber-950/20 transition-all">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              React Native & Mobile
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Explore Deployed Systems</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 border border-white/15 text-slate-200 hover:text-white hover:border-white/30 hover:bg-white/10 text-sm font-medium backdrop-blur-md transition-all"
            >
              <FileDown className="w-4 h-4 text-cyan-400" />
              <span>Download CV / Resume</span>
            </a>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono-v2 text-white">10+</div>
              <div className="text-xs font-mono-v2 text-slate-400 mt-0.5">Systems Built</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono-v2 text-cyan-400">4</div>
              <div className="text-xs font-mono-v2 text-slate-400 mt-0.5">Engineering Domains</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono-v2 text-violet-400">BSc</div>
              <div className="text-xs font-mono-v2 text-slate-400 mt-0.5">Computer Eng.</div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Avatar & Modern Cockpit Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            {/* Ambient Backlight Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-violet-500/20 to-emerald-500/10 rounded-3xl blur-2xl -z-10" />

            {/* Glassmorphic Profile HUD Card */}
            <div className="v2-glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center border border-white/15 shadow-2xl relative overflow-hidden group">
              {/* Header bar */}
              <div className="w-full flex items-center justify-between pb-3.5 border-b border-white/10">
                <span className="text-[11px] font-mono-v2 text-slate-400 tracking-wider">
                  SYS::PROFILE_COCKPIT
                </span>
                <div className="flex items-center gap-2 text-[11px] font-mono-v2 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  AVAILABLE_FOR_HIRE
                </div>
              </div>

              {/* Profile Image with glowing orbit aura */}
              <div className="relative my-6">
                <div className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-cyan-400/40 via-violet-500/40 to-emerald-400/40 animate-spin blur-md" style={{ animationDuration: "14s" }} />
                <div className="relative w-44 h-44 rounded-full overflow-hidden border-2 border-cyan-500/40 bg-slate-950 shadow-2xl">
                  <Image
                    src="/profile.svg"
                    alt="Ray Simon Bantaculo"
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
              </div>

              {/* Identity & Status */}
              <div className="text-center">
                <h3 className="font-heading text-xl font-bold text-white tracking-tight">Ray Simon Bantaculo</h3>
                <p className="text-xs font-mono-v2 text-cyan-400 mt-1">{site.email}</p>
              </div>

              {/* Telemetry Grid with clean typography */}
              <div className="w-full mt-6 bg-slate-950/70 rounded-2xl p-4 sm:p-5 border border-white/10 font-mono-v2 text-xs flex flex-col gap-3">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[11px] uppercase tracking-wider">DEGREE</span>
                  <span className="text-slate-200 font-medium">BS Computer Engineering</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[11px] uppercase tracking-wider">STACK FOCUS</span>
                  <span className="text-cyan-300 font-medium">Next.js • FastAPI • Node.js</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[11px] uppercase tracking-wider">SPECIALTY</span>
                  <span className="text-violet-300 font-medium">AI / RAG & IoT Systems</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[11px] uppercase tracking-wider">LOCATION</span>
                  <span className="text-emerald-400 font-medium">Philippines (Remote Ready)</span>
                </div>
              </div>

              {/* Terminal command snippet */}
              <div className="w-full mt-4 py-2.5 px-4 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-between text-xs font-mono-v2 text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">$</span>
                  <span className="text-slate-200">npm run deploy</span>
                </div>
                <span className="text-emerald-400">nodes active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
