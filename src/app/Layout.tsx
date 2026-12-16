import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, Moon, RotateCcw, Sun, X } from "lucide-react";
import Brand, { MatrixLabel } from "../components/Brand";
import SoundToggle from "../components/SoundToggle";
import { RESUME_URL, SECTIONS } from "../data/profile";
import { playIntro, replayIntro } from "../lib/intro";
import { transition } from "../lib/transition";

function ThemeButton() {
  function toggleTheme(button: HTMLButtonElement) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const { x, y, width, height } = button.getBoundingClientRect();
    root.style.setProperty("--theme-origin", `${x + width / 2}px ${y + height / 2}px`);
    transition("theme", () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("portfolio.theme", next);
      } catch {
        // Still allow theme changes in browsers with storage disabled.
      }
    });
  }

  return (
    <button type="button" onClick={(event) => toggleTheme(event.currentTarget)} className="icon-button theme-toggle">
      <Moon size={20} aria-hidden="true" />
      <span className="sr-only">Switch to dark mode</span>
      <Sun size={21} aria-hidden="true" />
      <span className="sr-only">Switch to light mode</span>
    </button>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "loading") return playIntro();
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    const allowed = matchMedia("(prefers-reduced-motion: no-preference)");
    function loadMotion() {
      if (!allowed.matches) return;
      allowed.removeEventListener("change", loadMotion);
      void import("../lib/scroll").then(({ mountScroll }) => {
        if (!disposed) cleanup = mountScroll();
      });
    }
    allowed.addEventListener("change", loadMotion);
    loadMotion();
    return () => {
      disposed = true;
      allowed.removeEventListener("change", loadMotion);
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const sections = SECTIONS.map(({ id }) => document.getElementById(id));
    function updateSection() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const index = sections.findLastIndex((section) =>
        section && section.getBoundingClientRect().top <= window.innerHeight * 0.32,
      );
      setActive(bottom ? "contact" : SECTIONS[Math.max(0, index)].id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header" ref={header}>
        <span className="scroll-progress" aria-hidden="true" />
        <div className="container header-row" onClick={(event) => {
          if ((event.target as Element).closest("a")) setMenuOpen(false);
        }}>
          <Brand />
          <div className="header-actions">
            <ThemeButton />
            <a className="button resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer"
              aria-label="View resume in Google Drive (opens in a new tab)">
              Resume <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button
              ref={menuButton}
              className="icon-button menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="navigation"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
          <nav id="navigation" className={menuOpen ? "open" : ""} aria-label="Main">
            {SECTIONS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                <MatrixLabel>{label}</MatrixLabel>
                <svg viewBox="0 0 55 7" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M1 5Q23 0 53 3" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="container site-footer">
        <span>© {new Date().getFullYear()} Ghansham Jadhav</span>
        <button type="button" className="replay" onClick={replayIntro}>
          <RotateCcw size={15} aria-hidden="true" /> Replay intro
        </button>
        <SoundToggle />
        <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
