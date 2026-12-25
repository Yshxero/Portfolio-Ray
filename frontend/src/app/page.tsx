"use client";

import { useEffect } from "react";
import { HeroEditorial } from "@/components/hero/HeroEditorial";
import { ProjectsCarousel } from "@/components/projects/ProjectsCarousel";
import { Skills } from "@/components/skills/Skills";
import { Contact } from "@/components/contact/Contact";

export default function HomePage() {
  useEffect(() => {
    document.body.setAttribute("data-theme", "paper");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  return (
    <div className="paper-site">
      <main>
        <HeroEditorial />

        <div className="paper-pixel-divider" aria-hidden="true" />

        <section id="projects" className="paper-section paper-projects-section">
          <SectionIntro
            lead="Selected work."
            muted="Systems, products, and experiments shipped."
          />
          <ProjectsCarousel />
        </section>

        <div className="paper-pixel-divider" aria-hidden="true" />

        <section id="skills" className="paper-section paper-skills-section">
          <SectionIntro
            lead="Tools of the trade."
            muted="Stacks behind the builds."
          />
          <Skills />
        </section>

        <div className="paper-pixel-divider" aria-hidden="true" />

        <section id="contact" className="paper-section paper-contact-section">
          <SectionIntro
            lead="Let's connect."
            muted="Open to collaborations and full-time roles."
          />
          <Contact />
        </section>
      </main>
    </div>
  );
}

function SectionIntro({
  lead,
  muted,
}: {
  lead: string;
  muted: string;
}) {
  return (
    <div className="paper-section-intro">
      <div className="paper-section-heading-row">
        <h2>
          {lead} <span>{muted}</span>
        </h2>
      </div>
      <div className="paper-section-rule" />
    </div>
  );
}
