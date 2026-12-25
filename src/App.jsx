import { lazy, Suspense, useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";

import CinematicIntro from "./components/CinematicIntro";
import PassportGate from "./components/PassportGate";
import Navbar, { NAV_SECTIONS } from "./components/Navbar";
import ElevationRuler from "./components/ElevationRuler";
import HeroSection from "./components/HeroSection";
import DoorsSection from "./components/DoorsSection";
import AboutSection from "./components/AboutSection";
import RecognitionSection from "./components/RecognitionSection";
import ProjectsSection from "./components/ProjectsSection";
import DevelopmentSection from "./components/DevelopmentSection";
import AnalyticsSection from "./components/AnalyticsSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const ProjectModal = lazy(() => import("./components/ProjectModal"));
const EnquiryModal = lazy(() => import("./components/EnquiryModal"));
const CertificateViewerModal = lazy(() =>
  import("./components/CertificateViewerModal")
);
const TerminalDrawer = lazy(() => import("./components/TerminalDrawer"));
const RecruiterSnapshotModal = lazy(() =>
  import("./components/RecruiterSnapshotModal")
);
import {
  playModalCloseSound,
  playModalOpenSound,
  playSoundOnChime,
  playUiTickSound,
  unlockAudioContext
} from "./utils/sound";
import { getDocumentDeepLinkInfo, resolveDeepLinkFromSearch } from "./utils/deepLink";

const THEME_KEY = "vp-portfolio-theme";
const SOUND_KEY = "vp-portfolio-sound";
const DOORS_KEY = "vp-visited-doors";
const VISITOR_KEY = "vp-visitor-passport";

function readStoredVisitorPass() {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.localStorage.getItem(VISITOR_KEY) ||
      window.sessionStorage.getItem(VISITOR_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.name || !parsed?.email) return null;
    window.localStorage.setItem(VISITOR_KEY, JSON.stringify(parsed));
    return parsed;
  } catch {
    return null;
  }
}

