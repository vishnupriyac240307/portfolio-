import { useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";

import CinematicIntro from "./components/CinematicIntro";
import Navbar, { NAV_SECTIONS } from "./components/Navbar";
import ElevationRuler from "./components/ElevationRuler";
import HeroSection from "./components/HeroSection";
import DoorsSection from "./components/DoorsSection";
import AboutSection from "./components/AboutSection";
import RecognitionSection from "./components/RecognitionSection";
import ProjectsSection from "./components/ProjectsSection";
import ProjectModal from "./components/ProjectModal";
import DevelopmentSection from "./components/DevelopmentSection";
import AnalyticsSection from "./components/AnalyticsSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import EnquiryModal from "./components/EnquiryModal";
import CertificateViewerModal from "./components/CertificateViewerModal";
import TerminalDrawer from "./components/TerminalDrawer";
import Footer from "./components/Footer";
import { playUiTickSound } from "./utils/sound";

const THEME_KEY = "vp-portfolio-theme";
const SOUND_KEY = "vp-portfolio-sound";

function App() {
  const lenisRef = useRef(null);
  const [introVisible, setIntroVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem(THEME_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(SOUND_KEY) === "true";
  });

  // Backtick keyboard shortcut (`) to toggle Terminal CLI drawer
  useEffect(() => {
    const onKeyDown = event => {
      if (event.key !== "`" || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      event.preventDefault();
      setTerminalOpen(v => !v);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Persist & apply theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Initialize Lenis smooth scrolling (respecting reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const lenis = new Lenis({
      duration: 1.08,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = time => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background page scroll and prevent wheel chaining whenever any modal is open
  useEffect(() => {
    const syncModalScrollLock = () => {
      const hasModal = Boolean(document.querySelector(".modal-backdrop"));
      const overflowVal = hasModal ? "hidden" : "";
      document.documentElement.style.overflow = overflowVal;
      document.body.style.overflow = overflowVal;
      if (lenisRef.current) {
        if (hasModal) {
          lenisRef.current.stop();
        } else {
          lenisRef.current.start();
        }
      }
    };

    const handleModalWheel = event => {
      const backdrop = event.target.closest?.(".modal-backdrop");
      if (!backdrop) return;
      const panel = event.target.closest?.(".modal-panel");
      if (!panel) {
        event.preventDefault();
        return;
      }
      const atTop = panel.scrollTop <= 0 && event.deltaY < 0;
      const atBottom =
        panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1 &&
        event.deltaY > 0;
      if (atTop || atBottom || panel.scrollHeight <= panel.clientHeight) {
        event.preventDefault();
      }
    };

    syncModalScrollLock();
    const observer = new MutationObserver(syncModalScrollLock);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("wheel", handleModalWheel, { passive: false });

    return () => {
      observer.disconnect();
      document.removeEventListener("wheel", handleModalWheel);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const updateActive = () => {
      const offset = 160;
      const pos = window.scrollY + offset;
      let current = "home";
      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= pos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const navigateTo = useCallback(sectionId => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    setActiveSection(sectionId);

    const navOffset = 72;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -navOffset });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_KEY, String(next));
      } catch {
        // Ignore storage quota errors
      }
      if (next) {
        playUiTickSound(true);
      }
      return next;
    });
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprintMode(prev => {
      playUiTickSound(soundEnabled);
      return !prev;
    });
  }, [soundEnabled]);

  return (
    <div className={`portfolio-app ${blueprintMode ? "is-blueprint-mode" : ""}`}>
      <div className="grain-overlay" aria-hidden="true" />
      {blueprintMode && <div className="blueprint-grid-overlay" aria-hidden="true" />}

      <CinematicIntro
        visible={introVisible}
        onComplete={() => setIntroVisible(false)}
      />

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        terminalOpen={terminalOpen}
        onToggleTerminal={() => {
          playUiTickSound(soundEnabled);
          setTerminalOpen(v => !v);
        }}
        blueprintMode={blueprintMode}
        onToggleBlueprint={toggleBlueprint}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <ElevationRuler
        activeSection={activeSection}
        onNavigate={navigateTo}
        blueprintMode={blueprintMode}
        onToggleBlueprint={toggleBlueprint}
      />

      <main>
        <HeroSection
          onNavigate={navigateTo}
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onOpenDocument={doc => setSelectedDocument(doc)}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
        />

        <DoorsSection
          onNavigate={navigateTo}
          onSelectProject={project => setSelectedProject(project)}
          soundEnabled={soundEnabled}
        />

        <AboutSection />

        <RecognitionSection
          onOpenDocument={doc => setSelectedDocument(doc)}
          soundEnabled={soundEnabled}
        />

        <ProjectsSection
          onSelectProject={project => setSelectedProject(project)}
        />

        <DevelopmentSection onNavigate={navigateTo} />

        <AnalyticsSection
          onSelectProject={project => setSelectedProject(project)}
          onOpenDocument={doc => setSelectedDocument(doc)}
          soundEnabled={soundEnabled}
        />

        <SkillsSection />

        <ContactSection onOpenEnquiry={() => setEnquiryOpen(true)} />
      </main>

      <Footer
        onNavigate={navigateTo}
        onReplayIntro={() => setIntroVisible(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateViewerModal
        documentItem={selectedDocument}
        onClose={() => setSelectedDocument(null)}
      />

      <TerminalDrawer
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigate={navigateTo}
        onSelectProject={project => setSelectedProject(project)}
        onOpenDocument={doc => setSelectedDocument(doc)}
        onOpenEnquiry={() => setEnquiryOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        blueprintMode={blueprintMode}
        onToggleBlueprint={toggleBlueprint}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}

export default App;
