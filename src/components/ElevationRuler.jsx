import { useEffect, useState } from "react";
import { FiGrid } from "react-icons/fi";
import { NAV_SECTIONS } from "./Navbar";

const SHORT_CODE = {
  home: "01",
  doors: "02",
  about: "03",
  certifications: "04",
  achievements: "05",
  projects: "06",
  development: "07",
  analytics: "08",
  skills: "09",
  contact: "10"
};

export default function ElevationRuler({
  activeSection,
  onNavigate,
  blueprintMode,
  onToggleBlueprint
}) {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPercent(pct);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <aside
      className="elevation-ruler"
      aria-label="Architectural elevation ruler navigation"
    >
      <div className="elevation-readout" title="Scroll Elevation">
        <span>ELV</span>
        <strong>{String(scrollPercent).padStart(2, "0")}%</strong>
      </div>

      <div className="elevation-track">
        <div
          className="elevation-progress-fill"
          style={{ height: `${scrollPercent}%` }}
          aria-hidden="true"
        />

        {NAV_SECTIONS.map(sec => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              className={`elevation-tick ${isActive ? "is-active" : ""}`}
              onClick={() => onNavigate(sec.id)}
              title={`${SHORT_CODE[sec.id] || ""} · ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
            >
              <span className="elevation-tick-line" aria-hidden="true" />
              <span className="elevation-tick-label">
                {SHORT_CODE[sec.id]} {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={`elevation-blueprint-btn ${blueprintMode ? "is-active" : ""}`}
        onClick={onToggleBlueprint}
        aria-pressed={blueprintMode}
        title="Toggle Architectural Blueprint CAD Grid"
      >
        <FiGrid aria-hidden="true" />
        <span>BP</span>
      </button>
    </aside>
  );
}
