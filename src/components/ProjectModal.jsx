import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowUpRight, FiGithub, FiCheck } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            data-lenis-prevent
            style={{ width: "min(860px, 100%)" }}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close project preview"
            >
              <FiX aria-hidden="true" />
            </button>

            <span className="mono-eyebrow">
              {project.category} · {project.year}
            </span>
            <h3
              style={{
                margin: "8px 0 4px",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 3.2vw, 2.3rem)"
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                margin: "0 0 20px",
                color: "var(--ink-muted)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem"
              }}
            >
              {project.subtitle}
            </p>

            <div style={{ marginBottom: "22px", borderRadius: "18px", overflow: "hidden", border: "1px solid var(--border)" }}>
              <ProjectVisual project={project} />
            </div>

            <p style={{ margin: "0 0 20px", color: "var(--ink-soft)", lineHeight: 1.72 }}>
              {project.description}
            </p>

            <div style={{ marginBottom: "22px" }}>
              <span className="mono-eyebrow" style={{ marginBottom: "10px" }}>
                IMPLEMENTED FEATURES
              </span>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: "8px 16px"
                }}
              >
                {project.features.map(feature => (
                  <div
                    key={feature}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      fontSize: "0.88rem",
                      color: "var(--ink-soft)"
                    }}
                  >
                    <FiCheck
                      aria-hidden="true"
                      style={{ color: "var(--accent-blue)", marginTop: "4px", flexShrink: 0 }}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <span className="mono-eyebrow" style={{ marginBottom: "10px" }}>
                TECHNOLOGY STACK
              </span>
              <div className="tech-chip-row">
                {project.tech.map(t => (
                  <span key={t} className="tech-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions-bar">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <FiGithub aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>Open Live Demo</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
