"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import {
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Layers,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";

export function AuroraProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const flagshipProject = projects[0]; // Remo RAG
  const highlightProjects = projects.slice(1, 5); // CropWise, Senior Systems, Password Manager, Microservices

  return (
    <section
      id="deployments"
      className="relative py-32 sm:py-44 px-6 sm:px-10"
      style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", width: "100%" }}
    >
      {/* ─── SECTION HEADER ─── */}
      <div className="flex flex-col items-start gap-3.5 mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>PRODUCTION SYSTEMS</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Featured Deployments
        </h2>
        <p className="font-body-v2 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mt-1">
          Real-world applications engineered for scale, reliability, and precision across multimodal AI, microservices, and connected edge devices.
        </p>
      </div>

      {/* ─── FLAGSHIP CASE STUDY CARD (REMO RAG) ─── */}
      <div
        onClick={() => setSelectedProject(flagshipProject)}
        className="cursor-pointer aurora-glass-card p-8 sm:p-12 lg:p-14 relative overflow-hidden group border border-white/15 hover:border-cyan-400/50 transition-all duration-300 mb-16 sm:mb-20 shadow-2xl"
      >
        {/* Subtle Ambient Light Flare */}
        <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-gradient-to-bl from-cyan-500/20 via-violet-500/15 to-transparent blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Problem, Architecture, Specs */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-xs font-mono text-cyan-300 font-semibold">
                FLAGSHIP AI ARCHITECTURE
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE DEPLOYMENT
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-200 transition-colors">
              {flagshipProject.title}
            </h3>

            <p className="font-body-v2 text-sm sm:text-base text-slate-300 leading-relaxed">
              {flagshipProject.desc}
            </p>

            {/* Architecture Highlight Pill */}
            <div className="py-2.5 px-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{flagshipProject.highlight}</span>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {flagshipProject.tech.slice(0, 7).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-slate-300"
                >
                  {t}
                </span>
              ))}
              {flagshipProject.tech.length > 7 && (
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-xs font-mono text-slate-400">
                  +{flagshipProject.tech.length - 7} more
                </span>
              )}
            </div>

            {/* CTA Blueprint Button */}
            <div className="pt-2">
              <span className="px-4 py-2 rounded-xl bg-white/[0.08] group-hover:bg-cyan-500/20 border border-white/20 group-hover:border-cyan-500/40 text-xs font-mono text-cyan-300 inline-flex items-center gap-2 transition-all">
                <span>View Full System Blueprint</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </span>
            </div>
          </div>

          {/* Right Column: Visual Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/20 bg-[#0a0f24] shadow-2xl group-hover:border-cyan-400/40 transition-all">
              {flagshipProject.image && (
                <Image
                  src={flagshipProject.image}
                  alt={flagshipProject.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060814] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </div>

      {/* ─── 4 SECONDARY PROJECTS GRID ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {highlightProjects.map((project) => (
          <div
            key={project.title}
            onClick={() => setSelectedProject(project)}
            className="cursor-pointer aurora-glass-card p-8 sm:p-10 lg:p-12 flex flex-col justify-between group hover:border-violet-400/40 transition-all duration-300 shadow-xl"
          >
            <div>
              {/* Preview Image */}
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 bg-[#0a0f24] mb-5 group-hover:border-white/20 transition-all">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/[0.02]">
                    <Terminal className="w-8 h-8 text-slate-500" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1e] via-transparent to-transparent opacity-60" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300">
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="font-body-v2 text-sm text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                {project.desc}
              </p>

              {/* Highlight snippet */}
              {project.highlight && (
                <div className="mt-3.5 py-1.5 px-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-violet-300 truncate">
                  {project.highlight}
                </div>
              )}
            </div>

            {/* Bottom: Tech Tags & Blueprint Arrow */}
            <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5 max-w-[80%]">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-400"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 4 && (
                  <span className="text-[10px] font-mono text-slate-500">
                    +{project.tech.length - 4}
                  </span>
                )}
              </div>

              <div className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-slate-300 group-hover:text-cyan-300 group-hover:bg-cyan-500/20 transition-all">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ─── SYSTEM BLUEPRINT MODAL ─── */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto aurora-glass-card p-6 sm:p-8 border border-white/25 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="pr-10">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-xs font-mono text-cyan-300 font-medium">
                {selectedProject.category}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-3">
                {selectedProject.title}
              </h3>
            </div>

            {/* Preview Image if available */}
            {selectedProject.image && (
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/15 my-6 bg-black">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}

            {/* Architecture Overview */}
            <div className="flex flex-col gap-5 text-slate-300 text-sm leading-relaxed">
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  System Architecture & Overview
                </h4>
                <p>{selectedProject.desc}</p>
              </div>

              {selectedProject.highlight && (
                <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-200 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{selectedProject.highlight}</span>
                </div>
              )}

              {/* Stack */}
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Stack & Dependencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-white/[0.08] border border-white/[0.12] text-xs font-mono text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.1]">
                {selectedProject.repo && (
                  <a
                    href={selectedProject.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-mono text-white inline-flex items-center gap-1.5 transition-all"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.pdf && (
                  <a
                    href={selectedProject.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-xs font-mono text-cyan-200 inline-flex items-center gap-1.5 transition-all"
                  >
                    <span>Download Paper [PDF]</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
