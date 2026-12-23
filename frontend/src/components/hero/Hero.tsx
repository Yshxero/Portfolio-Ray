"use client";

import Image from "next/image";
import { site } from "@/data/site";
import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";

const focus = [
  { number: "01", title: "Full-stack engineering", detail: "Building thoughtful web applications, APIs, and scalable backend systems." },
  { number: "02", title: "AI & intelligent systems", detail: "Connecting data, retrieval, and automation to solve practical problems." },
  { number: "03", title: "IoT & embedded", detail: "Bringing software into the physical world through connected devices and hardware." },
];

export function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> COMPUTER ENGINEER & SOFTWARE DEVELOPER</div>
          <h1 className="hero-title">Ray Simon<br /><span>Bantaculo.</span></h1>
          <p className="hero-lede">I build digital products and intelligent systems that connect software, data, and the real world.</p>
          <p className="hero-description">From full-stack applications and AI-powered platforms to IoT and embedded solutions, I enjoy turning complex ideas into useful, reliable experiences.</p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={16} /></a>
            <a href={site.cv} target="_blank" rel="noreferrer" className="button-quiet"><FileText size={16} /> View résumé</a>
          </div>
          <div className="hero-socials">
            <a href={site.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            <a href={`mailto:${site.email}`}>Email <ArrowUpRight size={12} /></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-glow" />
          <div className="hero-portrait-frame">
            <Image src="/profile.svg" alt="Portrait illustration of Ray Simon Bantaculo" fill priority sizes="(max-width: 768px) 70vw, 420px" className="hero-portrait" />
          </div>
          <div className="hero-visual-caption"><span>BASED IN THE PHILIPPINES</span><span>OPEN TO OPPORTUNITIES</span></div>
          <div className="hero-index">RS<span> / </span>01</div>
        </div>
      </div>
      <div className="hero-bottom">
        <span className="scroll-cue"><ArrowDownRight size={16} /> SCROLL TO EXPLORE</span>
        <div className="hero-stats"><div><strong>15+</strong><span>PROJECTS</span></div><div><strong>30+</strong><span>TECHNOLOGIES</span></div><div><strong>03</strong><span>CORE DOMAINS</span></div></div>
      </div>
    </section>
  );
}
