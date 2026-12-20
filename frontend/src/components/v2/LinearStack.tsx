"use client";

import Image from "next/image";
import { useState } from "react";
import { groups, skills } from "@/data/skills";
import { Cpu, Layers, Sparkles, Terminal, Wrench } from "lucide-react";

export function LinearStack() {
  const [activeGroup, setActiveGroup] = useState<string>("All");

  const filteredSkills = activeGroup === "All"
    ? skills
    : skills.filter((s) => s.group === activeGroup);

  return (
    <section id="stack" className="relative py-28 px-6 sm:px-10 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col items-start gap-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>TECHNICAL TOOLKIT</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Stack & Disciplines
        </h2>

        <p className="font-body-v2 text-slate-400 max-w-xl text-sm leading-relaxed">
          From hardware register control on ESP32 to distributed vector search with Qdrant and modern Next.js 16 web applications.
        </p>

        {/* Group Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-3">
          {groups.map((grp) => (
            <button
              key={grp}
              onClick={() => setActiveGroup(grp)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeGroup === grp
                  ? "bg-white text-slate-950 font-medium shadow-md"
                  : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06] hover:border-white/[0.15]"
              }`}
            >
              <span>{grp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl bg-[#0d0e12]/80 border border-white/[0.06] hover:border-white/[0.2] p-4 flex flex-col items-center justify-center gap-3 transition-all duration-200 hover:-translate-y-0.5 group"
          >
            <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-center p-2 group-hover:border-white/[0.15] transition-colors">
              {skill.src ? (
                <Image
                  src={skill.src}
                  alt={skill.name}
                  width={28}
                  height={28}
                  className="object-contain"
                />
              ) : skill.icon ? (
                <skill.icon className="w-5 h-5 text-emerald-400" />
              ) : (
                <Cpu className="w-5 h-5 text-slate-500" />
              )}
            </div>

            <div className="text-center w-full">
              <div className="text-xs font-medium text-slate-200 group-hover:text-white transition-colors truncate">
                {skill.name}
              </div>
              <div className="text-[10px] font-mono text-slate-500 mt-0.5 truncate">
                {skill.group}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
