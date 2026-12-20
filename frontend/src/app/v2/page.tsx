"use client";

import { useEffect } from "react";
import { AuroraBackdrop } from "@/components/v2/AuroraBackdrop";
import { AuroraNavbar } from "@/components/v2/AuroraNavbar";
import { AuroraHero } from "@/components/v2/AuroraHero";
import { AuroraPillars } from "@/components/v2/AuroraPillars";
import { AuroraProjects } from "@/components/v2/AuroraProjects";
import { AuroraStack } from "@/components/v2/AuroraStack";
import { AuroraContact } from "@/components/v2/AuroraContact";
import { VersionSwitcher } from "@/components/ui/VersionSwitcher";

export default function V2Page() {
  useEffect(() => {
    // Set data-theme on body to disable scanlines and retro circuit grid for v2
    document.body.setAttribute("data-theme", "v2");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060713] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* ─── AURORA GLOW ILLUMINATION BACKDROP ─── */}
      <AuroraBackdrop />

      {/* ─── FLOATING VERSION SWITCHER (v1 <-> v2) ─── */}
      <VersionSwitcher currentVersion="v2" />

      {/* ─── PINNED TOP NAVIGATION BAR ─── */}
      <AuroraNavbar />

      {/* ─── MAIN CONTENT CONTAINER (PERFECTLY CENTERED WITH LUXURIOUS SPACING) ─── */}
      <main className="relative z-10 w-full flex flex-col items-center">
        {/* Hero Section */}
        <div className="w-full flex justify-center">
          <AuroraHero />
        </div>

        {/* Specular Divider with Generous Margin */}
        <div className="w-full max-w-6xl px-6 my-20 lg:my-28">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
        </div>

        {/* Engineering Pillars Section */}
        <div className="w-full flex justify-center">
          <AuroraPillars />
        </div>

        {/* Specular Divider with Generous Margin */}
        <div className="w-full max-w-6xl px-6 my-20 lg:my-28">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
        </div>

        {/* Production Deployments Section */}
        <div className="w-full flex justify-center">
          <AuroraProjects />
        </div>

        {/* Specular Divider with Generous Margin */}
        <div className="w-full max-w-6xl px-6 my-20 lg:my-28">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
        </div>

        {/* Technical Arsenal Section */}
        <div className="w-full flex justify-center">
          <AuroraStack />
        </div>

        {/* Specular Divider with Generous Margin */}
        <div className="w-full max-w-6xl px-6 my-20 lg:my-28">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
        </div>

        {/* Contact / Transmission Section */}
        <div className="w-full flex justify-center">
          <AuroraContact />
        </div>
      </main>
    </div>
  );
}
