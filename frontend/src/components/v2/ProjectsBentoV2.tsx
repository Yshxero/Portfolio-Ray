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

const CATEGORIES = ["All", "AI & RAG", "Rust & Systems", "IoT & Hardware", "Full-Stack"] as const;

export function ProjectsBentoV2() {
  const [selectedCat, setSelectedCat] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [showArchived, setShowArchived] = useState(false);

  // Lock scroll and listen for Escape key when modal is open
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
    : allProjects.filter((p) => p.category === selectedCat);

  const getCategoryIcon = (cat?: string) => {
    switch (cat) {
      case "AI & RAG":
        return <Zap className="w-3.5 h-3.5 text-violet-400" />;
      case "Rust & Systems":
        return <Layers className="w-3.5 h-3.5 text-orange-400" />;
      case "IoT & Hardware":
        return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <Terminal className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <section id="systems" className="relative py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <div className="flex flex-col items-start gap-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono-v2 text-violet-300">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>01 // SYSTEMS & ARCHITECTURES</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Production <span className="v2-gradient-accent">Deployments</span>
        </h2>

        <p className="font-body-v2 text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
          Multimodal RAG engines, zero-trust cryptographic vaults, and embedded hardware telemetry systems architected from first principles.
        </p>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap gap-2 pt-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono-v2 transition-all duration-200 flex items-center gap-2 ${
                selectedCat === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.25)] font-semibold"
                  : "bg-slate-900/70 text-slate-400 hover:text-white border border-white/5 hover:border-white/15"
              }`}
            >
              {cat !== "All" && getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.title}
            className={`v2-glass-card rounded-2xl overflow-hidden flex flex-col justify-between group relative border border-white/10 hover:border-cyan-500/40 ${
              idx === 0 && selectedCat === "All" ? "md:col-span-2 lg:col-span-2" : ""
            }`}
          >
            {/* Top Image Preview Banner */}
            <div className={`relative w-full overflow-hidden bg-slate-950 ${idx === 0 && selectedCat === "All" ? "h-64 sm:h-80" : "h-52"}`}>
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-900 font-mono-v2 text-xs text-slate-500">
                  NO_PREVIEW_SIGNAL
                </div>
              )}
              {/* Gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-white/15 text-[10px] font-mono-v2 text-slate-300">
                {project.status || "ACTIVE_NODE"}
              </div>

              {/* Category pill */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 backdrop-blur-md border border-white/15 text-[10px] font-mono-v2 text-cyan-300">
                {getCategoryIcon(project.category)}
                <span>{project.category || "Engineering"}</span>
              </div>
            </div>

            {/* Card Content Body */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div>
                {project.highlight && (
                  <div className="text-[11px] font-mono-v2 text-cyan-400 font-medium mb-2 line-clamp-1">
                    {project.highlight}
                  </div>
                )}
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="font-body-v2 text-slate-300 text-xs sm:text-sm mt-2.5 line-clamp-3 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              {/* Tech stack badges */}
              <div>
                <div className="flex flex-wrap gap-1.5 my-3">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono-v2 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2 py-1 rounded-lg bg-white/5 text-[10px] font-mono-v2 text-slate-400">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>

                {/* Card Action footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-mono-v2 text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group/btn font-medium"
                  >
                    <span>Blueprint Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.pdf && (
                      <a
                        href={project.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                        title="Download IEEE Paper / Report"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-400" />
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                        title="Source Code"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                        title="Live Deployment"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show Archived Toggle */}
      <div className="mt-14 flex justify-center">
        <button
          onClick={() => setShowArchived(!showArchived)}
          className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900/90 border border-white/15 text-xs font-mono-v2 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all shadow-lg hover:shadow-cyan-500/10"
        >
          <span>{showArchived ? "Collapse Archived Research & Systems" : `Expand Neural Archive (+${archiveProjects.length} Systems)`}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showArchived ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* System Blueprint Modal */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="v2-glass-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-white/20 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal header */}
            <div className="flex items-center gap-2 text-xs font-mono-v2 text-cyan-400 mb-2">
              <span>{activeModalProject.codeName || "ARCH_SPEC"}</span>
              <span>//</span>
              <span className="text-slate-400">{activeModalProject.category || "Engineering"}</span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
              {activeModalProject.title}
            </h3>

            {/* Project Image in Modal */}
            {activeModalProject.image && (
              <div className="relative w-full h-56 rounded-xl overflow-hidden my-4 border border-white/10 bg-slate-950">
                <Image
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}

            {/* Full description */}
            <p className="font-body-v2 text-sm sm:text-base text-slate-300 leading-relaxed mt-4">
              {activeModalProject.desc}
            </p>

            {/* Technologies list */}
            <div className="mt-6">
              <h4 className="text-xs font-mono-v2 uppercase text-slate-400 tracking-wider mb-2.5">
                Technical Architecture & Libraries
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeModalProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono-v2 text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Action buttons */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              {activeModalProject.repo && (
                <a
                  href={activeModalProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono-v2 transition-colors"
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
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 text-xs font-mono-v2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Deployment
                </a>
              )}
              {activeModalProject.pdf && (
                <a
                  href={activeModalProject.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 text-xs font-mono-v2 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Download IEEE Paper
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
