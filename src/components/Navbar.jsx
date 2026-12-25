import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiTerminal,
  FiGrid,
  FiVolume2,
  FiVolumeX
} from "react-icons/fi";
import { profile } from "../data";

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "doors", label: "Library" },
  { id: "about", label: "About" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "projects", label: "Projects" },
  { id: "development", label: "Development" },
  { id: "analytics", label: "Analytics" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" }
];

export default function Navbar({
  activeSection,
  onNavigate,
  terminalOpen,
  onToggleTerminal,
  blueprintMode,
  onToggleBlueprint,
  soundEnabled,
  onToggleSound
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        }).format(now);
        setLocalTime(timeStr);
      } catch {
        setLocalTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleLinkClick = id => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="site-navbar">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleLinkClick("home")}
          aria-label="Scroll to top"
        >
          <span className="brand-mark" aria-hidden="true">
            <img src="/favicon.svg?v=2" alt="" width="30" height="30" />
          </span>
          <span>{profile.shortName}</span>
        </button>

        <nav
          className="nav-pill-group"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_SECTIONS.map(item => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                className={`nav-link-btn ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setHoveredNav(item.id)}
                onFocus={() => setHoveredNav(item.id)}
                onBlur={() => setHoveredNav(null)}
                onClick={() => handleLinkClick(item.id)}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="navHoverPill"
                    className="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="nav-link-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-right-controls">
          <button
            type="button"
            className={`nav-util-btn is-cli-btn ${terminalOpen ? "is-active" : ""}`}
            onClick={onToggleTerminal}
            aria-pressed={terminalOpen}
            title="Open Interactive CLI Terminal (Shortcut: `)"
            aria-label="Open Interactive CLI Terminal"
          >
            <FiTerminal aria-hidden="true" />
            <span className="nav-util-label">CLI</span>
          </button>

          <button
            type="button"
            className={`nav-util-btn is-mobile-drawer-only ${blueprintMode ? "is-active" : ""}`}
            onClick={onToggleBlueprint}
            aria-pressed={blueprintMode}
            title="Toggle Architectural Blueprint CAD Mode"
            aria-label="Toggle Architectural Blueprint CAD Mode"
          >
            <FiGrid aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`nav-util-btn is-mobile-drawer-only ${soundEnabled ? "is-active" : ""}`}
            onClick={onToggleSound}
            data-sound-ignore="true"
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Mute UI Micro-Sounds" : "Enable Subtle UI Micro-Sounds"}
            aria-label={soundEnabled ? "Mute UI Micro-Sounds" : "Enable Subtle UI Micro-Sounds"}
          >
            {soundEnabled ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
          </button>

          {localTime && (
            <div className="nav-time-pill" title="Coimbatore, India (IST)">
              <span className="nav-time-dot" aria-hidden="true" />
              <span>IST · {localTime}</span>
            </div>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(v => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-drawer-links">
              {NAV_SECTIONS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={activeSection === item.id ? "is-active" : ""}
                  onClick={() => handleLinkClick(item.id)}
                >
                  <span>{item.label}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gap: "10px" }}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className={`nav-util-btn ${terminalOpen ? "is-active" : ""}`}
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={() => {
                    setMobileOpen(false);
                    onToggleTerminal();
                  }}
                >
                  <FiTerminal aria-hidden="true" />
                  <span>Open CLI</span>
                </button>
                <button
                  type="button"
                  className={`nav-util-btn ${blueprintMode ? "is-active" : ""}`}
                  style={{ flex: 1, justifyContent: "center" }}
                  onClick={onToggleBlueprint}
                >
                  <FiGrid aria-hidden="true" />
                  <span>Blueprint</span>
                </button>
                <button
                  type="button"
                  className={`nav-util-btn ${soundEnabled ? "is-active" : ""}`}
                  style={{ flex: 1, justifyContent: "center" }}
                  data-sound-ignore="true"
                  onClick={onToggleSound}
                >
                  {soundEnabled ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
                  <span>{soundEnabled ? "Sound On" : "Sound Off"}</span>
                </button>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  className="btn-primary"
                  href={profile.resumeUrl}
                  download
                  style={{ flex: 1 }}
                >
                  Download Resume
                </a>
                <a
                  className="btn-secondary"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
