"use client";

import { useEffect, useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { site } from "@/data/site";
import { NavLogo } from "./NavLogo";
import { CommandPalette } from "@/components/ui/CommandPalette";

const navItems = [
  { id: "home",     label: "About",    short: "ABOUT"  },
  { id: "projects", label: "Projects", short: "PROJ"   },
  { id: "skills",   label: "Skills",   short: "STACK"  },
  { id: "contact",  label: "Contact",  short: "SIGNAL" },
];

export function Navbar() {
  const pathname = usePathname();
  const isV1 = pathname?.startsWith("/v1");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [cmdOpen,       setCmdOpen]       = useState(false);
  const [scrolled,      setScrolled]      = useState(false);

  const handleNavClick = useCallback((id: string) => {
    scrollToId(id);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        const scrollPosition = window.scrollY + 130;
        let current = "home";
        for (const item of navItems) {
          const section = document.getElementById(item.id);
          if (section && section.offsetTop <= scrollPosition) current = item.id;
        }
        setActiveSection((prev) => (prev === current ? prev : current));
        ticking = false;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ── Classic Terminal Navbar (only for /v1) ────────────────── */
  if (isV1) {
    const activeIndex = navItems.findIndex((i) => i.id === activeSection);
    const progressPct = ((activeIndex + 1) / navItems.length) * 100;

    return (
      <>
        <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            background: scrolled ? "rgba(5,10,14,0.92)" : "rgba(5,10,14,0.7)",
            borderBottom: "1px solid rgba(0,212,255,0.10)",
            backdropFilter: "blur(16px)",
            transition: "background 0.3s",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "1px",
              background: "linear-gradient(90deg, rgba(0,255,136,0.8), rgba(0,212,255,0.8))",
              width: `${progressPct}%`,
              transition: "width 0.5s cubic-bezier(.22,.61,.36,1)",
              boxShadow: "0 0 8px rgba(0,212,255,0.6)",
            }}
          />

          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
              <NavLogo onClick={() => handleNavClick("home")} />

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }} className="hidden md:flex">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 14px",
                        borderRadius: "4px",
                        border: isActive ? "1px solid rgba(0,212,255,0.3)" : "1px solid transparent",
                        background: isActive ? "rgba(0,212,255,0.08)" : "transparent",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        fontFamily: "JetBrains Mono, monospace",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: isActive ? "var(--cyan)" : "var(--text-dim)",
                          fontWeight: isActive ? 600 : 400,
                          letterSpacing: "0.04em",
                          transition: "color 0.2s",
                        }}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <span
                          style={{
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                            background: "var(--green)",
                            boxShadow: "0 0 6px rgba(0,255,136,0.8)",
                          }}
                        />
                      )}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCmdOpen(true)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    border: "1px solid rgba(0,212,255,0.2)",
                    background: "rgba(0,212,255,0.05)",
                    color: "var(--cyan)",
                    cursor: "pointer",
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "0.7rem",
                    transition: "all 0.2s",
                    marginLeft: "8px",
                  }}
                  title="Search or run command (Ctrl+K / Cmd+K)"
                >
                  <Search size={12} />
                  <span>CMD + K</span>
                </button>
              </div>

              <button
                className="md:hidden"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                style={{
                  background: "none",
                  border: "1px solid rgba(0,212,255,0.2)",
                  borderRadius: "4px",
                  padding: "6px",
                  cursor: "pointer",
                  color: "var(--cyan)",
                  transition: "all 0.2s",
                }}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </nav>

        {mobileOpen && (
          <div
            className="md:hidden"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "rgba(5,10,14,0.85)",
              backdropFilter: "blur(12px)",
            }}
            onMouseDown={() => setMobileOpen(false)}
          >
            <div
              style={{
                position: "absolute",
                top: "64px",
                left: 0,
                right: 0,
                borderBottom: "1px solid rgba(0,212,255,0.12)",
                background: "rgba(5,10,14,0.98)",
                padding: "16px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      width: "100%",
                      textAlign: "left",
                      padding: "12px 16px",
                      borderRadius: "6px",
                      border: isActive ? "1px solid rgba(0,212,255,0.25)" : "1px solid transparent",
                      background: isActive ? "rgba(0,212,255,0.07)" : "transparent",
                      cursor: "pointer",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.9rem",
                        color: isActive ? "var(--cyan)" : "var(--text-dim)",
                        fontWeight: isActive ? 600 : 400,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {item.label.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </>
    );
  }

  /* ── Editorial Paper Navbar (for /) ────────────────────────── */
  return (
    <>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <header
        className="paper-nav"
        style={{
          background: scrolled ? "rgba(245, 245, 242, 0.94)" : "rgba(245, 245, 242, 0.78)",
        }}
      >
        <div className="paper-nav-inner">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="paper-brand"
            aria-label="Go to top"
          >
            <span className="paper-brand-mark">R</span>
            <span className="paper-brand-name">Ray Simon.</span>
          </button>

          <nav className="paper-nav-pill" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                type="button"
                data-active={activeSection === item.id}
                className="paper-nav-link"
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="paper-nav-right">
            <button
              type="button"
              className="paper-cmd-btn"
              onClick={() => setCmdOpen(true)}
              title="Search or run command (Ctrl+K / Cmd+K)"
            >
              <Search size={12} />
              <span>⌘K</span>
            </button>

            <a
              href={`mailto:${site.email}`}
              className="btn-keycap-dark paper-nav-cta"
            >
              <span>Hire me</span>
              <span className="btn-circle">
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </span>
            </a>
          </div>

          <button
            type="button"
            className="paper-mobile-toggle"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 55,
            background: "rgba(23, 23, 23, 0.25)",
            backdropFilter: "blur(6px)",
          }}
          onMouseDown={() => setMobileOpen(false)}
        >
          <div
            style={{
              position: "absolute",
              top: "68px",
              left: 0,
              right: 0,
              background: "#fafaf7",
              borderBottom: "1px solid #e6e5e0",
              boxShadow: "0 16px 32px -12px rgba(23, 23, 23, 0.16)",
              padding: "14px 18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "1px solid transparent",
                    background: isActive ? "#ecebe6" : "transparent",
                    color: "#171717",
                    fontSize: "0.92rem",
                    fontWeight: isActive ? 600 : 450,
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </button>
              );
            })}

            <a
              href={`mailto:${site.email}`}
              className="btn-keycap-dark"
              style={{ marginTop: "8px", justifyContent: "space-between" }}
            >
              <span>Hire me</span>
              <span className="btn-circle">
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
