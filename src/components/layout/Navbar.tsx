"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    onNavigate(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className={`site-nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container app-container">
        <div className="d-flex align-items-center justify-content-between nav-row">
          <a
            className="brand"
            href="#inicio"
            aria-label="iHamboxTeam inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNav("inicio");
            }}
          >
            iHambox<span className="dot">.</span>
            <small>modder / artist</small>
          </a>

          <ul className="navbar-nav nav-links">
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-item">
              <a
                className="nav-link nav-cta"
                href={PROFILE.curseforgeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                CurseForge <ArrowUpRight size={14} style={{ marginLeft: 6, verticalAlign: "-1px" }} />
              </a>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="theme-toggle"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                <span className="theme-toggle-label">
                  {theme === "dark" ? "Claro" : "Oscuro"}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
