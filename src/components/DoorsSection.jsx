import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { doors, projects, profile, achievements, publications } from "../data";

export default function DoorsSection({ onNavigate, onSelectProject }) {
  const [hoveredDoorId, setHoveredDoorId] = useState(null);
  const [activeDoor, setActiveDoor] = useState(null);
  const [openingId, setOpeningId] = useState(null);

  const previewDoor =
    doors.find(d => d.id === hoveredDoorId) || doors[0];

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key === "Escape" && activeDoor) {
        setActiveDoor(null);
        setOpeningId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoor]);

  const handleOpenDoor = door => {
    setOpeningId(door.id);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 20
      : 420;
    setTimeout(() => {
      setActiveDoor(door);
    }, delay);
  };

  const handleCloseRoom = () => {
    setActiveDoor(null);
    setOpeningId(null);
  };

  const handleJumpToSection = sectionId => {
    setActiveDoor(null);
    setOpeningId(null);
    setTimeout(() => onNavigate(sectionId), 160);
  };

  const roomProjects = activeDoor
    ? projects.filter(p => activeDoor.featuredIds.includes(p.id))
    : [];

  return (
    <section id="doors" className="doors-stage" aria-label="Interactive discipline doors">
      <div className="doors-stage-header">
        <span className="mono-eyebrow">04 · ARCHITECTURAL CORRIDOR</span>
        <h2>
          Four disciplines.{" "}
          <span className="serif-italic">Step behind the doors.</span>
        </h2>
        <p>
          Hover any arched door to peek inside, or open one to enter a curated room
          for development, data analytics, creative builds, or my personal story.
        </p>
      </div>

      <div className="doors-corridor">
        <div
          className={`doors-wall-grid ${hoveredDoorId ? "has-hovered" : ""}`}
        >
          {doors.map(door => {
            const isHovered = hoveredDoorId === door.id;
            const isOpen = openingId === door.id;

            return (
              <div
                key={door.id}
                className={`arch-door-unit ${isHovered ? "is-hovered" : ""} ${
                  isOpen ? "is-open" : ""
                }`}
                onMouseEnter={() => setHoveredDoorId(door.id)}
                onMouseLeave={() => setHoveredDoorId(null)}
              >
                <button
                  type="button"
                  className="arch-door-trigger"
                  onClick={() => handleOpenDoor(door)}
                  onFocus={() => setHoveredDoorId(door.id)}
                  onBlur={() => setHoveredDoorId(null)}
                  aria-expanded={activeDoor?.id === door.id}
                  aria-label={`Open ${door.label} door: ${door.subtitle}`}
                  data-cursor="OPEN"
                >
                  <div className="door-casing">
                    <div className="door-cavity">
                      <div className="door-interior-glow" aria-hidden="true" />
                      <span className="door-enter-pill" aria-hidden="true">
                        Enter →
                      </span>

                      <div className={`door-leaf door-tone-${door.tone}`}>
                        <div className="door-fluting" aria-hidden="true" />

                        <div className="door-plaque">
                          <span className="door-plaque-rivet left" aria-hidden="true" />
                          <span className="door-plaque-rivet right" aria-hidden="true" />
                          <span className="door-plaque-num">{door.number}</span>
                          <span className="door-plaque-title">{door.label}</span>
                        </div>

                        <div className="door-hardware" aria-hidden="true">
                          <div className="door-handle-plate">
                            <div className="door-lever" />
                          </div>
                          <div className="door-keyhole" />
                        </div>
                      </div>
                    </div>

                    <div className="door-plinth-row" aria-hidden="true">
                      <div className="door-plinth" />
                      <div className="door-plinth" />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="doors-baseboard" aria-hidden="true" />
      <div className="doors-floor">
        <span className="doors-floor-hint">
          Select a door or use Tab + Enter to step inside
        </span>
      </div>

      {/* Live Preview Strip Beneath the Doors */}
      <div className="door-preview-strip">
        <div>
          <span className="mono-eyebrow">
            DOOR {previewDoor.number} · {previewDoor.label}
          </span>
          <h3
            style={{
              margin: "6px 0 0",
              fontFamily: "var(--font-display)",
              fontSize: "1.3rem"
            }}
          >
            {previewDoor.subtitle}
          </h3>
        </div>

        <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.94rem" }}>
          {previewDoor.highlights[0]} — {previewDoor.highlights[1]}.
        </p>

        <button
          type="button"
          className="btn-secondary"
          onClick={() => handleOpenDoor(previewDoor)}
        >
          <span>Open Room {previewDoor.number}</span>
          <FiArrowDownRight aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Room Behind the Selected Door */}
      <AnimatePresence>
        {activeDoor && (
          <motion.div
            className="modal-backdrop"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDoor.label} Room`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseRoom}
          >
            <motion.div
              className="modal-panel"
              data-lenis-prevent
              style={{ width: "min(960px, 100%)" }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  paddingBottom: "18px",
                  borderBottom: "1px solid var(--border)"
                }}
              >
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleCloseRoom}
                >
                  <FiArrowLeft aria-hidden="true" />
                  <span>Back to the doors</span>
                </button>

                <span className="mono-eyebrow">
                  ROOM {activeDoor.number} · {activeDoor.label}
                </span>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleJumpToSection(activeDoor.targetSection)}
                >
                  <span>Go to {activeDoor.label} Section</span>
                  <FiArrowDownRight aria-hidden="true" />
                </button>
              </div>

              <div style={{ paddingTop: "24px", display: "grid", gap: "24px" }}>
                <div>
                  <p className="mono-eyebrow" style={{ marginBottom: "8px" }}>
                    {activeDoor.roomTagline}
                  </p>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.7rem, 3.5vw, 2.6rem)"
                    }}
                  >
                    {activeDoor.subtitle}
                  </h3>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "12px"
                  }}
                >
                  {activeDoor.highlights.map((item, idx) => (
                    <div
                      key={item}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "14px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)",
                        fontSize: "0.88rem",
                        color: "var(--ink-soft)"
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.68rem",
                          color: "var(--accent-blue)",
                          display: "block",
                          marginBottom: "4px"
                        }}
                      >
                        0{idx + 1}
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                {roomProjects.length > 0 ? (
                  <div>
                    <p className="mono-eyebrow" style={{ marginBottom: "12px" }}>
                      FEATURED WORK IN THIS ROOM
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "14px"
                      }}
                    >
                      {roomProjects.map(project => (
                        <div
                          key={project.id}
                          style={{
                            padding: "18px",
                            borderRadius: "18px",
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            gap: "12px"
                          }}
                        >
                          <div>
                            <span
                              style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.66rem",
                                color: "var(--accent-lavender)"
                              }}
                            >
                              {project.category}
                            </span>
                            <h4
                              style={{
                                margin: "6px 0 4px",
                                fontFamily: "var(--font-display)",
                                fontSize: "1.08rem"
                              }}
                            >
                              {project.title}
                            </h4>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "0.85rem",
                                color: "var(--ink-soft)"
                              }}
                            >
                              {project.subtitle}
                            </p>
                          </div>

                          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                            <button
                              type="button"
                              className="btn-ghost"
                              onClick={() => {
                                handleCloseRoom();
                                onSelectProject(project);
                              }}
                            >
                              Inspect Project →
                            </button>
                            {project.demo && (
                              <a
                                className="btn-ghost"
                                href={project.demo}
                                target="_blank"
                                rel="noreferrer"
                              >
                                Live <FiArrowUpRight aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                      gap: "14px"
                    }}
                  >
                    <div
                      style={{
                        padding: "18px",
                        borderRadius: "18px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)"
                      }}
                    >
                      <span className="mono-eyebrow">SCHOLARLY OUTPUT</span>
                      <h4 style={{ margin: "8px 0 6px", fontFamily: "var(--font-display)" }}>
                        {publications.length} Publications
                      </h4>
                      <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-soft)" }}>
                        {publications.map(p => p.title).join(" · ")}
                      </p>
                    </div>
                    <div
                      style={{
                        padding: "18px",
                        borderRadius: "18px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)"
                      }}
                    >
                      <span className="mono-eyebrow">ACADEMIC STANDING</span>
                      <h4 style={{ margin: "8px 0 6px", fontFamily: "var(--font-display)" }}>
                        {achievements[0].metric} · {achievements[1].metric}
                      </h4>
                      <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-soft)" }}>
                        Highest Academic Performer &amp; South Zone Rank 1 (Commerce Olympiad).
                      </p>
                    </div>
                    <div
                      style={{
                        padding: "18px",
                        borderRadius: "18px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)"
                      }}
                    >
                      <span className="mono-eyebrow">RESUME DOSSIER</span>
                      <h4 style={{ margin: "8px 0 6px", fontFamily: "var(--font-display)" }}>
                        Curriculum Vitae
                      </h4>
                      <a
                        className="btn-ghost"
                        href={profile.resumeUrl}
                        download
                        style={{ marginTop: "6px" }}
                      >
                        Download PDF ↓
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
