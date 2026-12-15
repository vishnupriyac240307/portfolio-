import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUp, FiCheck, FiRotateCcw } from "react-icons/fi";
import { doors, profile } from "../data";
import { NAV_SECTIONS } from "./Navbar";

export default function Footer({
  onNavigate,
  onReplayIntro,
  onOpenPassport,
  visitorPass,
  visitedDoors = []
}) {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0;
      setScrollPct(pct);
      setShowTop(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <>
      <motion.footer
        className="site-footer"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-container">
          <div className="footer-grid">
            <div>
              <span className="mono-eyebrow" style={{ color: "#7ca4ff" }}>
                PORTFOLIO ARCHIVE
              </span>
              <h2
                style={{
                  margin: "12px 0 10px",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)"
                }}
              >
                {profile.name}
              </h2>
              <p
                style={{
                  margin: "0 0 18px",
                  color: "var(--ink-on-dark-muted)",
                  maxWidth: "40ch",
                  fontSize: "0.94rem"
                }}
              >
                {profile.role} · {profile.location}
              </p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="btn-ghost"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    color: "var(--ink-on-dark)",
                    borderColor: "var(--border-on-dark)"
                  }}
                >
                  <FiRotateCcw aria-hidden="true" />
                  <span>Replay Intro</span>
                </button>
                {onOpenPassport && (
                  <button
                    type="button"
                    onClick={onOpenPassport}
                    className="btn-ghost"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: "var(--ink-on-dark)",
                      borderColor: "var(--border-on-dark)"
                    }}
                  >
                    <span>
                      {visitorPass?.name
                        ? `Passport: ${visitorPass.name}`
                        : "Open Visitor Passport"}
                    </span>
                  </button>
                )}
              </div>

              {/* Door Explorer Architectural Passport */}
              <div className="footer-passport">
                <div className="footer-passport-head">
                  <span>ARCHITECTURAL PASSPORT</span>
                  <strong>
                    {visitedDoors.length}/{doors.length} ROOMS EXPLORED
                  </strong>
                </div>
                <div className="footer-stamps-row">
                  {doors.map(door => {
                    const explored = visitedDoors.includes(door.id);
                    return (
                      <button
                        key={door.id}
                        type="button"
                        className={`passport-stamp ${explored ? "is-stamped" : ""}`}
                        onClick={() => onNavigate("doors")}
                        title={`${door.label}${explored ? " (Explored)" : " — Click to explore"}`}
                      >
                        <span className="stamp-num">
                          {explored ? <FiCheck aria-hidden="true" /> : door.number}
                        </span>
                        <span>{door.label}</span>
                      </button>
                    );
                  })}
                </div>
                {visitedDoors.length === doors.length && (
                  <p className="footer-passport-complete">
                    All 4 architectural rooms explored — thank you for stepping inside.
                  </p>
                )}
              </div>
            </div>

            <div className="footer-links-col">
              <h4>Navigate</h4>
              {NAV_SECTIONS.map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="footer-links-col">
              <h4>Connect</h4>
              <a href={`mailto:${profile.email}`}>Email</a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.resumeUrl} download>
                Resume PDF ↓
              </a>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>
              &copy; {new Date().getFullYear()} {profile.name}. Crafted with React &amp; Framer Motion.
            </span>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              style={{
                border: 0,
                background: "none",
                color: "inherit",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <span>Back to top</span>
              <FiArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top-ring"
          onClick={() => onNavigate("home")}
          aria-label="Back to top"
          data-cursor="TOP"
        >
          <svg
            className="progress-ring-svg"
            width="48"
            height="48"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="2.2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="var(--accent-blue)"
              strokeWidth="2.2"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <FiArrowUp className="back-to-top-arrow" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
