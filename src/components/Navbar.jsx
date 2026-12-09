import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon, FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data";

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "doors", label: "Doors" },
  { id: "about", label: "About" },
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
  theme,
  onToggleTheme
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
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
          <span className="brand-mark">VP</span>
          <span>{profile.shortName}</span>
        </button>

        <nav className="nav-pill-group" aria-label="Primary navigation">
          {NAV_SECTIONS.map(item => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link-btn ${isActive ? "is-active" : ""}`}
                onClick={() => handleLinkClick(item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="nav-right-controls">
          {localTime && (
            <div className="nav-time-pill" title="Coimbatore, India (IST)">
              <span className="nav-time-dot" aria-hidden="true" />
              <span>IST · {localTime}</span>
            </div>
          )}

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            data-cursor="THEME"
          >
            {theme === "light" ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
            <span>{theme === "light" ? "Dark" : "Ivory"}</span>
          </button>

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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