function App() {
  const lenisRef = useRef(null);
  const initialDeepLink =
    typeof window !== "undefined" ? resolveDeepLinkFromSearch(window.location.search) : null;
  const [visitorPass, setVisitorPass] = useState(() => readStoredVisitorPass());
  const [introVisible, setIntroVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (initialDeepLink) return false;
    if (readStoredVisitorPass()) return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [passportEntered, setPassportEntered] = useState(() => Boolean(initialDeepLink));

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem(THEME_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  });

  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(() =>
    initialDeepLink?.type === "project" ? initialDeepLink.item : null
  );
  const [selectedDocument, setSelectedDocument] = useState(() =>
    initialDeepLink?.type === "document" ? initialDeepLink.item : null
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [snapshotOpen, setSnapshotOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved = window.localStorage.getItem(SOUND_KEY);
    return saved === null ? true : saved === "true";
  });
  const [visitedDoors, setVisitedDoors] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(DOORS_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const markDoorVisited = useCallback(doorId => {
    setVisitedDoors(prev => {
      if (prev.includes(doorId)) return prev;
      const next = [...prev, doorId];
      try {
        window.localStorage.setItem(DOORS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  // Unlock Web Audio on first user gesture and provide universal tactile UI feedback
  useEffect(() => {
    if (!soundEnabled) return undefined;

    const handleFirstGesture = () => {
      unlockAudioContext();
    };

    const handleGlobalClick = event => {
      if (!event.target?.closest) return;
      const interactive = event.target.closest(
        "button, a, [role='tab'], [role='switch'], [role='button']"
      );
      if (!interactive || interactive.disabled) return;
      // Avoid double-triggering on mute toggle itself
      if (interactive.dataset.soundIgnore === "true") return;
      playUiTickSound(true);
    };

    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });
    document.addEventListener("click", handleGlobalClick);

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      document.removeEventListener("click", handleGlobalClick);
    };
  }, [soundEnabled]);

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

    const canScrollInDirection = (startEl, stopEl, deltaX, deltaY) => {
      let cur = startEl;
      while (cur && cur !== document.documentElement) {
        if (cur instanceof HTMLElement) {
          const style = window.getComputedStyle(cur);
          const overflowY = style.overflowY;
          const canScrollY =
            deltaY !== 0 &&
            (overflowY === "auto" || overflowY === "scroll") &&
            cur.scrollHeight > cur.clientHeight + 1 &&
            ((deltaY < 0 && cur.scrollTop > 0) ||
              (deltaY > 0 && cur.scrollTop + cur.clientHeight < cur.scrollHeight - 1));
          if (canScrollY) return true;

          const overflowX = style.overflowX;
          const canScrollX =
            deltaX !== 0 &&
            (overflowX === "auto" || overflowX === "scroll") &&
            cur.scrollWidth > cur.clientWidth + 1 &&
            ((deltaX < 0 && cur.scrollLeft > 0) ||
              (deltaX > 0 && cur.scrollLeft + cur.clientWidth < cur.scrollWidth - 1));
          if (canScrollX) return true;
        }
        if (cur === stopEl) break;
        cur = cur.parentElement;
      }
      return false;
    };

    const handleModalWheel = event => {
      const targetEl =
        event.target instanceof HTMLElement
          ? event.target
          : event.target?.parentElement;
      const backdrop = targetEl?.closest?.(".modal-backdrop");
      if (!backdrop) return;
      const panel = targetEl?.closest?.(".modal-panel");
      if (!panel) {
        event.preventDefault();
        return;
      }
      if (!canScrollInDirection(targetEl, panel, event.deltaX, event.deltaY)) {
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
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveSection(NAV_SECTIONS[NAV_SECTIONS.length - 1].id);
        return;
      }

      let current = "home";
      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= pos) {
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

    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    const navOffset = 72;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, { offset: -navOffset, force: true });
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
        playSoundOnChime();
      }
      return next;
    });
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprintMode(prev => {
      playUiTickSound(soundEnabled, { force: true });
      return !prev;
    });
  }, [soundEnabled]);

  const syncModalQueryParam = useCallback((param, value) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    url.searchParams.delete("cert");
    url.searchParams.delete("doc");
    if (param && value) {
      url.searchParams.set(param, value);
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, []);

  const openProjectModal = useCallback(
    project => {
      playModalOpenSound(soundEnabled);
      setSelectedProject(project);
      if (project?.id) {
        syncModalQueryParam("project", project.id);
      }
    },
    [soundEnabled, syncModalQueryParam]
  );

  const closeProjectModal = useCallback(() => {
    playModalCloseSound(soundEnabled);
    setSelectedProject(null);
    syncModalQueryParam(null, null);
  }, [soundEnabled, syncModalQueryParam]);

  const openDocumentModal = useCallback(
    doc => {
      playModalOpenSound(soundEnabled);
      setSelectedDocument(doc);
      const info = getDocumentDeepLinkInfo(doc);
      if (info) {
        syncModalQueryParam(info.param, info.value);
      }
    },
    [soundEnabled, syncModalQueryParam]
  );

  const closeDocumentModal = useCallback(() => {
    playModalCloseSound(soundEnabled);
    setSelectedDocument(null);
    syncModalQueryParam(null, null);
  }, [soundEnabled, syncModalQueryParam]);

  const openContactModal = useCallback(() => {
    playModalOpenSound(soundEnabled);
    setEnquiryOpen(true);
  }, [soundEnabled]);

  const closeContactModal = useCallback(() => {
    playModalCloseSound(soundEnabled);
    setEnquiryOpen(false);
  }, [soundEnabled]);

  const openSnapshotModal = useCallback(() => {
    playModalOpenSound(soundEnabled);
    setSnapshotOpen(true);
  }, [soundEnabled]);

  const closeSnapshotModal = useCallback(() => {
    playModalCloseSound(soundEnabled);
    setSnapshotOpen(false);
  }, [soundEnabled]);

  const toggleTerminalDrawer = useCallback(() => {
    setTerminalOpen(prev => {
      if (prev) {
        playModalCloseSound(soundEnabled);
      } else {
        playModalOpenSound(soundEnabled);
      }
      return !prev;
    });
  }, [soundEnabled]);

  const handleEnterPassport = useCallback(visitor => {
    setVisitorPass(visitor);
    setPassportEntered(true);
    try {
      window.localStorage.setItem(VISITOR_KEY, JSON.stringify(visitor));
      window.sessionStorage.setItem(VISITOR_KEY, JSON.stringify(visitor));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const handleReplayIntroAndPassport = useCallback(() => {
    setPassportEntered(false);
    setIntroVisible(true);
  }, []);

  return (
    <div className={`portfolio-app ${blueprintMode ? "is-blueprint-mode" : ""}`}>
      <div className="grain-overlay" aria-hidden="true" />
      {blueprintMode && <div className="blueprint-grid-overlay" aria-hidden="true" />}

      <CinematicIntro
        visible={introVisible}
        onComplete={() => setIntroVisible(false)}
      />

      <PassportGate
        visible={!introVisible && !passportEntered}
        savedVisitor={visitorPass}
        onEnterPortfolio={handleEnterPassport}
        onSoftReturn={visitorPass ? () => setPassportEntered(true) : undefined}
        onGuestBrowse={() => setPassportEntered(true)}
        soundEnabled={soundEnabled}
      />

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        terminalOpen={terminalOpen}
        onToggleTerminal={toggleTerminalDrawer}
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
          onOpenEnquiry={openContactModal}
          onOpenDocument={openDocumentModal}
          onOpenSnapshot={openSnapshotModal}
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
        />

        <DoorsSection
          onNavigate={navigateTo}
          onSelectProject={openProjectModal}
          onDoorVisited={markDoorVisited}
          visitedDoors={visitedDoors}
          soundEnabled={soundEnabled}
        />

        <AboutSection />

        <RecognitionSection
          onOpenDocument={openDocumentModal}
          soundEnabled={soundEnabled}
        />

        <ProjectsSection
          onSelectProject={openProjectModal}
          visitorRole={visitorPass?.role}
          soundEnabled={soundEnabled}
        />

        <DevelopmentSection onNavigate={navigateTo} />

        <AnalyticsSection
          onSelectProject={openProjectModal}
          onOpenDocument={openDocumentModal}
          soundEnabled={soundEnabled}
        />

        <SkillsSection
          onSelectProject={openProjectModal}
          onOpenDocument={openDocumentModal}
          onNavigate={navigateTo}
          soundEnabled={soundEnabled}
        />

        <ContactSection onOpenEnquiry={openContactModal} />
      </main>

      <Footer
        onNavigate={navigateTo}
        onReplayIntro={handleReplayIntroAndPassport}
        onOpenPassport={() => setPassportEntered(false)}
        visitorPass={visitorPass}
        visitedDoors={visitedDoors}
      />

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={closeProjectModal}
        />

        <CertificateViewerModal
          documentItem={selectedDocument}
          onClose={closeDocumentModal}
        />

        <TerminalDrawer
          open={terminalOpen}
          onClose={() => {
            playModalCloseSound(soundEnabled);
            setTerminalOpen(false);
          }}
          onNavigate={navigateTo}
          onSelectProject={openProjectModal}
          onOpenDocument={openDocumentModal}
          onOpenEnquiry={openContactModal}
          theme={theme}
          onToggleTheme={toggleTheme}
          blueprintMode={blueprintMode}
          onToggleBlueprint={toggleBlueprint}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />

        <EnquiryModal
          open={enquiryOpen}
          onClose={closeContactModal}
          visitorPass={visitorPass}
        />

        <RecruiterSnapshotModal
          open={snapshotOpen}
          onClose={closeSnapshotModal}
          onOpenEnquiry={openContactModal}
          onOpenDocument={openDocumentModal}
        />
      </Suspense>
    </div>
  );
}

export default App;
