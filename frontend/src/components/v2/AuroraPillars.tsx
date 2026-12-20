"use client";

import { Cpu, Layers, Radio, Server, Terminal, Zap } from "lucide-react";

const PILLARS = [
  {
    tag: "AI & VECTOR RETRIEVAL",
    title: "Multimodal AI & RAG Intelligence",
    desc: "Architecting end-to-end retrieval pipelines using Qdrant vector databases, BGE-M3 embeddings, and multi-format document ingestion (PDF, DOCX, OCR images) with real-time SSE response streaming.",
    icon: Zap,
    accent: "from-violet-500/20 to-cyan-500/10",
    borderAccent: "group-hover:border-violet-500/50",
    iconColor: "text-violet-400",
    points: [
      "Hybrid dense/sparse vector search with Qdrant",
      "Bilingual LightGBM ML models for diagnostics",
      "PaddleOCR & document layout intelligence",
    ],
  },
  {
    tag: "DISTRIBUTED BACKENDS",
    title: "High-Throughput Full-Stack Systems",
    desc: "Building scalable web and mobile platforms with Next.js, FastAPI, Node.js, and React Native. Containerized with Docker and optimized with Redis caching and Nginx reverse proxy gateways.",
    icon: Server,
    accent: "from-cyan-500/20 to-blue-500/10",
    borderAccent: "group-hover:border-cyan-500/50",
    iconColor: "text-cyan-400",
    points: [
      "Decoupled microservices architecture",
      "Redis distributed caching & cart session state",
      "PostgreSQL, Supabase & TypeORM data persistence",
    ],
  },
  {
    tag: "EMBEDDED HARDWARE",
    title: "Connected IoT & Edge Telemetry",
    desc: "Bridging physical hardware with cloud backends. Developing ESP32 and Raspberry Pi firmware with MicroPython, real-time sensor monitoring, and cashless payment hardware integrations.",
    icon: Cpu,
    accent: "from-emerald-500/20 to-teal-500/10",
    borderAccent: "group-hover:border-emerald-500/50",
    iconColor: "text-emerald-400",
    points: [
      "ESP32 flow sensor telemetry & hardware relays",
      "Cashless GCash API vending machine integration",
      "Firebase Realtime & MQTT edge synchronization",
    ],
  },
];

export function AuroraPillars() {
  return (
    <section
      id="pillars"
      className="relative py-32 sm:py-44 px-6 sm:px-10"
      style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-3.5 mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>ENGINEERING FOUNDATIONS</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Architectural Pillars
        </h2>
        <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mt-1">
          How my Computer Engineering background bridges the gap between bare-metal hardware, distributed web services, and state-of-the-art multimodal AI.
        </p>
      </div>

      {/* 3-Column Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className={`aurora-glass-card p-8 sm:p-10 flex flex-col justify-between group transition-all duration-300 border border-white/[0.12] shadow-xl ${pillar.borderAccent}`}
            >
              <div>
                {/* Icon & Tag */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center ${pillar.iconColor} shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 tracking-wider">
                    {pillar.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="font-body-v2 text-sm text-slate-300 leading-relaxed mb-6">
                  {pillar.desc}
                </p>
              </div>

              {/* Bulleted Points */}
              <ul className="space-y-2.5 pt-5 border-t border-white/[0.08] text-xs font-mono text-slate-300">
                {pillar.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-cyan-400 shrink-0 mt-0.5">↳</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
