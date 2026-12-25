import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiBriefcase, FiCheck, FiCopy, FiDownload, FiChevronDown } from "react-icons/fi";
import portraitPhoto from "../assets/vishnu-priya.webp";
import { profile } from "../data";
import { playLampPullSound } from "../utils/sound";

const PULL_THRESHOLD = 26;
const MAX_PULL_Y = 72;

function getCoimbatoreStudioPhase() {
  try {
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false
    }).format(new Date());
    const hour = Number(hourStr);
    if (hour >= 5 && hour < 12) return "Coimbatore · Morning Studio";
    if (hour >= 12 && hour < 17) return "Coimbatore · Afternoon Build";
    if (hour >= 17 && hour < 22) return "Coimbatore · Evening Studio";
    return "Coimbatore · Late Night Lab";
  } catch {
    return "Coimbatore Studio · IST";
  }
}

export default function HeroSection({
  onNavigate,
  onOpenEnquiry,
  onOpenDocument,
  onOpenSnapshot,
  theme,
  onToggleTheme,
  soundEnabled
}) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [studioPhase, setStudioPhase] = useState("Coimbatore Studio");
  const [emailCopied, setEmailCopied] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [lampDrag, setLampDrag] = useState({
    active: false,
    dx: 0,
    dy: 0,
    armed: false
  });
  const dragOriginRef = useRef(null);
  const toggledDuringDragRef = useRef(false);

  useEffect(() => {
    setStudioPhase(getCoimbatoreStudioPhase());
    const phaseTimer = setInterval(() => {
      setStudioPhase(getCoimbatoreStudioPhase());
    }, 60000);
    const timer = setInterval(() => {
      setTitleIndex(i => (i + 1) % profile.dynamicTitles.length);
    }, 2800);
    return () => {
      clearInterval(timer);
      clearInterval(phaseTimer);
    };
  }, []);

  const handlePointerMove = event => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 14 });
  };

  const resetParallax = () => setParallax({ x: 0, y: 0 });

  const handleLampPointerDown = event => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOriginRef.current = { x: event.clientX, y: event.clientY };
    toggledDuringDragRef.current = false;
    setLampDrag({ active: true, dx: 0, dy: 0, armed: false });
  };

  const handleLampPointerMove = event => {
    if (!dragOriginRef.current) return;
    event.stopPropagation();
    const rawDx = event.clientX - dragOriginRef.current.x;
    const rawDy = event.clientY - dragOriginRef.current.y;
    const clampedDx = Math.max(-28, Math.min(28, rawDx));
    const clampedDy = Math.max(0, Math.min(MAX_PULL_Y, rawDy));
    const armed = clampedDy >= PULL_THRESHOLD;

    if (armed && !toggledDuringDragRef.current) {
      toggledDuringDragRef.current = true;
      playLampPullSound(soundEnabled);
      onToggleTheme();
    }

    setLampDrag({
      active: true,
      dx: clampedDx,
      dy: clampedDy,
      armed
    });
  };

  const finishLampDrag = event => {
    if (!dragOriginRef.current) return;
    event.stopPropagation();
    const wasTap = Math.abs(lampDrag.dy) < 6 && Math.abs(lampDrag.dx) < 6;
    if (wasTap && !toggledDuringDragRef.current) {
      playLampPullSound(soundEnabled);
      onToggleTheme();
    }
    dragOriginRef.current = null;
    toggledDuringDragRef.current = false;
    setLampDrag({ active: false, dx: 0, dy: 0, armed: false });
  };

  const handleLampKeyDown = event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      playLampPullSound(soundEnabled);
      onToggleTheme();
    }
  };

  const swayAngle = lampDrag.active ? lampDrag.dx * -0.45 : 0;

  return (
    <section
      id="home"
      className="hero-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
    >
      <div className="hero-ambient-grid" aria-hidden="true" />
      <div
        className="hero-daylight-rays"
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * -0.35}px, ${parallax.y * -0.2}px, 0)`
        }}
      />

      <div className="section-container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-status-pill">
            <span className="nav-time-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
            <span className="hero-studio-phase" aria-hidden="true">·</span>
            <span className="hero-studio-phase">{studioPhase}</span>
          </div>

          <p className="hero-kicker">HELLO, I&apos;M</p>

          <h1 className="hero-display-title">
            {profile.firstName}
            <span className="hero-display-surname">{profile.lastName}</span>
          </h1>

          <div className="hero-role-row">
            <span className="hero-role-prefix">Currently working as</span>
            <div
              className="role-flip-badge"
              aria-live="polite"
              aria-label={`Role: ${profile.dynamicTitles[titleIndex]}`}
            >
              <div className="role-flip-rings" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.dynamicTitles[titleIndex]}
                  className="role-flip-title"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {profile.dynamicTitles[titleIndex]}
                </motion.span>
              </AnimatePresence>

              <span className="role-flip-index">
                0{titleIndex + 1}/0{profile.dynamicTitles.length}
              </span>
            </div>
          </div>

          <p className="hero-bio">{profile.tagline}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate("projects")}
              data-cursor="EXPLORE"
            >
              <span>View My Work</span>
              <FiArrowRight aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenEnquiry}
              data-cursor="CONNECT"
            >
              <span>Let&apos;s Connect</span>
            </button>

            <button
              type="button"
              className="btn-ghost"
              onClick={() =>
                onOpenDocument?.({
                  provider: profile.name,
                  title: "Curriculum Vitae / Resume",
                  type: "PDF Document",
                  year: "2026",
                  file: profile.resumeUrl
                })
              }
              data-cursor="PDF"
            >
              <FiDownload aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="btn-ghost"
              onClick={onOpenSnapshot}
              data-cursor="BRIEF"
            >
              <FiBriefcase aria-hidden="true" />
              <span>Recruiter Snapshot</span>
            </button>
          </div>

          <div className="hero-micro-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              type="button"
              className={`copy-email-pill ${emailCopied ? "is-copied" : ""}`}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(profile.email);
                  setEmailCopied(true);
                  setTimeout(() => setEmailCopied(false), 2000);
                } catch {
                  // Ignore clipboard restrictions
                }
              }}
              aria-label="Copy email address"
            >
              {emailCopied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span>{emailCopied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-stage"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Interactive Draggable Pull-Lamp to toggle Dark / Ivory theme */}
          <button
            type="button"
            className={`pendant-light ${lampDrag.active ? "is-dragging" : ""} ${
              lampDrag.armed ? "is-armed" : ""
            }`}
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={`Drag or click hanging lamp to switch to ${
              theme === "light" ? "dark" : "light"
            } mode`}
            data-cursor="PULL"
            onPointerDown={handleLampPointerDown}
            onPointerMove={handleLampPointerMove}
            onPointerUp={finishLampDrag}
            onPointerCancel={finishLampDrag}
            onKeyDown={handleLampKeyDown}
            style={{
              transform: lampDrag.active
                ? `rotate(${swayAngle}deg)`
                : `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.25}px, 0)`,
              transition: lampDrag.active
                ? "none"
                : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          >
            <div
              className="pendant-cord"
              style={{
                "--pull-dy": `${lampDrag.dy}px`,
                height: `calc(var(--cord-base, 82px) + var(--pull-dy))`,
                transition: lampDrag.active
                  ? "none"
                  : "height 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            />
            <div className="pendant-fixture" />
            <div className="pendant-bulb" />
            <div className="hero-lamp-cone" aria-hidden="true" />
            <span className="pendant-hint">
              {lampDrag.armed
                ? theme === "dark"
                  ? "Dark On"
                  : "Ivory On"
                : theme === "light"
                ? "Pull for Dark"
                : "Pull for Ivory"}
            </span>
          </button>

          <div
            className="portrait-arch-frame"
            style={{
              transform: `translate3d(${parallax.x * 0.55}px, ${parallax.y * 0.55}px, 0)`,
              transition: "transform 0.35s ease-out"
            }}
          >
            <div className="portrait-arch-inner">
              <img
                src={portraitPhoto}
                alt="Portrait of Vishnu Priya Chinnasamy"
                loading="eager"
              />
            </div>

            <motion.button
              type="button"
              className="portrait-dossier-card"
              onClick={() => onNavigate("achievements")}
              whileHover={{ y: -4 }}
              data-cursor="HONORS"
              style={{ textAlign: "left" }}
            >
              <strong>90.5% Aggregate</strong>
              <span>B.Sc. CS &amp; Data Analytics</span>
              <span style={{ color: "var(--accent-lavender)", marginTop: "4px" }}>
                IEEE Member · Honors &amp; Certs →
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="section-container hero-bottom-strip">
        <span>{profile.location}</span>
        <button
          type="button"
          onClick={() => onNavigate("doors")}
          style={{
            border: 0,
            background: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "inherit"
          }}
        >
          <span>SCROLL TO EXPLORE THE LIBRARY</span>
          <FiChevronDown aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
