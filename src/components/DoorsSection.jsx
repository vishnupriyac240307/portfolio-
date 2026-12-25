import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowDownRight,
  FiArrowUpRight,
  FiCode,
  FiCpu,
  FiDatabase,
  FiBarChart2,
  FiLayers,
  FiGithub,
  FiAward,
  FiBookOpen,
  FiCheck,
  FiDownload
} from "react-icons/fi";
import portraitPhoto from "../assets/vishnu-priya.webp";
import ProjectVisual from "./ProjectVisual";
import {
  doors,
  projects,
  profile,
  achievements,
  publications,
  membership
} from "../data";
import {
  playDoorHoverSound,
  playDoorOpenSound,
  playModalCloseSound
} from "../utils/sound";

const PILLAR_ICONS = [FiLayers, FiCode, FiCpu, FiDatabase, FiBarChart2];

export default function DoorsSection({
  onNavigate,
  onSelectProject,
  onDoorVisited,
  visitedDoors = [],
  soundEnabled
}) {
  const [hoveredDoorId, setHoveredDoorId] = useState(null);
  const [activeDoor, setActiveDoor] = useState(null);
  const [openingId, setOpeningId] = useState(null);
  const pendingJumpRef = useRef(null);

  const previewDoor = doors.find(d => d.id === hoveredDoorId) || doors[0];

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
    playDoorOpenSound(soundEnabled);
    onDoorVisited?.(door.id);
    setOpeningId(door.id);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 20
      : 420;
    setTimeout(() => {
      setActiveDoor(door);
    }, delay);
  };

  const flushPendingJump = () => {
    const sectionId = pendingJumpRef.current;
    if (!sectionId) return;
    pendingJumpRef.current = null;
    requestAnimationFrame(() => onNavigate(sectionId));
  };

  const handleCloseRoom = () => {
    pendingJumpRef.current = null;
    playModalCloseSound(soundEnabled);
    setActiveDoor(null);
    setOpeningId(null);
  };

  const handleJumpToSection = sectionId => {
    playModalCloseSound(soundEnabled);
    pendingJumpRef.current = sectionId;
    setActiveDoor(null);
    setOpeningId(null);
    setTimeout(flushPendingJump, 390);
  };

  const roomProjects = activeDoor
    ? projects.filter(p => activeDoor.featuredIds.includes(p.id))
    : [];

  return (
    <section
      id="doors"
      className="doors-stage library-stage"
      aria-label="Interactive hardcover portfolio library"
    >
      <div className="doors-stage-header">
        <span className="mono-eyebrow">04 · ARCHITECTURAL LIBRARY</span>
        <h2>
          Four volumes.{" "}
          <span className="serif-italic">Pull a book to step inside.</span>
        </h2>
        <p>
          Hover any clothbound volume on the shelf to draw it open and peek at
          its endpaper, or click to read curated chapters on development, data
          analytics, creative builds, and my personal story.
        </p>
      </div>

      <div className="doors-corridor library-alcove">
        <div
          className={`doors-wall-grid books-shelf-grid ${
            hoveredDoorId ? "has-hovered" : ""
          }`}
        >
          {doors.map(door => {
            const isHovered = hoveredDoorId === door.id;
            const isOpen = openingId === door.id;
            const isRead = visitedDoors.includes(door.id);

            return (
              <div
                key={door.id}
                className={`book-volume-unit ${isHovered ? "is-hovered" : ""} ${
                  isOpen ? "is-open" : ""
                }`}
                onMouseEnter={() => {
                  setHoveredDoorId(door.id);
                  playDoorHoverSound(soundEnabled);
                }}
                onMouseLeave={() => setHoveredDoorId(null)}
              >
                <button
                  type="button"
                  className="book-volume-trigger"
                  onClick={() => handleOpenDoor(door)}
                  onFocus={() => {
                    setHoveredDoorId(door.id);
                    playDoorHoverSound(soundEnabled);
                  }}
                  onBlur={() => setHoveredDoorId(null)}
                  aria-expanded={activeDoor?.id === door.id}
                  aria-label={`Open ${door.label} volume: ${door.subtitle}`}
                >
                  <div className="book-3d-wrap">
                    {/* Top Exposed Cream Book Block Edge */}
                    <div className="book-top-pages" aria-hidden="true" />

                    {/* Warm Cream Endpaper Revealed Behind the Hinged Cover */}
                    <div className="book-inside-spread">
                      <div className="book-endpaper-glow" aria-hidden="true" />
                      <div className="book-endpaper-content">
                        <span className="book-endpaper-kicker">
                          EX LIBRIS · VOL {door.number}
                        </span>
                        <span className="book-endpaper-sub">{door.subtitle}</span>
                      </div>
                      <span className="book-enter-pill" aria-hidden="true">
                        Read Chapter →
                      </span>

                      {/* Hinged 3D Clothbound Front Hardcover Board */}
                      <div className={`book-front-cover book-tone-${door.tone}`}>
                        {/* Right Exposed Paper Leaves When Cover Swings */}
                        <div className="book-page-edge" aria-hidden="true" />

                        {/* Spine Crease + 4 Raised Gold/Debossed Bands */}
                        <div className="book-spine-gutter" aria-hidden="true">
                          <span className="book-spine-rib" />
                          <span className="book-spine-rib" />
                          <span className="book-spine-rib" />
                          <span className="book-spine-rib" />
                        </div>

                        {/* Embossed Gold-Foil Rule Frame & Cover Crest */}
                        <div className="book-foil-border">
                          <span className="book-corner tl" aria-hidden="true" />
                          <span className="book-corner tr" aria-hidden="true" />
                          <span className="book-corner bl" aria-hidden="true" />
                          <span className="book-corner br" aria-hidden="true" />

                          <div className="book-vol-head">
                            <span className="book-vol-kicker">VOLUME {door.number}</span>

                            {isRead && (
                              <span className="book-read-seal" title="Volume explored">
                                <FiCheck aria-hidden="true" />
                                <span>READ</span>
                              </span>
                            )}
                          </div>

                          <div className="book-title-plate">
                            <span className="book-title-main">{door.label}</span>
                            <span className="book-title-sub">{door.subtitle}</span>
                          </div>

                          <div className="book-cover-emblem" aria-hidden="true">
                            <span>VP</span>
                          </div>
                        </div>

                        {/* Woven Silk Bookmark Ribbon Peeking Beneath Fore-Edge */}
                        <div className="book-ribbon" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Warm Reading Lamp Spill Onto Shelf */}
                    <div className="book-shelf-spill" aria-hidden="true" />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="doors-baseboard library-shelf-plank" aria-hidden="true" />
      <div className="doors-floor library-shelf-shadow">
        <span className="doors-floor-hint">
          Hover to open any volume · Click or Tab + Enter to read inside
        </span>
      </div>

      {/* Live Preview Strip Beneath the Library Shelf */}
      <div className="door-preview-strip">
        <div>
          <span className="mono-eyebrow">
            VOLUME {previewDoor.number} · {previewDoor.label}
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
          <span>Open Volume {previewDoor.number}</span>
          <FiArrowDownRight aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Studio Room Behind the Selected Door */}
      <AnimatePresence onExitComplete={flushPendingJump}>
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
              className="modal-panel door-room-modal"
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
            >
              {/* Sticky Room Bar */}
              <div className="door-room-topbar">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleCloseRoom}
                >
                  <FiArrowLeft aria-hidden="true" />
                  <span>Back to Library Shelf</span>
                </button>

                <span className="mono-eyebrow">
                  VOLUME {activeDoor.number} · {activeDoor.label}
                </span>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleJumpToSection(activeDoor.targetSection)}
                  style={{ padding: "10px 18px", fontSize: "0.82rem" }}
                >
                  <span>Full {activeDoor.label} Section</span>
                  <FiArrowDownRight aria-hidden="true" />
                </button>
              </div>

              {/* Atmospheric Room Hero */}
              <div className={`door-room-hero tone-${activeDoor.tone}`}>
                <span className="mono-eyebrow">{activeDoor.roomTagline}</span>
                <h3>
                  {activeDoor.subtitle}
                </h3>
                <p
                  style={{
                    margin: 0,
                    maxWidth: "64ch",
                    color: "var(--ink-soft)",
                    fontSize: "0.98rem"
                  }}
                >
                  {activeDoor.id === "about-me"
                    ? profile.tagline
                    : `Explore selected ${activeDoor.label.toLowerCase()} builds, technical architecture, and live deployments curated inside this room.`}
                </p>
              </div>

              {/* Rich Studio Room Body */}
              <div className="door-room-content">
                {/* Capabilities Bento Strip */}
                <div>
                  <span
                    className="mono-eyebrow"
                    style={{ marginBottom: "12px" }}
                  >
                    KEY CAPABILITIES &amp; FOCUS
                  </span>
                  <div className="room-pillars-grid">
                    {activeDoor.highlights.map((item, idx) => {
                      const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                      return (
                        <div key={item} className="room-pillar-card">
                          <div className="room-pillar-icon" aria-hidden="true">
                            <Icon />
                          </div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.86rem",
                              color: "var(--ink-soft)",
                              lineHeight: 1.5
                            }}
                          >
                            {item}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Alternating Studio Showcase Cards for Project Rooms */}
                {roomProjects.length > 0 ? (
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                        marginBottom: "14px"
                      }}
                    >
                      <span className="mono-eyebrow">
                        STUDIO SHOWCASE ({roomProjects.length} BUILDS)
                      </span>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => handleJumpToSection("projects")}
                      >
                        See All {projects.length} Projects →
                      </button>
                    </div>

                    <div className="room-showcase-stack">
                      {roomProjects.map((project, idx) => (
                        <article
                          key={project.id}
                          className={`room-showcase-card ${
                            idx % 2 === 1 ? "is-flipped" : ""
                          }`}
                        >
                          <div className="room-showcase-media">
                            <div className="room-frame-bar">
                              <div className="room-frame-dots" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                              </div>
                              <span>
                                {project.demo
                                  ? "LIVE DEPLOYMENT"
                                  : project.category}
                              </span>
                            </div>
                            <div
                              className="room-showcase-frame"
                              style={{ border: 0, borderRadius: "0 0 16px 16px" }}
                            >
                              <ProjectVisual project={project} />
                            </div>
                          </div>

                          <div style={{ display: "grid", gap: "12px" }}>
                            <div>
                              <span className="mono-eyebrow">
                                {project.category} · {project.year}
                              </span>
                              <h4
                                style={{
                                  margin: "6px 0 4px",
                                  fontFamily: "var(--font-display)",
                                  fontSize: "1.32rem"
                                }}
                              >
                                {project.title}
                              </h4>
                              <p
                                style={{
                                  margin: 0,
                                  fontFamily: "var(--font-mono)",
                                  fontSize: "0.74rem",
                                  color: "var(--ink-muted)"
                                }}
                              >
                                {project.subtitle}
                              </p>
                            </div>

                            <p
                              style={{
                                margin: 0,
                                fontSize: "0.9rem",
                                color: "var(--ink-soft)",
                                lineHeight: 1.6
                              }}
                            >
                              {project.description}
                            </p>

                            <div className="tech-chip-row">
                              {project.tech.slice(0, 6).map(t => (
                                <span key={t} className="tech-chip">
                                  {t}
                                </span>
                              ))}
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "10px",
                                paddingTop: "6px"
                              }}
                            >
                              <button
                                type="button"
                                className="btn-primary"
                                style={{ padding: "9px 16px", fontSize: "0.8rem" }}
                                onClick={() => {
                                  handleCloseRoom();
                                  onSelectProject(project);
                                }}
                              >
                                Inspect Case Study →
                              </button>
                              {project.github && (
                                <a
                                  className="btn-ghost"
                                  href={project.github}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <FiGithub aria-hidden="true" />
                                  <span>GitHub</span>
                                </a>
                              )}
                              {project.demo && (
                                <a
                                  className="btn-secondary"
                                  style={{ padding: "9px 15px", fontSize: "0.8rem" }}
                                  href={project.demo}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <span>Live Demo</span>
                                  <FiArrowUpRight aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Rich Editorial Dossier Inside Door 04 (ABOUT ME) */
                  <div style={{ display: "grid", gap: "20px" }}>
                    <div className="room-about-dossier">
                      <div className="room-about-portrait">
                        <img
                          src={portraitPhoto}
                          alt="Vishnu Priya Chinnasamy"
                        />
                      </div>

                      <div style={{ display: "grid", gap: "14px" }}>
                        <div>
                          <span className="mono-eyebrow">
                            {profile.location}
                          </span>
                          <h4
                            style={{
                              margin: "6px 0 6px",
                              fontFamily: "var(--font-display)",
                              fontSize: "1.45rem"
                            }}
                          >
                            {profile.name}
                          </h4>
                          <p
                            style={{
                              margin: 0,
                              color: "var(--ink-soft)",
                              fontSize: "0.94rem"
                            }}
                          >
                            &ldquo;{profile.editorialStatement}&rdquo;
                          </p>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "10px"
                          }}
                        >
                          <span className="tech-chip">90.5% B.Sc. Aggregate</span>
                          <span className="tech-chip">
                            Naan Mudhalvan React Intern
                          </span>
                          <span className="tech-chip">
                            IEEE #{membership.memberNumber}
                          </span>
                          <span className="tech-chip">
                            {publications.length} Publications
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "10px"
                          }}
                        >
                          <a
                            className="btn-primary"
                            href={profile.resumeUrl}
                            download
                            style={{ padding: "10px 18px", fontSize: "0.82rem" }}
                          >
                            <FiDownload aria-hidden="true" />
                            <span>Download Resume PDF</span>
                          </a>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ padding: "10px 18px", fontSize: "0.82rem" }}
                            onClick={() => handleJumpToSection("achievements")}
                          >
                            <span>View All Honors &amp; Certs →</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                        gap: "14px"
                      }}
                    >
                      <div className="room-pillar-card" style={{ display: "grid", gap: "10px" }}>
                        <span className="mono-eyebrow">
                          <FiAward aria-hidden="true" /> HONORS &amp; RANKINGS
                        </span>
                        {achievements.map(a => (
                          <div key={a.title} style={{ fontSize: "0.86rem" }}>
                            <strong>{a.metric}</strong> — {a.title}
                          </div>
                        ))}
                      </div>

                      <div className="room-pillar-card" style={{ display: "grid", gap: "10px" }}>
                        <span className="mono-eyebrow">
                          <FiBookOpen aria-hidden="true" /> PUBLICATIONS ({publications.length})
                        </span>
                        {publications.map(p => (
                          <div key={p.title} style={{ fontSize: "0.86rem" }}>
                            <strong>{p.title}</strong>{" "}
                            <span style={{ color: "var(--ink-muted)" }}>
                              ({p.year})
                            </span>
                          </div>
                        ))}
                      </div>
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
