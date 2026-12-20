"use client";

import Image from "next/image";
import { Cpu, Database, Layers, Radio, Terminal, Zap } from "lucide-react";

interface SkillItem {
  name: string;
  src?: string;
  icon?: any;
}

interface SkillCategory {
  title: string;
  badge: string;
  icon: any;
  accent: string;
  description: string;
  skills: SkillItem[];
}

const CATEGORIES: SkillCategory[] = [
  {
    title: "Full-Stack & Web Architecture",
    badge: "FRONTEND & APIS",
    icon: Terminal,
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    description: "Production web applications, component architecture, and high-performance asynchronous REST/RPC services.",
    skills: [
      { name: "Next.js", src: "/skills.colored/next.svg" },
      { name: "React.js", src: "/skills.colored/reactjs.svg" },
      { name: "TypeScript", src: "/skills.colored/typescript.svg" },
      { name: "Node.js", src: "/skills.colored/node.svg" },
      { name: "FastAPI", src: "/skills.colored/fastapi.svg" },
      { name: "Express.js", src: "/skills.colored/expressjs.svg" },
      { name: "Tailwind CSS", src: "/skills.colored/tailwind.svg" },
      { name: "JavaScript", src: "/skills.colored/javascript.svg" },
    ],
  },
  {
    title: "Multimodal AI & Vector Systems",
    badge: "AI & RAG",
    icon: Zap,
    accent: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    description: "Enterprise document ingestion, hybrid dense/sparse vector retrieval, reranking pipelines, and LLM inference.",
    skills: [
      { name: "Python", src: "/skills.colored/python.svg" },
      { name: "Machine Learning", src: "/skills.colored/machine.svg" },
      { name: "Multimodal RAG", icon: Zap },
      { name: "Qdrant Vector DB", icon: Database },
      { name: "PaddleOCR & Vision", icon: Layers },
      { name: "Gemini 1.5 Pro", icon: Zap },
    ],
  },
  {
    title: "IoT Telemetry & Embedded Hardware",
    badge: "HARDWARE SYSTEMS",
    icon: Cpu,
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    description: "Microcontroller firmware, edge telemetry pipelines, hardware sensor integration, and cashless vending systems.",
    skills: [
      { name: "ESP32", src: "/skills.colored/espressif.svg" },
      { name: "Raspberry Pi", src: "/skills.colored/raspberry.svg" },
      { name: "Arduino Uno", src: "/skills.colored/arduino.svg" },
      { name: "MicroPython", src: "/skills.colored/Micro.svg" },
      { name: "Hardware Sensors", icon: Cpu },
      { name: "MQTT Telemetry", icon: Radio },
    ],
  },
  {
    title: "Databases & DevOps Infrastructure",
    badge: "DATA & CLOUD",
    icon: Database,
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    description: "Distributed caching, relational & vector data stores, containerization, and API reverse proxy routing.",
    skills: [
      { name: "PostgreSQL", src: "/skills.colored/postgresql.svg" },
      { name: "Redis", src: "/skills.colored/redis.svg" },
      { name: "MongoDB", src: "/skills.colored/mongodb.svg" },
      { name: "SQLite", src: "/skills.colored/sqlite.svg" },
      { name: "Docker", src: "/skills.colored/docker.svg" },
      { name: "Nginx", src: "/skills.colored/nginx.svg" },
      { name: "Firebase", src: "/skills.colored/firebase.svg" },
      { name: "Git / GitHub", src: "/skills.colored/git.svg" },
    ],
  },
];

export function AuroraStack() {
  return (
    <section
      id="stack"
      className="relative py-32 sm:py-44 px-6 sm:px-10"
      style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
    >
      {/* Header - Aligned to left matching other sections with generous bottom margin */}
      <div className="flex flex-col items-start gap-3.5 mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>TECHNICAL ARSENAL</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Engineered Capabilities
        </h2>
        <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mt-1">
          Robust, production-tested competencies across full-stack microservices, multimodal AI retrieval pipelines, and connected hardware.
        </p>
      </div>

      {/* Grid of 4 Domain Cards with spacious gap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="aurora-glass-card p-8 sm:p-10 lg:p-12 flex flex-col justify-between group hover:border-white/25 transition-all shadow-xl"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-xs font-mono font-semibold tracking-wider text-slate-300 uppercase">
                      {cat.badge}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3">
                  {cat.title}
                </h3>
                <p className="font-body-v2 text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                  {cat.description}
                </p>

                {/* Skills Chips with spacious wrap */}
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] hover:border-cyan-400/40 text-xs font-mono text-slate-200 flex items-center gap-2 transition-all shadow-sm group/skill hover:-translate-y-0.5"
                      >
                        {skill.src ? (
                          <div className="relative w-4 h-4 shrink-0">
                            <Image
                              src={skill.src}
                              alt={skill.name}
                              fill
                              className="object-contain"
                            />
                          </div>
                        ) : SkillIcon ? (
                          <SkillIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        ) : null}
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
