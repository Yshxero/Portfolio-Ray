"use client";

import Image from "next/image";
import { useState } from "react";
import { groups, skills } from "@/data/skills";
import { Cpu, Layers, Sparkles, Terminal, Wrench } from "lucide-react";

export function SkillsMatrixV2() {
  const [activeGroup, setActiveGroup] = useState<string>("All");

  const filteredSkills = activeGroup === "All"
    ? skills
    : skills.filter((s) => s.group === activeGroup);

  const getGroupIcon = (grp: string) => {
    switch (grp) {
      case "Data / ML":
        return <Sparkles className="w-3.5 h-3.5 text-violet-400" />;
      case "Desktop":
        return <Layers className="w-3.5 h-3.5 text-orange-400" />;
      case "IoT / Embedded":
        return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
      case "Backend":
      case "Database":
        return <Terminal className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Wrench className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <section id="matrix" className="relative py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col items-start gap-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono-v2 text-cyan-300">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>02 // TECHNICAL COMPASS</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Architectural <span className="v2-gradient-accent">Tech Matrix</span>
        </h2>

        <p className="font-body-v2 text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
          From low-level hardware register telemetry on ESP32 to memory-safe Rust binaries and distributed vector search clusters.
        </p>

        {/* Group Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-4">
          {groups.map((grp) => (
            <button
              key={grp}
              onClick={() => setActiveGroup(grp)}
              className={`px-4 py-2 rounded-xl text-xs font-mono-v2 transition-all duration-200 flex items-center gap-2 ${
                activeGroup === grp
                  ? "bg-violet-500/20 text-violet-300 border border-violet-400/50 shadow-[0_0_15px_rgba(139,92,246,0.25)] font-semibold"
                  : "bg-slate-900/70 text-slate-400 hover:text-white border border-white/5 hover:border-white/15"
              }`}
            >
              {grp !== "All" && getGroupIcon(grp)}
              <span>{grp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="v2-glass-card rounded-2xl p-5 flex flex-col items-center justify-center gap-3.5 group relative border border-white/10 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-slate-950/80 p-2.5 border border-white/10 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
              {skill.src ? (
                <Image
                  src={skill.src}
                  alt={skill.name}
                  width={34}
                  height={34}
                  className="object-contain group-hover:scale-110 transition-transform"
                />
              ) : skill.icon ? (
                <skill.icon className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              ) : (
                <Cpu className="w-6 h-6 text-slate-400" />
              )}
            </div>

            <div className="text-center w-full">
              <div className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                {skill.name}
              </div>
              <div className="text-[10px] font-mono-v2 text-slate-400 group-hover:text-cyan-400 transition-colors mt-0.5">
                {skill.group}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
