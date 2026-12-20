"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { archiveProjects, projects } from "@/data/projects";
import type { Project } from "@/types";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";

const CATEGORIES = ["All", "AI & RAG", "Full-Stack", "IoT & Hardware"] as const;

export function LinearProjects() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    if (!activeModalProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeModalProject]);

  const allProjects = [...projects, ...(showArchived ? archiveProjects : [])];

  const filteredProjects = selectedCat === "All"
    ? allProjects
    : allProjects.filter((p) => {
        if (selectedCat === "Full-Stack") return p.category === "Full-Stack" || p.category === "Rust & Systems";
        return p.category === selectedCat;
      });

  const getCategoryIcon = (cat?: string) => {
    switch (cat) {
      case "AI & RAG":
        return <Zap className="w-3.5 h-3.5 text-violet-400" />;
      case "IoT & Hardware":
        return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <Terminal className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <section id="projects" className="relative py-28 px-6 sm:px-10 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col items-start gap-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>PRODUCTION SYSTEMS & CODE</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Featured Deployments
        </h2>

        <p className="font-body-v2 text-slate-400 max-w-xl text-sm leading-relaxed">
          Production multimodal RAG engines, distributed microservices, and connected IoT telemetry hardware architected from first principles.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCat === cat
                  ? "bg-white text-slate-950 font-medium shadow-md"
                  : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06] hover:border-white/[0.15]"
              }`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => {
          const isFeatured = idx === 0 && selectedCat === "All";
          return (
            <div
              key={project.title}
              className={`group rounded-2xl bg-[#0d0e12]/80 border border-white/[0.08] hover:border-white/[0.2] transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                isFeatured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Image Banner */}
              <div className={`relative w-full overflow-hidden bg-slate-950 ${isFeatured ? "h-64 sm:h-72" : "h-48"}`}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-950 text-xs font-mono text-slate-600">
                    PREVIEW UNAVAILABLE
                  </div>
                )}

                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e12] via-transparent to-transparent" />

                {/* Category tag */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-slate-300">
                  {getCategoryIcon(project.category)}
                  <span>{project.category || "Engineering"}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {project.highlight && (
                    <div className="text-[11px] font-mono text-cyan-400 font-medium mb-1.5">
                      {project.highlight}
                    </div>
                  )}
                  <h3 className="font-heading text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body-v2 text-slate-400 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 my-2">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="px-1.5 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono text-slate-500">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Actions footer */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1 group/btn"
                    >
                      <span>Blueprint Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/btn:text-white transition-colors" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.pdf && (
                        <a
                          href={project.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded-md text-amber-400 hover:bg-white/5 transition-colors"
                          title="Download IEEE Paper"
                        >
                          <FileText className="w-4 h-4" />
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                          title="Source Code"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded-md text-emerald-400 hover:bg-white/5 transition-colors"
                          title="Live Deployment"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Archive toggle */}
      <div className="mt-12 flex justify-center">
        <button
          onClick={() => setShowArchived(!showArchived)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
        >
          <span>{showArchived ? "Collapse Archive" : `View Full System Archive (+${archiveProjects.length})`}</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showArchived ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Blueprint Specs Modal */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="rounded-2xl bg-[#0d0e12] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 border border-white/15 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-mono text-cyan-400 mb-1">
              {activeModalProject.category || "ENGINEERING"}
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
              {activeModalProject.title}
            </h3>

            {activeModalProject.image && (
              <div className="relative w-full h-52 rounded-xl overflow-hidden my-4 border border-white/10 bg-black">
                <Image
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}

            <p className="font-body-v2 text-sm text-slate-300 leading-relaxed mt-4">
              {activeModalProject.desc}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase text-slate-500 tracking-wider mb-2">
                Tech Stack & Libraries
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center gap-3">
              {activeModalProject.repo && (
                <a
                  href={activeModalProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-mono transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              )}
              {activeModalProject.live && (
                <a
                  href={activeModalProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Preview
                </a>
              )}
              {activeModalProject.pdf && (
                <a
                  href={activeModalProject.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  IEEE Paper [PDF]
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
