"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { scrollToId } from "@/lib/scroll";

const ORBIT_IMAGES = [
  { src: "/projects/remo-rag.png", alt: "Remo RAG" },
  { src: "/projects/tanim-web.png", alt: "TANIM" },
  { src: "/projects/senior-systems.png", alt: "Senior Systems" },
  { src: "/projects/password-manager.png", alt: "Password Manager" },
  { src: "/projects/cafe-finder.png", alt: "Cafe Finder" },
  { src: "/projects/TapDrop.png", alt: "TapDrop IoT" },
  { src: "/projects/CPELEX.png", alt: "CPELEX" },
  { src: "/projects/EggClassifier.png", alt: "Egg Classifier" },
];

export function HeroEditorial() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(false);
  const angleRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let last = performance.now();

    const layout = () => {
      if (window.innerWidth <= 980) return;

      const count = ORBIT_IMAGES.length;
      const rx = 280; // horizontal radius
      const ry = 42;  // vertical ellipse tilt

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = angleRef.current + (i / count) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        // Front cards (cosT > 0) drop lower across chest; back cards (cosT < 0) rise behind shoulders
        const x = sinT * rx;
        const y = cosT * ry;
        const depth = (cosT + 1) / 2; // 0 = farthest back, 1 = closest front

        const scale = 0.7 + depth * 0.34;
        const opacity = 0.48 + depth * 0.52;
        // Continuous depth sorting: back (2..498) < portrait (500) < front (501..999)
        const zIndex =
          cosT < 0
            ? Math.round(2 + (cosT + 1) * 496)
            : Math.round(501 + cosT * 498);
        const tiltY = -sinT * 18;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) perspective(900px) rotateY(${tiltY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(zIndex);
        el.style.filter = depth < 0.45 ? "saturate(0.75) blur(0.6px)" : "none";
      }
    };

    layout();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pausedRef.current && !prefersReduced && window.innerWidth > 980) {
        angleRef.current += dt * 0.28; // calm ~22s full orbit
        layout();
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const onResize = () => layout();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="home" className="paper-hero">
      {/* Top Centered Editorial Copy */}
      <div className="paper-hero-top">
        {/* <div className="paper-hero-eyebrow">
          <span className="paper-status-dot" />
          <span>Computer Engineer · Open to opportunities</span>
        </div> */}

        <h1 className="paper-hero-title">
          Thoughtful systems
          <br />
          <em>for the real world.</em>
        </h1>

        <p className="paper-hero-sub">
          Building full-stack platforms, AI &amp; RAG pipelines,
          and connected IoT hardware.
        </p>

        <div className="paper-hero-ctas">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("projects");
            }}
            className="btn-keycap-dark"
          >
            <span>Explore work</span>
            <span className="btn-circle">
              <ArrowUpRight size={14} strokeWidth={2.2} />
            </span>
          </a>

          <a
            href={site.cv}
            target="_blank"
            rel="noreferrer"
            className="btn-keycap-light"
          >
            <span>View résumé</span>
            <span className="btn-circle">
              <FileText size={13} strokeWidth={2} />
            </span>
          </a>
        </div>

        {/* Compact mobile social quick-links (desktop uses the floating right card) */}
        <div className="paper-mobile-socials" aria-label="Social links">
          <a href={site.github} target="_blank" rel="noreferrer" className="paper-mobile-social-pill">
            <Github size={13} />
            <span>GitHub</span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="paper-mobile-social-pill">
            <Linkedin size={13} />
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${site.email}`} className="paper-mobile-social-pill">
            <Mail size={13} />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Central Visual Stage */}
      <div className="paper-hero-stage">
        <div className="paper-hero-arc" aria-hidden="true" />

        {/* Left Tilted Featured Project Card */}
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("projects");
          }}
          className="paper-float-card paper-float-left"
          aria-label="Jump to featured project TANIM"
        >
          <div className="paper-float-thumb">
            <Image
              src="/projects/tanim-web.png"
              alt="TANIM agricultural platform preview"
              fill
              sizes="214px"
            />
          </div>
          <div className="paper-float-meta">
            <strong>TANIM</strong>
            <span>AI · ML</span>
          </div>
        </a>

        {/* True back-to-front orbiting ring around the portrait */}
        <div
          className="paper-orbit-layer"
          aria-hidden="true"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          {ORBIT_IMAGES.map((item, i) => (
            <div
              key={item.src}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="paper-orbit-item"
            >
              <img src={item.src} alt={item.alt} />
            </div>
          ))}
        </div>

        {/* Centered Portrait (sits at z-index: 500, between back & front cards) */}
        <div className="paper-portrait-wrap">
          <Image
            src="/profile.svg"
            alt="Portrait illustration of Ray Simon Bantaculo"
            fill
            priority
            sizes="(max-width: 768px) 300px, 460px"
            className="paper-portrait-img"
          />
        </div>

        {/* Mobile-only swipeable project strip replacing the 3D orbit */}
        <div className="paper-mobile-strip" aria-label="Featured project previews">
          {ORBIT_IMAGES.map((item) => (
            <a
              key={item.src}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("projects");
              }}
              className="paper-mobile-strip-card"
            >
              <div className="paper-mobile-strip-thumb">
                <img src={item.src} alt={item.alt} />
              </div>
              <span>{item.alt}</span>
            </a>
          ))}
        </div>

        {/* Right Tilted Social Quick-Links Card */}
        <div className="paper-float-card paper-float-right">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="paper-social-row"
          >
            <span className="paper-social-icon">
              <Github size={14} />
            </span>
            <span className="paper-social-text">
              <strong>GitHub</strong>
              <span>Code &amp; open source</span>
            </span>
            <ArrowUpRight size={13} style={{ color: "rgba(38,35,35,0.45)" }} />
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="paper-social-row"
          >
            <span className="paper-social-icon">
              <Linkedin size={14} />
            </span>
            <span className="paper-social-text">
              <strong>LinkedIn</strong>
              <span>Work with me</span>
            </span>
            <ArrowUpRight size={13} style={{ color: "rgba(38,35,35,0.45)" }} />
          </a>

          <a href={`mailto:${site.email}`} className="paper-social-row">
            <span className="paper-social-icon">
              <Mail size={14} />
            </span>
            <span className="paper-social-text">
              <strong>Email</strong>
              <span>Fastest reply</span>
            </span>
            <ArrowUpRight size={13} style={{ color: "rgba(38,35,35,0.45)" }} />
          </a>
        </div>

        {/* Quiet Corner Anchors */}
        <div className="paper-hero-corners-mobile">
          <div className="paper-corner-left">
            <span className="paper-corner-rule" />
            <p>
              Based in the Philippines.
              <br />
              20+ shipped builds across stacks.
            </p>
            <div className="paper-avatar-stack">
              <span className="paper-chip-mini">AI</span>
              <span className="paper-chip-mini">Web</span>
              <span className="paper-chip-mini">Mobile</span>
              <span className="paper-chip-mini moss">IoT</span>
            </div>
          </div>

          <div className="paper-corner-right">
            <span className="paper-corner-plus">+</span>
            <p>
              Less hype.
              <br />
              More shipping.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
